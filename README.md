# Topic Roulette: Free4Talk External App

Created by kidnapper.

A calm, zero-build static conversation starter app designed for Free4Talk language-exchange and hangout rooms.

## Features

- **2,000 Curated SFW Prompts:** 20 categories (`Warm-Up`, `Culture & Travel`, `Opinions & Debates`, `Storytime`, `Movies & TV`, `Games & Play`, `Hobbies & Crafts`, `Politics & Society`, `Relationships`, `Friendship`, `Music & Audio`, `Food & Cooking`, `Tech & Future`, `Books & Reading`, `Work & Learning`, `Mindset & Growth`, `Nature & Outdoors`, `Sports & Fitness`, `Would You Rather`, `Dreams & Bucket List`) with 100 prompts each and automatic repeat prevention until the active pool is exhausted.
- **Filters & Speaking Timer:** Choose any category from the horizontal strip, then open the **Filters** popover in the top bar for Mood (`All`, `Fun`, `Chill`, `Deep`), Difficulty Level (`All`, `Basic`, `Mid`, `Adv`), and Speaking Timer (`Off`, `60s`, `90s`, `2m`).
- **Host-Authoritative Sync (`TCP`) & Co-host Controls:** Room `OWNER` controls rounds, turn order (`Skip`, `Random`), co-host assignment directly from each participant pill on the main screen (`+ Co-host` / `Co-host`) or via **Assign Co-hosts** in Settings, and an optional **Guests can spin & move** toggle so anyone can spin and switch between the wheel and prompt anytime without waiting for a turn. Co-hosts can open **Your Co-host Access** in read-only mode to see enabled permissions.
- **Wheel & Prompt Navigation:** Toggle between the wheel and the active prompt with **Show Wheel** and **Back to topic** without losing the current prompt or re-spinning.
- **Live Reactions (`UDP`):** Lightweight reaction pills (`Great point`, `Tell us more`, `Agree`, `Interesting`) broadcast over `UDP` and appear as brief floating pills and in the activity line.
- **Minimized Mode & Audio Control:** Switches to a compact player bar and strictly mutes all Web Audio API sound effects when `DISPLAY_MODE === 'MINIMIZED'` or when muted by the user.
- **Light & Dark Appearance:** Follows `prefers-color-scheme` automatically with a manual appearance toggle persisted in `localStorage`, and respects `prefers-reduced-motion: reduce`.

## Files

- `index.html`: Entry point, CSP header, and semantic layout
- `icon.png`: 48 x 48 PNG app icon
- `styles.css`: Light/Dark Apple-clean neutral styling and compact minimized bar
- `topics.js`: 2,000 SFW prompts across 20 categories
- `app.js`: Free4Talk `postMessage` integration, SVG roulette wheel, Web Audio detents/chime, and standalone browser fallback

## Hosting on GitHub Pages

1. Create a GitHub repository (for example, `topic-roulette`) and push the contents of `topic-roulette/` to the root of your `main` branch (so `index.html` and `icon.png` live at the repository root).
2. In your GitHub repository, open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Wait for the deployment to finish and note your live HTTPS URL (for example, `https://rahulnehra452.github.io/topic-roulette/`).
5. Verify that `https://rahulnehra452.github.io/topic-roulette/icon.png` loads directly as a 48 x 48 PNG.

## Testing in Free4Talk (`?app-store-dev=true`)

1. Open Free4Talk with the developer query parameter enabled:
   `https://www.free4talk.com/?app-store-dev=true`
2. Join or create a room as the room owner.
3. Open the External Apps menu and load your hosted HTTPS URL (or a local HTTPS tunnel URL during development).
4. Verify:
   - `READY` handshake completes and `ME` / `PARTICIPANT_LIST` populate participant avatars and names.
   - Spinning as `OWNER` synchronizes the wheel, topic reveal, active speaker, and timer to `GUEST` tabs.
   - Minimizing the app switches to the compact bar and mutes all audio.
   - Sending reactions displays the sender's name and reaction in real time.

### Standalone Local Preview

You can also open `index.html` via any static server (for example, `npx serve topic-roulette` or `python3 -m http.server`) to test the wheel, timer, reactions, and participant selection with built-in demo participants.

## Submitting to the Free4Talk App Store

Once your public GitHub repository has GitHub Pages enabled and you have tested the app with `?app-store-dev=true`, send an email to **free4talk.help@gmail.com** with:

- **Subject:** `Request to Publish an External App on Free4Talk`
- **Body:**

```text
App Name: Topic Roulette
App Description: Synchronized conversation wheel with 2,000 SFW prompts across 20 categories, timers, and reactions.

GitHub Username: rahulnehra452
GitHub Repository: topic-roulette
App Path: /

Contact Email: <your-contact-email>
```

*(Requirements: `App Name` max 20 characters; `App Description` max 150 characters; repository must be public with `index.html` and 48x48 `icon.png` accessible at `App Path`.)*
