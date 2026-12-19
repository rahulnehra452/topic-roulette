(function () {
  'use strict';

  const PARENT_ORIGIN = 'https://www.free4talk.com';
  const CLIENT_URL = 'https://www.free4talk.com/external-app-client.html';
  const CLIENT_FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  const WEDGE_COUNT = 12;
  const WEDGE_ANGLE = 360 / WEDGE_COUNT;
  const SPIN_DURATION_MS = 3100;
  const ALLOWED_REACTIONS = new Set(['Great point', 'Tell us more', 'Agree', 'Interesting']);
  const TOPIC_CATEGORIES = window.TopicBank.CATEGORIES
    .filter(function (c) { return c.id !== 'all'; })
    .map(function (c) { return c.id; });
  const ALLOWED_CATEGORIES = new Set(
    window.TopicBank.CATEGORIES.map(function (c) { return c.id; })
  );
  const ALLOWED_MOODS = new Set(['all', 'fun', 'chill', 'deep']);
  const ALLOWED_LEVELS = new Set(['all', 'beginner', 'intermediate', 'advanced']);
  const ALLOWED_TIMERS = new Set([0, 60, 90, 120]);
  const TOPIC_BY_ID = new Map(
    window.TopicBank.TOPICS.map(function (t) {
      return [t.id, t];
    })
  );

  function createEmptyUsedMap() {
    const map = {};
    TOPIC_CATEGORIES.forEach(function (cat) {
      map[cat] = [];
    });
    return map;
  }

  const REACTION_COOLDOWN_MS = 850;
  const NEXT_SPIN_COOLDOWN_MS = 450;
  const MAX_PARTICIPANTS = 100;
  const MAX_COHOSTS = 20;
  const MAX_PENDING_MESSAGES = 20;
  const MAX_ID_LEN = 128;
  const COHOST_PERM_KEYS = ['spin', 'topics', 'timer', 'speaker', 'view'];
  const COHOST_PERM_LABELS = {
    spin: 'Spin & Next',
    topics: 'Category, Mood & Level',
    timer: 'Speaking Timer',
    speaker: 'Assign Speaker',
    view: 'Show Wheel & Prompt'
  };

  function createDefaultCoHostPermissions() {
    return {
      spin: true,
      topics: true,
      timer: true,
      speaker: true,
      view: true
    };
  }

  const lastReactionBySender = new Map();
  const pendingMessages = [];
  let lastLocalReactionAt = 0;
  let lastSpinRequestAt = 0;
  let lastLocalNextSpinAt = 0;
  let nextSpinCooldownTimer = null;

  const isEmbedded = window.parent && window.parent !== window;
  const reducedMotionMq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let prefersReducedMotion = Boolean(reducedMotionMq && reducedMotionMq.matches);
  let lastRenderedColorScheme = null;
  let lastTurnRenderKey = null;
  let lastActivity = null;

  const colorSchemeMq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function loadThemePreference() {
    try {
      const saved = window.localStorage.getItem('tr_theme');
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch (_) {
      return null;
    }
  }

  function saveThemePreference(val) {
    try {
      if (val === 'light' || val === 'dark') {
        window.localStorage.setItem('tr_theme', val);
      } else {
        window.localStorage.removeItem('tr_theme');
      }
    } catch (_) {}
  }

  let themeOverride = loadThemePreference();

  function getColorScheme() {
    if (themeOverride === 'light' || themeOverride === 'dark') {
      return themeOverride;
    }
    return (colorSchemeMq && colorSchemeMq.matches) ? 'dark' : 'light';
  }

  function applyTheme() {
    if (themeOverride === 'light' || themeOverride === 'dark') {
      document.documentElement.dataset.theme = themeOverride;
    } else {
      delete document.documentElement.dataset.theme;
    }
    if (el.themeBtn) {
      const isDark = getColorScheme() === 'dark';
      el.themeMoonIcon.hidden = isDark;
      el.themeSunIcon.hidden = !isDark;
      el.themeBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light appearance' : 'Switch to dark appearance'
      );
    }
  }

  function loadParticipantsVisible() {
    try {
      const saved = window.localStorage.getItem('tr_participants_visible');
      return saved === null ? true : saved === 'true';
    } catch (_) {
      return true;
    }
  }

  function saveParticipantsVisible(val) {
    try {
      window.localStorage.setItem('tr_participants_visible', String(Boolean(val)));
    } catch (_) {}
  }

  const state = {
    me: { id: isEmbedded ? null : 'demo-you', role: isEmbedded ? 'GUEST' : 'OWNER' },
    participants: isEmbedded
      ? []
      : [
          { id: 'demo-you', role: 'OWNER', name: 'You' },
          { id: 'demo-elena', role: 'GUEST', name: 'Elena' },
          { id: 'demo-kenji', role: 'GUEST', name: 'Kenji' },
          { id: 'demo-mateo', role: 'GUEST', name: 'Mateo' },
          { id: 'demo-amara', role: 'GUEST', name: 'Amara' }
        ],
    displayMode: 'NORMAL',
    category: 'all',
    mood: 'fun',
    level: 'beginner',
    timerSec: 0,
    usedTopicIds: createEmptyUsedMap(),
    currentTopic: null,
    activeSpeakerId: null,
    coHostIds: [],
    coHostPermissions: createDefaultCoHostPermissions(),
    allowGuestSpin: false,
    knownOwnerId: null,
    hasSyncedFromHost: false,
    settingsOpen: false,
    filtersOpen: false,
    participantsVisible: loadParticipantsVisible(),
    timerEndsAt: null,
    timerEndedChimePlayed: false,
    isSpinning: false,
    wheelAngle: 0,
    pendingWheelAngle: null,
    viewMode: 'wheel', // 'wheel' | 'topic'
    userMuted: false
  };

  // DOM References
  const el = {
    roleBadge: document.getElementById('role-badge'),
    filtersBtn: document.getElementById('filters-btn'),
    filtersPanel: document.getElementById('filters-panel'),
    filtersLabel: document.getElementById('filters-label'),
    filtersDot: document.getElementById('filters-dot'),
    participantsToggleBtn: document.getElementById('participants-toggle-btn'),
    participantsSection: document.getElementById('participants-section'),
    settingsBtn: document.getElementById('settings-btn'),
    settingsPanel: document.getElementById('settings-panel'),
    guestSpinCheckbox: document.getElementById('guest-spin-checkbox'),
    settingsMembersSection: document.getElementById('settings-members-section'),
    settingsMembersList: document.getElementById('settings-members-list'),
    settingsEnableAllBtn: document.getElementById('settings-enable-all-btn'),
    themeBtn: document.getElementById('theme-btn'),
    themeMoonIcon: document.getElementById('theme-moon-icon'),
    themeSunIcon: document.getElementById('theme-sun-icon'),
    muteBtn: document.getElementById('mute-btn'),
    soundOnIcon: document.getElementById('sound-on-icon'),
    soundOffIcon: document.getElementById('sound-off-icon'),
    categoryControl: document.getElementById('category-control'),
    moodControl: document.getElementById('mood-control'),
    levelControl: document.getElementById('level-control'),
    timerControl: document.getElementById('timer-control'),
    wheelView: document.getElementById('wheel-view'),
    topicView: document.getElementById('topic-view'),
    turnIndicator: document.getElementById('turn-indicator'),
    wheelSvg: document.getElementById('wheel-svg'),
    spinBtn: document.getElementById('spin-btn'),
    spinBtnLabel: document.getElementById('spin-btn-label'),
    wheelCaption: document.getElementById('wheel-caption'),
    topicCategoryPill: document.getElementById('topic-category-pill'),
    topicMoodPill: document.getElementById('topic-mood-pill'),
    topicLevelPill: document.getElementById('topic-level-pill'),
    topicRemainingSep: document.getElementById('topic-remaining-sep'),
    topicRemaining: document.getElementById('topic-remaining'),
    topicPrompt: document.getElementById('topic-prompt'),
    topicStarter: document.getElementById('topic-starter'),
    topicTimer: document.getElementById('topic-timer'),
    nextSpinBtn: document.getElementById('next-spin-btn'),
    skipTopicBtn: document.getElementById('skip-topic-btn'),
    showWheelBtn: document.getElementById('show-wheel-btn'),
    showTopicBtn: document.getElementById('show-topic-btn'),
    turnActions: document.getElementById('turn-actions'),
    skipSpeakerBtn: document.getElementById('skip-speaker-btn'),
    randomSpeakerBtn: document.getElementById('random-speaker-btn'),
    participantsStrip: document.getElementById('participants-strip'),
    participantsHint: document.getElementById('participants-hint'),
    reactionsBar: document.getElementById('reactions-bar'),
    reactionToastList: document.getElementById('reaction-toast-list'),
    activityLine: document.getElementById('activity-line'),
    minTopicText: document.getElementById('min-topic-text'),
    minTurnPill: document.getElementById('min-turn-pill'),
    minTimer: document.getElementById('min-timer'),
    minNextBtn: document.getElementById('min-next-btn')
  };

  // Audio Engine (Web Audio API: tactile mechanical detents + soft harmonic chime)
  const audio = (function () {
    let ctx = null;
    let minimizedMuted = false;

    function isMuted() {
      return minimizedMuted || state.userMuted;
    }

    function ensureContext() {
      if (isMuted()) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        if (!ctx) {
          ctx = new AudioCtx();
        }
        if (ctx.state === 'suspended') {
          ctx.resume().catch(function () {});
        }
      } catch (_) {
        return null;
      }
      return ctx;
    }

    function setMinimizedMuted(muted) {
      minimizedMuted = Boolean(muted);
      if (minimizedMuted && ctx && ctx.state === 'running') {
        try { ctx.suspend().catch(function () {}); } catch (_) {}
      }
    }

    function syncUserMute() {
      if (isMuted() && ctx && ctx.state === 'running') {
        try { ctx.suspend().catch(function () {}); } catch (_) {}
      }
    }

    function playDetentTick() {
      if (isMuted()) return;
      const c = ensureContext();
      if (!c) return;
      try {
        const now = c.currentTime;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.022);

        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.024);

        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(now);
        osc.stop(now + 0.026);
      } catch (_) {}
    }

    function playRevealChime() {
      if (isMuted()) return;
      const c = ensureContext();
      if (!c) return;
      try {
        const now = c.currentTime;
        const notes = [523.25, 659.25]; // C5 -> E5 soft interval
        notes.forEach(function (freq, idx) {
          const start = now + idx * 0.075;
          const osc = c.createOscillator();
          const gain = c.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);

          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.linearRampToValueAtTime(0.06, start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.42);

          osc.connect(gain);
          gain.connect(c.destination);
          osc.start(start);
          osc.stop(start + 0.45);
        });
      } catch (_) {}
    }

    return {
      setMinimizedMuted: setMinimizedMuted,
      syncUserMute: syncUserMute,
      playDetentTick: playDetentTick,
      playRevealChime: playRevealChime
    };
  })();

  // Helpers
  const OWNER_ROLES = new Set(['OWNER', 'HOST', 'CREATOR', 'ROOM_OWNER']);
  const COHOST_ROLES = new Set([
    'COHOST', 'CO-HOST', 'CO_HOST', 'CO HOST',
    'COOWNER', 'CO-OWNER', 'CO_OWNER', 'CO OWNER',
    'ADMIN', 'MODERATOR', 'MOD'
  ]);

  function normalizeId(raw) {
    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      return trimmed.length > 0 && trimmed.length <= MAX_ID_LEN ? trimmed : null;
    }
    if (typeof raw === 'number' && Number.isFinite(raw)) {
      const str = String(raw);
      return str.length > 0 && str.length <= MAX_ID_LEN ? str : null;
    }
    return null;
  }

  function isValidId(id) {
    return normalizeId(id) !== null;
  }

  function normalizeRole(rawRole, obj) {
    if (typeof rawRole === 'string') {
      const upper = rawRole.trim().toUpperCase();
      if (OWNER_ROLES.has(upper)) return 'OWNER';
      if (COHOST_ROLES.has(upper)) return 'COHOST';
    }
    if (obj && typeof obj === 'object') {
      if (obj.isOwner === true || obj.isHost === true) return 'OWNER';
      if (obj.isCoHost === true || obj.isCoOwner === true || obj.isModerator === true || obj.isAdmin === true) return 'COHOST';
    }
    return 'GUEST';
  }

  function ensureSelfInParticipants(list) {
    if (!state.me || !state.me.id) return list;
    const myId = state.me.id;
    const existing = list.find(function (p) { return p.id === myId; });
    if (existing) {
      return list;
    }
    return [{ id: myId, role: state.me.role }].concat(list);
  }

  function flushPendingMessages() {
    if (!pendingMessages.length || !state.participants.length) return;
    const remaining = [];
    const ready = [];
    pendingMessages.forEach(function (item) {
      if (isParticipantInRoom(item.from)) {
        ready.push(item);
      } else {
        remaining.push(item);
      }
    });
    pendingMessages.length = 0;
    remaining.forEach(function (item) { pendingMessages.push(item); });
    ready.forEach(function (item) {
      processRoomMessage(item.from, item.data);
    });
  }

  function isParticipantInRoom(id) {
    const cleanId = normalizeId(id);
    if (!cleanId) return false;
    if (state.me && state.me.id && cleanId === state.me.id) return true;
    return state.participants.some(function (p) {
      return p.id === cleanId;
    });
  }

  function resolveTopic(rawTopic) {
    if (!rawTopic || typeof rawTopic !== 'object' || !isValidId(rawTopic.id)) return null;
    return TOPIC_BY_ID.get(rawTopic.id) || null;
  }

  function sanitizeUsedTopicIds(raw) {
    const clean = createEmptyUsedMap();
    if (!raw || typeof raw !== 'object') return clean;
    TOPIC_CATEGORIES.forEach(function (cat) {
      if (!Object.prototype.hasOwnProperty.call(raw, cat) || !Array.isArray(raw[cat])) return;
      const seen = new Set();
      raw[cat].forEach(function (id) {
        if (seen.size >= 120 || !isValidId(id) || seen.has(id)) return;
        const topic = TOPIC_BY_ID.get(id);
        if (topic && topic.category === cat) {
          seen.add(id);
          clean[cat].push(id);
        }
      });
    });
    return clean;
  }

  function sanitizeTimerEndsAt(raw) {
    if (typeof raw !== 'number' || !Number.isFinite(raw)) return null;
    const maxEnd = Date.now() + 120 * 1000 + SPIN_DURATION_MS + 5000;
    return Math.min(raw, maxEnd);
  }

  function resolveTimerEndsAt(data, maxExtraMs) {
    const maxDurationMs = 120 * 1000 + (maxExtraMs || 0) + 5000;
    if (data && typeof data.remainingMs === 'number' && Number.isFinite(data.remainingMs)) {
      const clamped = Math.max(0, Math.min(maxDurationMs, data.remainingMs));
      return Date.now() + clamped;
    }
    return data ? sanitizeTimerEndsAt(data.timerEndsAt) : null;
  }

  function resolveTargetAngle(payload) {
    if (
      payload &&
      typeof payload.targetAngle === 'number' &&
      Number.isFinite(payload.targetAngle) &&
      payload.targetAngle >= state.wheelAngle + 360 &&
      payload.targetAngle <= state.wheelAngle + 360 * 10
    ) {
      return payload.targetAngle;
    }
    const desiredMod =
      payload && typeof payload.targetAngle === 'number' && Number.isFinite(payload.targetAngle)
        ? ((payload.targetAngle % 360) + 360) % 360
        : (state.wheelAngle + Math.floor(Math.random() * 360)) % 360;
    const currentMod = ((state.wheelAngle % 360) + 360) % 360;
    const deltaMod = ((desiredMod - currentMod) + 360) % 360;
    const turns =
      payload && typeof payload.spinDelta === 'number' && Number.isFinite(payload.spinDelta)
        ? Math.max(1, Math.min(8, Math.floor(payload.spinDelta / 360)))
        : 4;
    return state.wheelAngle + turns * 360 + deltaMod;
  }

  function getParticipantLabel(id) {
    if (!id) return 'Someone';
    if (state.me && state.me.id === id) return 'You';
    const found = state.participants.find(function (p) {
      return p.id === id;
    });
    if (found && found.name) return found.name;
    return 'Guest ' + String(id).slice(0, 4);
  }

  function createInlineNameElement(senderId, mutedColor, isSelf) {
    if (isSelf || (senderId && state.me && state.me.id === senderId)) {
      const span = document.createElement('span');
      span.textContent = 'You';
      return span;
    }
    if (!senderId) {
      const span = document.createElement('span');
      span.textContent = 'Someone';
      return span;
    }
    const found = state.participants.find(function (p) {
      return p.id === senderId;
    });
    if (found && found.name) {
      const span = document.createElement('span');
      span.textContent = found.name;
      return span;
    }
    if (isEmbedded && isValidId(senderId)) {
      const isDark = getColorScheme() === 'dark';
      const color = mutedColor
        ? (isDark ? '#98989d' : '#515154')
        : (isDark ? '#f5f5f7' : '#1d1d1f');
      const iframe = document.createElement('iframe');
      iframe.className = 'inline-name-iframe';
      iframe.src =
        CLIENT_URL +
        '?type=name&id=' + encodeURIComponent(senderId) +
        '&fontFamily=' + encodeURIComponent(CLIENT_FONT) +
        '&fontSize=11.5px&fontWeight=500&lineHeight=18px&width=82px' +
        '&color=' + encodeURIComponent(color) +
        '&textAlign=right&whiteSpace=nowrap&overflow=hidden&textOverflow=ellipsis';
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      iframe.setAttribute('allowtransparency', 'true');
      iframe.setAttribute('loading', 'lazy');
      iframe.setAttribute('scrolling', 'no');
      iframe.setAttribute('tabindex', '-1');
      iframe.title = 'Participant name';
      return iframe;
    }
    const span = document.createElement('span');
    span.textContent = getParticipantLabel(senderId);
    return span;
  }

  function getPrimaryOwnerId() {
    if (state.me && isValidId(state.knownOwnerId) && state.knownOwnerId !== state.me.id) {
      const known = state.participants.find(function (p) { return p.id === state.knownOwnerId; });
      if (known && known.role !== 'OWNER' && !state.participants.some(function (p) { return p.role === 'OWNER'; })) {
        return state.knownOwnerId;
      }
      if (!known) return state.knownOwnerId;
    }
    const owners = state.participants
      .filter(function (p) {
        return p.id && p.role === 'OWNER' && p.id !== state.me.id;
      })
      .map(function (p) {
        return p.id;
      })
      .sort();
    return owners.length ? owners[0] : (state.knownOwnerId && state.knownOwnerId !== state.me.id ? state.knownOwnerId : null);
  }

  function isOwner() {
    return Boolean(state.me && state.me.role === 'OWNER');
  }

  function isNativeCoHost(participantId) {
    if (!participantId) return false;
    if (state.me && state.me.id === participantId && state.me.role === 'COHOST') {
      return true;
    }
    const p = state.participants.find(function (item) {
      return item.id === participantId;
    });
    return Boolean(p && p.role === 'COHOST');
  }

  function isCoHostId(participantId) {
    const cleanId = normalizeId(participantId);
    if (!cleanId) return false;
    return state.coHostIds.indexOf(cleanId) !== -1 || isNativeCoHost(cleanId);
  }

  function isCoHost() {
    return Boolean(state.me && state.me.id && !isOwner() && isCoHostId(state.me.id));
  }

  function sanitizeCoHostPermissions(raw) {
    const clean = createDefaultCoHostPermissions();
    if (!raw || typeof raw !== 'object') return clean;
    COHOST_PERM_KEYS.forEach(function (key) {
      if (typeof raw[key] === 'boolean') {
        clean[key] = raw[key];
      }
    });
    return clean;
  }

  function canCoHostIdUse(participantId, perm) {
    return isCoHostId(participantId) && Boolean(state.coHostPermissions[perm]);
  }

  function hasPerm(perm) {
    if (isOwner()) return true;
    return isCoHost() && Boolean(state.coHostPermissions[perm]);
  }

  function hasAnyCoHostPerm() {
    return COHOST_PERM_KEYS.some(function (key) {
      return Boolean(state.coHostPermissions[key]);
    });
  }

  function areAllCoHostPermsEnabled() {
    return COHOST_PERM_KEYS.every(function (key) {
      return Boolean(state.coHostPermissions[key]);
    });
  }

  function setFiltersOpen(open) {
    const next = Boolean(open);
    state.filtersOpen = next;
    if (el.filtersPanel) el.filtersPanel.hidden = !next;
    if (el.filtersBtn) el.filtersBtn.setAttribute('aria-expanded', String(next));
    if (next && state.settingsOpen) {
      setSettingsOpen(false);
    }
  }

  function setSettingsOpen(open) {
    const canOpen = isOwner() || isCoHost();
    const next = Boolean(open && canOpen);
    state.settingsOpen = next;
    el.settingsPanel.hidden = !next;
    el.settingsBtn.setAttribute('aria-expanded', String(next));
    if (next && state.filtersOpen) {
      setFiltersOpen(false);
    }
  }

  function updateCoHostPermissions(nextPerms) {
    if (!isOwner()) return;
    state.coHostPermissions = sanitizeCoHostPermissions(nextPerms);
    renderAll();
    sendRoomMessage('TCP', {
      type: 'SET_COHOST_PERMISSIONS',
      coHostPermissions: state.coHostPermissions
    });
  }

  function isActiveSpeaker() {
    return Boolean(state.me && state.me.id && state.me.id === state.activeSpeakerId);
  }

  function canSpinWheel() {
    return hasPerm('spin') || Boolean(state.allowGuestSpin);
  }

  function canControlRoomView() {
    return hasPerm('view') || Boolean(state.allowGuestSpin);
  }

  function canTriggerNextSpin() {
    return hasPerm('spin') || Boolean(state.allowGuestSpin) || isActiveSpeaker();
  }

  function updateGuestSpin(allowed) {
    if (!isOwner()) return;
    state.allowGuestSpin = Boolean(allowed);
    renderAll();
    showStatusToast(state.allowGuestSpin ? 'Guests can now spin anytime' : 'Only host & co-hosts can spin');
    sendRoomMessage('TCP', {
      type: 'SET_GUEST_SPIN',
      allowGuestSpin: state.allowGuestSpin
    });
  }

  function isOwnerId(participantId) {
    const cleanId = normalizeId(participantId);
    if (!cleanId) return false;
    if (state.knownOwnerId && cleanId === state.knownOwnerId) return true;
    const p = state.participants.find(function (item) {
      return item.id === cleanId;
    });
    return Boolean(p && p.role === 'OWNER');
  }

  function sanitizeCoHostIds(raw, options) {
    if (!Array.isArray(raw)) return [];
    const pruneAbsent = Boolean(options && options.pruneAbsent);
    const seen = new Set();
    const clean = [];
    for (let i = 0; i < raw.length && clean.length < MAX_COHOSTS; i += 1) {
      const id = normalizeId(raw[i]);
      if (!id || seen.has(id)) continue;
      if (isOwnerId(id)) continue;
      const isSelf = Boolean(state.me && state.me.id === id);
      if (pruneAbsent && !isSelf && state.participants.length > 0 && !isParticipantInRoom(id)) continue;
      seen.add(id);
      clean.push(id);
    }
    return clean;
  }

  function startLocalSpinCooldown() {
    lastLocalNextSpinAt = Date.now();
    renderStage();
    renderMinimizedBar();
    if (nextSpinCooldownTimer) clearTimeout(nextSpinCooldownTimer);
    nextSpinCooldownTimer = setTimeout(function () {
      nextSpinCooldownTimer = null;
      renderStage();
      renderMinimizedBar();
    }, NEXT_SPIN_COOLDOWN_MS);
  }

  function scrollActiveCategoryIntoView() {
    if (!el.categoryControl) return;
    const active = el.categoryControl.querySelector('.segmented-btn.is-active');
    if (active && typeof active.scrollIntoView === 'function') {
      try {
        active.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          inline: 'nearest',
          block: 'nearest'
        });
      } catch (_) {}
    }
  }

  function applyCategoryChange(cat, options) {
    const shouldBroadcast = !options || options.broadcast !== false;
    if (!ALLOWED_CATEGORIES.has(cat) || cat === state.category) return;
    state.category = cat;
    let resetMood = false;
    let resetLevel = false;
    if (state.mood !== 'all' && countTopicsForFilters(cat, state.mood, 'all') === 0) {
      state.mood = 'all';
      resetMood = true;
    }
    if (state.level !== 'all' && countTopicsForFilters(cat, state.mood, state.level) === 0) {
      state.level = 'all';
      resetLevel = true;
    }
    renderControls();
    scrollActiveCategoryIntoView();
    renderStage();
    if (shouldBroadcast) {
      sendRoomMessage('TCP', { type: 'SET_CATEGORY', category: cat });
      if (resetMood) {
        sendRoomMessage('TCP', { type: 'SET_MOOD', mood: 'all' });
      }
      if (resetLevel) {
        sendRoomMessage('TCP', { type: 'SET_LEVEL', level: 'all' });
      }
    }
  }

  function applyMoodChange(mood, options) {
    const shouldBroadcast = !options || options.broadcast !== false;
    if (!ALLOWED_MOODS.has(mood) || mood === state.mood) return;
    if (mood !== 'all' && countTopicsForFilters(state.category, mood, 'all') === 0) return;
    state.mood = mood;
    let resetLevel = false;
    if (state.level !== 'all' && countTopicsForFilters(state.category, mood, state.level) === 0) {
      state.level = 'all';
      resetLevel = true;
    }
    renderControls();
    renderStage();
    if (shouldBroadcast) {
      sendRoomMessage('TCP', { type: 'SET_MOOD', mood: mood });
      if (resetLevel) {
        sendRoomMessage('TCP', { type: 'SET_LEVEL', level: 'all' });
      }
    }
  }

  function applyLevelChange(level, options) {
    const shouldBroadcast = !options || options.broadcast !== false;
    if (!ALLOWED_LEVELS.has(level) || level === state.level) return;
    if (level !== 'all' && countTopicsForFilters(state.category, state.mood, level) === 0) return;
    state.level = level;
    renderControls();
    renderStage();
    if (shouldBroadcast) {
      sendRoomMessage('TCP', { type: 'SET_LEVEL', level: level });
    }
  }

  function applyTimerChange(sec, options) {
    const shouldBroadcast = !options || options.broadcast !== false;
    if (!ALLOWED_TIMERS.has(sec) || sec === state.timerSec) return;
    state.timerSec = sec;
    let remainingMs = null;
    if (sec === 0) {
      state.timerEndsAt = null;
      state.timerEndedChimePlayed = false;
    } else if (state.currentTopic) {
      remainingMs = sec * 1000;
      state.timerEndsAt = Date.now() + remainingMs;
      state.timerEndedChimePlayed = false;
    }
    renderControls();
    renderStage();
    if (shouldBroadcast) {
      sendRoomMessage('TCP', {
        type: 'SET_TIMER',
        timerSec: sec,
        timerEndsAt: state.timerEndsAt,
        remainingMs: remainingMs
      });
    }
  }

  function applyAssignSpeaker(participantId, options) {
    const shouldBroadcast = !options || options.broadcast !== false;
    const cleanId = participantId === null ? null : normalizeId(participantId);
    const nextId = cleanId && isParticipantInRoom(cleanId) ? cleanId : null;
    state.activeSpeakerId = nextId;
    renderParticipants();
    renderStage();
    renderMinimizedBar();
    if (shouldBroadcast) {
      sendRoomMessage('TCP', {
        type: 'ASSIGN_SPEAKER',
        activeSpeakerId: state.activeSpeakerId
      });
    }
  }

  function showStatusToast(message) {
    lastActivity = null;
    if (el.activityLine) {
      el.activityLine.textContent = message;
    }
    if (!el.reactionToastList) return;
    const toast = document.createElement('div');
    toast.className = 'reaction-toast';
    toast.textContent = message;
    el.reactionToastList.appendChild(toast);
    while (el.reactionToastList.children.length > 3) {
      el.reactionToastList.removeChild(el.reactionToastList.firstChild);
    }
    setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 2650);
  }

  function createMemberNameElement(participant) {
    if (participant.name) {
      const span = document.createElement('span');
      span.className = 'settings-member-name';
      span.textContent = participant.name;
      return span;
    }
    if (isEmbedded && isValidId(participant.id)) {
      const isDark = getColorScheme() === 'dark';
      const color = isDark ? '#f5f5f7' : '#1d1d1f';
      const wrap = document.createElement('span');
      wrap.className = 'settings-member-name';
      const iframe = document.createElement('iframe');
      iframe.className = 'inline-name-iframe';
      iframe.src =
        CLIENT_URL +
        '?type=name&id=' + encodeURIComponent(participant.id) +
        '&fontFamily=' + encodeURIComponent(CLIENT_FONT) +
        '&fontSize=13px&fontWeight=400&lineHeight=18px&width=140px' +
        '&color=' + encodeURIComponent(color) +
        '&textAlign=left&whiteSpace=nowrap&overflow=hidden&textOverflow=ellipsis';
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      iframe.setAttribute('allowtransparency', 'true');
      iframe.setAttribute('loading', 'lazy');
      iframe.setAttribute('scrolling', 'no');
      iframe.setAttribute('tabindex', '-1');
      iframe.title = 'Participant name';
      wrap.appendChild(iframe);
      return wrap;
    }
    const span = document.createElement('span');
    span.className = 'settings-member-name';
    span.textContent = getParticipantLabel(participant.id);
    return span;
  }

  function toggleCoHost(participantId) {
    const cleanId = normalizeId(participantId);
    if (!isOwner() || !cleanId || !isParticipantInRoom(cleanId) || isOwnerId(cleanId)) return;
    const targetName = getParticipantLabel(cleanId);
    const removing = state.coHostIds.indexOf(cleanId) !== -1;
    if (!removing && state.coHostIds.length >= MAX_COHOSTS) {
      showStatusToast('Maximum ' + MAX_COHOSTS + ' co-hosts reached');
      return;
    }
    if (removing) {
      state.coHostIds = state.coHostIds.filter(function (id) { return id !== cleanId; });
    } else {
      state.coHostIds = state.coHostIds.concat([cleanId]);
    }
    renderAll();
    showStatusToast(removing ? targetName + ' removed as co-host' : targetName + ' is now a co-host');
    sendRoomMessage('TCP', {
      type: 'SET_COHOSTS',
      coHostIds: state.coHostIds,
      coHostPermissions: state.coHostPermissions
    });
  }

  function postToParent(payload) {
    if (!isEmbedded) return;
    window.parent.postMessage(payload, PARENT_ORIGIN);
  }

  function getOtherParticipantIds() {
    return state.participants
      .filter(function (p) {
        return p.id && p.id !== state.me.id;
      })
      .map(function (p) {
        return p.id;
      });
  }

  function sendRoomMessage(protocol, data, targetIds) {
    if (!isEmbedded) return;
    const recipients = Array.isArray(targetIds) ? targetIds : getOtherParticipantIds();
    if (!recipients.length) return;
    postToParent({
      cmd: 'MESSAGE',
      protocol: protocol,
      to: recipients.join('|'),
      data: data
    });
  }

  // Exact cubic-bezier(0.16, 1, 0.3, 1) solver
  function cubicBezierY(t) {
    // Control points: P0(0,0), P1(0.16, 1), P2(0.3, 1), P3(1,1)
    const p1x = 0.16;
    const p1y = 1.0;
    const p2x = 0.3;
    const p2y = 1.0;

    function sampleX(u) {
      const inv = 1 - u;
      return 3 * inv * inv * u * p1x + 3 * inv * u * u * p2x + u * u * u;
    }
    function sampleY(u) {
      const inv = 1 - u;
      return 3 * inv * inv * u * p1y + 3 * inv * u * u * p2y + u * u * u;
    }

    let lo = 0;
    let hi = 1;
    let u = t;
    for (let i = 0; i < 12; i += 1) {
      u = (lo + hi) * 0.5;
      const x = sampleX(u);
      if (x < t) lo = u;
      else hi = u;
    }
    return sampleY(u);
  }

  // Build SVG Roulette Wheel (precision dial geometry)
  function buildWheelSvg() {
    const ns = 'http://www.w3.org/2000/svg';
    const cx = 120;
    const cy = 120;
    const outerR = 118;
    const innerR = 40;
    el.wheelSvg.innerHTML = '';

    const group = document.createElementNS(ns, 'g');

    for (let i = 0; i < WEDGE_COUNT; i += 1) {
      const startDeg = i * WEDGE_ANGLE - 90;
      const endDeg = (i + 1) * WEDGE_ANGLE - 90;
      const startRad = (startDeg * Math.PI) / 180;
      const endRad = (endDeg * Math.PI) / 180;

      const x1 = cx + outerR * Math.cos(startRad);
      const y1 = cy + outerR * Math.sin(startRad);
      const x2 = cx + outerR * Math.cos(endRad);
      const y2 = cy + outerR * Math.sin(endRad);

      const path = document.createElementNS(ns, 'path');
      const d = [
        'M', cx, cy,
        'L', x1.toFixed(2), y1.toFixed(2),
        'A', outerR, outerR, 0, 0, 1, x2.toFixed(2), y2.toFixed(2),
        'Z'
      ].join(' ');

      path.setAttribute('d', d);
      path.setAttribute('fill', i % 2 === 0 ? 'var(--wheel-wedge-a)' : 'var(--wheel-wedge-b)');
      path.setAttribute('stroke', 'var(--wheel-stroke)');
      path.setAttribute('stroke-width', '0.75');
      group.appendChild(path);

      // Major index tick at wedge center
      const midRad = (((startDeg + endDeg) * 0.5) * Math.PI) / 180;
      const isCardinal = i % 3 === 0;
      const tickLen = isCardinal ? 11 : 7;
      const tx1 = cx + (outerR - 3 - tickLen) * Math.cos(midRad);
      const ty1 = cy + (outerR - 3 - tickLen) * Math.sin(midRad);
      const tx2 = cx + (outerR - 3) * Math.cos(midRad);
      const ty2 = cy + (outerR - 3) * Math.sin(midRad);

      const tick = document.createElementNS(ns, 'line');
      tick.setAttribute('x1', tx1.toFixed(2));
      tick.setAttribute('y1', ty1.toFixed(2));
      tick.setAttribute('x2', tx2.toFixed(2));
      tick.setAttribute('y2', ty2.toFixed(2));
      tick.setAttribute('stroke', isCardinal ? 'var(--accent-text)' : 'var(--wheel-tick)');
      tick.setAttribute('stroke-width', isCardinal ? '1.8' : '1.2');
      tick.setAttribute('stroke-linecap', 'round');
      group.appendChild(tick);
    }

    // Subtle minor chapter-ring ticks on wedge boundaries
    for (let i = 0; i < WEDGE_COUNT; i += 1) {
      const boundRad = ((i * WEDGE_ANGLE - 90) * Math.PI) / 180;
      const mx1 = cx + (outerR - 6.5) * Math.cos(boundRad);
      const my1 = cy + (outerR - 6.5) * Math.sin(boundRad);
      const mx2 = cx + (outerR - 3) * Math.cos(boundRad);
      const my2 = cy + (outerR - 3) * Math.sin(boundRad);

      const mTick = document.createElementNS(ns, 'line');
      mTick.setAttribute('x1', mx1.toFixed(2));
      mTick.setAttribute('y1', my1.toFixed(2));
      mTick.setAttribute('x2', mx2.toFixed(2));
      mTick.setAttribute('y2', my2.toFixed(2));
      mTick.setAttribute('stroke', 'var(--wheel-tick-minor)');
      mTick.setAttribute('stroke-width', '0.9');
      mTick.setAttribute('stroke-linecap', 'round');
      group.appendChild(mTick);
    }

    // Outer hairline bezel ring
    const outerRing = document.createElementNS(ns, 'circle');
    outerRing.setAttribute('cx', String(cx));
    outerRing.setAttribute('cy', String(cy));
    outerRing.setAttribute('r', String(outerR - 0.5));
    outerRing.setAttribute('fill', 'none');
    outerRing.setAttribute('stroke', 'var(--wheel-bezel)');
    outerRing.setAttribute('stroke-width', '1');
    group.appendChild(outerRing);

    // Inner hairline ring
    const ring = document.createElementNS(ns, 'circle');
    ring.setAttribute('cx', String(cx));
    ring.setAttribute('cy', String(cy));
    ring.setAttribute('r', String(innerR + 5));
    ring.setAttribute('fill', 'none');
    ring.setAttribute('stroke', 'var(--wheel-stroke)');
    ring.setAttribute('stroke-width', '1');
    group.appendChild(ring);

    el.wheelSvg.appendChild(group);
  }

  // Topic Bank Selection (no repeats until category/mood/level pool exhausted)
  function countTopicsForFilters(category, mood, level) {
    const bank = window.TopicBank.TOPICS;
    const filterCat = category === 'all' ? null : category;
    let count = 0;
    for (let i = 0; i < bank.length; i += 1) {
      const t = bank[i];
      if (filterCat && t.category !== filterCat) continue;
      if (mood !== 'all' && t.mood !== mood) continue;
      if (level !== 'all' && t.level !== level) continue;
      count += 1;
    }
    return count;
  }

  function getTopicsForSelection(category, mood, level) {
    const bank = window.TopicBank.TOPICS;
    const cats = category === 'all' ? TOPIC_CATEGORIES : [category];
    const inCat = bank.filter(function (t) {
      return cats.indexOf(t.category) !== -1;
    });
    let pool = inCat;
    if (mood !== 'all') {
      const inMood = pool.filter(function (t) { return t.mood === mood; });
      if (inMood.length > 0) pool = inMood;
    }
    if (level && level !== 'all') {
      const inLevel = pool.filter(function (t) { return t.level === level; });
      if (inLevel.length > 0) pool = inLevel;
    }
    return pool;
  }

  function getAvailableTopics(category, mood, level) {
    const pool = getTopicsForSelection(category, mood, level);
    let unused = pool.filter(function (t) {
      const used = state.usedTopicIds[t.category] || [];
      return used.indexOf(t.id) === -1;
    });

    if (unused.length === 0 && pool.length > 0) {
      const poolIds = new Set(pool.map(function (t) { return t.id; }));
      const affectedCats = new Set(pool.map(function (t) { return t.category; }));
      affectedCats.forEach(function (cat) {
        const prev = state.usedTopicIds[cat] || [];
        state.usedTopicIds[cat] = prev.filter(function (id) {
          return !poolIds.has(id);
        });
      });
      unused = pool;
      if (state.currentTopic && pool.length > 1) {
        const withoutCurrent = pool.filter(function (t) {
          return t.id !== state.currentTopic.id;
        });
        if (withoutCurrent.length > 0) {
          unused = withoutCurrent;
        }
      }
    }

    return unused;
  }

  function pickNextTopic(category, mood, level) {
    const pool = getAvailableTopics(category, mood, level);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (chosen) {
      const cat = chosen.category;
      if (!state.usedTopicIds[cat]) {
        state.usedTopicIds[cat] = [];
      }
      if (state.usedTopicIds[cat].indexOf(chosen.id) === -1) {
        state.usedTopicIds[cat].push(chosen.id);
      }
    }
    return chosen;
  }

  function getRemainingCount(category, mood, level) {
    const pool = getTopicsForSelection(category, mood, level);
    let remaining = 0;
    pool.forEach(function (t) {
      const used = state.usedTopicIds[t.category] || [];
      if (used.indexOf(t.id) === -1) {
        remaining += 1;
      }
    });
    return remaining;
  }

  function pickNextSpeakerId() {
    if (!state.participants.length) return state.me.id;
    const idx = state.participants.findIndex(function (p) {
      return p.id === state.activeSpeakerId;
    });
    const nextIdx = idx === -1 ? 0 : (idx + 1) % state.participants.length;
    return state.participants[nextIdx].id;
  }

  function pickRandomSpeakerId() {
    if (!state.participants.length) return state.me.id;
    if (state.participants.length === 1) return state.participants[0].id;
    const candidates = state.participants.filter(function (p) {
      return p.id !== state.activeSpeakerId;
    });
    const pool = candidates.length ? candidates : state.participants;
    return pool[Math.floor(Math.random() * pool.length)].id;
  }

  // Spin Animation
  let spinRafId = null;
  let spinFallbackTimer = null;

  function cancelSpinAnimation() {
    if (spinRafId) {
      cancelAnimationFrame(spinRafId);
      spinRafId = null;
    }
    if (spinFallbackTimer) {
      clearTimeout(spinFallbackTimer);
      spinFallbackTimer = null;
    }
    state.isSpinning = false;
    state.pendingWheelAngle = null;
  }

  function clearNextSpinCooldown() {
    if (nextSpinCooldownTimer) {
      clearTimeout(nextSpinCooldownTimer);
      nextSpinCooldownTimer = null;
    }
    lastLocalNextSpinAt = 0;
  }

  function isNextSpinCoolingDown() {
    return !isOwner() && Date.now() - lastLocalNextSpinAt < NEXT_SPIN_COOLDOWN_MS;
  }

  function runSpinAnimation(targetAngle, onComplete) {
    cancelSpinAnimation();

    state.isSpinning = true;
    state.pendingWheelAngle = targetAngle;
    state.viewMode = 'wheel';
    renderStage();

    if (prefersReducedMotion) {
      state.wheelAngle = ((targetAngle % 360) + 360) % 360;
      el.wheelSvg.style.transform = 'rotate(' + state.wheelAngle.toFixed(2) + 'deg)';
      state.isSpinning = false;
      audio.playRevealChime();
      onComplete();
      return;
    }

    const startAngle = state.wheelAngle;
    const delta = targetAngle - startAngle;
    const startTime = performance.now();
    let lastWedgeIndex = Math.floor(startAngle / WEDGE_ANGLE);
    let completed = false;

    function finishSpin() {
      if (completed) return;
      completed = true;
      if (spinRafId) {
        cancelAnimationFrame(spinRafId);
        spinRafId = null;
      }
      if (spinFallbackTimer) {
        clearTimeout(spinFallbackTimer);
        spinFallbackTimer = null;
      }
      state.wheelAngle = ((targetAngle % 360) + 360) % 360;
      el.wheelSvg.style.transform = 'rotate(' + state.wheelAngle.toFixed(2) + 'deg)';
      state.isSpinning = false;
      audio.playRevealChime();
      onComplete();
    }

    function frame(now) {
      if (completed) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / SPIN_DURATION_MS);
      const eased = cubicBezierY(t);
      const currentAngle = startAngle + delta * eased;

      el.wheelSvg.style.transform = 'rotate(' + currentAngle.toFixed(2) + 'deg)';

      const wedgeIndex = Math.floor(currentAngle / WEDGE_ANGLE);
      if (wedgeIndex !== lastWedgeIndex) {
        lastWedgeIndex = wedgeIndex;
        audio.playDetentTick();
      }

      if (t < 1) {
        spinRafId = requestAnimationFrame(frame);
      } else {
        finishSpin();
      }
    }

    spinFallbackTimer = setTimeout(finishSpin, SPIN_DURATION_MS + 100);
    spinRafId = requestAnimationFrame(frame);
  }

  // Host Spin Trigger
  function getSentenceStarter(promptText) {
    if (!promptText) return '';
    const low = promptText.toLowerCase();
    if (low.indexOf('would you rather ') === 0) {
      return 'Try: "I would rather ... because ..."';
    }
    if (low.indexOf('1 to 10') !== -1) {
      return 'Try: "I say ... out of 10 because ..."';
    }
    if (low.indexOf('your country') !== -1 || low.indexOf('your city') !== -1 || low.indexOf('your town') !== -1) {
      return 'Try: "In my country, ..."';
    }
    if (low.indexOf('what do you do when ') === 0) {
      return 'Try: "When that happens, I usually ..."';
    }
    if (low.indexOf('if you ') === 0) {
      return 'Try: "If I did that, I would ..."';
    }
    if (low.indexOf('what is your favorite') === 0 || low.indexOf('what is a favorite') === 0) {
      return 'Try: "My favorite is ... because ..."';
    }
    if (low.indexOf(' or ') !== -1 && (low.indexOf('?') === low.length - 1) && low.indexOf('do you ') !== 0) {
      return 'Try: "I pick ... because ..."';
    }
    if (/^(do you|does|did you|are you|is |can you|have you|should )/.test(low)) {
      return 'Try: "Yes, ... / No, ... because ..."';
    }
    if (low.indexOf('who ') === 0) {
      return 'Try: "For me, it is ... because ..."';
    }
    if (low.indexOf('when ') === 0) {
      return 'Try: "I usually ... when ..."';
    }
    return 'Try: "For me, ... because ..."';
  }

  function hostSkipTopic() {
    if (!isOwner() || state.isSpinning) return;
    const topic = pickNextTopic(state.category, state.mood, state.level);
    if (!topic) return;
    state.currentTopic = topic;
    state.viewMode = 'topic';
    state.timerEndsAt = state.timerSec > 0 ? Date.now() + state.timerSec * 1000 : null;
    state.timerEndedChimePlayed = false;
    audio.playRevealChime();
    renderStage();
    renderParticipants();
    renderMinimizedBar();
    broadcastFullSync();
  }

  function triggerSkipTopic() {
    if (!canTriggerNextSpin() || state.isSpinning) return;
    if (isOwner()) {
      hostSkipTopic();
    } else {
      if (Date.now() - lastLocalNextSpinAt < NEXT_SPIN_COOLDOWN_MS) return;
      const primaryOwnerId = getPrimaryOwnerId();
      if (!primaryOwnerId) return;
      startLocalSpinCooldown();
      sendRoomMessage('TCP', { type: 'REQUEST_SKIP_TOPIC' }, [primaryOwnerId]);
    }
  }

  function hostTriggerSpin(advanceSpeaker) {
    if (!isOwner() || state.isSpinning) return;

    const topic = pickNextTopic(state.category, state.mood, state.level);
    if (!topic) return;

    const nextSpeakerId = advanceSpeaker ? pickNextSpeakerId() : state.activeSpeakerId;
    const extraTurns = 4 + Math.floor(Math.random() * 2); // 4-5 full rotations
    const randomOffset = Math.floor(Math.random() * 360);
    const spinDelta = extraTurns * 360 + randomOffset;
    const targetAngle = state.wheelAngle + spinDelta;
    const remainingMs = state.timerSec > 0 ? SPIN_DURATION_MS + state.timerSec * 1000 : null;
    const timerEndsAt = remainingMs !== null ? Date.now() + remainingMs : null;

    const payload = {
      type: 'SPIN_START',
      category: state.category,
      mood: state.mood,
      level: state.level,
      timerSec: state.timerSec,
      topic: topic,
      activeSpeakerId: nextSpeakerId,
      targetAngle: targetAngle,
      spinDelta: spinDelta,
      timerEndsAt: timerEndsAt,
      remainingMs: remainingMs,
      usedTopicIds: state.usedTopicIds
    };

    applySpinStart(payload, { suppressSyncViewMode: prefersReducedMotion });
    sendRoomMessage('TCP', payload);
  }

  function applySpinStart(payload, opts) {
    clearNextSpinCooldown();
    if (payload.category && ALLOWED_CATEGORIES.has(payload.category)) {
      state.category = payload.category;
    }
    if (payload.mood && ALLOWED_MOODS.has(payload.mood)) {
      state.mood = payload.mood;
    }
    if (payload.level && ALLOWED_LEVELS.has(payload.level)) {
      state.level = payload.level;
    }
    if (typeof payload.timerSec === 'number' && ALLOWED_TIMERS.has(payload.timerSec)) {
      state.timerSec = payload.timerSec;
    }
    if (payload.usedTopicIds) {
      state.usedTopicIds = sanitizeUsedTopicIds(payload.usedTopicIds);
    }
    const rawSpeakerId = normalizeId(payload.activeSpeakerId);
    state.activeSpeakerId = rawSpeakerId && isParticipantInRoom(rawSpeakerId) ? rawSpeakerId : null;
    state.currentTopic = resolveTopic(payload.topic);
    state.timerEndsAt = state.timerSec > 0 ? resolveTimerEndsAt(payload, SPIN_DURATION_MS) : null;
    state.timerEndedChimePlayed = false;

    const targetAngle = resolveTargetAngle(payload);

    runSpinAnimation(targetAngle, function () {
      state.pendingWheelAngle = null;
      state.viewMode = state.currentTopic ? 'topic' : 'wheel';
      renderStage();
      renderParticipants();
      renderMinimizedBar();
      if (isOwner() && state.currentTopic && !(opts && opts.suppressSyncViewMode)) {
        sendRoomMessage('TCP', { type: 'SET_VIEW_MODE', viewMode: 'topic' });
      }
    });

    renderControls();
    renderParticipants();
    renderMinimizedBar();
  }

  function broadcastFullSync(targetIds, soft) {
    if (!isOwner()) return;
    const remainingMs = state.timerEndsAt ? Math.max(0, state.timerEndsAt - Date.now()) : null;
    sendRoomMessage('TCP', {
      type: 'SYNC_STATE',
      category: state.category,
      mood: state.mood,
      level: state.level,
      timerSec: state.timerSec,
      currentTopic: state.currentTopic,
      activeSpeakerId: state.activeSpeakerId,
      coHostIds: state.coHostIds,
      coHostPermissions: state.coHostPermissions,
      allowGuestSpin: Boolean(state.allowGuestSpin),
      timerEndsAt: state.timerEndsAt,
      remainingMs: remainingMs,
      usedTopicIds: state.usedTopicIds,
      wheelAngle: state.isSpinning && state.pendingWheelAngle !== null ? state.pendingWheelAngle : state.wheelAngle,
      viewMode: state.viewMode,
      soft: Boolean(soft)
    }, targetIds);
  }

  // Countdown Timer
  function formatSeconds(sec) {
    const clamped = Math.max(0, Math.ceil(sec));
    const mins = Math.floor(clamped / 60);
    const rem = clamped % 60;
    return String(mins).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
  }

  function updateTimerDisplay() {
    const showTimer = Boolean(!state.isSpinning && state.currentTopic && state.timerSec > 0 && state.timerEndsAt);
    if (!showTimer) {
      el.topicTimer.hidden = true;
      el.minTimer.hidden = true;
      return;
    }

    const remainingMs = state.timerEndsAt - Date.now();
    const remainingSec = Math.min(state.timerSec, Math.max(0, Math.ceil(remainingMs / 1000)));
    const formatted = formatSeconds(remainingSec);

    if (remainingSec === 0 && !state.timerEndedChimePlayed && !state.isSpinning) {
      state.timerEndedChimePlayed = true;
      audio.playRevealChime();
    }

    [el.topicTimer, el.minTimer].forEach(function (node) {
      node.hidden = false;
      node.textContent = formatted;
      node.classList.toggle('is-warning', remainingSec > 0 && remainingSec <= 10);
      node.classList.toggle('is-ended', remainingSec === 0);
    });
  }

  setInterval(updateTimerDisplay, 250);

  // Render Functions
  function renderRoleAndMute() {
    let role = 'GUEST';
    let label = 'Guest';
    if (isOwner()) {
      role = 'OWNER';
      label = 'Host';
    } else if (isCoHost()) {
      role = 'COHOST';
      label = 'Co-Host';
    }
    el.roleBadge.dataset.role = role;
    el.roleBadge.textContent = label;

    el.muteBtn.setAttribute('aria-pressed', String(state.userMuted));
    el.muteBtn.setAttribute('aria-label', state.userMuted ? 'Unmute sound' : 'Mute sound');
    el.soundOnIcon.hidden = state.userMuted;
    el.soundOffIcon.hidden = !state.userMuted;
  }

  function buildCategoryControls() {
    el.categoryControl.innerHTML = '';
    window.TopicBank.CATEGORIES.forEach(function (cat) {
      const btn = document.createElement('button');
      btn.className = 'segmented-btn';
      btn.type = 'button';
      btn.dataset.category = cat.id;
      btn.textContent = cat.shortLabel || cat.label;
      el.categoryControl.appendChild(btn);
    });
  }

  function renderSettingsPanel() {
    const owner = isOwner();
    const coHost = isCoHost();
    const canViewPanel = owner || coHost;
    el.settingsBtn.hidden = !canViewPanel;
    if (!canViewPanel && state.settingsOpen) {
      state.settingsOpen = false;
    }
    el.settingsPanel.hidden = !canViewPanel || !state.settingsOpen;
    el.settingsPanel.classList.toggle('is-readonly', !owner);
    el.settingsBtn.setAttribute('aria-expanded', String(canViewPanel && state.settingsOpen));
    el.settingsBtn.setAttribute('aria-label', owner ? 'Room and co-host settings' : 'Your co-host access');

    const titleEl = el.settingsPanel.querySelector('.settings-title');
    if (titleEl) {
      titleEl.textContent = owner ? 'Room Controls' : 'Your Co-host Access';
    }

    if (el.guestSpinCheckbox) {
      el.guestSpinCheckbox.checked = Boolean(state.allowGuestSpin);
      el.guestSpinCheckbox.disabled = !owner;
    }

    el.settingsPanel.querySelectorAll('.settings-checkbox').forEach(function (input) {
      const key = input.dataset.perm;
      if (COHOST_PERM_KEYS.indexOf(key) !== -1) {
        input.checked = Boolean(state.coHostPermissions[key]);
      }
      input.disabled = !owner;
    });
    const subtitle = el.settingsPanel.querySelector('.settings-subtitle');
    if (subtitle) {
      if (owner) {
        const coHostCount = state.participants.filter(function (p) {
          return p.role !== 'OWNER' && isCoHostId(p.id);
        }).length;
        subtitle.textContent = coHostCount === 0
          ? 'No co-hosts assigned yet'
          : (coHostCount === 1 ? '1 co-host active' : coHostCount + ' co-hosts active');
      } else {
        subtitle.textContent = 'Set by the room host';
      }
    }
    if (el.settingsMembersSection && el.settingsMembersList) {
      const assignable = owner
        ? state.participants.filter(function (p) {
            return (!state.me || p.id !== state.me.id) && p.role !== 'OWNER' && p.role !== 'COHOST';
          })
        : [];
      el.settingsMembersSection.hidden = !owner || !assignable.length;
      if (owner && assignable.length) {
        el.settingsMembersList.innerHTML = '';
        assignable.forEach(function (p) {
          const row = document.createElement('label');
          row.className = 'settings-row';
          row.appendChild(createMemberNameElement(p));
          const input = document.createElement('input');
          input.type = 'checkbox';
          input.className = 'member-cohost-checkbox settings-checkbox';
          input.dataset.memberId = p.id;
          input.checked = state.coHostIds.indexOf(p.id) !== -1;
          const track = document.createElement('span');
          track.className = 'switch-track';
          track.setAttribute('aria-hidden', 'true');
          row.appendChild(input);
          row.appendChild(track);
          el.settingsMembersList.appendChild(row);
        });
      }
    }
    const footerEl = el.settingsPanel.querySelector('.settings-footer');
    if (footerEl) {
      footerEl.hidden = !owner;
    }
    el.settingsEnableAllBtn.disabled = !owner || areAllCoHostPermsEnabled();
  }

  function renderControls() {
    const canTopics = hasPerm('topics');
    const canTimer = hasPerm('timer');
    el.categoryControl.classList.toggle('is-readonly', !canTopics);
    el.moodControl.classList.toggle('is-readonly', !canTopics);
    if (el.levelControl) el.levelControl.classList.toggle('is-readonly', !canTopics);
    el.timerControl.classList.toggle('is-readonly', !canTimer);

    el.categoryControl.querySelectorAll('.segmented-btn').forEach(function (btn) {
      const active = btn.dataset.category === state.category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.disabled = !canTopics;
    });

    el.moodControl.querySelectorAll('.segmented-btn').forEach(function (btn) {
      const mood = btn.dataset.mood;
      const active = mood === state.mood;
      const available = mood === 'all' || countTopicsForFilters(state.category, mood, 'all') > 0;
      btn.classList.toggle('is-active', active);
      btn.classList.toggle('is-unavailable', !available);
      btn.setAttribute('aria-pressed', String(active));
      btn.disabled = !canTopics || !available;
    });

    if (el.levelControl) {
      el.levelControl.querySelectorAll('.segmented-btn').forEach(function (btn) {
        const level = btn.dataset.level;
        const active = level === state.level;
        const available = level === 'all' || countTopicsForFilters(state.category, state.mood, level) > 0;
        btn.classList.toggle('is-active', active);
        btn.classList.toggle('is-unavailable', !available);
        btn.setAttribute('aria-pressed', String(active));
        btn.disabled = !canTopics || !available;
      });
    }

    el.timerControl.querySelectorAll('.segmented-btn').forEach(function (btn) {
      const active = Number(btn.dataset.timer) === state.timerSec;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.disabled = !canTimer;
    });

    if (el.filtersLabel) {
      const summaryParts = [];
      if (state.mood !== 'all' && window.TopicBank.MOOD_MAP && window.TopicBank.MOOD_MAP[state.mood]) {
        summaryParts.push(window.TopicBank.MOOD_MAP[state.mood]);
      }
      const levelShort = { beginner: 'Basic', intermediate: 'Mid', advanced: 'Adv' };
      if (state.level !== 'all' && levelShort[state.level]) {
        summaryParts.push(levelShort[state.level]);
      }
      el.filtersLabel.textContent = summaryParts.length ? summaryParts.join(' \u00b7 ') : 'Filters';
    }

    if (el.filtersDot) {
      const hasCustomFilter = state.mood !== 'all' || state.level !== 'all';
      el.filtersDot.hidden = !hasCustomFilter;
    }
  }

  function renderTurnIndicator() {
    if (!el.turnIndicator) return;
    const speakerId = state.activeSpeakerId;
    const isSelf = isActiveSpeaker();
    const speaker = speakerId
      ? state.participants.find(function (p) { return p.id === speakerId; }) || null
      : null;

    if (!isSelf && !speaker) {
      el.turnIndicator.hidden = true;
      el.turnIndicator.classList.remove('is-self', 'has-avatar', 'is-spinning');
      if (lastTurnRenderKey !== '') {
        el.turnIndicator.innerHTML = '';
        lastTurnRenderKey = '';
      }
      return;
    }

    const scheme = getColorScheme();
    const displayName = isSelf ? 'You' : (speaker.name || getParticipantLabel(speaker.id));
    const useEmbedded = !isSelf && isEmbedded && !speaker.name && isValidId(speaker.id);
    const key = [
      isSelf ? 'self' : speaker.id,
      state.isSpinning ? '1' : '0',
      scheme,
      useEmbedded ? 'embed' : displayName
    ].join('|');

    el.turnIndicator.hidden = false;
    el.turnIndicator.classList.toggle('is-self', isSelf);
    el.turnIndicator.classList.toggle('has-avatar', !isSelf);
    el.turnIndicator.classList.toggle('is-spinning', state.isSpinning);

    if (key === lastTurnRenderKey) return;
    lastTurnRenderKey = key;

    el.turnIndicator.innerHTML = '';

    const dot = document.createElement('span');
    dot.className = 'turn-indicator-dot';
    dot.setAttribute('aria-hidden', 'true');
    el.turnIndicator.appendChild(dot);

    const label = document.createElement('span');
    label.className = 'turn-indicator-label';
    if (isSelf) {
      label.textContent = state.isSpinning ? 'You are up next' : 'Your turn';
      el.turnIndicator.appendChild(label);
      return;
    }

    label.textContent = state.isSpinning ? 'Next' : 'Turn';
    el.turnIndicator.appendChild(label);

    const avatarWrap = document.createElement('span');
    avatarWrap.className = 'turn-indicator-avatar';
    if (isEmbedded && isValidId(speaker.id)) {
      const avatarIframe = document.createElement('iframe');
      avatarIframe.className = 'avatar-iframe';
      avatarIframe.src =
        CLIENT_URL +
        '?type=avatar&id=' + encodeURIComponent(speaker.id) +
        '&width=20px&height=20px';
      avatarIframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      avatarIframe.setAttribute('allowtransparency', 'true');
      avatarIframe.setAttribute('loading', 'lazy');
      avatarIframe.setAttribute('scrolling', 'no');
      avatarIframe.setAttribute('tabindex', '-1');
      avatarIframe.title = 'Speaker avatar';
      avatarWrap.appendChild(avatarIframe);
    } else {
      const avatarFallback = document.createElement('span');
      avatarFallback.className = 'avatar-fallback';
      avatarFallback.textContent = displayName.slice(0, 1).toUpperCase();
      avatarWrap.appendChild(avatarFallback);
    }
    el.turnIndicator.appendChild(avatarWrap);

    const nameWrap = document.createElement('span');
    nameWrap.className = 'turn-indicator-name-wrap';
    if (useEmbedded) {
      const nameColor = scheme === 'dark' ? '#f5f5f7' : '#1d1d1f';
      const nameIframe = document.createElement('iframe');
      nameIframe.className = 'turn-name-iframe';
      nameIframe.src =
        CLIENT_URL +
        '?type=name&id=' + encodeURIComponent(speaker.id) +
        '&fontFamily=' + encodeURIComponent(CLIENT_FONT) +
        '&fontSize=12.5px&fontWeight=600&lineHeight=20px&width=96px' +
        '&color=' + encodeURIComponent(nameColor) +
        '&textAlign=left&whiteSpace=nowrap&overflow=hidden&textOverflow=ellipsis';
      nameIframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      nameIframe.setAttribute('allowtransparency', 'true');
      nameIframe.setAttribute('loading', 'lazy');
      nameIframe.setAttribute('scrolling', 'no');
      nameIframe.setAttribute('tabindex', '-1');
      nameIframe.title = 'Speaker name';
      nameWrap.appendChild(nameIframe);
    } else {
      const nameSpan = document.createElement('span');
      nameSpan.className = 'turn-indicator-name';
      nameSpan.textContent = displayName;
      nameWrap.appendChild(nameSpan);
    }
    el.turnIndicator.appendChild(nameWrap);
  }

  function renderStage() {
    renderTurnIndicator();
    const showTopic = state.viewMode === 'topic' && Boolean(state.currentTopic) && !state.isSpinning;
    el.wheelView.classList.toggle('is-hidden', showTopic);
    el.topicView.classList.toggle('is-hidden', !showTopic);

    const canSpin = canSpinWheel();
    const coolingDown = isNextSpinCoolingDown();
    // Wheel state
    el.spinBtn.disabled = !canSpin || state.isSpinning || coolingDown;
    if (state.isSpinning) {
      el.spinBtnLabel.textContent = '...';
      el.wheelCaption.textContent = 'Drawing prompt...';
    } else if (coolingDown && canSpin) {
      el.spinBtnLabel.textContent = '...';
      el.wheelCaption.textContent = 'Starting spin...';
    } else if (canSpin) {
      el.spinBtnLabel.textContent = 'Spin';
      const parts = ['Tap to spin'];
      if (state.mood !== 'all' && window.TopicBank.MOOD_MAP && window.TopicBank.MOOD_MAP[state.mood]) {
        parts.push(window.TopicBank.MOOD_MAP[state.mood]);
      }
      if (state.level !== 'all' && window.TopicBank.LEVEL_MAP && window.TopicBank.LEVEL_MAP[state.level]) {
        parts.push(window.TopicBank.LEVEL_MAP[state.level]);
      }
      if (state.timerSec > 0) {
        parts.push(state.timerSec === 120 ? '2m' : state.timerSec + 's');
      }
      el.wheelCaption.textContent = parts.join(' \u00b7 ');
    } else {
      el.spinBtnLabel.textContent = 'Wait';
      el.wheelCaption.textContent = isCoHost() ? 'Spin disabled by host' : 'Waiting for host';
    }

    // Topic view state
    if (state.currentTopic) {
      const catLabel = window.TopicBank.CATEGORY_MAP[state.currentTopic.category] || 'Topic';
      const moodLabel = (window.TopicBank.MOOD_MAP && window.TopicBank.MOOD_MAP[state.currentTopic.mood]) || 'Chill';
      const levelLabel = (window.TopicBank.LEVEL_MAP && window.TopicBank.LEVEL_MAP[state.currentTopic.level]) || 'Intermediate';
      el.topicCategoryPill.textContent = catLabel;
      el.topicMoodPill.textContent = moodLabel;
      if (el.topicLevelPill) el.topicLevelPill.textContent = levelLabel;
      const rem = getRemainingCount(state.category, state.mood, state.level);
      const showRemaining = rem <= 50;
      el.topicRemaining.textContent = showRemaining ? rem + ' left' : '';
      el.topicRemaining.hidden = !showRemaining;
      if (el.topicRemainingSep) el.topicRemainingSep.hidden = !showRemaining;
      el.topicPrompt.textContent = state.currentTopic.text;
      if (el.topicStarter) {
        const starter = getSentenceStarter(state.currentTopic.text);
        el.topicStarter.textContent = starter;
        el.topicStarter.hidden = !starter;
      }
    }

    const canNext = canTriggerNextSpin() && !state.isSpinning;
    el.nextSpinBtn.hidden = !canNext;
    el.nextSpinBtn.disabled = !canNext || isNextSpinCoolingDown();
    if (el.skipTopicBtn) {
      el.skipTopicBtn.hidden = !canNext || !state.currentTopic;
      el.skipTopicBtn.disabled = !canNext || isNextSpinCoolingDown();
    }
    el.showWheelBtn.hidden = !state.currentTopic;
    if (el.showTopicBtn) {
      el.showTopicBtn.hidden = !(state.currentTopic && !state.isSpinning && !showTopic);
    }

    updateTimerDisplay();
  }

  function updateParticipantPillState(pill, participant) {
    const isSpeaking = participant.id === state.activeSpeakerId;
    const canAssign = hasPerm('speaker');
    const owner = isOwner();
    const isTargetOwner = participant.role === 'OWNER';
    const isTargetNativeCoHost = !isTargetOwner && participant.role === 'COHOST';
    const isTargetCoHost = !isTargetOwner && isCoHostId(participant.id);

    pill.classList.toggle('is-speaking', isSpeaking);
    pill.classList.toggle('is-clickable', canAssign);

    const selectBtn = pill.querySelector('.participant-select-btn');
    if (selectBtn) {
      selectBtn.disabled = !canAssign;
      selectBtn.setAttribute('aria-pressed', String(isSpeaking));
      const baseLabel = getParticipantLabel(participant.id);
      if (isEmbedded) {
        selectBtn.setAttribute('aria-label', isSpeaking ? baseLabel + ' (active speaker)' : baseLabel);
      } else {
        selectBtn.removeAttribute('aria-label');
      }
    }

    if (!isEmbedded) {
      const label = getParticipantLabel(participant.id);
      const avatarFallback = pill.querySelector('.avatar-fallback');
      if (avatarFallback) avatarFallback.textContent = label.slice(0, 1).toUpperCase();
      const nameFallback = pill.querySelector('.name-fallback');
      if (nameFallback) nameFallback.textContent = label;
    }

    let toggleBtn = pill.querySelector('.cohost-toggle-btn');
    let badgeTag = pill.querySelector('.cohost-tag');

    if (owner && !isTargetOwner && !isTargetNativeCoHost && (!state.me || participant.id !== state.me.id)) {
      if (badgeTag) badgeTag.remove();
      if (!toggleBtn) {
        toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'cohost-toggle-btn';
        toggleBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          toggleCoHost(participant.id);
        });
        pill.appendChild(toggleBtn);
      }
      toggleBtn.classList.toggle('is-active', isTargetCoHost);
      toggleBtn.setAttribute('aria-pressed', String(isTargetCoHost));
      toggleBtn.textContent = isTargetCoHost ? 'Co-host' : '+ Co-host';
    } else {
      if (toggleBtn) toggleBtn.remove();
      if (isTargetCoHost) {
        if (!badgeTag) {
          badgeTag = document.createElement('span');
          badgeTag.className = 'cohost-tag';
          badgeTag.textContent = 'Co-host';
          pill.appendChild(badgeTag);
        }
      } else if (badgeTag) {
        badgeTag.remove();
      }
    }
    pill.classList.toggle('has-cohost-control', Boolean(pill.querySelector('.cohost-toggle-btn, .cohost-tag')));
  }

  function createParticipantPill(participant) {
    const pill = document.createElement('div');
    pill.className = 'participant-pill';
    pill.dataset.participantId = participant.id;

    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = 'participant-select-btn';

    const avatarWrap = document.createElement('span');
    avatarWrap.className = 'avatar-frame-wrap';

    const nameWrap = document.createElement('span');
    nameWrap.className = 'name-frame-wrap';

    if (isEmbedded) {
      const isDark = getColorScheme() === 'dark';
      const nameColor = isDark ? '#f5f5f7' : '#1d1d1f';

      const avatarIframe = document.createElement('iframe');
      avatarIframe.className = 'avatar-iframe';
      avatarIframe.src =
        CLIENT_URL +
        '?type=avatar&id=' + encodeURIComponent(participant.id) +
        '&width=24px&height=24px';
      avatarIframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      avatarIframe.setAttribute('allowtransparency', 'true');
      avatarIframe.setAttribute('loading', 'lazy');
      avatarIframe.setAttribute('scrolling', 'no');
      avatarIframe.setAttribute('tabindex', '-1');
      avatarIframe.title = 'Participant avatar';
      avatarWrap.appendChild(avatarIframe);

      const nameIframe = document.createElement('iframe');
      nameIframe.className = 'name-iframe';
      nameIframe.src =
        CLIENT_URL +
        '?type=name&id=' + encodeURIComponent(participant.id) +
        '&fontFamily=' + encodeURIComponent(CLIENT_FONT) +
        '&fontSize=12.5px&fontWeight=500&lineHeight=20px&width=92px' +
        '&color=' + encodeURIComponent(nameColor) +
        '&whiteSpace=nowrap&overflow=hidden&textOverflow=ellipsis';
      nameIframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      nameIframe.setAttribute('allowtransparency', 'true');
      nameIframe.setAttribute('loading', 'lazy');
      nameIframe.setAttribute('scrolling', 'no');
      nameIframe.setAttribute('tabindex', '-1');
      nameIframe.title = 'Participant name';
      nameWrap.appendChild(nameIframe);
    } else {
      const label = getParticipantLabel(participant.id);
      const avatarFallback = document.createElement('span');
      avatarFallback.className = 'avatar-fallback';
      avatarFallback.textContent = label.slice(0, 1).toUpperCase();
      avatarWrap.appendChild(avatarFallback);

      const nameFallback = document.createElement('span');
      nameFallback.className = 'name-fallback';
      nameFallback.textContent = label;
      nameWrap.appendChild(nameFallback);
    }

    const dot = document.createElement('span');
    dot.className = 'speaker-dot';
    dot.setAttribute('aria-hidden', 'true');

    selectBtn.appendChild(avatarWrap);
    selectBtn.appendChild(nameWrap);
    selectBtn.appendChild(dot);

    selectBtn.addEventListener('click', function () {
      if (!hasPerm('speaker') || state.isSpinning) return;
      const nextId = state.activeSpeakerId === participant.id ? null : participant.id;
      if (isOwner()) {
        applyAssignSpeaker(nextId);
      } else {
        const primaryOwnerId = getPrimaryOwnerId();
        if (!primaryOwnerId) return;
        applyAssignSpeaker(nextId, { broadcast: false });
        sendRoomMessage('TCP', {
          type: 'REQUEST_ASSIGN_SPEAKER',
          activeSpeakerId: nextId
        }, [primaryOwnerId]);
      }
    });

    pill.appendChild(selectBtn);
    updateParticipantPillState(pill, participant);

    return pill;
  }

  function syncParticipantsScrollFade() {
    if (!el.participantsStrip) return;
    const isScrollable = el.participantsStrip.scrollWidth > el.participantsStrip.clientWidth + 1;
    el.participantsStrip.classList.toggle('is-scrollable', isScrollable);
  }

  function renderParticipants() {
    el.participantsSection.hidden = !state.participantsVisible;
    el.participantsToggleBtn.setAttribute('aria-pressed', String(state.participantsVisible));
    el.participantsToggleBtn.setAttribute(
      'aria-label',
      state.participantsVisible ? 'Hide participants' : 'Show participants'
    );
    if (!state.participantsVisible) return;

    const currentScheme = getColorScheme();
    if (!state.participants.length) {
      if (!el.participantsStrip.querySelector('.section-hint')) {
        el.participantsStrip.innerHTML = '';
        const empty = document.createElement('span');
        empty.className = 'section-hint';
        empty.textContent = 'Connecting to room...';
        el.participantsStrip.appendChild(empty);
      }
      lastRenderedColorScheme = currentScheme;
    } else {
      const emptyPlaceholder = el.participantsStrip.querySelector('.section-hint');
      if (emptyPlaceholder) {
        emptyPlaceholder.remove();
      }
      if (lastRenderedColorScheme && lastRenderedColorScheme !== currentScheme && isEmbedded) {
        el.participantsStrip.innerHTML = '';
      }
      lastRenderedColorScheme = currentScheme;

      const existing = new Map();
      Array.prototype.slice.call(el.participantsStrip.children).forEach(function (node) {
        const id = node.dataset && node.dataset.participantId;
        if (id) existing.set(id, node);
      });

      const activeIds = new Set(state.participants.map(function (p) { return p.id; }));
      existing.forEach(function (node, id) {
        if (!activeIds.has(id)) {
          node.remove();
          existing.delete(id);
        }
      });

      state.participants.forEach(function (p, idx) {
        let pill = existing.get(p.id);
        if (pill) {
          updateParticipantPillState(pill, p);
        } else {
          pill = createParticipantPill(p);
          existing.set(p.id, pill);
        }
        const currentAtIdx = el.participantsStrip.children[idx] || null;
        if (currentAtIdx !== pill) {
          el.participantsStrip.insertBefore(pill, currentAtIdx);
        }
      });
    }

    if (el.turnActions) {
      const showTurnActions = hasPerm('speaker') && state.participants.length > 1;
      el.turnActions.hidden = !showTurnActions;
      if (el.skipSpeakerBtn) el.skipSpeakerBtn.disabled = !showTurnActions || state.isSpinning;
      if (el.randomSpeakerBtn) el.randomSpeakerBtn.disabled = !showTurnActions || state.isSpinning;
    }

    el.participantsHint.textContent = '';
    el.participantsHint.hidden = true;
    syncParticipantsScrollFade();
  }

  function renderMinimizedBar() {
    if (state.isSpinning) {
      el.minTopicText.textContent = 'Spinning for next prompt...';
    } else {
      el.minTopicText.textContent = state.currentTopic
        ? state.currentTopic.text
        : 'Topic Roulette: Ready to spin';
    }
    const canNext = canTriggerNextSpin() && !state.isSpinning;
    if (el.minTurnPill) {
      const myTurn = isActiveSpeaker();
      el.minTurnPill.hidden = !myTurn;
      if (myTurn) {
        el.minTurnPill.textContent = state.isSpinning ? 'Up next' : 'Your turn';
      }
    }
    el.minNextBtn.hidden = !canNext;
    el.minNextBtn.disabled = !canNext || isNextSpinCoolingDown();
    updateTimerDisplay();
  }

  function renderAll() {
    document.body.dataset.displayMode = state.displayMode;
    renderRoleAndMute();
    renderSettingsPanel();
    renderControls();
    renderStage();
    renderParticipants();
    renderMinimizedBar();
  }

  // Reactions
  function renderActivityLine() {
    if (!lastActivity) return;
    el.activityLine.textContent = '';
    el.activityLine.appendChild(createInlineNameElement(lastActivity.senderId, true, lastActivity.isSelf));
    el.activityLine.appendChild(document.createTextNode(': ' + lastActivity.label));
  }

  function showReactionToast(senderId, label, isSelf) {
    lastActivity = { senderId: senderId, label: label, isSelf: Boolean(isSelf) };
    renderActivityLine();

    const toast = document.createElement('div');
    toast.className = 'reaction-toast';
    toast.appendChild(createInlineNameElement(senderId, false, isSelf));
    toast.appendChild(document.createTextNode(': ' + label));
    el.reactionToastList.appendChild(toast);

    while (el.reactionToastList.children.length > 3) {
      el.reactionToastList.removeChild(el.reactionToastList.firstChild);
    }

    setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 2650);
  }

  // Handle Next Spin (Host, Co-Host with spin permission, or Active Speaker)
  function triggerNextSpin() {
    if (state.isSpinning) return;
    if (isOwner()) {
      hostTriggerSpin(true);
    } else if (hasPerm('spin') || state.allowGuestSpin || isActiveSpeaker()) {
      if (Date.now() - lastLocalNextSpinAt < NEXT_SPIN_COOLDOWN_MS) return;
      const primaryOwnerId = getPrimaryOwnerId();
      if (!primaryOwnerId) return;
      startLocalSpinCooldown();
      sendRoomMessage('TCP', { type: 'REQUEST_NEXT_SPIN' }, [primaryOwnerId]);
    }
  }

  function processRoomMessage(senderId, data) {
    if (!isValidId(senderId) || !isParticipantInRoom(senderId) || !data || typeof data !== 'object') return;

    if (data.type === 'REACTION' && ALLOWED_REACTIONS.has(data.label)) {
      const now = Date.now();
      const lastAt = lastReactionBySender.get(senderId) || 0;
      if (now - lastAt < REACTION_COOLDOWN_MS) return;
      lastReactionBySender.set(senderId, now);
      showReactionToast(senderId, data.label);
      return;
    }

    if (data.type === 'REQUEST_SYNC') {
      if (isOwner()) {
        broadcastFullSync([senderId]);
      }
      return;
    }

    if (data.type === 'REQUEST_NEXT_SPIN') {
      const now = Date.now();
      const allowed = canCoHostIdUse(senderId, 'spin') || Boolean(state.allowGuestSpin) || senderId === state.activeSpeakerId;
      if (isOwner() && allowed && !state.isSpinning && now - lastSpinRequestAt >= NEXT_SPIN_COOLDOWN_MS) {
        lastSpinRequestAt = now;
        hostTriggerSpin(true);
      }
      return;
    }

    if (data.type === 'REQUEST_SKIP_TOPIC') {
      const now = Date.now();
      const allowed = canCoHostIdUse(senderId, 'spin') || Boolean(state.allowGuestSpin) || senderId === state.activeSpeakerId;
      if (isOwner() && allowed && !state.isSpinning && now - lastSpinRequestAt >= NEXT_SPIN_COOLDOWN_MS) {
        lastSpinRequestAt = now;
        hostSkipTopic();
      }
      return;
    }

    if (data.type === 'REQUEST_SPIN') {
      const now = Date.now();
      const allowed = canCoHostIdUse(senderId, 'spin') || Boolean(state.allowGuestSpin);
      if (isOwner() && allowed && !state.isSpinning && now - lastSpinRequestAt >= NEXT_SPIN_COOLDOWN_MS) {
        lastSpinRequestAt = now;
        hostTriggerSpin(Boolean(data.advanceSpeaker));
      }
      return;
    }

    if (data.type === 'REQUEST_SET_VIEW_MODE' && (data.viewMode === 'wheel' || data.viewMode === 'topic')) {
      const allowed = canCoHostIdUse(senderId, 'view') || Boolean(state.allowGuestSpin);
      if (isOwner() && allowed) {
        if (state.isSpinning) cancelSpinAnimation();
        state.viewMode = data.viewMode === 'topic' && state.currentTopic ? 'topic' : 'wheel';
        renderStage();
        renderParticipants();
        renderMinimizedBar();
        sendRoomMessage('TCP', { type: 'SET_VIEW_MODE', viewMode: state.viewMode });
      }
      return;
    }

    // Delegated Co-Host requests (validated against host settings and re-broadcast by OWNER)
    if (isOwner() && isCoHostId(senderId)) {
      if (data.type === 'REQUEST_SET_CATEGORY' && canCoHostIdUse(senderId, 'topics') && ALLOWED_CATEGORIES.has(data.category)) {
        applyCategoryChange(data.category);
        return;
      }
      if (data.type === 'REQUEST_SET_MOOD' && canCoHostIdUse(senderId, 'topics') && ALLOWED_MOODS.has(data.mood)) {
        applyMoodChange(data.mood);
        return;
      }
      if (data.type === 'REQUEST_SET_LEVEL' && canCoHostIdUse(senderId, 'topics') && ALLOWED_LEVELS.has(data.level)) {
        applyLevelChange(data.level);
        return;
      }
      if (data.type === 'REQUEST_SET_TIMER' && canCoHostIdUse(senderId, 'timer') && ALLOWED_TIMERS.has(data.timerSec)) {
        applyTimerChange(data.timerSec);
        return;
      }
      if (data.type === 'REQUEST_ASSIGN_SPEAKER' && canCoHostIdUse(senderId, 'speaker')) {
        const reqSpeakerId = data.activeSpeakerId === null ? null : normalizeId(data.activeSpeakerId);
        if (data.activeSpeakerId === null || (reqSpeakerId && isParticipantInRoom(reqSpeakerId))) {
          applyAssignSpeaker(reqSpeakerId);
        }
        return;
      }
    }

    // Host-authoritative state updates
    const hasExplicitOwner = state.participants.some(function (p) { return p.role === 'OWNER'; });
    const allowOwnerDiscovery = !isOwner() && !hasExplicitOwner && !state.knownOwnerId && data.type === 'SYNC_STATE';
    const isHostSender = isOwnerId(senderId) || allowOwnerDiscovery;
    if (!isHostSender) return;
    if (allowOwnerDiscovery) {
      state.knownOwnerId = senderId;
    }

    if (data.type === 'SPIN_START') {
      applySpinStart(data);
    } else if (data.type === 'SYNC_STATE') {
      const prevTopicId = state.currentTopic ? state.currentTopic.id : null;
      const prevViewMode = state.viewMode;
      cancelSpinAnimation();
      clearNextSpinCooldown();
      if (ALLOWED_CATEGORIES.has(data.category)) state.category = data.category;
      if (ALLOWED_MOODS.has(data.mood)) state.mood = data.mood;
      if (ALLOWED_LEVELS.has(data.level)) state.level = data.level;
      if (ALLOWED_TIMERS.has(data.timerSec)) state.timerSec = data.timerSec;
      state.currentTopic = resolveTopic(data.currentTopic);
      const syncSpeakerId = normalizeId(data.activeSpeakerId);
      state.activeSpeakerId = syncSpeakerId && isParticipantInRoom(syncSpeakerId) ? syncSpeakerId : null;
      state.hasSyncedFromHost = true;
      state.coHostIds = sanitizeCoHostIds(data.coHostIds, { pruneAbsent: false });
      if (data.coHostPermissions) {
        state.coHostPermissions = sanitizeCoHostPermissions(data.coHostPermissions);
      }
      if (typeof data.allowGuestSpin === 'boolean') {
        state.allowGuestSpin = data.allowGuestSpin;
      }
      state.timerEndsAt = state.timerSec > 0 ? resolveTimerEndsAt(data, SPIN_DURATION_MS) : null;
      state.timerEndedChimePlayed = !state.timerEndsAt || state.timerEndsAt <= Date.now();
      if (data.usedTopicIds) state.usedTopicIds = sanitizeUsedTopicIds(data.usedTopicIds);
      if (typeof data.wheelAngle === 'number' && Number.isFinite(data.wheelAngle)) {
        state.wheelAngle = ((data.wheelAngle % 360) + 360) % 360;
        el.wheelSvg.style.transform = 'rotate(' + state.wheelAngle.toFixed(2) + 'deg)';
      }
      const nextTopicId = state.currentTopic ? state.currentTopic.id : null;
      const keepLocalView = Boolean(data.soft && prevTopicId && prevTopicId === nextTopicId && prevViewMode === 'wheel');
      if (!keepLocalView) {
        state.viewMode = data.viewMode === 'topic' && state.currentTopic ? 'topic' : 'wheel';
      }
      renderAll();
    } else if (data.type === 'SET_CATEGORY' && ALLOWED_CATEGORIES.has(data.category)) {
      state.category = data.category;
      if (state.mood !== 'all' && countTopicsForFilters(state.category, state.mood, 'all') === 0) {
        state.mood = 'all';
      }
      if (state.level !== 'all' && countTopicsForFilters(state.category, state.mood, state.level) === 0) {
        state.level = 'all';
      }
      renderControls();
      scrollActiveCategoryIntoView();
      renderStage();
    } else if (data.type === 'SET_MOOD' && ALLOWED_MOODS.has(data.mood)) {
      state.mood = data.mood === 'all' || countTopicsForFilters(state.category, data.mood, 'all') > 0
        ? data.mood
        : 'all';
      if (state.level !== 'all' && countTopicsForFilters(state.category, state.mood, state.level) === 0) {
        state.level = 'all';
      }
      renderControls();
      renderStage();
    } else if (data.type === 'SET_LEVEL' && ALLOWED_LEVELS.has(data.level)) {
      state.level = data.level === 'all' || countTopicsForFilters(state.category, state.mood, data.level) > 0
        ? data.level
        : 'all';
      renderControls();
      renderStage();
    } else if (data.type === 'SET_TIMER' && ALLOWED_TIMERS.has(data.timerSec)) {
      state.timerSec = data.timerSec;
      if (state.timerSec === 0) {
        state.timerEndsAt = null;
        state.timerEndedChimePlayed = false;
      } else if (state.currentTopic) {
        const nextEnd = resolveTimerEndsAt(data, 0);
        state.timerEndsAt = nextEnd !== null ? nextEnd : Date.now() + state.timerSec * 1000;
        state.timerEndedChimePlayed = state.timerEndsAt <= Date.now();
      }
      renderControls();
      renderStage();
    } else if (data.type === 'SET_VIEW_MODE' && (data.viewMode === 'wheel' || data.viewMode === 'topic')) {
      if (!state.isSpinning) {
        state.viewMode = data.viewMode === 'topic' && state.currentTopic ? 'topic' : 'wheel';
        renderStage();
        renderMinimizedBar();
      }
    } else if (data.type === 'ASSIGN_SPEAKER') {
      const assignedId = normalizeId(data.activeSpeakerId);
      state.activeSpeakerId = assignedId && isParticipantInRoom(assignedId) ? assignedId : null;
      renderParticipants();
      renderStage();
      renderMinimizedBar();
    } else if (data.type === 'SET_COHOSTS') {
      const wasCoHost = isCoHost();
      state.coHostIds = sanitizeCoHostIds(data.coHostIds, { pruneAbsent: false });
      if (data.coHostPermissions) {
        state.coHostPermissions = sanitizeCoHostPermissions(data.coHostPermissions);
      }
      if (typeof data.allowGuestSpin === 'boolean') {
        state.allowGuestSpin = data.allowGuestSpin;
      }
      const nowCoHost = isCoHost();
      renderAll();
      if (!wasCoHost && nowCoHost) {
        showStatusToast('You are now a co-host — open the gear icon to view your access');
      } else if (wasCoHost && !nowCoHost) {
        showStatusToast('Co-host access removed');
      }
    } else if (data.type === 'SET_COHOST_PERMISSIONS') {
      const prevPerms = state.coHostPermissions;
      const nextPerms = sanitizeCoHostPermissions(data.coHostPermissions);
      state.coHostPermissions = nextPerms;
      renderAll();
      if (isCoHost()) {
        const changedKeys = COHOST_PERM_KEYS.filter(function (key) {
          return Boolean(prevPerms[key]) !== Boolean(nextPerms[key]);
        });
        if (changedKeys.length === 1) {
          const key = changedKeys[0];
          const label = COHOST_PERM_LABELS[key] || key;
          showStatusToast(label + (nextPerms[key] ? ' enabled' : ' disabled'));
        } else if (changedKeys.length > 1) {
          showStatusToast('Host updated your co-host access');
        }
      }
    } else if (data.type === 'SET_GUEST_SPIN' && typeof data.allowGuestSpin === 'boolean') {
      const prev = state.allowGuestSpin;
      state.allowGuestSpin = data.allowGuestSpin;
      renderAll();
      if (!isOwner() && !isCoHost() && prev !== state.allowGuestSpin) {
        showStatusToast(state.allowGuestSpin ? 'Host allowed everyone to spin' : 'Only host & co-hosts can spin');
      }
    }
  }

  // Free4Talk postMessage Listener (registered BEFORE sending READY)
  function onParentMessage(event) {
    if (event.source !== window.parent || event.origin !== PARENT_ORIGIN) {
      return;
    }

    const msg = event.data;
    if (!msg || typeof msg !== 'object') return;

    const cmd = msg.cmd;
    const payload = msg.data !== undefined ? msg.data : msg;

    switch (cmd) {
      case 'ME': {
        const myId = payload && normalizeId(payload.id);
        if (myId) {
          const wasOwner = isOwner();
          const nextRole = normalizeRole(payload.role, payload);
          const ownerHint = payload.ownerId !== undefined ? normalizeId(payload.ownerId) : null;
          if (ownerHint && ownerHint !== myId) {
            state.knownOwnerId = ownerHint;
          }
          state.me = {
            id: myId,
            role: nextRole
          };
          const selfEntry = state.participants.find(function (p) { return p.id === myId; });
          if (selfEntry) {
            selfEntry.role = nextRole;
          } else {
            state.participants = ensureSelfInParticipants(state.participants);
          }
          flushPendingMessages();
          renderAll();
          if (!wasOwner && nextRole === 'OWNER' && getOtherParticipantIds().length > 0) {
            broadcastFullSync();
          } else if (nextRole !== 'OWNER' && !state.hasSyncedFromHost) {
            const ownerId = getPrimaryOwnerId();
            if (ownerId) {
              sendRoomMessage('TCP', { type: 'REQUEST_SYNC' }, [ownerId]);
            }
          }
        }
        break;
      }

      case 'PARTICIPANT_LIST': {
        const rawList = Array.isArray(payload)
          ? payload
          : (payload && Array.isArray(payload.participants) ? payload.participants : null);
        if (rawList) {
          if (payload && !Array.isArray(payload) && payload.ownerId !== undefined) {
            const listOwnerId = normalizeId(payload.ownerId);
            if (listOwnerId) state.knownOwnerId = listOwnerId;
          }
          const prevIds = new Set(state.participants.map(function (p) { return p.id; }));
          const seen = new Set();
          const nextList = [];
          const otherExplicitOwner = rawList.some(function (p) {
            if (!p || typeof p !== 'object') return false;
            const pid = normalizeId(p.id);
            return Boolean(pid && (!state.me || pid !== state.me.id) && normalizeRole(p.role, p) === 'OWNER');
          });
          rawList.slice(0, MAX_PARTICIPANTS).forEach(function (p) {
            if (!p || typeof p !== 'object') return;
            const pid = normalizeId(p.id);
            if (!pid || seen.has(pid)) return;
            seen.add(pid);
            let role = normalizeRole(p.role, p);
            if (role === 'GUEST' && state.me && state.me.id === pid && state.me.role !== 'GUEST' && !otherExplicitOwner) {
              role = state.me.role;
            }
            if (role === 'OWNER') {
              state.knownOwnerId = pid;
            }
            const entry = {
              id: pid,
              role: role
            };
            if (typeof p.name === 'string' && p.name.trim()) {
              entry.name = p.name.trim().slice(0, MAX_ID_LEN);
            }
            nextList.push(entry);
          });
          state.participants = ensureSelfInParticipants(nextList);
          if (state.knownOwnerId && !seen.has(state.knownOwnerId) && (!state.me || state.knownOwnerId !== state.me.id)) {
            state.knownOwnerId = null;
          }
          if (state.me && state.me.id) {
            const selfEntry = state.participants.find(function (p) { return p.id === state.me.id; });
            if (selfEntry) {
              if (selfEntry.role !== 'GUEST' && state.me.role === 'GUEST') {
                state.me.role = selfEntry.role;
              } else if (selfEntry.role === 'GUEST' && otherExplicitOwner && state.me.role === 'OWNER') {
                state.me.role = 'GUEST';
              }
            }
          }
          lastReactionBySender.forEach(function (_, senderId) {
            if (!isParticipantInRoom(senderId)) {
              lastReactionBySender.delete(senderId);
            }
          });
          if (state.activeSpeakerId && !isParticipantInRoom(state.activeSpeakerId)) {
            state.activeSpeakerId = null;
          }
          const prevCoHostKey = state.coHostIds.join('|');
          state.coHostIds = sanitizeCoHostIds(state.coHostIds, { pruneAbsent: isOwner() });
          const coHostsChanged = state.coHostIds.join('|') !== prevCoHostKey;
          renderAll();
          if (coHostsChanged && isOwner()) {
            sendRoomMessage('TCP', {
              type: 'SET_COHOSTS',
              coHostIds: state.coHostIds,
              coHostPermissions: state.coHostPermissions
            });
          }

          flushPendingMessages();

          if (isOwner()) {
            const newIds = state.participants
              .filter(function (p) { return p.id !== state.me.id && !prevIds.has(p.id); })
              .map(function (p) { return p.id; });
            if (newIds.length) {
              broadcastFullSync(newIds);
            }
          } else if (!state.hasSyncedFromHost) {
            const ownerId = getPrimaryOwnerId();
            if (ownerId) {
              sendRoomMessage('TCP', { type: 'REQUEST_SYNC' }, [ownerId]);
            }
          }
        }
        break;
      }

      case 'DISPLAY_MODE': {
        const rawMode = typeof payload === 'string'
          ? payload
          : (payload && typeof payload.mode === 'string' ? payload.mode : '');
        const mode = rawMode.trim().toUpperCase();
        if (mode === 'NORMAL' || mode === 'MINIMIZED') {
          state.displayMode = mode;
          audio.setMinimizedMuted(mode === 'MINIMIZED');
          renderAll();
        }
        break;
      }

      case 'READY': {
        if (isOwner()) {
          const readyFrom = normalizeId(msg.from);
          if (readyFrom && readyFrom !== state.me.id) {
            broadcastFullSync([readyFrom]);
          } else {
            broadcastFullSync(undefined, true);
          }
        }
        break;
      }

      case 'MESSAGE': {
        const senderId = normalizeId(msg.from); // Trusted sender ID from Free4Talk host
        let data = msg.data;
        if (typeof data === 'string') {
          try {
            data = JSON.parse(data);
          } catch (_) {
            return;
          }
        }
        if (!senderId || !data || typeof data !== 'object') return;
        if (!state.participants.length || !isParticipantInRoom(senderId)) {
          if (data.type !== 'REACTION' && pendingMessages.length < MAX_PENDING_MESSAGES) {
            pendingMessages.push({ from: senderId, data: data });
          }
          return;
        }
        processRoomMessage(senderId, data);
        break;
      }

      default:
        break;
    }
  }

  // UI Event Bindings
  el.participantsToggleBtn.addEventListener('click', function () {
    state.participantsVisible = !state.participantsVisible;
    saveParticipantsVisible(state.participantsVisible);
    renderParticipants();
  });

  if (el.filtersBtn) {
    el.filtersBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setFiltersOpen(!state.filtersOpen);
    });
  }

  el.settingsBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    setSettingsOpen(!state.settingsOpen);
  });

  el.settingsPanel.addEventListener('change', function (e) {
    const input = e.target;
    if (!input || !input.classList || !input.classList.contains('settings-checkbox')) return;
    if (!isOwner()) return;
    if (input.classList.contains('guest-spin-checkbox')) {
      updateGuestSpin(Boolean(input.checked));
      return;
    }
    if (input.classList.contains('member-cohost-checkbox')) {
      const memberId = normalizeId(input.dataset.memberId);
      if (memberId) toggleCoHost(memberId);
      return;
    }
    const key = input.dataset.perm;
    if (COHOST_PERM_KEYS.indexOf(key) === -1) return;
    const next = sanitizeCoHostPermissions(state.coHostPermissions);
    next[key] = Boolean(input.checked);
    updateCoHostPermissions(next);
  });

  el.settingsEnableAllBtn.addEventListener('click', function () {
    updateCoHostPermissions(createDefaultCoHostPermissions());
  });

  document.addEventListener('click', function (e) {
    if (state.settingsOpen && !el.settingsPanel.contains(e.target) && !el.settingsBtn.contains(e.target)) {
      setSettingsOpen(false);
    }
    if (state.filtersOpen && el.filtersPanel && !el.filtersPanel.contains(e.target) && !el.filtersBtn.contains(e.target)) {
      setFiltersOpen(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (state.settingsOpen) {
        setSettingsOpen(false);
        el.settingsBtn.focus();
      } else if (state.filtersOpen) {
        setFiltersOpen(false);
        el.filtersBtn.focus();
      }
    }
  });

  el.themeBtn.addEventListener('click', function () {
    const next = getColorScheme() === 'dark' ? 'light' : 'dark';
    themeOverride = next;
    saveThemePreference(next);
    applyTheme();
    renderTurnIndicator();
    renderParticipants();
    renderActivityLine();
  });

  el.muteBtn.addEventListener('click', function () {
    state.userMuted = !state.userMuted;
    audio.syncUserMute();
    renderRoleAndMute();
  });

  el.categoryControl.addEventListener('click', function (e) {
    if (!e.target || typeof e.target.closest !== 'function') return;
    const btn = e.target.closest('.segmented-btn');
    if (!btn || !hasPerm('topics') || state.isSpinning) return;
    const cat = btn.dataset.category;
    if (!ALLOWED_CATEGORIES.has(cat) || cat === state.category) return;
    if (isOwner()) {
      applyCategoryChange(cat);
    } else {
      const primaryOwnerId = getPrimaryOwnerId();
      if (!primaryOwnerId) return;
      applyCategoryChange(cat, { broadcast: false });
      sendRoomMessage('TCP', { type: 'REQUEST_SET_CATEGORY', category: cat }, [primaryOwnerId]);
    }
  });

  el.moodControl.addEventListener('click', function (e) {
    if (!e.target || typeof e.target.closest !== 'function') return;
    const btn = e.target.closest('.segmented-btn');
    if (!btn || !hasPerm('topics') || state.isSpinning) return;
    const mood = btn.dataset.mood;
    if (!ALLOWED_MOODS.has(mood) || mood === state.mood) return;
    if (mood !== 'all' && countTopicsForFilters(state.category, mood, 'all') === 0) return;
    if (isOwner()) {
      applyMoodChange(mood);
    } else {
      const primaryOwnerId = getPrimaryOwnerId();
      if (!primaryOwnerId) return;
      applyMoodChange(mood, { broadcast: false });
      sendRoomMessage('TCP', { type: 'REQUEST_SET_MOOD', mood: mood }, [primaryOwnerId]);
    }
  });

  if (el.levelControl) {
    el.levelControl.addEventListener('click', function (e) {
      if (!e.target || typeof e.target.closest !== 'function') return;
      const btn = e.target.closest('.segmented-btn');
      if (!btn || !hasPerm('topics') || state.isSpinning) return;
      const level = btn.dataset.level;
      if (!ALLOWED_LEVELS.has(level) || level === state.level) return;
      if (level !== 'all' && countTopicsForFilters(state.category, state.mood, level) === 0) return;
      if (isOwner()) {
        applyLevelChange(level);
      } else {
        const primaryOwnerId = getPrimaryOwnerId();
        if (!primaryOwnerId) return;
        applyLevelChange(level, { broadcast: false });
        sendRoomMessage('TCP', { type: 'REQUEST_SET_LEVEL', level: level }, [primaryOwnerId]);
      }
    });
  }

  function assignTurnByOwnerOrCoHost(nextSpeakerId) {
    if (!hasPerm('speaker') || state.isSpinning || !nextSpeakerId) return;
    if (isOwner()) {
      applyAssignSpeaker(nextSpeakerId);
    } else {
      const primaryOwnerId = getPrimaryOwnerId();
      if (!primaryOwnerId) return;
      applyAssignSpeaker(nextSpeakerId, { broadcast: false });
      sendRoomMessage('TCP', {
        type: 'REQUEST_ASSIGN_SPEAKER',
        activeSpeakerId: nextSpeakerId
      }, [primaryOwnerId]);
    }
  }

  if (el.skipSpeakerBtn) {
    el.skipSpeakerBtn.addEventListener('click', function () {
      if (state.participants.length < 2) return;
      assignTurnByOwnerOrCoHost(pickNextSpeakerId());
    });
  }

  if (el.randomSpeakerBtn) {
    el.randomSpeakerBtn.addEventListener('click', function () {
      if (state.participants.length < 2) return;
      assignTurnByOwnerOrCoHost(pickRandomSpeakerId());
    });
  }

  el.timerControl.addEventListener('click', function (e) {
    if (!e.target || typeof e.target.closest !== 'function') return;
    const btn = e.target.closest('.segmented-btn');
    if (!btn || !hasPerm('timer') || state.isSpinning) return;
    const sec = Number(btn.dataset.timer);
    if (!ALLOWED_TIMERS.has(sec) || sec === state.timerSec) return;
    if (isOwner()) {
      applyTimerChange(sec);
    } else {
      const primaryOwnerId = getPrimaryOwnerId();
      if (!primaryOwnerId) return;
      applyTimerChange(sec, { broadcast: false });
      sendRoomMessage('TCP', { type: 'REQUEST_SET_TIMER', timerSec: sec }, [primaryOwnerId]);
    }
  });

  el.spinBtn.addEventListener('click', function () {
    if (!canSpinWheel() || state.isSpinning) return;
    const shouldAdvance = Boolean(state.currentTopic || !state.activeSpeakerId);
    if (isOwner()) {
      hostTriggerSpin(shouldAdvance);
    } else {
      if (Date.now() - lastLocalNextSpinAt < NEXT_SPIN_COOLDOWN_MS) return;
      const primaryOwnerId = getPrimaryOwnerId();
      if (!primaryOwnerId) return;
      startLocalSpinCooldown();
      sendRoomMessage('TCP', { type: 'REQUEST_SPIN', advanceSpeaker: shouldAdvance }, [primaryOwnerId]);
    }
  });

  el.nextSpinBtn.addEventListener('click', triggerNextSpin);
  if (el.skipTopicBtn) {
    el.skipTopicBtn.addEventListener('click', triggerSkipTopic);
  }
  el.minNextBtn.addEventListener('click', triggerNextSpin);

  if (el.showTopicBtn) {
    el.showTopicBtn.addEventListener('click', function () {
      if (state.isSpinning || !state.currentTopic) return;
      state.viewMode = 'topic';
      renderStage();
      renderMinimizedBar();
      if (isOwner()) {
        sendRoomMessage('TCP', { type: 'SET_VIEW_MODE', viewMode: 'topic' });
      } else if (canControlRoomView()) {
        const primaryOwnerId = getPrimaryOwnerId();
        if (primaryOwnerId) {
          sendRoomMessage('TCP', { type: 'REQUEST_SET_VIEW_MODE', viewMode: 'topic' }, [primaryOwnerId]);
        }
      }
    });
  }

  el.showWheelBtn.addEventListener('click', function () {
    if (state.isSpinning) return;
    state.viewMode = 'wheel';
    renderStage();
    renderMinimizedBar();
    if (isOwner()) {
      sendRoomMessage('TCP', { type: 'SET_VIEW_MODE', viewMode: 'wheel' });
    } else if (canControlRoomView()) {
      const primaryOwnerId = getPrimaryOwnerId();
      if (primaryOwnerId) {
        sendRoomMessage('TCP', { type: 'REQUEST_SET_VIEW_MODE', viewMode: 'wheel' }, [primaryOwnerId]);
      }
    }
  });

  el.reactionsBar.addEventListener('click', function (e) {
    if (!e.target || typeof e.target.closest !== 'function') return;
    const btn = e.target.closest('.reaction-btn');
    if (!btn) return;
    const label = btn.dataset.reaction;
    if (!ALLOWED_REACTIONS.has(label)) return;
    const now = Date.now();
    if (now - lastLocalReactionAt < REACTION_COOLDOWN_MS) return;
    lastLocalReactionAt = now;
    showReactionToast(state.me.id || null, label, true);
    sendRoomMessage('UDP', { type: 'REACTION', label: label });
  });

  // Boot sequence: register listener first, build wheel, render, then send READY once
  window.addEventListener('message', onParentMessage);
  if (colorSchemeMq && colorSchemeMq.addEventListener) {
    colorSchemeMq.addEventListener('change', function () {
      applyTheme();
      renderTurnIndicator();
      renderParticipants();
      renderActivityLine();
    });
  }
  if (reducedMotionMq && reducedMotionMq.addEventListener) {
    reducedMotionMq.addEventListener('change', function (e) {
      prefersReducedMotion = e.matches;
    });
  }
  window.addEventListener('resize', syncParticipantsScrollFade);
  applyTheme();
  buildCategoryControls();
  buildWheelSvg();
  renderAll();

  if (isEmbedded) {
    postToParent({ cmd: 'READY' });
  }
})();
