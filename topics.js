(function (global) {
  'use strict';

  const CATEGORIES = [
    {
        "id": "all",
        "label": "All Topics",
        "shortLabel": "All"
    },
    {
        "id": "warmup",
        "label": "Warm-Up",
        "shortLabel": "Warm-Up"
    },
    {
        "id": "culture",
        "label": "Culture & Travel",
        "shortLabel": "Culture"
    },
    {
        "id": "debates",
        "label": "Opinions & Debates",
        "shortLabel": "Debates"
    },
    {
        "id": "storytime",
        "label": "Storytime",
        "shortLabel": "Storytime"
    },
    {
        "id": "movies",
        "label": "Movies & TV",
        "shortLabel": "Movies"
    },
    {
        "id": "games",
        "label": "Games & Play",
        "shortLabel": "Games"
    },
    {
        "id": "hobbies",
        "label": "Hobbies & Crafts",
        "shortLabel": "Hobbies"
    },
    {
        "id": "politics",
        "label": "Politics & Society",
        "shortLabel": "Politics"
    },
    {
        "id": "relationships",
        "label": "Relationships",
        "shortLabel": "Relationships"
    },
    {
        "id": "friendship",
        "label": "Friendship",
        "shortLabel": "Friendship"
    },
    {
        "id": "music",
        "label": "Music & Audio",
        "shortLabel": "Music"
    },
    {
        "id": "food",
        "label": "Food & Cooking",
        "shortLabel": "Food"
    },
    {
        "id": "tech",
        "label": "Tech & Future",
        "shortLabel": "Tech"
    },
    {
        "id": "books",
        "label": "Books & Reading",
        "shortLabel": "Books"
    },
    {
        "id": "career",
        "label": "Work & Learning",
        "shortLabel": "Work"
    },
    {
        "id": "mindset",
        "label": "Mindset & Growth",
        "shortLabel": "Mindset"
    },
    {
        "id": "nature",
        "label": "Nature & Outdoors",
        "shortLabel": "Nature"
    },
    {
        "id": "sports",
        "label": "Sports & Fitness",
        "shortLabel": "Sports"
    },
    {
        "id": "wouldyourather",
        "label": "Would You Rather",
        "shortLabel": "Would You Rather"
    },
    {
        "id": "dreams",
        "label": "Dreams & Bucket List",
        "shortLabel": "Dreams"
    }
];

  const CATEGORY_MAP = {
    "warmup": "Warm-Up",
    "culture": "Culture & Travel",
    "debates": "Opinions & Debates",
    "storytime": "Storytime",
    "movies": "Movies & TV",
    "games": "Games & Play",
    "hobbies": "Hobbies & Crafts",
    "politics": "Politics & Society",
    "relationships": "Relationships",
    "friendship": "Friendship",
    "music": "Music & Audio",
    "food": "Food & Cooking",
    "tech": "Tech & Future",
    "books": "Books & Reading",
    "career": "Work & Learning",
    "mindset": "Mindset & Growth",
    "nature": "Nature & Outdoors",
    "sports": "Sports & Fitness",
    "wouldyourather": "Would You Rather",
    "dreams": "Dreams & Bucket List"
};

  const MOODS = [
    {
        "id": "all",
        "label": "All Moods",
        "shortLabel": "All"
    },
    {
        "id": "fun",
        "label": "Fun & Playful",
        "shortLabel": "Fun"
    },
    {
        "id": "chill",
        "label": "Chill & Casual",
        "shortLabel": "Chill"
    },
    {
        "id": "deep",
        "label": "Deep & Thoughtful",
        "shortLabel": "Deep"
    }
];

  const MOOD_MAP = {
    "fun": "Fun",
    "chill": "Chill",
    "deep": "Deep"
};

  const LEVELS = [
    {
        "id": "all",
        "label": "All Levels",
        "shortLabel": "All Levels"
    },
    {
        "id": "beginner",
        "label": "Beginner",
        "shortLabel": "Beginner"
    },
    {
        "id": "intermediate",
        "label": "Intermediate",
        "shortLabel": "Intermediate"
    },
    {
        "id": "advanced",
        "label": "Advanced",
        "shortLabel": "Advanced"
    }
];

  const LEVEL_MAP = {
    "beginner": "Beginner",
    "intermediate": "Intermediate",
    "advanced": "Advanced"
};

  const TOPICS = [
    {
        "id": "wu-001",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to give a 10-minute TED talk on something completely silly with zero prep, what would your topic be?"
    },
    {
        "id": "wu-002",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your mood right now were a weather forecast, what would it be?"
    },
    {
        "id": "wu-003",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest thing a pet, kid, or stranger has done near you recently?"
    },
    {
        "id": "wu-004",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could add one absurd rule to every coffee shop on Earth, what would it be?"
    },
    {
        "id": "wu-005",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a tiny, harmless superpower you would use purely for daily convenience?"
    },
    {
        "id": "wu-006",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to replace your alarm clock sound with someone yelling one encouraging sentence, what would they say?"
    },
    {
        "id": "wu-007",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a food combination you secretly love that makes other people raise an eyebrow?"
    },
    {
        "id": "wu-008",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your life had a background laugh track or dramatic movie score, which would fit this week better?"
    },
    {
        "id": "wu-009",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the weirdest object currently within arm's reach of you?"
    },
    {
        "id": "wu-010",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could teleport anywhere for lunch today and teleport right back, where are you eating?"
    },
    {
        "id": "wu-011",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a word in English or your own language that just sounds funny to say out loud?"
    },
    {
        "id": "wu-012",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to survive a week using only three emojis or hand gestures, which three?"
    },
    {
        "id": "wu-013",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a childhood belief you held for way too long that still makes you laugh?"
    },
    {
        "id": "wu-014",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you opened a tiny corner shop that sold only one weirdly specific item, what would it be?"
    },
    {
        "id": "wu-015",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a dance move you only do when nobody is watching?"
    },
    {
        "id": "wu-016",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could swap voices with any cartoon character for 24 hours, who would you pick?"
    },
    {
        "id": "wu-017",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the most dramatic reaction you have ever had to a tiny inconvenience?"
    },
    {
        "id": "wu-018",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to rename Monday to make it sound exciting, what would you call it?"
    },
    {
        "id": "wu-019",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a silly talent you have that has zero practical use?"
    },
    {
        "id": "wu-020",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If an alien landed in your kitchen and asked what humans do for fun, what would you show them?"
    },
    {
        "id": "wu-021",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the strangest dream you remember having recently?"
    },
    {
        "id": "wu-022",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could make one chore—like folding laundry or washing dishes—instantaneous with a finger snap, which one?"
    },
    {
        "id": "wu-023",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a movie or show you can quote way too accurately?"
    },
    {
        "id": "wu-024",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to wear one ridiculous hat everywhere for a month for a free vacation, what hat?"
    },
    {
        "id": "wu-025",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a snack you could eat an embarrassing amount of in one sitting?"
    },
    {
        "id": "wu-026",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could invent a new holiday next Tuesday, what would we celebrate?"
    },
    {
        "id": "wu-027",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest autocorrect or typo you have ever sent?"
    },
    {
        "id": "wu-028",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you were a friendly ghost haunting a cozy cafe, what harmless prank would you pull?"
    },
    {
        "id": "wu-029",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a song that forces you to tap your foot even when you are trying to stay serious?"
    },
    {
        "id": "wu-030",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could shrink any wild animal to the size of a housecat as a friendly pet, which animal?"
    },
    {
        "id": "wu-031",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a game show you genuinely think you could win?"
    },
    {
        "id": "wu-032",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "If your shoes could talk, what would they complain about most?"
    },
    {
        "id": "wu-033",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the most random fact taking up space in your brain?"
    },
    {
        "id": "wu-034",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could pick a theme song that plays every time you walk through a door, what plays?"
    },
    {
        "id": "wu-035",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small, everyday ritual that reliably puts you in a good mood?"
    },
    {
        "id": "wu-036",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Describe your ideal Sunday morning in three simple details."
    },
    {
        "id": "wu-037",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite drink to order at a cafe or make at home?"
    },
    {
        "id": "wu-038",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer rainy days indoors or bright sunny days outside?"
    },
    {
        "id": "wu-039",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a sound from nature or city life that you find surprisingly comforting?"
    },
    {
        "id": "wu-040",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Are you more of an early-morning person or a late-night thinker?"
    },
    {
        "id": "wu-041",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of music do you put on when you want to relax or focus?"
    },
    {
        "id": "wu-042",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple meal you know how to cook that always tastes like home?"
    },
    {
        "id": "wu-043",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Which season of the year suits your personality best?"
    },
    {
        "id": "wu-044",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer sitting by the window or the aisle when traveling?"
    },
    {
        "id": "wu-045",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the most comfortable piece of clothing you own?"
    },
    {
        "id": "wu-046",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer starting your day with a hot drink or a cold drink?"
    },
    {
        "id": "wu-047",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a local spot in your neighborhood where you always feel relaxed?"
    },
    {
        "id": "wu-048",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer working in silence or with soft background noise?"
    },
    {
        "id": "wu-049",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite time of day and why?"
    },
    {
        "id": "wu-050",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer sweet snacks, salty snacks, or fresh fruit?"
    },
    {
        "id": "wu-051",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a cozy smell—like fresh bread, rain, or coffee—that you love?"
    },
    {
        "id": "wu-052",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer handwritten notes or quick digital messages?"
    },
    {
        "id": "wu-053",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a book, show, or podcast you enjoy unwinding with before bed?"
    },
    {
        "id": "wu-054",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Are you more drawn to the ocean, the mountains, the forest, or the city?"
    },
    {
        "id": "wu-055",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a small change in your routine that made mornings feel smoother?"
    },
    {
        "id": "wu-056",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer sunrise views or sunset views?"
    },
    {
        "id": "wu-057",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a hobby or activity you do purely to slow down?"
    },
    {
        "id": "wu-058",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like having a detailed weekend plan or keeping it completely open?"
    },
    {
        "id": "wu-059",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is something simple in your room or workspace that makes it feel cozy?"
    },
    {
        "id": "wu-060",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer podcasts, audiobooks, or music while commuting or walking?"
    },
    {
        "id": "wu-061",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a fruit you look forward to when it is in season?"
    },
    {
        "id": "wu-062",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy dressing up for occasions or keeping things casual?"
    },
    {
        "id": "wu-063",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a movie or series you have rewatched just for comfort?"
    },
    {
        "id": "wu-064",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer long weekend trips or staying home to recharge?"
    },
    {
        "id": "wu-065",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a quiet evening activity that never involves a screen?"
    },
    {
        "id": "wu-066",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like trying new items on a menu or sticking to your favorite?"
    },
    {
        "id": "wu-067",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is one small thing you are looking forward to this week?"
    },
    {
        "id": "wu-068",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a piece of advice you heard years ago that still guides how you live?"
    },
    {
        "id": "wu-069",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one thing you would tell your younger self from five years ago?"
    },
    {
        "id": "wu-070",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a small act of kindness from a stranger that stayed with you?"
    },
    {
        "id": "wu-071",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could revisit one year of your life just to observe it for a day, which year?"
    },
    {
        "id": "wu-072",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a personal rule or principle you try to live by every day?"
    },
    {
        "id": "wu-073",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one word or phrase in your native language that captures a deep feeling?"
    },
    {
        "id": "wu-074",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has learning another language changed the way you think or express yourself?"
    },
    {
        "id": "wu-075",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a mistake that ended up teaching you something priceless?"
    },
    {
        "id": "wu-076",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "When do you feel most like your true, unhurried self?"
    },
    {
        "id": "wu-077",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is something you used to worry about constantly that barely bothers you now?"
    },
    {
        "id": "wu-078",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "Who is someone who quietly shaped who you are today?"
    },
    {
        "id": "wu-079",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a small thing people do that immediately makes you feel genuinely welcome?"
    },
    {
        "id": "wu-080",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What does a 'well-spent day' look like to you at this stage of your life?"
    },
    {
        "id": "wu-081",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a skill or habit you picked up recently that changed your confidence?"
    },
    {
        "id": "wu-082",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one thing you are deeply grateful for this month?"
    },
    {
        "id": "wu-083",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you usually tell the difference between being tired and needing a real change?"
    },
    {
        "id": "wu-084",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a question you love asking people when you want to get past small talk?"
    },
    {
        "id": "wu-085",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is something you changed your mind about over the last few years?"
    },
    {
        "id": "wu-086",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind of environment brings out the best version of you?"
    },
    {
        "id": "wu-087",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could master one mindset habit—like patience or focus—overnight, which one?"
    },
    {
        "id": "wu-088",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a memory that always restores your optimism when life feels heavy?"
    },
    {
        "id": "wu-089",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you balance planning for the future with enjoying today?"
    },
    {
        "id": "wu-090",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a book, film, or conversation that shifted how you see the world?"
    },
    {
        "id": "wu-091",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What does 'home' mean to you beyond a physical address?"
    },
    {
        "id": "wu-092",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a fear you pushed past that made you proud of yourself?"
    },
    {
        "id": "wu-093",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What quality do you appreciate most in the people around you?"
    },
    {
        "id": "wu-094",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you keep curiosity alive as life gets busier?"
    },
    {
        "id": "wu-095",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is something simple that took you years to appreciate?"
    },
    {
        "id": "wu-096",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could thank one person from your past who never knew how much they helped, who?"
    },
    {
        "id": "wu-097",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a challenge you navigated that made you much more resilient?"
    },
    {
        "id": "wu-098",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you define success for yourself today compared to five years ago?"
    },
    {
        "id": "wu-099",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one hope you have for the next twelve months?"
    },
    {
        "id": "wu-100",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a conversation feel truly memorable to you?"
    },
    {
        "id": "ct-001",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest mistranslation or bilingual sign you have ever seen while traveling?"
    },
    {
        "id": "ct-002",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to pack a suitcase in five minutes for a mystery destination, what weird item still makes it in?"
    },
    {
        "id": "ct-003",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a street food from your country that tourists always pronounce hilariously wrong?"
    },
    {
        "id": "ct-004",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your hometown had an official mascot, what animal or object would it be?"
    },
    {
        "id": "ct-005",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a gesture in one culture that means something completely different in another?"
    },
    {
        "id": "ct-006",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could instantly drop into any street festival in the world tonight, where are you dancing?"
    },
    {
        "id": "ct-007",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the strangest or most unexpected snack you tried in another country?"
    },
    {
        "id": "ct-008",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you were designing a funny souvenir magnet for your city, what would it say?"
    },
    {
        "id": "ct-009",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever tried to order food using only hand gestures and ended up with a surprise dish?"
    },
    {
        "id": "ct-010",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a slang word from your country that makes zero sense when translated literally?"
    },
    {
        "id": "ct-011",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could trade accents with someone from any English-speaking region for a day, which accent?"
    },
    {
        "id": "ct-012",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a traditional game or party activity played at family gatherings in your culture?"
    },
    {
        "id": "ct-013",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If a movie crew filmed an action chase in your hometown, which street or landmark gets featured?"
    },
    {
        "id": "ct-014",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the most chaotic or unforgettable public transit ride you have ever had?"
    },
    {
        "id": "ct-015",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to pick one dish from your country to win an international food battle, what enters the ring?"
    },
    {
        "id": "ct-016",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a superstition or lucky habit from your culture that people still half-believe?"
    },
    {
        "id": "ct-017",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever celebrated a holiday from another culture and loved a tradition from it?"
    },
    {
        "id": "ct-018",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a funny cultural habit visitors always notice in your country on day one?"
    },
    {
        "id": "ct-019",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could rename your hometown based purely on its weather or food, what would it be called?"
    },
    {
        "id": "ct-020",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a tongue twister in your native language you challenge friends to say?"
    },
    {
        "id": "ct-021",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you opened an international potluck and everyone brought one dish, what are you claiming first?"
    },
    {
        "id": "ct-022",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the quirkiest museum, statue, or roadside attraction you have ever seen?"
    },
    {
        "id": "ct-023",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever danced along to folk music at a wedding or festival without knowing the steps?"
    },
    {
        "id": "ct-024",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a childhood cartoon or comic that was huge in your country?"
    },
    {
        "id": "ct-025",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could borrow one festival tradition from another country and bring it home, which one?"
    },
    {
        "id": "ct-026",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the weirdest souvenir you or someone you know brought back from a trip?"
    },
    {
        "id": "ct-027",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever gotten playfully lost in a night market or bazaar and discovered something amazing?"
    },
    {
        "id": "ct-028",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a traditional sweet or street snack that is messy to eat but totally worth it?"
    },
    {
        "id": "ct-029",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could host a 24-hour tour of your city with zero budget limit, what is the wildest stop?"
    },
    {
        "id": "ct-030",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a funny etiquette mistake travelers often make in your country?"
    },
    {
        "id": "ct-031",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to explain a unique custom from your country in three emojis or three words, how?"
    },
    {
        "id": "ct-032",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a local rumor or urban legend from where you grew up?"
    },
    {
        "id": "ct-033",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever sung karaoke in a language you barely speak?"
    },
    {
        "id": "ct-034",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a cultural habit you picked up from traveling that confused your friends back home?"
    },
    {
        "id": "ct-035",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What does a typical everyday breakfast look like where you grew up?"
    },
    {
        "id": "ct-036",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "If a friend had 24 hours in your city, where would you take them for a relaxed walk and dinner?"
    },
    {
        "id": "ct-037",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do people in your country prefer tea, coffee, or something else when hosting guests?"
    },
    {
        "id": "ct-038",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "When you visit a new city, do you prefer museums, street markets, or quiet neighborhoods?"
    },
    {
        "id": "ct-039",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cozy cafe, bookstore, or park abroad that you fell in love with?"
    },
    {
        "id": "ct-040",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do people in your region typically spend long summer evenings or winter nights?"
    },
    {
        "id": "ct-041",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer packing light with one backpack or bringing everything you might need?"
    },
    {
        "id": "ct-042",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a scenic train ride or walking route you would love to take one day?"
    },
    {
        "id": "ct-043",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you enjoy coastal towns, mountain villages, or bustling capital cities most?"
    },
    {
        "id": "ct-044",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a dessert or pastry from your region that everyone should try once?"
    },
    {
        "id": "ct-045",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer following a travel itinerary or wandering slowly without a map?"
    },
    {
        "id": "ct-046",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a soundscape—like harbor horns, temple bells, or cafe chatter—that defines a city for you?"
    },
    {
        "id": "ct-047",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a spice or ingredient used every day in your country's cooking?"
    },
    {
        "id": "ct-048",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer traveling during lively summer months or quiet off-season weeks?"
    },
    {
        "id": "ct-049",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a public square, waterfront, or bridge in your hometown you love walking across?"
    },
    {
        "id": "ct-050",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you collect postcards, photos, magnets, or journal notes when you travel?"
    },
    {
        "id": "ct-051",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a dish you tried abroad that you later learned to cook at home?"
    },
    {
        "id": "ct-052",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer staying in cozy guesthouses, modern hotels, or camping outdoors?"
    },
    {
        "id": "ct-053",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a language you love just for the gentle way it sounds when spoken?"
    },
    {
        "id": "ct-054",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a local market or bakery you would walk across town to visit?"
    },
    {
        "id": "ct-055",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do neighbors typically greet and interact in your hometown?"
    },
    {
        "id": "ct-056",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a traditional hot or cold drink unique to your region?"
    },
    {
        "id": "ct-057",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer trying street food stalls or sitting down at traditional restaurants?"
    },
    {
        "id": "ct-058",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a coastal village or quiet town you think deserves more visitors?"
    },
    {
        "id": "ct-059",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "How do people in your city usually spend a slow Sunday afternoon?"
    },
    {
        "id": "ct-060",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a piece of traditional clothing, fabric, or craft from your heritage?"
    },
    {
        "id": "ct-061",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a country you have never visited whose food you already love?"
    },
    {
        "id": "ct-062",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the prettiest sunrise or sunset you ever saw on a trip?"
    },
    {
        "id": "ct-063",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy guided walking tours or exploring historic streets at your own pace?"
    },
    {
        "id": "ct-064",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a river, lake, or coastline that holds special meaning where you live?"
    },
    {
        "id": "ct-065",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a seasonal tradition in your country that centers around family meals?"
    },
    {
        "id": "ct-066",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could spend a month living in another time zone just to enjoy the rhythm, where?"
    },
    {
        "id": "ct-067",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Where is the next place—near or far—that you hope to visit?"
    },
    {
        "id": "ct-068",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the biggest cultural surprise you experienced when getting to know someone from another country?"
    },
    {
        "id": "ct-069",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a proverb or idiom from your culture that captures a universal human truth?"
    },
    {
        "id": "ct-070",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a cultural value your family passed down that you definitely want to keep?"
    },
    {
        "id": "ct-071",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How has speaking or learning another language changed how you understand other people?"
    },
    {
        "id": "ct-072",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a common misconception outsiders have about your country or region?"
    },
    {
        "id": "ct-073",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the most surprising similarity you noticed between two very different cultures?"
    },
    {
        "id": "ct-074",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How does the pace of daily life in your country shape how people treat time and relationships?"
    },
    {
        "id": "ct-075",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a moment while traveling or meeting foreigners that made the world feel smaller and warmer?"
    },
    {
        "id": "ct-076",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How has globalization changed traditions, food, or neighborhoods in your hometown?"
    },
    {
        "id": "ct-077",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a polite custom or unspoken rule in your culture that reveals what your society values?"
    },
    {
        "id": "ct-078",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think people learn more about a place from its monuments or from everyday conversations?"
    },
    {
        "id": "ct-079",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a habit from another country that you wish your own country would adopt?"
    },
    {
        "id": "ct-080",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How do families in your culture support older generations compared to other places?"
    },
    {
        "id": "ct-081",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a historical landmark or neighborhood in your country that carries deep meaning?"
    },
    {
        "id": "ct-082",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever had a meaningful conversation with someone even though neither of you spoke fluently?"
    },
    {
        "id": "ct-083",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What does hospitality mean in your culture, and how is it shown to strangers?"
    },
    {
        "id": "ct-084",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How does living in or visiting another place change how you see your own hometown?"
    },
    {
        "id": "ct-085",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a traditional art, music, or craft from your heritage that deserves to be preserved?"
    },
    {
        "id": "ct-086",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one thing people from almost every culture seem to agree on?"
    },
    {
        "id": "ct-087",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How do weddings, milestones, or memorials reflect what a culture holds sacred?"
    },
    {
        "id": "ct-088",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a book or film from another country that opened your eyes to daily life there?"
    },
    {
        "id": "ct-089",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think tourism helps preserve local culture or slowly changes it?"
    },
    {
        "id": "ct-090",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the kindest thing a local stranger ever did for you when you felt lost abroad?"
    },
    {
        "id": "ct-091",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do people in your culture handle disagreement or conflict politely?"
    },
    {
        "id": "ct-092",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a tradition from your childhood that feels harder to keep alive today?"
    },
    {
        "id": "ct-093",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could share one lesson from your culture with the rest of the world, what would it be?"
    },
    {
        "id": "ct-094",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does climate and geography shape the personality of people where you live?"
    },
    {
        "id": "ct-095",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes someone feel truly 'at home' when they move to a new country?"
    },
    {
        "id": "ct-096",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a conversation with an international friend that challenged one of your assumptions?"
    },
    {
        "id": "ct-097",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do different cultures celebrate gratitude or the start of a new year?"
    },
    {
        "id": "ct-098",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a piece of your heritage you only began appreciating as an adult?"
    },
    {
        "id": "ct-099",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think curiosity is more important than fluency when connecting across cultures?"
    },
    {
        "id": "ct-100",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could sit at a table with people from five continents, what question would you ask them?"
    },
    {
        "id": "db-001",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is cereal a soup, and is a hot dog a sandwich—where do you draw the line?"
    },
    {
        "id": "db-002",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is pineapple on pizza a brilliant sweet-and-savory combo or a culinary crime?"
    },
    {
        "id": "db-003",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "Should movie theaters ban crunchy snacks during quiet scenes, or is popcorn sacred?"
    },
    {
        "id": "db-004",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is breakfast food acceptable to eat at midnight?"
    },
    {
        "id": "db-005",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should restaurants abolish tipping completely and build service into menu prices?"
    },
    {
        "id": "db-006",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is a burger better eaten with your hands or—controversially—with a fork and knife?"
    },
    {
        "id": "db-007",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Should gifs be pronounced with a hard 'g' or a soft 'j'?"
    },
    {
        "id": "db-008",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is sweet popcorn or salty buttered popcorn the one true cinema snack?"
    },
    {
        "id": "db-009",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Do socks belong in bed during winter, or is that strictly forbidden?"
    },
    {
        "id": "db-010",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is dark chocolate genuinely delicious or just pretending to be candy?"
    },
    {
        "id": "db-011",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should every office and school have mandatory afternoon nap pods?"
    },
    {
        "id": "db-012",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is water wet, or does water just make other things wet?"
    },
    {
        "id": "db-013",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is ketchup a smoothie because tomatoes are a fruit?"
    },
    {
        "id": "db-014",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should you pour milk before cereal or cereal before milk—and why is one clearly wrong?"
    },
    {
        "id": "db-015",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is a three-day weekend better with Friday off or Monday off?"
    },
    {
        "id": "db-016",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would a giraffe wear a necktie near the top of its neck or at the base?"
    },
    {
        "id": "db-017",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is spicy food exciting flavor or voluntary suffering?"
    },
    {
        "id": "db-018",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should birthdays be an automatic paid holiday for everyone?"
    },
    {
        "id": "db-019",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is clapping when an airplane lands charming or awkward?"
    },
    {
        "id": "db-020",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Are leftovers better cold straight from the fridge or reheated?"
    },
    {
        "id": "db-021",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is a hot bath better than a hot shower, or is shower unbeatable?"
    },
    {
        "id": "db-022",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Should adults be allowed to order from the kids' menu without judgment?"
    },
    {
        "id": "db-023",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is texting 'K.' passive-aggressive or totally fine?"
    },
    {
        "id": "db-024",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you trust a self-driving car more than your friend who misses every exit?"
    },
    {
        "id": "db-025",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is listening to holiday music in November festive or way too early?"
    },
    {
        "id": "db-026",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Should restaurants show photos of every dish on the menu?"
    },
    {
        "id": "db-027",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is folding fitted bedsheets an actual skill or pure wizardry?"
    },
    {
        "id": "db-028",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is a silent elevator ride peaceful or mildly awkward?"
    },
    {
        "id": "db-029",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Should airplanes have a rule that the middle seat gets both armrests?"
    },
    {
        "id": "db-030",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is iced coffee acceptable even in freezing winter snow?"
    },
    {
        "id": "db-031",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Are voice notes longer than two minutes a podcast?"
    },
    {
        "id": "db-032",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is eating dessert before dinner a sign of true freedom?"
    },
    {
        "id": "db-033",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Should every city have a giant adult playground with swings and slides?"
    },
    {
        "id": "db-034",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is a mild, harmless opinion you hold that all your friends playfully argue against?"
    },
    {
        "id": "db-035",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is it better to arrive 15 minutes early everywhere or right on time?"
    },
    {
        "id": "db-036",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "When watching a foreign film, do you prefer subtitles or dubbed audio?"
    },
    {
        "id": "db-037",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is it better to read reviews before picking a restaurant or walk in by curiosity?"
    },
    {
        "id": "db-038",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer watching a whole series in one weekend or one episode a week?"
    },
    {
        "id": "db-039",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is listening to audiobooks just as satisfying as reading text on a page?"
    },
    {
        "id": "db-040",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is cooking at home a relaxing hobby or mostly a daily chore for you?"
    },
    {
        "id": "db-041",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer morning exercise for energy or evening exercise for stress relief?"
    },
    {
        "id": "db-042",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is winter better because you can layer up, or summer better for long daylight?"
    },
    {
        "id": "db-043",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is it better to plan every detail of a trip or keep it spontaneous?"
    },
    {
        "id": "db-044",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer big noisy parties or quiet dinners with three close friends?"
    },
    {
        "id": "db-045",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is tea better plain or with milk, lemon, or honey?"
    },
    {
        "id": "db-046",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is it better to finish one book completely before starting another, or read three at once?"
    },
    {
        "id": "db-047",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer listening to music on headphones or open speakers?"
    },
    {
        "id": "db-048",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is street food usually tastier than fine dining?"
    },
    {
        "id": "db-049",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is a handwritten to-do list more satisfying than a phone app?"
    },
    {
        "id": "db-050",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer watching sports live in a stadium or from your couch?"
    },
    {
        "id": "db-051",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is it better to travel to one favorite place many times or always explore somewhere new?"
    },
    {
        "id": "db-052",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer text messages, voice notes, or quick phone calls?"
    },
    {
        "id": "db-053",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is a short intense workout better than a long gentle walk?"
    },
    {
        "id": "db-054",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Should cafes have quiet zones with no laptops so people chat more?"
    },
    {
        "id": "db-055",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is it better to save money for big trips or enjoy small treats every week?"
    },
    {
        "id": "db-056",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer living in a small cozy home in a lively area or a huge house far out?"
    },
    {
        "id": "db-057",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is sharing food family-style at restaurants better than ordering individual plates?"
    },
    {
        "id": "db-058",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer asking for directions right away or figuring it out yourself first?"
    },
    {
        "id": "db-059",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is waking up early on weekends great for extra time, or is sleeping in sacred?"
    },
    {
        "id": "db-060",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer physical paper maps and tickets or keeping everything on your phone?"
    },
    {
        "id": "db-061",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is listening to podcasts better while walking or while doing chores?"
    },
    {
        "id": "db-062",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer comedy movies or mystery thrillers on a Friday night?"
    },
    {
        "id": "db-063",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is buying secondhand and vintage items better than buying brand new?"
    },
    {
        "id": "db-064",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer working from a busy cafe or a quiet desk at home?"
    },
    {
        "id": "db-065",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is a weekend staycation at home underrated compared to traveling?"
    },
    {
        "id": "db-066",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer giving practical gifts or surprise experiences?"
    },
    {
        "id": "db-067",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is small talk a helpful social bridge or something you happily skip?"
    },
    {
        "id": "db-068",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is it better to become deeply specialized in one field or broadly curious across many?"
    },
    {
        "id": "db-069",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Does remote work give people freedom, or quietly make real community harder to build?"
    },
    {
        "id": "db-070",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Should cities prioritize pedestrian-only streets even if driving becomes much harder?"
    },
    {
        "id": "db-071",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "When learning a language, is it better to speak early with mistakes or master grammar first?"
    },
    {
        "id": "db-072",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is punctuality a universal sign of respect, or should different cultures allow flexible time?"
    },
    {
        "id": "db-073",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is creativity mostly a sudden spark of inspiration or the result of steady daily habit?"
    },
    {
        "id": "db-074",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Would a four-day workweek improve life and output, or just compress the same stress?"
    },
    {
        "id": "db-075",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Do algorithms help us discover great art, or trap us inside comfortable bubbles?"
    },
    {
        "id": "db-076",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is failure a better teacher than success, or do people learn more from seeing what works?"
    },
    {
        "id": "db-077",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think people are happier with fewer choices or unlimited options?"
    },
    {
        "id": "db-078",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is it better to be brutally honest or gently diplomatic when giving tough feedback?"
    },
    {
        "id": "db-079",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think talent is mostly born or mostly built through deliberate practice?"
    },
    {
        "id": "db-080",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should public museums, parks, and transit be free for everyone?"
    },
    {
        "id": "db-081",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think people today are more connected or lonelier than fifty years ago?"
    },
    {
        "id": "db-082",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is it healthier to share big goals publicly or keep them quiet until you finish?"
    },
    {
        "id": "db-083",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Should video games be recognized as a serious art form alongside film and literature?"
    },
    {
        "id": "db-084",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think luck or hard work plays the bigger role in where people end up?"
    },
    {
        "id": "db-085",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is it better to follow your passion as a job, or keep passion separate so it stays fun?"
    },
    {
        "id": "db-086",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do compliments about effort mean more than compliments about natural ability?"
    },
    {
        "id": "db-087",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should schools teach life skills—like finance, cooking, and communication—as core subjects?"
    },
    {
        "id": "db-088",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is silence in a conversation awkward, or a sign of genuine comfort?"
    },
    {
        "id": "db-089",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think people change fundamentally over decades, or mostly stay who they are?"
    },
    {
        "id": "db-090",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Should companies be legally banned from sending work messages outside business hours?"
    },
    {
        "id": "db-091",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is minimalism genuinely freeing or just another aesthetic trend?"
    },
    {
        "id": "db-092",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think curiosity is more valuable than raw intelligence?"
    },
    {
        "id": "db-093",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is it better to fix old things until they truly break or upgrade early?"
    },
    {
        "id": "db-094",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think space exploration is worth billions while Earth still has urgent needs?"
    },
    {
        "id": "db-095",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is empathy mostly an instinct or a skill anyone can deliberately practice?"
    },
    {
        "id": "db-096",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should smartphones be restricted in schools so students talk face-to-face more?"
    },
    {
        "id": "db-097",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think first impressions are usually fair, or do we misjudge people too fast?"
    },
    {
        "id": "db-098",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is it better to live close to family or move far away to build your own independent path?"
    },
    {
        "id": "db-099",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think technology brings distant families closer or shortens real in-person visits?"
    },
    {
        "id": "db-100",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is a meaningful life built through grand achievements or quiet daily kindness?"
    },
    {
        "id": "st-001",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest language misunderstanding or translation mix-up you have ever had?"
    },
    {
        "id": "st-002",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "Share a funny story about a time you tried to cook or bake something for the very first time."
    },
    {
        "id": "st-003",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Describe a funny moment involving technology, autocorrect, or a muted microphone."
    },
    {
        "id": "st-004",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Tell us about a movie night or game night that went hilariously off the rails."
    },
    {
        "id": "st-005",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Share a story about a haircut, outfit, or style phase you went through that makes you laugh now."
    },
    {
        "id": "st-006",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Describe a funny childhood belief you held for way too long."
    },
    {
        "id": "st-007",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Tell us about a pet doing something unusually clever, dramatic, or hilarious."
    },
    {
        "id": "st-008",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Share a funny coincidence where you ran into someone you knew far away from home."
    },
    {
        "id": "st-009",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Tell us about a DIY repair or craft that went completely sideways."
    },
    {
        "id": "st-010",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Describe a funny misunderstanding that happened over text or a phone call."
    },
    {
        "id": "st-011",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Share a memory of a school play, presentation, or speech where something silly happened."
    },
    {
        "id": "st-012",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Tell us about a time you tried a new sport or dance and fell flat—literally or figuratively."
    },
    {
        "id": "st-013",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Describe a funny moment from learning to drive, parallel park, or ride a bike."
    },
    {
        "id": "st-014",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Share a story about a surprise party or prank that surprised the wrong person."
    },
    {
        "id": "st-015",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Tell us about a time you got lost in a mall, airport, or city in a comical way."
    },
    {
        "id": "st-016",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Describe a weird snack or mystery dish you ordered when you could not read the menu."
    },
    {
        "id": "st-017",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Share a moment when you laughed so hard you could barely catch your breath."
    },
    {
        "id": "st-018",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Tell us about a trend or hobby you were absurdly obsessed with as a teenager."
    },
    {
        "id": "st-019",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Describe a time you had to act completely natural even though something funny happened."
    },
    {
        "id": "st-020",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Share a story about a board game or card game that got way too dramatic."
    },
    {
        "id": "st-021",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "Tell us about an unexpected animal encounter—like a bold squirrel, seagull, or monkey."
    },
    {
        "id": "st-022",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Describe a time you waved back at someone who was actually waving at the person behind you."
    },
    {
        "id": "st-023",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Share a funny story about packing way too much or forgetting one obvious thing on a trip."
    },
    {
        "id": "st-024",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Tell us about a time you tried to impress someone and it backfired harmlessly."
    },
    {
        "id": "st-025",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Describe a funny nickname you or a friend got and how it started."
    },
    {
        "id": "st-026",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Share a story about a karaoke night, talent show, or open mic moment."
    },
    {
        "id": "st-027",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Tell us about a bargain, thrift-store find, or weird prize you won."
    },
    {
        "id": "st-028",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Describe a time you and a friend could not stop laughing at the worst possible quiet moment."
    },
    {
        "id": "st-029",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Share a funny memory of a family holiday where something minor went hilariously wrong."
    },
    {
        "id": "st-030",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Tell us about a time you finally understood a joke or movie reference years later."
    },
    {
        "id": "st-031",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Describe a ridiculous excuse you or a classmate used in school."
    },
    {
        "id": "st-032",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Share a story about a late-night snack mission with friends."
    },
    {
        "id": "st-033",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Tell us about a time weather caught you in the funniest outfit."
    },
    {
        "id": "st-034",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Describe the most chaotic but fun group project you were ever part of."
    },
    {
        "id": "st-035",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Tell us about a meal you shared with friends or family that you still remember vividly."
    },
    {
        "id": "st-036",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Describe a simple, ordinary day that ended up being one of your favorites."
    },
    {
        "id": "st-037",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a childhood game or neighborhood adventure you used to play for hours?"
    },
    {
        "id": "st-038",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Share a favorite summer vacation or school break memory."
    },
    {
        "id": "st-039",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Describe a memorable train, bus, or flight where you had a pleasant chat with a seatmate."
    },
    {
        "id": "st-040",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the most peaceful sunrise, sunset, or starry sky you have ever watched?"
    },
    {
        "id": "st-041",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Tell us about a rainy-day or snow-day memory from when you were young."
    },
    {
        "id": "st-042",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Describe a favorite holiday memory from your childhood."
    },
    {
        "id": "st-043",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Share a story about a picnic, barbecue, or outdoor gathering you loved."
    },
    {
        "id": "st-044",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Tell us about a book, song, or movie that came into your life at the exact right moment."
    },
    {
        "id": "st-045",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Describe a weekend trip that turned out way better than a fancy vacation."
    },
    {
        "id": "st-046",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Share a memory of your favorite childhood toy, fort, or hiding spot."
    },
    {
        "id": "st-047",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Tell us about a day when you explored your own city like a tourist."
    },
    {
        "id": "st-048",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Describe an unforgettable street musician or performer you stopped to watch."
    },
    {
        "id": "st-049",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Share a story about planting a garden, tree, or houseplant and watching it grow."
    },
    {
        "id": "st-050",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Tell us about a quiet café, bench, or park you used to visit regularly."
    },
    {
        "id": "st-051",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Describe a time you tried a food you were nervous about and ended up loving it."
    },
    {
        "id": "st-052",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Share a memory of learning how to swim, ride a bike, or cook a family recipe."
    },
    {
        "id": "st-053",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Tell us about a power outage or unplugged evening that turned surprisingly cozy."
    },
    {
        "id": "st-054",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Describe a concert, street festival, or market you stumbled upon by accident."
    },
    {
        "id": "st-055",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Share a memory of a grandparent or older relative telling stories from their youth."
    },
    {
        "id": "st-056",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Tell us about a thoughtful gift you gave or received that meant far more than its price."
    },
    {
        "id": "st-057",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Describe a time you took care of a pet or helped a neighbor."
    },
    {
        "id": "st-058",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Share a memory of a school field trip or summer camp."
    },
    {
        "id": "st-059",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Tell us about a hobby you picked up purely out of boredom that stuck around."
    },
    {
        "id": "st-060",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Describe a time you stayed up late talking with friends until the sun came up."
    },
    {
        "id": "st-061",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Share a story about a family recipe and how it became a tradition."
    },
    {
        "id": "st-062",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Tell us about a local shopkeeper or neighbor who made your street feel warm."
    },
    {
        "id": "st-063",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Describe the longest journey you ever took and a calm moment along the way."
    },
    {
        "id": "st-064",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Share a memory of watching a big game or world event with family or a crowd."
    },
    {
        "id": "st-065",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Tell us about a spontaneous 'why not?' plan that turned into a great afternoon."
    },
    {
        "id": "st-066",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Describe a small childhood memory that still makes you smile whenever it pops up."
    },
    {
        "id": "st-067",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Share a story about finding a forgotten note, photo, or ticket in an old book or pocket."
    },
    {
        "id": "st-068",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a time a small mistake or wrong turn led to an unexpectedly great chapter in your life."
    },
    {
        "id": "st-069",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe a moment when you felt genuinely proud of yourself for stepping outside your comfort zone."
    },
    {
        "id": "st-070",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Share a memory of a teacher, mentor, or colleague who changed how you approach learning or life."
    },
    {
        "id": "st-071",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Share a moment when a stranger helped you out when you really needed it."
    },
    {
        "id": "st-072",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe a time you had to communicate something important without sharing a common language."
    },
    {
        "id": "st-073",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a project or goal you almost quit, then pushed through to finish."
    },
    {
        "id": "st-074",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe the first time you realized you could hold a real conversation in another language."
    },
    {
        "id": "st-075",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Share a moment when someone's honest advice saved you from a bad decision."
    },
    {
        "id": "st-076",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a time you lost something important and learned how to let go."
    },
    {
        "id": "st-077",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe a day when everything seemed to go wrong at first, then turned into a meaningful memory."
    },
    {
        "id": "st-078",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a time you stood up for a friend or spoke up when it was hard."
    },
    {
        "id": "st-079",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Share a moment when you felt truly understood by someone from a completely different background."
    },
    {
        "id": "st-080",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe a time you moved to a new school, home, or city and how you found your footing."
    },
    {
        "id": "st-081",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a time you changed your mind completely about someone after getting to know them."
    },
    {
        "id": "st-082",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Share a moment when you realized you had grown much more patient than you used to be."
    },
    {
        "id": "st-083",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a time you overcame stage fright or deep nervousness before speaking."
    },
    {
        "id": "st-084",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe a time you helped a newcomer or traveler feel welcome when they felt lost."
    },
    {
        "id": "st-085",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Share a story about keeping a promise even when it was really inconvenient."
    },
    {
        "id": "st-086",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a time you built, fixed, or created something from scratch and felt proud."
    },
    {
        "id": "st-087",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe a moment when music, art, or nature moved you to tears or silence."
    },
    {
        "id": "st-088",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Share a story about a friendship that started in the most unexpected place."
    },
    {
        "id": "st-089",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about the first time you earned your own money and what it meant to you."
    },
    {
        "id": "st-090",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Describe a time you had to improvise when plans fell apart completely."
    },
    {
        "id": "st-091",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Share a moment when you felt completely in awe of the natural world."
    },
    {
        "id": "st-092",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a skill you thought you could never learn, until one day it finally clicked."
    },
    {
        "id": "st-093",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe a time you took care of someone you love during a stressful season."
    },
    {
        "id": "st-094",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Share a story about apologizing or forgiving someone and feeling weight lift off."
    },
    {
        "id": "st-095",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a moment you realized your parents or elders were just figuring life out too."
    },
    {
        "id": "st-096",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe a quiet turning point in your life that nobody else noticed at the time."
    },
    {
        "id": "st-097",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Share a memory of a time you felt completely welcomed in a place where you knew nobody."
    },
    {
        "id": "st-098",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Tell us about a risk you took on short notice that shaped where you are today."
    },
    {
        "id": "st-099",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Describe a moment when you learned something profound from someone much younger or older."
    },
    {
        "id": "st-100",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Share a story about something you are finally ready to try for the first time."
    },
    {
        "id": "mv-001",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a movie or sitcom that never fails to make you laugh out loud?"
    },
    {
        "id": "mv-002",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could play a 10-second cameo in any movie franchise, which movie are you walking into?"
    },
    {
        "id": "mv-003",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a movie snack combination that beats standard salted popcorn?"
    },
    {
        "id": "mv-004",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which movie villain or sidekick secretly has the funniest lines?"
    },
    {
        "id": "mv-005",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your life this week were a movie genre, what would the trailer sound like?"
    },
    {
        "id": "mv-006",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a childhood cartoon series whose theme song you can still sing from memory?"
    },
    {
        "id": "mv-007",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could borrow one fictional gadget or vehicle from any movie for the weekend, what is it?"
    },
    {
        "id": "mv-008",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a cheesy or over-the-top action movie that you genuinely enjoy watching?"
    },
    {
        "id": "mv-009",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Which movie duo has the funniest chemistry on screen?"
    },
    {
        "id": "mv-010",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to survive inside a comedy TV show for a week, which show would be the most fun?"
    },
    {
        "id": "mv-011",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a movie quote you and your friends drop into normal conversations?"
    },
    {
        "id": "mv-012",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could swap lives with any fictional character for one chaotic afternoon, who?"
    },
    {
        "id": "mv-013",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a comedy movie with physical humor or visual gags that still cracks you up?"
    },
    {
        "id": "mv-014",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you were casting a movie about your friend group, who plays you?"
    },
    {
        "id": "mv-015",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a plot twist in a movie that made you gasp out loud?"
    },
    {
        "id": "mv-016",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could mash up any two totally different TV shows into a crossover episode, which two?"
    },
    {
        "id": "mv-017",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a movie character who makes terrible decisions that are hilarious to watch?"
    },
    {
        "id": "mv-018",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you enjoy watching behind-the-scenes bloopers and gag reels?"
    },
    {
        "id": "mv-019",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a musical or music-filled movie that got stuck in your head for weeks?"
    },
    {
        "id": "mv-020",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to program a three-movie sleepover marathon with snacks, what three films make the list?"
    },
    {
        "id": "mv-021",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a sequel that you think is somehow even more fun than the original?"
    },
    {
        "id": "mv-022",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which animated movie has jokes that are clearly written for adults?"
    },
    {
        "id": "mv-023",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could live in any fictional TV apartment or house, which one are you moving into?"
    },
    {
        "id": "mv-024",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a heist or detective movie that kept you guessing like a game?"
    },
    {
        "id": "mv-025",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you enjoy mockumentary comedies?"
    },
    {
        "id": "mv-026",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a movie monster, alien, or creature you think looks weirdly cute?"
    },
    {
        "id": "mv-027",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could delete one annoying movie cliché forever, which cliché goes first?"
    },
    {
        "id": "mv-028",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a superhero or comic-book movie that is pure fun from start to finish?"
    },
    {
        "id": "mv-029",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which fictional pet or animal sidekick from movies is your favorite?"
    },
    {
        "id": "mv-030",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you won a contest to name a new movie, what absurd title would you pitch?"
    },
    {
        "id": "mv-031",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a movie you loved as a kid that is hilariously dramatic when you watch it now?"
    },
    {
        "id": "mv-032",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you talk at the screen during suspenseful movies or stay dead silent?"
    },
    {
        "id": "mv-033",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny scene in a serious movie that caught you off guard?"
    },
    {
        "id": "mv-034",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could bring back one canceled TV show for one wild final episode, which show?"
    },
    {
        "id": "mv-035",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a comfort show or movie you put on when you are tired or cooking?"
    },
    {
        "id": "mv-036",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the first movie you remember seeing in a theater?"
    },
    {
        "id": "mv-037",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Which film or TV series has a soundtrack you still listen to regularly?"
    },
    {
        "id": "mv-038",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer watching movies at home on the couch or on a big theater screen?"
    },
    {
        "id": "mv-039",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is an animated film that feels warm and timeless at any age?"
    },
    {
        "id": "mv-040",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer binge-watching a whole season or savoring one episode a day?"
    },
    {
        "id": "mv-041",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a movie set in a city that made you want to visit that city immediately?"
    },
    {
        "id": "mv-042",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer tightly written 90-minute movies or sweeping three-hour epics?"
    },
    {
        "id": "mv-043",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cozy romantic comedy or feel-good film that actually feels genuine?"
    },
    {
        "id": "mv-044",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer watching series in their original language with subtitles?"
    },
    {
        "id": "mv-045",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a film that feels like a warm blanket on a rainy afternoon?"
    },
    {
        "id": "mv-046",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which fictional friend group or family on TV feels the warmest to hang out with?"
    },
    {
        "id": "mv-047",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy cooking, travel, or home-design shows to unwind?"
    },
    {
        "id": "mv-048",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a movie from your own country that you love recommending to friends abroad?"
    },
    {
        "id": "mv-049",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer spoiler-free trailers or knowing nothing before pressing play?"
    },
    {
        "id": "mv-050",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a nature or space documentary series that left you amazed?"
    },
    {
        "id": "mv-051",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you check critic ratings before watching a film, or just trust your mood?"
    },
    {
        "id": "mv-052",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a classic older film that still feels fresh and easy to watch today?"
    },
    {
        "id": "mv-053",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy rewatching your favorites or always hunting for something new?"
    },
    {
        "id": "mv-054",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which movie has the prettiest cinematography or color palette you have ever seen?"
    },
    {
        "id": "mv-055",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer witty dialogue-driven films or big visual adventures?"
    },
    {
        "id": "mv-056",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a mini-series you finished in one weekend and loved?"
    },
    {
        "id": "mv-057",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you ever pause movies to look up the filming locations or actors?"
    },
    {
        "id": "mv-058",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a movie about food or cooking that always makes you hungry?"
    },
    {
        "id": "mv-059",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer late-night movie screenings or quiet afternoon matinees?"
    },
    {
        "id": "mv-060",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a show you watched purely because a friend insisted, and they were right?"
    },
    {
        "id": "mv-061",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy anthology series where every episode is a self-contained story?"
    },
    {
        "id": "mv-062",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a movie character whose wardrobe or home style you secretly admire?"
    },
    {
        "id": "mv-063",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer series with one big ongoing story or 'case-of-the-week' episodes?"
    },
    {
        "id": "mv-064",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a film that captures the feeling of summer or autumn perfectly?"
    },
    {
        "id": "mv-065",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a movie poster or opening title sequence you think is iconic?"
    },
    {
        "id": "mv-066",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a show from another country that gave you a cozy glimpse of daily life there?"
    },
    {
        "id": "mv-067",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a film or series you watched recently that you keep recommending?"
    },
    {
        "id": "mv-068",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a movie ending that stayed in your head for days afterward?"
    },
    {
        "id": "mv-069",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could erase your memory of one film just to experience it fresh again, which one?"
    },
    {
        "id": "mv-070",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a documentary that genuinely changed how you see an everyday issue?"
    },
    {
        "id": "mv-071",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which movie villain or anti-hero had a motive you could partly understand?"
    },
    {
        "id": "mv-072",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a foreign-language film or series that deeply moved you?"
    },
    {
        "id": "mv-073",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a movie that made you cry when you completely did not expect it?"
    },
    {
        "id": "mv-074",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Which TV show character had the most believable, human growth from start to finish?"
    },
    {
        "id": "mv-075",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you prefer movies with neat, hopeful endings or ambiguous, thought-provoking ones?"
    },
    {
        "id": "mv-076",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a historical film that made you want to read the real history afterward?"
    },
    {
        "id": "mv-077",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a sci-fi movie whose ideas about the future feel eerily close to real life now?"
    },
    {
        "id": "mv-078",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which film handles friendship, grief, or family better than almost any other?"
    },
    {
        "id": "mv-079",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a movie you only truly understood when you rewatched it as an adult?"
    },
    {
        "id": "mv-080",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could interview any film director for ten minutes about their craft, what would you ask?"
    },
    {
        "id": "mv-081",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a film score or single instrumental track that gives you instant chills?"
    },
    {
        "id": "mv-082",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever read a book first and felt the movie captured its soul—or missed it?"
    },
    {
        "id": "mv-083",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a movie that sparked a two-hour conversation with friends afterward?"
    },
    {
        "id": "mv-084",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Which actor surprised you most by stepping out of their usual type into a deep role?"
    },
    {
        "id": "mv-085",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think cinema is more powerful for escaping reality or understanding reality?"
    },
    {
        "id": "mv-086",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a film that gave you empathy for someone whose life looks nothing like yours?"
    },
    {
        "id": "mv-087",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could direct a movie about one real historical moment, which moment?"
    },
    {
        "id": "mv-088",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a TV finale that felt emotionally earned and true to the characters?"
    },
    {
        "id": "mv-089",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a movie about music, art, or dedication that inspired you to work on your own craft?"
    },
    {
        "id": "mv-090",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think movies based on true stories have a duty to stay strictly accurate?"
    },
    {
        "id": "mv-091",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a short film or indie film you stumbled upon that left a lasting mark?"
    },
    {
        "id": "mv-092",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which movie scene—with almost no dialogue—told an entire story visually?"
    },
    {
        "id": "mv-093",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a film that everyone else loved that felt hollow to you, and why?"
    },
    {
        "id": "mv-094",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think modern streaming makes films more disposable, or helps diverse stories get told?"
    },
    {
        "id": "mv-095",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could write one extra quiet scene for your favorite movie, what happens in it?"
    },
    {
        "id": "mv-096",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a movie about growing up that feels painfully honest?"
    },
    {
        "id": "mv-097",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Which fictional detective, leader, or mentor from film would you trust in real life?"
    },
    {
        "id": "mv-098",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a film that taught you something about a culture or era you knew nothing about?"
    },
    {
        "id": "mv-099",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think great storytelling requires conflict, or can quiet films be just as powerful?"
    },
    {
        "id": "mv-100",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "If you had to pick one film to show an alien visitor what being human feels like, which film?"
    },
    {
        "id": "gm-001",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a board game or party game that always turns everyone into dramatic actors?"
    },
    {
        "id": "gm-002",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could live inside any video game world as a totally safe shopkeeper, which game?"
    },
    {
        "id": "gm-003",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest glitch or physics bug you ever saw in a game?"
    },
    {
        "id": "gm-004",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to survive a zombie or alien invasion using only the items in the last game you played, how do you do?"
    },
    {
        "id": "gm-005",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the most absurd house rule your family or friends added to Monopoly or Uno?"
    },
    {
        "id": "gm-006",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could have a real-life 'undo last 10 seconds' button from a game, when would you mash it?"
    },
    {
        "id": "gm-007",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a childhood playground game—like freeze tag or hide-and-seek—that would be hilarious if adults played it seriously?"
    },
    {
        "id": "gm-008",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you customize your character for an hour until they look ridiculous, or jump straight in?"
    },
    {
        "id": "gm-009",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a bluffing game where you cannot keep a straight face to save your life?"
    },
    {
        "id": "gm-010",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could add one chaotic rule to chess to spice it up, what changes?"
    },
    {
        "id": "gm-011",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a game where half the fun is just laughing at your teammates' mistakes?"
    },
    {
        "id": "gm-012",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you won a golden trophy in any silly mini-game—like Mario Kart or bowling—which one?"
    },
    {
        "id": "gm-013",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a game you tried once and immediately realized you were hilariously bad at?"
    },
    {
        "id": "gm-014",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your daily chores earned XP and leveled you up, which chore gives the most XP?"
    },
    {
        "id": "gm-015",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny trash-talk phrase or celebration dance you use when you win?"
    },
    {
        "id": "gm-016",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could summon one power-up mushroom, shield, or fast-travel point in real life, which one?"
    },
    {
        "id": "gm-017",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a card game or dice game you can teach someone in 60 seconds that gets wild fast?"
    },
    {
        "id": "gm-018",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever had a dramatic comeback win when everyone thought you were finished?"
    },
    {
        "id": "gm-019",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a carnival or arcade game you always spend too many tokens trying to win?"
    },
    {
        "id": "gm-020",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could voice-act any video game character or NPC, what would your catchphrase be?"
    },
    {
        "id": "gm-021",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a game that looks cute and innocent, then secretly ruins alliances?"
    },
    {
        "id": "gm-022",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to beat a boss level to unlock Friday evening, what does that boss look like?"
    },
    {
        "id": "gm-023",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a trivia category where you unexpectedly dominate?"
    },
    {
        "id": "gm-024",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you ever try the mischievous path in games just to see what happens?"
    },
    {
        "id": "gm-025",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a rhythm or dance game that got your heart racing and everyone laughing?"
    },
    {
        "id": "gm-026",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could invent a terrible, hilarious board game, what would players have to do?"
    },
    {
        "id": "gm-027",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a game piece or token color you refuse to let anyone else take?"
    },
    {
        "id": "gm-028",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever played a game with someone who misunderstood one rule the entire time?"
    },
    {
        "id": "gm-029",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is an escape-room puzzle or riddle that stumped your whole group in a funny way?"
    },
    {
        "id": "gm-030",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could bring three friends together for a chaotic game night tonight, what is on the table?"
    },
    {
        "id": "gm-031",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a mobile game you downloaded 'just to try' and accidentally played for hours?"
    },
    {
        "id": "gm-032",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you prefer games of pure skill, or games with pure luck and chaos?"
    },
    {
        "id": "gm-033",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a retro arcade game you still think is ridiculously fun?"
    },
    {
        "id": "gm-034",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your go-to icebreaker game for a room of strangers?"
    },
    {
        "id": "gm-035",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cozy farming, building, or life-sim game you can relax in for hours?"
    },
    {
        "id": "gm-036",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What was the very first video game, board game, or card game you remember playing?"
    },
    {
        "id": "gm-037",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a puzzle, word game, or Sudoku you play quietly to unwind?"
    },
    {
        "id": "gm-038",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer playing with a controller, mouse and keyboard, or physical cards and dice?"
    },
    {
        "id": "gm-039",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which video game soundtrack is so relaxing you listen to it while studying or working?"
    },
    {
        "id": "gm-040",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a game you have replayed simply because the world feels comforting?"
    },
    {
        "id": "gm-041",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy jigsaw puzzles, crosswords, or Wordle with morning coffee?"
    },
    {
        "id": "gm-042",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a two-player game that is perfect for a rainy evening indoors?"
    },
    {
        "id": "gm-043",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer exploring open worlds at your own pace or following structured levels?"
    },
    {
        "id": "gm-044",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a game you love playing on a train, bus, or flight?"
    },
    {
        "id": "gm-045",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer cooperative games where everyone teams up or friendly competition?"
    },
    {
        "id": "gm-046",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a classic 52-card deck game your family plays on holidays?"
    },
    {
        "id": "gm-047",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy city-building or tycoon games where you quietly design towns?"
    },
    {
        "id": "gm-048",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a relaxing puzzle game you play before going to sleep?"
    },
    {
        "id": "gm-049",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like reading the instruction manual carefully or learning as you go?"
    },
    {
        "id": "gm-050",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a game you played with siblings or cousins growing up that brings back warm memories?"
    },
    {
        "id": "gm-051",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer bright, hand-drawn art styles or realistic 3D graphics?"
    },
    {
        "id": "gm-052",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a miniature, tile, or wooden board game that feels satisfying just to touch?"
    },
    {
        "id": "gm-053",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy watching cozy gameplay streams or speedruns to relax?"
    },
    {
        "id": "gm-054",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a browser or flash game from years ago you remember fondly?"
    },
    {
        "id": "gm-055",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer short 10-minute rounds or slow, thoughtful weekend sessions?"
    },
    {
        "id": "gm-056",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a traditional board or tile game from your country or culture?"
    },
    {
        "id": "gm-057",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy word games and vocabulary puzzles in a second language?"
    },
    {
        "id": "gm-058",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a game that feels like taking a quiet digital vacation?"
    },
    {
        "id": "gm-059",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer playing solo in silence or chatting casually on voice?"
    },
    {
        "id": "gm-060",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a sports or racing game you enjoy playing casually with friends?"
    },
    {
        "id": "gm-061",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like collecting every little item in a game or just enjoying the main journey?"
    },
    {
        "id": "gm-062",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a board game on your shelf you are waiting for a calm Sunday to play?"
    },
    {
        "id": "gm-063",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer turn-based games where you can sip tea while thinking?"
    },
    {
        "id": "gm-064",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a game whose scenery—forests, oceans, cozy towns—you love just walking through?"
    },
    {
        "id": "gm-065",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy scavenger hunts or geocaching outdoors?"
    },
    {
        "id": "gm-066",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a game you introduced to a friend and watched them fall in love with?"
    },
    {
        "id": "gm-067",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could only keep three games—digital or physical—for five years, which three?"
    },
    {
        "id": "gm-068",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a video game or story-driven game that genuinely surprised you with an emotional story?"
    },
    {
        "id": "gm-069",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What game taught you the hardest lesson about patience, planning, or teamwork?"
    },
    {
        "id": "gm-070",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think video games deserve to be treated as a serious art form like film and literature?"
    },
    {
        "id": "gm-071",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a game with moral choices that actually made you pause and think before clicking?"
    },
    {
        "id": "gm-072",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever made a real, lasting friendship through an online or tabletop game?"
    },
    {
        "id": "gm-073",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think humans have loved inventing games across every culture in history?"
    },
    {
        "id": "gm-074",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a game that taught you a real-world skill like geography, strategy, or communication?"
    },
    {
        "id": "gm-075",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think physical board games create better human connection than digital multiplayer?"
    },
    {
        "id": "gm-076",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a game truly fair, and when does competition stop being fun?"
    },
    {
        "id": "gm-077",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever played a game that changed how you look at history, war, or society?"
    },
    {
        "id": "gm-078",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a role-playing character you created that felt like exploring another side of yourself?"
    },
    {
        "id": "gm-079",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think losing gracefully is harder—and more revealing—than winning?"
    },
    {
        "id": "gm-080",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a game that took you dozens of tries to beat, and what kept you going?"
    },
    {
        "id": "gm-081",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "How does playing a game together help people connect even when they barely share a language?"
    },
    {
        "id": "gm-082",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the difference between a game that respects your time and one designed just to hook you?"
    },
    {
        "id": "gm-083",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think luck in games teaches us something true about real life?"
    },
    {
        "id": "gm-084",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a cooperative game moment where everyone had to trust each other completely?"
    },
    {
        "id": "gm-085",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever noticed how differently people behave when given anonymous power in a game?"
    },
    {
        "id": "gm-086",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a puzzle or mystery game that made you realize how your own brain solves problems?"
    },
    {
        "id": "gm-087",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think adults forget how to play just for the sake of playing?"
    },
    {
        "id": "gm-088",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a game world whose philosophy, lore, or themes stayed with you for years?"
    },
    {
        "id": "gm-089",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has gaming changed from living-room split-screen to global online lobbies?"
    },
    {
        "id": "gm-090",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a game you outgrew, and what does that say about how your tastes evolved?"
    },
    {
        "id": "gm-091",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think cheering for teammates or helping beginners is the best part of multiplayer?"
    },
    {
        "id": "gm-092",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a game mechanic feel deeply satisfying rather than repetitive?"
    },
    {
        "id": "gm-093",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever learned empathy by playing through a story from someone else's perspective?"
    },
    {
        "id": "gm-094",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think esports require the same mental discipline as traditional sports?"
    },
    {
        "id": "gm-095",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a childhood game that taught you how to negotiate rules with other kids?"
    },
    {
        "id": "gm-096",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you balance enjoying games as a hobby without letting them eat all your sleep?"
    },
    {
        "id": "gm-097",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a game ending that felt bittersweet or thought-provoking?"
    },
    {
        "id": "gm-098",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could design a game meant purely to bring strangers together kindly, how would it work?"
    },
    {
        "id": "gm-099",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What does the way someone plays a board game tell you about their real-life personality?"
    },
    {
        "id": "gm-100",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a game truly unforgettable years after you stop playing it?"
    },
    {
        "id": "hb-001",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hobby you tried once and immediately realized you had zero natural talent for—but still laughed?"
    },
    {
        "id": "hb-002",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you were given $500 tonight that could ONLY be spent on a wild new hobby, what are you buying?"
    },
    {
        "id": "hb-003",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a small party trick—like juggling, origami, or magic—you wish you could pull off?"
    },
    {
        "id": "hb-004",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the weirdest or funniest DIY project you ever attempted?"
    },
    {
        "id": "hb-005",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could turn any mundane chore into an Olympic hobby sport, which chore wins you gold?"
    },
    {
        "id": "hb-006",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a niche hobby someone you know has that sounds completely made up until you see it?"
    },
    {
        "id": "hb-007",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever bought all the gear for a hobby, used it twice, and turned it into room decor?"
    },
    {
        "id": "hb-008",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you opened a quirky weekend club in your neighborhood, what would the club do?"
    },
    {
        "id": "hb-009",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hobby that looks ridiculously easy in short videos until you try it yourself?"
    },
    {
        "id": "hb-010",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the ugliest or funniest handmade thing you ever created and kept anyway?"
    },
    {
        "id": "hb-011",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could instantly master one flashy skill just to surprise your friends, what is it?"
    },
    {
        "id": "hb-012",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you enjoy thrifting or flea-market hunting for weird treasures?"
    },
    {
        "id": "hb-013",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a childhood collection—stickers, rocks, cards, bottle caps—you took way too seriously?"
    },
    {
        "id": "hb-014",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to enter a local talent show tomorrow with a hobby, what is your act?"
    },
    {
        "id": "hb-015",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hobby you started purely because a friend dragged you along?"
    },
    {
        "id": "hb-016",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever tried baking or decorating a cake that looked nothing like the picture?"
    },
    {
        "id": "hb-017",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hobby that guarantees messy hands or paint on your clothes?"
    },
    {
        "id": "hb-018",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could build a giant LEGO set or model of anything in the world, what are you building?"
    },
    {
        "id": "hb-019",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a dance style you love trying at parties even if you do not know the steps?"
    },
    {
        "id": "hb-020",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you enjoy karaoke, improv comedy, or acting out dramatic scenes for fun?"
    },
    {
        "id": "hb-021",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hobby where being terrible at it is half the entertainment?"
    },
    {
        "id": "hb-022",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could borrow a friend's cool hobby setup—pottery wheel, telescope, drone—for one weekend, which one?"
    },
    {
        "id": "hb-023",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a bizarre food or drink hobby—like making hot sauce or crazy latte art—you want to try?"
    },
    {
        "id": "hb-024",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever gotten weirdly competitive about a casual hobby like bowling or trivia?"
    },
    {
        "id": "hb-025",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hobby you secretly watch experts do on YouTube at 1 a.m.?"
    },
    {
        "id": "hb-026",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to teach a 5-minute crash course in a fun skill right now, what are we learning?"
    },
    {
        "id": "hb-027",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hobby that gives you the best excuse to wear funny gear or aprons?"
    },
    {
        "id": "hb-028",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever customized or painted your own sneakers, mug, or phone case?"
    },
    {
        "id": "hb-029",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a seasonal hobby—like carving pumpkins or building snow forts—you still love?"
    },
    {
        "id": "hb-030",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could start a band, podcast, or food truck with friends as a hobby, which one?"
    },
    {
        "id": "hb-031",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a board-building or miniature-painting hobby that looks oddly satisfying?"
    },
    {
        "id": "hb-032",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you enjoy geocaching or turning normal walks into treasure hunts?"
    },
    {
        "id": "hb-033",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hobby you only do on vacation because you feel fearless away from home?"
    },
    {
        "id": "hb-034",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest compliment someone gave something you made?"
    },
    {
        "id": "hb-035",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a hobby you have kept for years that reliably brings you quiet joy?"
    },
    {
        "id": "hb-036",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer hobbies you do with your hands or mental hobbies like reading and puzzles?"
    },
    {
        "id": "hb-037",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a hobby that helps you completely forget about stress after work or school?"
    },
    {
        "id": "hb-038",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy taking care of houseplants, herbs, or a small balcony garden?"
    },
    {
        "id": "hb-039",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a relaxing evening hobby that does not involve a phone or TV screen?"
    },
    {
        "id": "hb-040",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy photography—capturing landscapes, street corners, food, or clouds?"
    },
    {
        "id": "hb-041",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a hobby you can enjoy in just 15 quiet minutes a day?"
    },
    {
        "id": "hb-042",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like making playlists or curating music for different moods and seasons?"
    },
    {
        "id": "hb-043",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cozy rainy-weekend hobby—like baking bread, sketching, or knitting?"
    },
    {
        "id": "hb-044",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy stargazing, birdwatching, or noticing trees on slow walks?"
    },
    {
        "id": "hb-045",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a culinary hobby—tea tasting, coffee brewing, or pasta making—you enjoy?"
    },
    {
        "id": "hb-046",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer solo creative time with music on or chatting while crafting with friends?"
    },
    {
        "id": "hb-047",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a hobby that gets you outside in cool morning air?"
    },
    {
        "id": "hb-048",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy journaling, scrapbooking, or keeping a travel notebook?"
    },
    {
        "id": "hb-049",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a tool or notebook for your hobby that simply feels great to use?"
    },
    {
        "id": "hb-050",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy calligraphy, fountain pens, or neat handwriting?"
    },
    {
        "id": "hb-051",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a physical hobby—like swimming, yoga, or cycling—that feels peaceful rather than intense?"
    },
    {
        "id": "hb-052",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like browsing farmers' markets, bookstores, or craft fairs on weekends?"
    },
    {
        "id": "hb-053",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a hobby you gave up for a while and recently came back to?"
    },
    {
        "id": "hb-054",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer following step-by-step patterns or improvising freely?"
    },
    {
        "id": "hb-055",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple DIY home project that made your space feel warmer?"
    },
    {
        "id": "hb-056",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you enjoy pressing flowers, collecting sea glass, or organizing photo albums?"
    },
    {
        "id": "hb-057",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a slow, meditative hobby you would love to try in retirement?"
    },
    {
        "id": "hb-058",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like keeping a reading log, movie diary, or recipe binder?"
    },
    {
        "id": "hb-059",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a hobby you share quietly with a parent, sibling, or close friend?"
    },
    {
        "id": "hb-060",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy woodworking, mending clothes, or fixing bicycles?"
    },
    {
        "id": "hb-061",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a hobby that makes great homemade gifts for birthdays?"
    },
    {
        "id": "hb-062",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer indoor hobbies by a window or outdoor hobbies in parks?"
    },
    {
        "id": "hb-063",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a cultural craft or folk art from your country you admire?"
    },
    {
        "id": "hb-064",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy crosswords, chess puzzles, or logic grids with a hot drink?"
    },
    {
        "id": "hb-065",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a hobby that pairs perfectly with listening to an audiobook?"
    },
    {
        "id": "hb-066",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a hobby project you are looking forward to working on this month?"
    },
    {
        "id": "hb-067",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you had five extra free hours every week, how would you spend them?"
    },
    {
        "id": "hb-068",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "How did your favorite hobby find you, and why has it stayed in your life?"
    },
    {
        "id": "hb-069",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a hobby that taught you the most about patience and letting go of perfection?"
    },
    {
        "id": "hb-070",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think everyone needs at least one creative outlet they never try to monetize?"
    },
    {
        "id": "hb-071",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is something handmade you created that carries real emotional meaning for you?"
    },
    {
        "id": "hb-072",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "How has a hobby helped you through a stressful, lonely, or uncertain season of life?"
    },
    {
        "id": "hb-073",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a hobby that introduced you to people from totally different backgrounds or countries?"
    },
    {
        "id": "hb-074",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think being a beginner at something new as an adult is good for the ego?"
    },
    {
        "id": "hb-075",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a skill from a hobby that unexpectedly made you better at your job or relationships?"
    },
    {
        "id": "hb-076",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think humans still love making things by hand in an automated world?"
    },
    {
        "id": "hb-077",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a creative hobby you keep completely private—just for yourself—without posting online?"
    },
    {
        "id": "hb-078",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever noticed how a slow hobby changes the way you experience time?"
    },
    {
        "id": "hb-079",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a childhood hobby you wish you had never stopped doing?"
    },
    {
        "id": "hb-080",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you prefer hobbies focused on a finished result or hobbies where the process is the point?"
    },
    {
        "id": "hb-081",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a hobby that taught you it is okay to be bad at something before you get good?"
    },
    {
        "id": "hb-082",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "How do hobbies reveal who we are when nobody is paying or grading us?"
    },
    {
        "id": "hb-083",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a traditional skill from an older generation you want to learn before it fades?"
    },
    {
        "id": "hb-084",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever restored or repaired something old instead of throwing it away, and how did it feel?"
    },
    {
        "id": "hb-085",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a hobby that makes you pay closer attention to small details in the everyday world?"
    },
    {
        "id": "hb-086",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think social media helps niche hobbies thrive or turns fun into comparison?"
    },
    {
        "id": "hb-087",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a hobby you started to meet people, and what did you learn about community?"
    },
    {
        "id": "hb-088",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "How does doing something with your hands affect your mind when you feel overwhelmed?"
    },
    {
        "id": "hb-089",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a hobby where you love looking back at how much you grew over a year?"
    },
    {
        "id": "hb-090",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever shared a hobby with someone across a language barrier and connected instantly?"
    },
    {
        "id": "hb-091",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a hobby you would love to master purely for personal fulfillment—even if nobody ever sees it?"
    },
    {
        "id": "hb-092",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think perfectionism kills more hobbies than lack of time?"
    },
    {
        "id": "hb-093",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a moment during a hobby when you felt completely 'in the flow' and forgot everything else?"
    },
    {
        "id": "hb-094",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you choose between deepening one lifelong craft versus exploring ten new ones?"
    },
    {
        "id": "hb-095",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a community project or volunteer hobby that gave you a sense of purpose?"
    },
    {
        "id": "hb-096",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What did your parents' or grandparents' hobbies teach you about their generation?"
    },
    {
        "id": "hb-097",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think curiosity matters more than talent when picking up a new craft?"
    },
    {
        "id": "hb-098",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a hobby that changed what you notice when you travel?"
    },
    {
        "id": "hb-099",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could pass down one skill or hobby to future generations, which one?"
    },
    {
        "id": "hb-100",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a hobby feel like an essential part of who you are?"
    },
    {
        "id": "pl-001",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If every city had to pick an animal to serve as honorary mayor, which animal runs your hometown best?"
    },
    {
        "id": "pl-002",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a tiny, harmless law you would pass tomorrow just to make daily life more pleasant?"
    },
    {
        "id": "pl-003",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If politicians had to settle minor debates with a friendly game of chess or Mario Kart, would you watch?"
    },
    {
        "id": "pl-004",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest or strangest real local law or street sign you have ever heard of?"
    },
    {
        "id": "pl-005",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could add one silly national holiday to the calendar—like 'Nap Tuesday'—what is it?"
    },
    {
        "id": "pl-006",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your neighborhood had its own flag, what three things would be drawn on it?"
    },
    {
        "id": "pl-007",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a tiny annoyance—like loud speakerphones on buses—that you would playfully make illegal?"
    },
    {
        "id": "pl-008",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If you were mayor for just 24 hours with a magic wand for one fun park upgrade, what do you build?"
    },
    {
        "id": "pl-009",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should public fountains be allowed to run sparkling water on Fridays?"
    },
    {
        "id": "pl-010",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If every country had to enter a dish instead of a speech at a global summit, what does your country bring?"
    },
    {
        "id": "pl-011",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a funny campaign slogan you would put on a poster if you ran for class or neighborhood president?"
    },
    {
        "id": "pl-012",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If taxes came with a fun receipt showing 'Your $5 bought 3 park benches and 1 tree', would people smile more?"
    },
    {
        "id": "pl-013",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a bizarre historical rule—like old taxes on hats or beards—that cracks you up?"
    },
    {
        "id": "pl-014",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If cities replaced boring crosswalk beeps with pleasant musical chords, what tune plays?"
    },
    {
        "id": "pl-015",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a harmless neighborhood dispute—like leaf blowers at 7 a.m.—that deserves a peace treaty?"
    },
    {
        "id": "pl-016",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If every town hall meeting started with free snacks, how much faster would attendance double?"
    },
    {
        "id": "pl-017",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should every public library be allowed to have a resident cat?"
    },
    {
        "id": "pl-018",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could rename one boring government building to sound welcoming, what do you call it?"
    },
    {
        "id": "pl-019",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a traffic rule from another country that seems chaotic or genius at first glance?"
    },
    {
        "id": "pl-020",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If cities had to paint all buses a cheerful color, which color wins?"
    },
    {
        "id": "pl-021",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should dog parks and cat cafes receive official 'happiness infrastructure' funding?"
    },
    {
        "id": "pl-022",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could require one life skill—like parallel parking or making soup—for citizenship, what?"
    },
    {
        "id": "pl-023",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest name of a real town, street, or district in your country?"
    },
    {
        "id": "pl-024",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If every new building had to include a slide next to the stairs, would people take the stairs more?"
    },
    {
        "id": "pl-025",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a playful rule you would add to public parks—like mandatory hammock zones?"
    },
    {
        "id": "pl-026",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If diplomatic meetings were held while walking dogs in a park, would agreements happen faster?"
    },
    {
        "id": "pl-027",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should national anthems have a cheerful remix for sports victories?"
    },
    {
        "id": "pl-028",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could declare one comfort food a 'protected cultural treasure', which dish wins?"
    },
    {
        "id": "pl-029",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a tiny civic upgrade—like free air pumps for bikes—that feels like magic when you find it?"
    },
    {
        "id": "pl-030",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If every city block got a surprise budget for one whimsical street art piece, what do you pick?"
    },
    {
        "id": "pl-031",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should Monday mornings have a legal 'no loud meetings before 10 a.m.' rule?"
    },
    {
        "id": "pl-032",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If aliens asked who is in charge of Earth and we showed them a neighborhood potluck, what happens?"
    },
    {
        "id": "pl-033",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a rule from a board game that would actually work weirdly well in real life?"
    },
    {
        "id": "pl-034",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you won a raffle to name a new bridge or ferry boat, what name are you submitting?"
    },
    {
        "id": "pl-035",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "What public service—like libraries, parks, transit, or healthcare—do you appreciate most day to day?"
    },
    {
        "id": "pl-036",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What makes a neighborhood feel well-cared-for and pleasant to walk through?"
    },
    {
        "id": "pl-037",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a public park, library, or community center in your area that everyone loves?"
    },
    {
        "id": "pl-038",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is it better for cities to invest more in buses and trains or safer bike and walking paths?"
    },
    {
        "id": "pl-039",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple change in your town's streets that would make daily errands easier?"
    },
    {
        "id": "pl-040",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a public library service today that surprises people who haven't visited in years?"
    },
    {
        "id": "pl-041",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy visiting local farmers' markets and public squares on weekends?"
    },
    {
        "id": "pl-042",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a small civic habit—like sorting recycling or returning library books—you feel good about?"
    },
    {
        "id": "pl-043",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should cities plant more shade trees along sidewalks for hot summer days?"
    },
    {
        "id": "pl-044",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer living in a lively walkable district or a quiet residential town?"
    },
    {
        "id": "pl-045",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a public transit system you rode—home or abroad—that felt super smooth?"
    },
    {
        "id": "pl-046",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "How do neighbors in your area usually organize small cleanups or community events?"
    },
    {
        "id": "pl-047",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should public museums and botanical gardens be free for local residents?"
    },
    {
        "id": "pl-048",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a pedestrian-only street or waterfront promenade you love strolling on?"
    },
    {
        "id": "pl-049",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do national holidays usually feel in your city—quiet or full of street events?"
    },
    {
        "id": "pl-050",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one nice thing your local city council or neighborhood did recently?"
    },
    {
        "id": "pl-051",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer reading local community news or mostly skipping daily headlines?"
    },
    {
        "id": "pl-052",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "What makes a public space—benches, lighting, shade, clean water—inviting to sit in?"
    },
    {
        "id": "pl-053",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should cities have more free public drinking fountains and clean restrooms?"
    },
    {
        "id": "pl-054",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a sister-city or student exchange program you think is a lovely idea?"
    },
    {
        "id": "pl-055",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "How does public lighting and street design change how cozy a city feels at night?"
    },
    {
        "id": "pl-056",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you enjoy community gardens where neighbors grow herbs and vegetables together?"
    },
    {
        "id": "pl-057",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a local small business street you hope stays independent and thriving?"
    },
    {
        "id": "pl-058",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should airports and train stations have quiet zones with zero announcements?"
    },
    {
        "id": "pl-059",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a simple recycling or deposit-return bottle system you wish existed everywhere?"
    },
    {
        "id": "pl-060",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do rural towns and small villages keep their community spirit strong?"
    },
    {
        "id": "pl-061",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think neighborhood bulletin boards and local newsletters still bring people together?"
    },
    {
        "id": "pl-062",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a peaceful public monument, bridge, or fountain in your country?"
    },
    {
        "id": "pl-063",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should new apartment buildings include shared rooftop gardens or courtyard spaces?"
    },
    {
        "id": "pl-064",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do people in your region prepare public roads and transit for heavy rain or snow?"
    },
    {
        "id": "pl-065",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a community volunteer role—like coaching kids or helping seniors—you admire?"
    },
    {
        "id": "pl-066",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like when cities host free outdoor movie nights or concerts in the park?"
    },
    {
        "id": "pl-067",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one practical improvement you would love to see on your own street?"
    },
    {
        "id": "pl-068",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What qualities matter most to you when deciding if a public leader is genuinely trustworthy?"
    },
    {
        "id": "pl-069",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should voting be mandatory like in some countries, or remain a personal choice?"
    },
    {
        "id": "pl-070",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How should societies balance individual digital privacy with public safety?"
    },
    {
        "id": "pl-071",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How can people with strongly opposing views disagree respectfully and still be good neighbors?"
    },
    {
        "id": "pl-072",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the most important responsibility a citizen has toward their community?"
    },
    {
        "id": "pl-073",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How should cities keep housing affordable as populations and remote work grow?"
    },
    {
        "id": "pl-074",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a law or public policy from another country that you think works remarkably well?"
    },
    {
        "id": "pl-075",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How can societies reduce polarization and encourage calm, fact-based conversation?"
    },
    {
        "id": "pl-076",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "Should governments prioritize solving urgent short-term problems or investing in 30-year goals?"
    },
    {
        "id": "pl-077",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How important is an independent local press for keeping towns and cities accountable?"
    },
    {
        "id": "pl-078",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How can countries cooperate more effectively on shared challenges like clean water and climate?"
    },
    {
        "id": "pl-079",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "Is it better when political power sits close to local towns, or centralized nationally?"
    },
    {
        "id": "pl-080",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How should societies prepare workers when AI and automation reshape whole industries?"
    },
    {
        "id": "pl-081",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a public debate genuinely constructive instead of just performative?"
    },
    {
        "id": "pl-082",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "Should basic internet access be treated as an essential public utility for everyone?"
    },
    {
        "id": "pl-083",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How can public schools ensure equal opportunity regardless of a neighborhood's wealth?"
    },
    {
        "id": "pl-084",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the difference between healthy compromise and abandoning core principles?"
    },
    {
        "id": "pl-085",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can communities prevent loneliness and isolation among elderly residents?"
    },
    {
        "id": "pl-086",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "Should consumer 'right to repair'—fixing your own phone or appliance—be protected by law?"
    },
    {
        "id": "pl-087",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can countries welcome newcomers while helping everyone integrate with dignity?"
    },
    {
        "id": "pl-088",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think participatory budgeting—where residents vote on part of a city budget—works?"
    },
    {
        "id": "pl-089",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How can societies ensure new technologies benefit ordinary workers, not just a tiny few?"
    },
    {
        "id": "pl-090",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a historical civic reform or peaceful movement that still inspires you?"
    },
    {
        "id": "pl-091",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "Should public officials have strict term limits across every branch of government?"
    },
    {
        "id": "pl-092",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How can we teach media literacy so citizens spot misleading headlines early?"
    },
    {
        "id": "pl-093",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How should societies balance preserving historic heritage with building modern infrastructure?"
    },
    {
        "id": "pl-094",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What does 'good leadership' look like during an unexpected crisis compared to calm times?"
    },
    {
        "id": "pl-095",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can countries protect oceans, forests, and wildlife across shared borders?"
    },
    {
        "id": "pl-096",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "Should high-speed rail and clean transit replace short flights wherever geography allows?"
    },
    {
        "id": "pl-097",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How can workplaces and public policy make raising a family less exhausting?"
    },
    {
        "id": "pl-098",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one civic value people across very different countries almost universally agree on?"
    },
    {
        "id": "pl-099",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How does talking with people from other nations change your view of global affairs?"
    },
    {
        "id": "pl-100",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "If you were mayor of your hometown for one year with a real budget, what is your top priority?"
    },
    {
        "id": "rl-001",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest harmless quirk a partner, crush, or family member has?"
    },
    {
        "id": "rl-002",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a playful, low-budget date or hangout idea that beats an expensive dinner?"
    },
    {
        "id": "rl-003",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a silly debate—like thermostat temperature or dishwasher loading—people in a home always have?"
    },
    {
        "id": "rl-004",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If two people had to pass a 'grocery shopping together' test before getting serious, what happens?"
    },
    {
        "id": "rl-005",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny misunderstanding caused by texting tone that would never happen in person?"
    },
    {
        "id": "rl-006",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could create a tiny, silly annual tradition with someone you love, what is it?"
    },
    {
        "id": "rl-007",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a movie cliché about romance that makes you laugh because real life is nothing like it?"
    },
    {
        "id": "rl-008",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever seen an older couple bickering playfully in a way that was actually adorable?"
    },
    {
        "id": "rl-009",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny nickname you or your family use for someone you love?"
    },
    {
        "id": "rl-010",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If two people are sharing fries, is 'I'm not hungry, I'll just have one' a real rule violation?"
    },
    {
        "id": "rl-011",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a board game or puzzle that tests how well two people actually team up?"
    },
    {
        "id": "rl-012",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to cook a surprise meal for someone tonight with zero recipe, what is on the plate?"
    },
    {
        "id": "rl-013",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny habit you know you bring into a shared home?"
    },
    {
        "id": "rl-014",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "Do you think assembling flat-pack furniture together is the ultimate relationship test?"
    },
    {
        "id": "rl-015",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a cute or funny way someone in your family shows they care without saying it?"
    },
    {
        "id": "rl-016",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could plan a surprise afternoon with zero phones allowed, what fun activity do you pick?"
    },
    {
        "id": "rl-017",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a silly song you and someone close to you always sing in the car?"
    },
    {
        "id": "rl-018",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever met a partner's or friend's pet and felt like you had to win the pet's approval first?"
    },
    {
        "id": "rl-019",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a funny cultural difference in dating or family habits you heard about?"
    },
    {
        "id": "rl-020",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If two people have totally opposite sleep schedules, how does the morning person survive?"
    },
    {
        "id": "rl-021",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a playful 'green flag'—like returning shopping carts or being kind to waiters—that wins you over?"
    },
    {
        "id": "rl-022",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you think sharing your exact favorite snack without asking is true love?"
    },
    {
        "id": "rl-023",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny first-date or first-meeting icebreaker question?"
    },
    {
        "id": "rl-024",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you wrote a two-line user manual for getting along with you, what is line one?"
    },
    {
        "id": "rl-025",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a terrible piece of relationship advice from movies that nobody should ever follow?"
    },
    {
        "id": "rl-026",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever laughed so hard during a serious moment with someone that it fixed the mood?"
    },
    {
        "id": "rl-027",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a cute ritual—like bringing back a tiny pastry—that feels better than grand gifts?"
    },
    {
        "id": "rl-028",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If two people disagree on spicy food or pineapple pizza, can peace still be kept?"
    },
    {
        "id": "rl-029",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny story about meeting someone's parents or extended family?"
    },
    {
        "id": "rl-030",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "Do you prefer surprise celebrations or dropping obvious hints about what you want?"
    },
    {
        "id": "rl-031",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a lighthearted question that reveals someone's personality faster than 'what do you do?'"
    },
    {
        "id": "rl-032",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you and someone you care about had a joint karaoke song, what is it?"
    },
    {
        "id": "rl-033",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a tiny gesture—like saving the last bite—that makes you smile every time?"
    },
    {
        "id": "rl-034",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny 'rules of the house' sign you would hang in your kitchen?"
    },
    {
        "id": "rl-035",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you usually show someone you care—words, quality time, small favors, or gifts?"
    },
    {
        "id": "rl-036",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple daily gesture from someone close to you that means a lot?"
    },
    {
        "id": "rl-037",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What makes a shared home feel calm, warm, and welcoming?"
    },
    {
        "id": "rl-038",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer resolving a small misunderstanding right away or taking a short walk first?"
    },
    {
        "id": "rl-039",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a peaceful evening at home like with someone you care about?"
    },
    {
        "id": "rl-040",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think shared meals without phones make a noticeable difference in closeness?"
    },
    {
        "id": "rl-041",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a shared ritual—like morning coffee or Sunday walks—you really enjoy?"
    },
    {
        "id": "rl-042",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you prefer to be comforted after a stressful day—advice, a hug, or quiet company?"
    },
    {
        "id": "rl-043",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a small tradition two people can build that feels uniquely theirs?"
    },
    {
        "id": "rl-044",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How important is it to be able to sit together comfortably in total silence?"
    },
    {
        "id": "rl-045",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy cooking together, traveling together, or doing quiet hobbies side by side?"
    },
    {
        "id": "rl-046",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a simple check-in question that opens up real conversation beyond 'how was your day?'"
    },
    {
        "id": "rl-047",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you balance spending time with a partner, friends, family, and yourself?"
    },
    {
        "id": "rl-048",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a book or film that portrayed a warm, realistic relationship well?"
    },
    {
        "id": "rl-049",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you think writing a short handwritten note still feels special today?"
    },
    {
        "id": "rl-050",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you celebrate small milestones or each other's everyday wins?"
    },
    {
        "id": "rl-051",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a kindness you saw between an older couple that made you smile?"
    },
    {
        "id": "rl-052",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you stay patient when two people have different daily energy levels?"
    },
    {
        "id": "rl-053",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer quiet weekend mornings together or going out for brunch and errands?"
    },
    {
        "id": "rl-054",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a cozy travel memory with someone you love?"
    },
    {
        "id": "rl-055",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you welcome a partner's friends or family so everyone feels relaxed?"
    },
    {
        "id": "rl-056",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one way your family or culture naturally expresses affection?"
    },
    {
        "id": "rl-057",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy learning about someone's childhood stories and family traditions?"
    },
    {
        "id": "rl-058",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you reconnect after a super busy month when schedules barely overlapped?"
    },
    {
        "id": "rl-059",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small boundary around phones or work that helps people stay present?"
    },
    {
        "id": "rl-060",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer planning trips together months ahead or picking a weekend spot last minute?"
    },
    {
        "id": "rl-061",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a thoughtful, simple way to say 'I was thinking of you today'?"
    },
    {
        "id": "rl-062",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you share everyday chores so nobody feels overloaded?"
    },
    {
        "id": "rl-063",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What makes a first conversation feel relaxed and natural instead of like an interview?"
    },
    {
        "id": "rl-064",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you think shared humor—laughing at the same small things—keeps life light?"
    },
    {
        "id": "rl-065",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a quiet weekend activity you love sharing with family or a partner?"
    },
    {
        "id": "rl-066",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you gracefully accept help or a compliment without brushing it off?"
    },
    {
        "id": "rl-067",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What makes you feel most appreciated by the people closest to you?"
    },
    {
        "id": "rl-068",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the single most important quality that builds lasting trust between two people?"
    },
    {
        "id": "rl-069",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What does 'feeling truly heard' look like when you are talking about something vulnerable?"
    },
    {
        "id": "rl-070",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you handle serious disagreements calmly without letting pride take over?"
    },
    {
        "id": "rl-071",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Is it more important in a close partnership to share hobbies or share core values?"
    },
    {
        "id": "rl-072",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a healthy boundary, and why does it actually protect closeness rather than block it?"
    },
    {
        "id": "rl-073",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think apologies mean more through words or consistent changed actions afterward?"
    },
    {
        "id": "rl-074",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a communication lesson you learned that improved every relationship in your life?"
    },
    {
        "id": "rl-075",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How can two people from different cultures or languages bridge emotional misunderstandings?"
    },
    {
        "id": "rl-076",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the difference between compromising fairly and losing yourself just to keep peace?"
    },
    {
        "id": "rl-077",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What does 'emotional maturity' look like in an everyday disagreement?"
    },
    {
        "id": "rl-078",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How important is having your own solo space and independent identity inside a close relationship?"
    },
    {
        "id": "rl-079",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a question two people should talk through honestly before building a life together?"
    },
    {
        "id": "rl-080",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How do family patterns from childhood quietly shape what we expect in adult relationships?"
    },
    {
        "id": "rl-081",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think people grow closer through big dramatic moments or ordinary Tuesday evenings?"
    },
    {
        "id": "rl-082",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can someone ask for emotional support clearly without feeling like a burden?"
    },
    {
        "id": "rl-083",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a habit you had to unlearn to become a gentler, better partner or family member?"
    },
    {
        "id": "rl-084",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you rebuild trust after a promise was broken or someone was hurt?"
    },
    {
        "id": "rl-085",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What does loyalty look like in quiet everyday life, not just in emergencies?"
    },
    {
        "id": "rl-086",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you support someone's big dream even when you feel nervous about the uncertainty?"
    },
    {
        "id": "rl-087",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a misunderstanding that happens often simply because two people express care differently?"
    },
    {
        "id": "rl-088",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you keep appreciation alive once the novelty settles into a long routine?"
    },
    {
        "id": "rl-089",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a non-negotiable value—like honesty, kindness, or respect—you never bend on?"
    },
    {
        "id": "rl-090",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How can two people express anger or frustration while still proving they are on the same team?"
    },
    {
        "id": "rl-091",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think people's needs in relationships evolve across different decades of life?"
    },
    {
        "id": "rl-092",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you know when you have truly forgiven someone and stopped keeping score?"
    },
    {
        "id": "rl-093",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a sign that two people have built genuine psychological safety together?"
    },
    {
        "id": "rl-094",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you balance giving someone space with making sure they never feel abandoned?"
    },
    {
        "id": "rl-095",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the kindest way to tell someone you are overwhelmed and need quiet time?"
    },
    {
        "id": "rl-096",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think curiosity about each other's inner world is the real secret to long-term closeness?"
    },
    {
        "id": "rl-097",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is something you learned about yourself only through being close to someone else?"
    },
    {
        "id": "rl-098",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you handle big life decisions—like moving cities—so both voices carry equal weight?"
    },
    {
        "id": "rl-099",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a piece of wisdom about love or partnership you wish you had learned earlier?"
    },
    {
        "id": "rl-100",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What does every healthy relationship—romantic, family, or close—need to survive hard seasons?"
    },
    {
        "id": "fr-001",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is an inside joke with your friends that makes zero sense to anyone else?"
    },
    {
        "id": "fr-002",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest misadventure or wrong turn you and a friend ever got into?"
    },
    {
        "id": "fr-003",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny nickname in your friend group and the story behind it?"
    },
    {
        "id": "fr-004",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your friend group had a reality show, what would the show be called?"
    },
    {
        "id": "fr-005",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a spontaneous 'are you free right now?' adventure you are glad you said yes to?"
    },
    {
        "id": "fr-006",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever laughed with a friend at the worst possible quiet moment—like a library or class?"
    },
    {
        "id": "fr-007",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a silly game night, karaoke night, or cooking disaster you remember fondly?"
    },
    {
        "id": "fr-008",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to survive on a deserted island with one of your friends, who is actually useful and who just brings snacks?"
    },
    {
        "id": "fr-009",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny photo or meme you and a friend send back and forth endlessly?"
    },
    {
        "id": "fr-010",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever had a friend talk you into trying a bold haircut, food, or ride?"
    },
    {
        "id": "fr-011",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a playful rivalry you have with a friend over a game, sport, or trivia?"
    },
    {
        "id": "fr-012",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "If your friends had to describe your personality as a type of weather or animal, what do they pick?"
    },
    {
        "id": "fr-013",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny travel delay or mishap that was only bearable because your friend was there?"
    },
    {
        "id": "fr-014",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you have a friend who is always 20 minutes late, and how does the group handle it?"
    },
    {
        "id": "fr-015",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a weird hobby or obsession a friend got you hooked on?"
    },
    {
        "id": "fr-016",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could book a chaotic weekend road trip with three friends tonight, who is the DJ and who is the navigator?"
    },
    {
        "id": "fr-017",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny gift a friend gave you that proved they know your humor?"
    },
    {
        "id": "fr-018",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever pulled off a surprise party for a friend and almost ruined the secret?"
    },
    {
        "id": "fr-019",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a group chat name you are oddly proud of?"
    },
    {
        "id": "fr-020",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you and your best friend opened a small business together just for laughs, what do you sell?"
    },
    {
        "id": "fr-021",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a childhood dare or backyard game you and neighborhood friends played nonstop?"
    },
    {
        "id": "fr-022",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever met someone and clicked so fast over a random comment that you became instant friends?"
    },
    {
        "id": "fr-023",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny story about helping a friend move or assemble furniture?"
    },
    {
        "id": "fr-024",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could teleport your long-distance friend into your living room for two hours tonight, what are you doing?"
    },
    {
        "id": "fr-025",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a harmless prank or April Fools joke you and your friends still talk about?"
    },
    {
        "id": "fr-026",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "Do you enjoy sending voice notes that accidentally turn into 8-minute podcasts?"
    },
    {
        "id": "fr-027",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a song that automatically makes you and your friends look at each other and grin?"
    },
    {
        "id": "fr-028",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever tried cooking a huge meal with friends and ended up ordering pizza?"
    },
    {
        "id": "fr-029",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny habit every single person in your friend group notices about you?"
    },
    {
        "id": "fr-030",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to pick one friend to be your partner on a game show, who gets the call?"
    },
    {
        "id": "fr-031",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a late-night diner or street-food run with friends you will never forget?"
    },
    {
        "id": "fr-032",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever accidentally worn the exact same outfit as a friend?"
    },
    {
        "id": "fr-033",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a movie or show quote your friend group repeats constantly?"
    },
    {
        "id": "fr-034",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest reason you ever became friends with someone?"
    },
    {
        "id": "fr-035",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "How did you meet your longest-running friend, and how long have you known each other?"
    },
    {
        "id": "fr-036",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer one-on-one coffee catch-ups or lively group hangouts?"
    },
    {
        "id": "fr-037",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small, relaxing tradition you have with a friend or group of friends?"
    },
    {
        "id": "fr-038",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple hangout activity—walking, cooking, or games—you never get tired of?"
    },
    {
        "id": "fr-039",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a local cafe, park bench, or diner that belongs to you and a specific friend?"
    },
    {
        "id": "fr-040",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is something a friend introduced you to—a band, dish, or book—that became a favorite?"
    },
    {
        "id": "fr-041",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you keep long-distance friendships warm across different cities or time zones?"
    },
    {
        "id": "fr-042",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer spontaneous plans or putting hangouts on the calendar a week ahead?"
    },
    {
        "id": "fr-043",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a low-energy hangout you love when everyone is tired after work?"
    },
    {
        "id": "fr-044",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever reconnected with an old school friend years later like no time passed?"
    },
    {
        "id": "fr-045",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a favorite memory from a calm weekend trip or picnic with friends?"
    },
    {
        "id": "fr-046",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy sending friends articles, songs, or photos just to say 'thought of you'?"
    },
    {
        "id": "fr-047",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a hobby, sport, or class that helped you meet great friends?"
    },
    {
        "id": "fr-048",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy hosting friends at your home or meeting out at a cozy spot?"
    },
    {
        "id": "fr-049",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a small birthday habit your friend group does for each other?"
    },
    {
        "id": "fr-050",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever become good friends with someone you first met online or in a language room?"
    },
    {
        "id": "fr-051",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a book, show, or playlist you and a friend bonded over?"
    },
    {
        "id": "fr-052",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you keep small souvenirs—tickets, Polaroids, postcards—from days with friends?"
    },
    {
        "id": "fr-053",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a childhood neighborhood memory with friends that still makes you smile?"
    },
    {
        "id": "fr-054",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you celebrate a friend's good news in a simple, genuine way?"
    },
    {
        "id": "fr-055",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a skill a friend taught you patiently?"
    },
    {
        "id": "fr-056",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you have a friend you mainly talk with in a second language?"
    },
    {
        "id": "fr-057",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a peaceful holiday or seasonal event you enjoy spending with friends?"
    },
    {
        "id": "fr-058",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you split bills or treat each other casually in your friend group?"
    },
    {
        "id": "fr-059",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a conversation topic that always turns into a two-hour chat with your friends?"
    },
    {
        "id": "fr-060",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy visiting friends who moved to another city or country?"
    },
    {
        "id": "fr-061",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small way to check in on a quiet friend without any pressure?"
    },
    {
        "id": "fr-062",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever had a neighbor or coworker naturally become a close friend?"
    },
    {
        "id": "fr-063",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cozy winter evening or summer evening hangout you love with friends?"
    },
    {
        "id": "fr-064",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy mixing different friend circles together at a casual dinner?"
    },
    {
        "id": "fr-065",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a thoughtful gift a friend gave you that showed they really listen?"
    },
    {
        "id": "fr-066",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you make time for friends during busy work or study months?"
    },
    {
        "id": "fr-067",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "How would your closest friends describe you in three kind words?"
    },
    {
        "id": "fr-068",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a friend someone you can call after months of silence and pick right back up?"
    },
    {
        "id": "fr-069",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the kindest thing a friend has ever done for you without even being asked?"
    },
    {
        "id": "fr-070",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you make real, deep friendships as an adult once school is over?"
    },
    {
        "id": "fr-071",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the difference between a friendly acquaintance and a true lifelong friend?"
    },
    {
        "id": "fr-072",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you show up for a friend who is going through a heavy or stressful season?"
    },
    {
        "id": "fr-073",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you value friends who give gentle comfort more, or friends who tell you the honest truth?"
    },
    {
        "id": "fr-074",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you handle it gently when a friendship naturally drifts apart as life changes?"
    },
    {
        "id": "fr-075",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a moment when a friend defended you or had your back when you were not in the room?"
    },
    {
        "id": "fr-076",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do international friendships—with people from other cultures—change how you see the world?"
    },
    {
        "id": "fr-077",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a friendship green flag that tells you someone is genuinely loyal?"
    },
    {
        "id": "fr-078",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you have a friend whose personality is the total opposite of yours, and why does it work?"
    },
    {
        "id": "fr-079",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you tell a friend kindly when something they said or did hurt your feelings?"
    },
    {
        "id": "fr-080",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a piece of advice from a friend that changed a big decision you made?"
    },
    {
        "id": "fr-081",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you welcome a new person into a close group so nobody feels left out?"
    },
    {
        "id": "fr-082",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think shared struggles bring friends closer faster than shared fun?"
    },
    {
        "id": "fr-083",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you keep friendships balanced so both people give and receive care?"
    },
    {
        "id": "fr-084",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a boundary that actually makes a friendship healthier and longer-lasting?"
    },
    {
        "id": "fr-085",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you support a friend who just needs to vent without trying to 'fix' everything?"
    },
    {
        "id": "fr-086",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think it is ever too late in life to meet a new lifelong best friend?"
    },
    {
        "id": "fr-087",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is something important you learned about yourself through your friendships?"
    },
    {
        "id": "fr-088",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you stay close to friends who entered a completely different stage of life?"
    },
    {
        "id": "fr-089",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a quiet moment with a friend that meant more than any big celebration?"
    },
    {
        "id": "fr-090",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you handle tension when two of your close friends do not get along?"
    },
    {
        "id": "fr-091",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a promise you always keep with the people in your corner?"
    },
    {
        "id": "fr-092",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think deep friendship is one of the most underrated forms of love?"
    },
    {
        "id": "fr-093",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a compliment a friend gave you years ago that still lifts your confidence?"
    },
    {
        "id": "fr-094",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you keep a group of friends connected after graduation or moving away?"
    },
    {
        "id": "fr-095",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a sign that a friendship will last for decades?"
    },
    {
        "id": "fr-096",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you stay open to trusting new people even if a past friendship disappointed you?"
    },
    {
        "id": "fr-097",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a friend's quiet strength or character trait that you try to learn from?"
    },
    {
        "id": "fr-098",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you tell a friend how much they mean to you without it feeling awkward?"
    },
    {
        "id": "fr-099",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is something you want to thank one of your friends for next time you talk?"
    },
    {
        "id": "fr-100",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes someone an unforgettable friend to have in your corner?"
    },
    {
        "id": "ms-001",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a song that makes you dance in your chair even when you are trying to look serious?"
    },
    {
        "id": "ms-002",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to sing one song at karaoke tonight to save the party, what are you picking?"
    },
    {
        "id": "ms-003",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a song in a language you do not speak that you still belt out confidently?"
    },
    {
        "id": "ms-004",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your morning alarm were replaced by a dramatic rock guitar solo, how would your day start?"
    },
    {
        "id": "ms-005",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a catchy childhood TV jingle or commercial tune you still know word for word?"
    },
    {
        "id": "ms-006",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you started a garage band with three friends, what absurd band name do you pick?"
    },
    {
        "id": "ms-007",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a song with an air-guitar riff or drum solo you always act out?"
    },
    {
        "id": "ms-008",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could play one song on giant loudspeakers across your whole city at noon, what plays?"
    },
    {
        "id": "ms-009",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a cheesy pop song from the 2000s or 90s that you secretly know every lyric to?"
    },
    {
        "id": "ms-010",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could instantly play any instrument like a rockstar for 24 hours, which instrument?"
    },
    {
        "id": "ms-011",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a music video you remember as hilariously weird or creative?"
    },
    {
        "id": "ms-012",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever misheard a famous song lyric for years before learning the real words?"
    },
    {
        "id": "ms-013",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a song that gets every single generation onto the dance floor at weddings?"
    },
    {
        "id": "ms-014",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could pick a walk-out song like a pro boxer before entering a meeting, what plays?"
    },
    {
        "id": "ms-015",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a mashup or remix that somehow works way better than it has any right to?"
    },
    {
        "id": "ms-016",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to survive on a desert island with only one upbeat party album, which one?"
    },
    {
        "id": "ms-017",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny or poetic song title that sounds hilarious out of context?"
    },
    {
        "id": "ms-018",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you enjoy 'guess that song in three seconds' trivia games?"
    },
    {
        "id": "ms-019",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is an instrument you would love to pull out at a campfire just to surprise everyone?"
    },
    {
        "id": "ms-020",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If animals could form a choir, which animal has the best lead vocals?"
    },
    {
        "id": "ms-021",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a song that makes driving down an open road feel like an action movie?"
    },
    {
        "id": "ms-022",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever sung along in traffic and realized the person in the next car was watching?"
    },
    {
        "id": "ms-023",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a guilty-pleasure playlist theme you would be embarrassed—or proud—to share?"
    },
    {
        "id": "ms-024",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could erase your memory of one iconic song just to hear that drop for the first time again, which?"
    },
    {
        "id": "ms-025",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a cartoon or video game theme song that goes way harder than expected?"
    },
    {
        "id": "ms-026",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could duet with any singer in history for fun, who is holding the other mic?"
    },
    {
        "id": "ms-027",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a dance craze or viral song step you secretly tried learning at home?"
    },
    {
        "id": "ms-028",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a song you always speed-walk faster to when it comes on shuffle?"
    },
    {
        "id": "ms-029",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your pet or favorite animal had a theme song, what would it sound like?"
    },
    {
        "id": "ms-030",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a festival costume or concert memory that still makes you grin?"
    },
    {
        "id": "ms-031",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever bought a concert tee you wore until it practically fell apart?"
    },
    {
        "id": "ms-032",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could invent a brand-new musical instrument combining two existing ones, what is it?"
    },
    {
        "id": "ms-033",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a song that instantly turns kitchen dishwashing into a concert?"
    },
    {
        "id": "ms-034",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to pick one song to wake up sleepy Monday commuters, what plays?"
    },
    {
        "id": "ms-035",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What was the very first album, CD, or playlist you ever saved for yourself?"
    },
    {
        "id": "ms-036",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What kind of music do you put on when you are cooking, reading, or winding down?"
    },
    {
        "id": "ms-037",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer listening to full albums from start to finish or curated playlists?"
    },
    {
        "id": "ms-038",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a song that always reminds you of warm summer evenings?"
    },
    {
        "id": "ms-039",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy lo-fi, jazz, classical, or acoustic music when you need to focus?"
    },
    {
        "id": "ms-040",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a soundtrack from a movie or game that you listen to regularly?"
    },
    {
        "id": "ms-041",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you usually discover new music—friends, radio, algorithms, or cozy cafes?"
    },
    {
        "id": "ms-042",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a local band, singer, or traditional style from your country you love?"
    },
    {
        "id": "ms-043",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer acoustic, stripped-down tracks or lush studio productions?"
    },
    {
        "id": "ms-044",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a song you never skip when it comes on shuffle?"
    },
    {
        "id": "ms-045",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer listening on headphones or filling the room with speakers?"
    },
    {
        "id": "ms-046",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a song that feels rainy, cozy, and reflective?"
    },
    {
        "id": "ms-047",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you listen to soft music before falling asleep or prefer total silence?"
    },
    {
        "id": "ms-048",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a decade of music—70s, 80s, 90s, 2000s—you gravitate toward most?"
    },
    {
        "id": "ms-049",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like curating playlists for friends or different seasons of the year?"
    },
    {
        "id": "ms-050",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a song that reminds you of a specific trip or city you visited?"
    },
    {
        "id": "ms-051",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer upbeat music in the morning or gentle acoustic songs?"
    },
    {
        "id": "ms-052",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "What is an instrument—like cello, piano, or acoustic guitar—whose sound relaxes you?"
    },
    {
        "id": "ms-053",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy live radio DJs who tell stories between tracks?"
    },
    {
        "id": "ms-054",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cover version of a song you actually prefer over the original?"
    },
    {
        "id": "ms-055",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy vinyl records, high-res audio, or simple streaming?"
    },
    {
        "id": "ms-056",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a street performance—subway saxophonist or plaza guitarist—you stopped to enjoy?"
    },
    {
        "id": "ms-057",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like ambient nature sounds mixed with soft instrumental music?"
    },
    {
        "id": "ms-058",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a song you associate with Friday afternoons and the start of the weekend?"
    },
    {
        "id": "ms-059",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy choir, vocal harmony, or folk acoustic groups?"
    },
    {
        "id": "ms-060",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a genre you did not care for years ago that you genuinely enjoy now?"
    },
    {
        "id": "ms-061",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you pay attention to lyrics first, or to the melody and rhythm?"
    },
    {
        "id": "ms-062",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a quiet café playlist vibe you could sit and read to for hours?"
    },
    {
        "id": "ms-063",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever gone back and listened to the top songs from the year you were born?"
    },
    {
        "id": "ms-064",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a traditional instrument from another culture whose sound you love?"
    },
    {
        "id": "ms-065",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer studio recordings or warm live-session versions?"
    },
    {
        "id": "ms-066",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a song you heard playing in a shop or film and had to look up right away?"
    },
    {
        "id": "ms-067",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "What is one artist or song you recommend everyone here listen to tonight?"
    },
    {
        "id": "ms-068",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a song that helped you through a really difficult or uncertain season of life?"
    },
    {
        "id": "ms-069",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a song lyric that stayed with you as genuinely wise or comforting?"
    },
    {
        "id": "ms-070",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Have you ever bonded deeply with someone from another country purely over music?"
    },
    {
        "id": "ms-071",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a live concert moment—like thousands singing together—that gave you chills?"
    },
    {
        "id": "ms-072",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think music connects people across language barriers faster than words?"
    },
    {
        "id": "ms-073",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the earliest memory you have of music playing in your childhood home?"
    },
    {
        "id": "ms-074",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever listened to a song for years before finally looking up its deeper meaning?"
    },
    {
        "id": "ms-075",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a song or piece of music that can move you to tears without a single lyric?"
    },
    {
        "id": "ms-076",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has your taste in music evolved as you have grown older?"
    },
    {
        "id": "ms-077",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a traditional folk song or lullaby from your heritage that carries deep emotion?"
    },
    {
        "id": "ms-078",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think songs belong to the artist who wrote them, or to the listener's own memories?"
    },
    {
        "id": "ms-079",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever learned new words or feelings in another language through its music?"
    },
    {
        "id": "ms-080",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a musical artist whose courage to reinvent their sound you deeply admire?"
    },
    {
        "id": "ms-081",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think a three-minute song can unlock a memory from ten years ago instantly?"
    },
    {
        "id": "ms-082",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a song you would play to introduce your country's soul to a stranger?"
    },
    {
        "id": "ms-083",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever written lyrics, poetry, or a melody just to process how you felt?"
    },
    {
        "id": "ms-084",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think music today is more personal or more manufactured than in the past?"
    },
    {
        "id": "ms-085",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a duet or collaboration that felt like two worlds meeting beautifully?"
    },
    {
        "id": "ms-086",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could travel back in time to witness any concert in history, which night?"
    },
    {
        "id": "ms-087",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a song that makes you feel hopeful about humanity or the future?"
    },
    {
        "id": "ms-088",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "How does music change the mood of a silent room or a long journey?"
    },
    {
        "id": "ms-089",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever made a custom playlist as a heartfelt gift for someone you love?"
    },
    {
        "id": "ms-090",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a classic piece of music that proves great art outlives centuries?"
    },
    {
        "id": "ms-091",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think learning an instrument teaches patience in a way nothing else does?"
    },
    {
        "id": "ms-092",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a song you associate with someone you miss or admire?"
    },
    {
        "id": "ms-093",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do protests, celebrations, and milestones around the world all rely on song?"
    },
    {
        "id": "ms-094",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a concert or show you missed that you still wish you had seen?"
    },
    {
        "id": "ms-095",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think sad songs actually make us feel less alone?"
    },
    {
        "id": "ms-096",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could ask any songwriter one question about why they wrote a track, who?"
    },
    {
        "id": "ms-097",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a small sonic detail—like vinyl crackle or breath before a note—that feels human?"
    },
    {
        "id": "ms-098",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does live music in a room feel fundamentally different from headphones?"
    },
    {
        "id": "ms-099",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a song truly timeless across three or four generations?"
    },
    {
        "id": "ms-100",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could pick one song to represent who you are right now, what is it and why?"
    },
    {
        "id": "fd-001",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the weirdest food combination you genuinely enjoy that makes friends question you?"
    },
    {
        "id": "fd-002",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you opened a tiny food truck tomorrow with one chaotic signature item, what are you selling?"
    },
    {
        "id": "fd-003",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the spiciest thing you ever ate, and did you regret it five seconds later?"
    },
    {
        "id": "fd-004",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to eat only one fruit for an entire year, which fruit survives the challenge?"
    },
    {
        "id": "fd-005",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever had a hilarious kitchen disaster that somehow turned out edible anyway?"
    },
    {
        "id": "fd-006",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a food you hated as a kid that you now eat like it is gourmet?"
    },
    {
        "id": "fd-007",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could teleport one fresh bakery item onto your desk right now, what appears?"
    },
    {
        "id": "fd-008",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "Are leftovers better cold straight from the fridge at midnight, or properly reheated?"
    },
    {
        "id": "fd-009",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a snack you could finish an entire family-size bag of without noticing?"
    },
    {
        "id": "fd-010",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you were a judge on a cooking show, what tiny mistake would make you laugh?"
    },
    {
        "id": "fd-011",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you eat pizza crust first, fold the slice, or—controversially—use a fork?"
    },
    {
        "id": "fd-012",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a dish from your country with a funny name when translated into English?"
    },
    {
        "id": "fd-013",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could ban one overrated food trend forever, what disappears?"
    },
    {
        "id": "fd-014",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever ordered something in another language by pointing randomly and gotten a wild surprise?"
    },
    {
        "id": "fd-015",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the messiest food that is 100% worth getting on your shirt?"
    },
    {
        "id": "fd-016",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to survive a week on only convenience-store snacks, what is your top pick?"
    },
    {
        "id": "fd-017",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Crunchy peanut butter, smooth peanut butter, or neither?"
    },
    {
        "id": "fd-018",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a childhood snack you wish still tasted the exact same today?"
    },
    {
        "id": "fd-019",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could give a Michelin star to one humble street cart or grandma's kitchen, who wins?"
    },
    {
        "id": "fd-020",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you enjoy sweet-and-salty combos like fries dipped in ice cream or mango with chili?"
    },
    {
        "id": "fd-021",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a dessert you could eat for breakfast without a shred of guilt?"
    },
    {
        "id": "fd-022",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever tried a daring food on a dare and actually liked it?"
    },
    {
        "id": "fd-023",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to cook a three-course meal using only a microwave and a toaster, what happens?"
    },
    {
        "id": "fd-024",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the best ice cream or gelato flavor combo ever invented?"
    },
    {
        "id": "fd-025",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you steal the crispy burnt cheese edges off lasagna and baked potatoes?"
    },
    {
        "id": "fd-026",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you invited three friends to a blind taste-test party, what weird foods are on the table?"
    },
    {
        "id": "fd-027",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a condiment or hot sauce you would put on almost anything?"
    },
    {
        "id": "fd-028",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever entered a friendly bake-off or chili cook-off?"
    },
    {
        "id": "fd-029",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could eliminate one kitchen chore forever—chopping onions or washing greasy pans—which one?"
    },
    {
        "id": "fd-030",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a dish you refuse to cook at home because it destroys every pot in the kitchen?"
    },
    {
        "id": "fd-031",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you eat cereal crunchy fast or let it soften?"
    },
    {
        "id": "fd-032",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a food mascot or snack commercial from childhood you still remember?"
    },
    {
        "id": "fd-033",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could eat breakfast food at 11 p.m. every night, what is on the plate?"
    },
    {
        "id": "fd-034",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What are you craving right now after talking about all this food?"
    },
    {
        "id": "fd-035",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the best meal you have eaten in the last month?"
    },
    {
        "id": "fd-036",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple comfort dish from your childhood that always tastes like home?"
    },
    {
        "id": "fd-037",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy cooking from exact recipes or improvising with whatever is in the fridge?"
    },
    {
        "id": "fd-038",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Are you team sweet breakfast, savory breakfast, or coffee-only?"
    },
    {
        "id": "fd-039",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a street food you could happily eat every week?"
    },
    {
        "id": "fd-040",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a quick 10-minute meal you rely on when you are tired after a long day?"
    },
    {
        "id": "fd-041",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer homemade soup, pasta, rice bowls, or sandwiches on weeknights?"
    },
    {
        "id": "fd-042",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a dessert from your country that visitors always fall in love with?"
    },
    {
        "id": "fd-043",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer tea, coffee, hot chocolate, or fresh juice in the afternoon?"
    },
    {
        "id": "fd-044",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a fruit you look forward to most when it is perfectly ripe in season?"
    },
    {
        "id": "fd-045",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy browsing grocery stores and farmers' markets, or rushing in and out?"
    },
    {
        "id": "fd-046",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a cozy winter drink—spiced chai, hot cocoa, cider—you love?"
    },
    {
        "id": "fd-047",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer thin crispy pizza or thick fluffy pan pizza?"
    },
    {
        "id": "fd-048",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a savory pastry—croissant, samosa, empanada, or pie—you love?"
    },
    {
        "id": "fd-049",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you were packing a casual park picnic for friends, what three items go in the basket?"
    },
    {
        "id": "fd-050",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer eating outside on a patio when the weather is mild?"
    },
    {
        "id": "fd-051",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a kitchen tool or mug you use almost every single day?"
    },
    {
        "id": "fd-052",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like sharing appetizers at the center of the table or ordering your own plate?"
    },
    {
        "id": "fd-053",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a soup or stew that warms you right up on a rainy evening?"
    },
    {
        "id": "fd-054",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer sparkling water or still water with meals?"
    },
    {
        "id": "fd-055",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a spice or herb you always keep stocked in your kitchen?"
    },
    {
        "id": "fd-056",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy weekend brunch as a slow ritual?"
    },
    {
        "id": "fd-057",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a snack you always pack for a long train ride or hike?"
    },
    {
        "id": "fd-058",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever grown your own basil, tomatoes, or herbs on a windowsill?"
    },
    {
        "id": "fd-059",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a dish that actually tastes even better as leftovers the next day?"
    },
    {
        "id": "fd-060",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer mild, medium, or fiery heat in your meals?"
    },
    {
        "id": "fd-061",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple salad or side dish that quietly steals the show?"
    },
    {
        "id": "fd-062",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy watching calm cooking videos before bed?"
    },
    {
        "id": "fd-063",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the best cookie or biscuit to dip in tea or coffee?"
    },
    {
        "id": "fd-064",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a recipe you have memorized completely without checking notes?"
    },
    {
        "id": "fd-065",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer rice, potatoes, bread, or pasta as your favorite comfort base?"
    },
    {
        "id": "fd-066",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a restaurant you visited years ago that you still remember fondly?"
    },
    {
        "id": "fd-067",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one dish from your country you could teach anyone here to cook?"
    },
    {
        "id": "fd-068",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a meal truly unforgettable—the flavors, the place, or the people around the table?"
    },
    {
        "id": "fd-069",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever learned a family recipe from a parent or grandparent, and what memories live in it?"
    },
    {
        "id": "fd-070",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does food express love and hospitality in your culture without needing words?"
    },
    {
        "id": "fd-071",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a traditional holiday dish in your family that connects generations?"
    },
    {
        "id": "fd-072",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever bonded deeply with a stranger from another country purely by sharing a meal?"
    },
    {
        "id": "fd-073",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "How has the way you eat or cook changed since you started living independently?"
    },
    {
        "id": "fd-074",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think slowing down to cook from scratch changes how you treat yourself?"
    },
    {
        "id": "fd-075",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a dish you tried while traveling that opened your eyes to a whole culture?"
    },
    {
        "id": "fd-076",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think sharing bread or a meal together is universal in every human society?"
    },
    {
        "id": "fd-077",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a smell from a kitchen that instantly transports you back to childhood?"
    },
    {
        "id": "fd-078",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think modern fast delivery makes life easier, or makes us miss the ritual of cooking?"
    },
    {
        "id": "fd-079",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a celebratory food eaten for good luck or blessings in your heritage?"
    },
    {
        "id": "fd-080",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever cooked a meal for someone going through a hard time, and how did it feel?"
    },
    {
        "id": "fd-081",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a food tradition from your hometown you hope never disappears?"
    },
    {
        "id": "fd-082",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "How do family dinners—with or without phones—shape how close a household feels?"
    },
    {
        "id": "fd-083",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a meal you ate during a tough season that still comforts you today?"
    },
    {
        "id": "fd-084",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think reducing food waste is one of the easiest ways people can care for the planet?"
    },
    {
        "id": "fd-085",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a dish that taught you patience because it cannot be rushed?"
    },
    {
        "id": "fd-086",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does regional climate and geography shape what your country eats?"
    },
    {
        "id": "fd-087",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever been invited to a local family dinner abroad, and what did it teach you?"
    },
    {
        "id": "fd-088",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a humble, inexpensive meal that deserves just as much respect as fine dining?"
    },
    {
        "id": "fd-089",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think eating together in person builds trust faster than any meeting?"
    },
    {
        "id": "fd-090",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a food memory connected to someone you love and miss?"
    },
    {
        "id": "fd-091",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do street markets keep a neighborhood's culture and community alive?"
    },
    {
        "id": "fd-092",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a lesson about generosity you learned at a family dinner table?"
    },
    {
        "id": "fd-093",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think knowing where our food comes from changes how grateful we feel?"
    },
    {
        "id": "fd-094",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a fermented or slow-crafted food from your culture that carries centuries of wisdom?"
    },
    {
        "id": "fd-095",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could recreate one meal from your childhood exactly as it tasted, which meal?"
    },
    {
        "id": "fd-096",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "How do different cultures use tea, coffee, or meals to mark peace and friendship?"
    },
    {
        "id": "fd-097",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a dish you took for granted growing up that you deeply appreciate now?"
    },
    {
        "id": "fd-098",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think cooking for others is one of the purest everyday acts of care?"
    },
    {
        "id": "fd-099",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could invite anyone—past or present—to share one simple home-cooked meal, who?"
    },
    {
        "id": "fd-100",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one tradition around food that you want to pass on?"
    },
    {
        "id": "tc-001",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest autocorrect fail or voice-assistant misunderstanding you ever saw?"
    },
    {
        "id": "tc-002",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "How many browser tabs do you have open right now—under 5 or over 30?"
    },
    {
        "id": "tc-003",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could invent one tiny silly gadget for a minor daily annoyance, what does it do?"
    },
    {
        "id": "tc-004",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a retro piece of tech—like flip phones, iPods, or GameBoys—you miss purely for the vibe?"
    },
    {
        "id": "tc-005",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your phone could talk back when you doomscroll at 2 a.m., what would it say?"
    },
    {
        "id": "tc-006",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a sci-fi gadget from movies—like teleportation or food replicators—you want today?"
    },
    {
        "id": "tc-007",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever yelled 'Can you hear me now?!' on a call in the funniest place?"
    },
    {
        "id": "tc-008",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had a friendly household robot that could only do ONE chore, which chore?"
    },
    {
        "id": "tc-009",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a keyboard shortcut—like Ctrl+Z undo—you desperately wish existed in real life?"
    },
    {
        "id": "tc-010",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What was the slowest internet or funniest dial-up/buffering memory you survived?"
    },
    {
        "id": "tc-011",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could delete one annoying app feature or popup forever, what disappears?"
    },
    {
        "id": "tc-012",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever fixed a broken gadget by turning it off and on—or gently tapping it—and felt like a genius?"
    },
    {
        "id": "tc-013",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a futuristic prediction from an old 1990s movie that turned out hilariously wrong?"
    },
    {
        "id": "tc-014",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to use a 2005 flip phone for a whole month for $1,000, do you survive?"
    },
    {
        "id": "tc-015",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is an old sound—like dial-up tone, MSN nudge, or floppy disk—that lives in your brain?"
    },
    {
        "id": "tc-016",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "If you could rename Bluetooth something normal, what would you call it?"
    },
    {
        "id": "tc-017",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is an emoji or GIF that never fails to make your group chat laugh?"
    },
    {
        "id": "tc-018",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever accidentally left your mic unmuted or camera on at a funny moment?"
    },
    {
        "id": "tc-019",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your fridge sent you push notifications, what would it complain about?"
    },
    {
        "id": "tc-020",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a weird browser extension or fun website you stumbled across?"
    },
    {
        "id": "tc-021",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could give your pet a translation collar for 10 minutes, what is the first thing they say?"
    },
    {
        "id": "tc-022",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you name your Wi-Fi network something clever or leave it as Router_8492?"
    },
    {
        "id": "tc-023",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the oldest still-working gadget sitting in a drawer in your house?"
    },
    {
        "id": "tc-024",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could time-travel back to 1999 with your current smartphone for one hour, who do you amaze?"
    },
    {
        "id": "tc-025",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a tech fail during a school or work presentation that is hilarious now?"
    },
    {
        "id": "tc-026",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you clear every red notification badge immediately, or live with 14,000 unread emails?"
    },
    {
        "id": "tc-027",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could design a custom phone lock screen button that does anything, what happens?"
    },
    {
        "id": "tc-028",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a smart gadget you bought thinking it was futuristic and used twice?"
    },
    {
        "id": "tc-029",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If AI wrote a sitcom about your daily browser history, what is the genre?"
    },
    {
        "id": "tc-030",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a video call background fail—like a cat walking across the keyboard—you witnessed?"
    },
    {
        "id": "tc-031",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you trust GPS when it tells you to turn down a suspiciously tiny alley?"
    },
    {
        "id": "tc-032",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could teleport one piece of 2050 technology into your room tonight, what do you pick?"
    },
    {
        "id": "tc-033",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a tech habit your parents or grandparents do that makes you smile?"
    },
    {
        "id": "tc-034",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If smartphones suddenly turned into bricks for one weekend, what is the first thing you do?"
    },
    {
        "id": "tc-035",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What is an app on your phone you genuinely appreciate every single day?"
    },
    {
        "id": "tc-036",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer dark mode or light mode on your phone and laptop?"
    },
    {
        "id": "tc-037",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What was the very first computer, phone, or console you ever used?"
    },
    {
        "id": "tc-038",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer digital notes and calendars or a paper notebook on your desk?"
    },
    {
        "id": "tc-039",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you use technology to help practice languages or learn new hobbies?"
    },
    {
        "id": "tc-040",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer wireless earbuds or classic wired headphones?"
    },
    {
        "id": "tc-041",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a simple digital habit—like muting notifications—that gave you calmer days?"
    },
    {
        "id": "tc-042",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer video calls, voice calls, or relaxed text messages?"
    },
    {
        "id": "tc-043",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a website or online community that taught you something genuinely useful?"
    },
    {
        "id": "tc-044",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer typing on a laptop keyboard, mechanical keyboard, or phone screen?"
    },
    {
        "id": "tc-045",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a smart home or kitchen gadget that actually turned out to be super helpful?"
    },
    {
        "id": "tc-046",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy smartwatches and step counters, or prefer a classic analog watch?"
    },
    {
        "id": "tc-047",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a free tool or open-source app you think deserves more love?"
    },
    {
        "id": "tc-048",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer reading long articles on paper, an e-reader, or a tablet?"
    },
    {
        "id": "tc-049",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small design detail in an app that feels smooth and satisfying?"
    },
    {
        "id": "tc-050",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you back up your photos neatly or keep thousands sitting in one camera roll?"
    },
    {
        "id": "tc-051",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a comfortable desk item—lamp, monitor stand, mouse—that upgraded your setup?"
    },
    {
        "id": "tc-052",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer organizing files in neat folders or relying on search?"
    },
    {
        "id": "tc-053",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a peaceful online channel or podcast you watch to learn slowly?"
    },
    {
        "id": "tc-054",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like upgrading devices early or using your old phone until it truly retires?"
    },
    {
        "id": "tc-055",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a translation or subtitle tool that made international content accessible to you?"
    },
    {
        "id": "tc-056",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer minimal, quiet apps or feature-packed power tools?"
    },
    {
        "id": "tc-057",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a battery-saving or cable-organizing trick you swear by?"
    },
    {
        "id": "tc-058",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you enjoy listening to calm ambient livestreams—like train rides or rainy cafes?"
    },
    {
        "id": "tc-059",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a tech skill—like video editing, coding, or 3D printing—you want to try?"
    },
    {
        "id": "tc-060",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer dual big monitors or one lightweight laptop anywhere in the house?"
    },
    {
        "id": "tc-061",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a digital subscription that genuinely feels worth every penny?"
    },
    {
        "id": "tc-062",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you turn your computer completely off at night or sleep it for weeks?"
    },
    {
        "id": "tc-063",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a hardware feature—like a physical mute switch or headphone jack—you miss?"
    },
    {
        "id": "tc-064",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy buying refurbished electronics to save money and reduce waste?"
    },
    {
        "id": "tc-065",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the first setting you tweak when setting up a brand-new phone?"
    },
    {
        "id": "tc-066",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer checking the weather app each morning or looking out the window?"
    },
    {
        "id": "tc-067",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a piece of everyday tech you hope stays simple forever?"
    },
    {
        "id": "tc-068",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one way technology helped you connect with someone you never would have met otherwise?"
    },
    {
        "id": "tc-069",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think smartphones have made travel safer and easier, or taken away real spontaneity?"
    },
    {
        "id": "tc-070",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you think AI tools will reshape creative work—helping artists or crowding them out?"
    },
    {
        "id": "tc-071",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think social media algorithms should be optional so people choose chronological feeds?"
    },
    {
        "id": "tc-072",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How has remote-work and video-call technology changed friendships and families across borders?"
    },
    {
        "id": "tc-073",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "What piece of technology in healthcare, accessibility, or clean energy gives you the most hope?"
    },
    {
        "id": "tc-074",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think we will ever stop using cash completely, and who gets left behind if we do?"
    },
    {
        "id": "tc-075",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How can people protect their attention span in a world built to keep us scrolling?"
    },
    {
        "id": "tc-076",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think digital convenience makes us less patient with slow, real-world processes?"
    },
    {
        "id": "tc-077",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "What is an online privacy habit you think everyone should learn early?"
    },
    {
        "id": "tc-078",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you enjoy going completely offline in a cabin for a week, or feel anxious?"
    },
    {
        "id": "tc-079",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think live translation earbuds will bring cultures closer or reduce motivation to learn languages?"
    },
    {
        "id": "tc-080",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How do we make sure new technologies benefit everyday workers rather than widening inequality?"
    },
    {
        "id": "tc-081",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think driverless cars will make streets safer or feel too strange for humans to trust?"
    },
    {
        "id": "tc-082",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "What is an invention from centuries ago—like the printing press or compass—that rivals modern tech?"
    },
    {
        "id": "tc-083",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can parents and schools help kids build a healthy relationship with screens?"
    },
    {
        "id": "tc-084",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think physical books and vinyl records survived digital tech because humans miss touch?"
    },
    {
        "id": "tc-085",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "What does 'good, respectful technology' look like to you?"
    },
    {
        "id": "tc-086",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How has instant messaging changed what we expect from friends' response times?"
    },
    {
        "id": "tc-087",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think virtual reality will ever feel like real presence, or always stay a novelty?"
    },
    {
        "id": "tc-088",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a job or human skill that you believe technology will never truly replace?"
    },
    {
        "id": "tc-089",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you balance sharing life online with keeping precious moments private?"
    },
    {
        "id": "tc-090",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think open-source software proves strangers can build amazing things together kindly?"
    },
    {
        "id": "tc-091",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "What tech breakthrough do you think historians will say defined this decade?"
    },
    {
        "id": "tc-092",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does constant GPS navigation change our mental map of our own cities?"
    },
    {
        "id": "tc-093",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think coding and digital ethics should be taught together in schools?"
    },
    {
        "id": "tc-094",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a piece of technology that promised to save us time, yet somehow made us busier?"
    },
    {
        "id": "tc-095",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How can cities use technology—like smart grids or transit—without turning into surveillance zones?"
    },
    {
        "id": "tc-096",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think people are more honest or harsher behind screens than face-to-face?"
    },
    {
        "id": "tc-097",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could ask a tech pioneer from any era one question, who and what would you ask?"
    },
    {
        "id": "tc-098",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happens to human memory when every photo and answer is instantly searchable?"
    },
    {
        "id": "tc-099",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you decide when a new tool is genuinely improving your life versus just adding noise?"
    },
    {
        "id": "tc-100",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind of future technology would genuinely make the world kinder?"
    },
    {
        "id": "bk-001",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a book that made you laugh out loud in a quiet room or on public transit?"
    },
    {
        "id": "bk-002",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could steal one fictional item from any book—like an invisibility cloak or magic map—what?"
    },
    {
        "id": "bk-003",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever judged a book completely by its cover and actually been right?"
    },
    {
        "id": "bk-004",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a children's book or comic strip you still think is hilarious as an adult?"
    },
    {
        "id": "bk-005",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could invite three fictional book characters to a chaotic dinner party, who gets invited?"
    },
    {
        "id": "bk-006",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you organize your bookshelf neatly, by color, or in chaotic 'wherever it fits' stacks?"
    },
    {
        "id": "bk-007",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a bookmark you used recently that was definitely not a bookmark—like a receipt or sock?"
    },
    {
        "id": "bk-008",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever stayed up until 3 a.m. saying 'just one more chapter' five times in a row?"
    },
    {
        "id": "bk-009",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your life right now had a dramatic book title, what would it be called?"
    },
    {
        "id": "bk-010",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a fantasy creature or magical pet from a book you would adopt immediately?"
    },
    {
        "id": "bk-011",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you ever peek at the very last sentence of a book first, or is that a crime?"
    },
    {
        "id": "bk-012",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny scene from a book you still quote to friends?"
    },
    {
        "id": "bk-013",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could trap a friend inside any book world for 24 hours as a prank, which world?"
    },
    {
        "id": "bk-014",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever bought a book purely because the title sounded ridiculously intriguing?"
    },
    {
        "id": "bk-015",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a fictional villain in a book who had terrible plans but great style?"
    },
    {
        "id": "bk-016",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "If you opened a tiny quirky bookstore, what would you name it?"
    },
    {
        "id": "bk-017",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you collect way more unread books than you could ever finish in a year?"
    },
    {
        "id": "bk-018",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a comic book, manga, or graphic novel that hooked you on page one?"
    },
    {
        "id": "bk-019",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever watched the movie adaptation of a book and yelled 'that is NOT what happened!'?"
    },
    {
        "id": "bk-020",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you wrote a comedy cookbook or absurd survival guide, what is chapter one?"
    },
    {
        "id": "bk-021",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a plot twist in a mystery novel that fooled you completely?"
    },
    {
        "id": "bk-022",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you secretly sniff brand-new books or old used books?"
    },
    {
        "id": "bk-023",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny note, doodle, or old postcard you found inside a secondhand book?"
    },
    {
        "id": "bk-024",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could give your pet or friend a classic novel title as their nickname, which book?"
    },
    {
        "id": "bk-025",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a book series where you finished the last page and immediately felt lost?"
    },
    {
        "id": "bk-026",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever read a book in public while trying not to grin like a fool?"
    },
    {
        "id": "bk-027",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If every book came with a matching snack suggestion on the back cover, what pairs with mystery novels?"
    },
    {
        "id": "bk-028",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a book character you disagreed with every single page, yet loved watching?"
    },
    {
        "id": "bk-029",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could erase one terrible ending from a book and rewrite it yourself, which book?"
    },
    {
        "id": "bk-030",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you fold page corners or treat every paper page like a museum artifact?"
    },
    {
        "id": "bk-031",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a riddle, pun, or clever line from a book that lives rent-free in your head?"
    },
    {
        "id": "bk-032",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to survive in a library overnight, which section are you sleeping in?"
    },
    {
        "id": "bk-033",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a wildly specific non-fiction book—like the history of salt or maps—that surprised you?"
    },
    {
        "id": "bk-034",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could make any author write one more funny spin-off about a side character, who?"
    },
    {
        "id": "bk-035",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a book you finished recently—or years ago—that you still think about fondly?"
    },
    {
        "id": "bk-036",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer paper books, e-readers, or listening to audiobooks?"
    },
    {
        "id": "bk-037",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What was the first book that made you fall in love with reading?"
    },
    {
        "id": "bk-038",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer fiction novels or non-fiction like history, science, and memoirs?"
    },
    {
        "id": "bk-039",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cozy childhood story or fairy tale you remember reading over and over?"
    },
    {
        "id": "bk-040",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever visited a bookstore or library so peaceful you could have stayed all day?"
    },
    {
        "id": "bk-041",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer reading one book at a time or switching between two or three?"
    },
    {
        "id": "bk-042",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a book set in a specific city that made you feel like you walked its streets?"
    },
    {
        "id": "bk-043",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer reading in the morning with coffee, on transit, or right before sleep?"
    },
    {
        "id": "bk-044",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cozy mystery or lighthearted story you pick up when you need a break?"
    },
    {
        "id": "bk-045",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you enjoy buying books to keep on a home shelf or borrowing from the library?"
    },
    {
        "id": "bk-046",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a short-story collection or essay book you enjoyed dipping into slowly?"
    },
    {
        "id": "bk-047",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer big thick hardcovers or lightweight paperbacks you can toss in a bag?"
    },
    {
        "id": "bk-048",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a travel book or adventure memoir that gave you wanderlust?"
    },
    {
        "id": "bk-049",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you enjoy reading outside on a sunny park bench or curled up indoors during rain?"
    },
    {
        "id": "bk-050",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a book you picked up by pure chance and ended up loving?"
    },
    {
        "id": "bk-051",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy listening to an author narrate their own audiobook?"
    },
    {
        "id": "bk-052",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a quiet, comforting book you would recommend to someone feeling stressed?"
    },
    {
        "id": "bk-053",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like books with maps printed on the inside cover?"
    },
    {
        "id": "bk-054",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a bookshop—local or famous—that you would love to browse?"
    },
    {
        "id": "bk-055",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer fast-paced plots or slow, atmospheric descriptions?"
    },
    {
        "id": "bk-056",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a favorite library memory from when you were young?"
    },
    {
        "id": "bk-057",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy reading translated novels from different parts of the world?"
    },
    {
        "id": "bk-058",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a book about nature, animals, or the ocean that stayed with you?"
    },
    {
        "id": "bk-059",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer reading in total silence or with soft rain or instrumental music?"
    },
    {
        "id": "bk-060",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a book you discovered through a friend's shelf or recommendation?"
    },
    {
        "id": "bk-061",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like sharing book clubs and discussions, or keeping reading a quiet solo ritual?"
    },
    {
        "id": "bk-062",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a book from your own country that makes a great introduction for international readers?"
    },
    {
        "id": "bk-063",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you track the books you read each year or just read at your own pace?"
    },
    {
        "id": "bk-064",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a book that makes a wonderful gift for almost anyone?"
    },
    {
        "id": "bk-065",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever traded books at a little neighborhood street-library box?"
    },
    {
        "id": "bk-066",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a book you are reading right now or excited to start next?"
    },
    {
        "id": "bk-067",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could save three books from your shelf, which three come with you?"
    },
    {
        "id": "bk-068",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a book that genuinely changed how you look at life, people, or an everyday topic?"
    },
    {
        "id": "bk-069",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a quote from a book that you wrote down and still return to?"
    },
    {
        "id": "bk-070",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever read a book that helped you through a lonely or difficult chapter?"
    },
    {
        "id": "bk-071",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a fictional character who felt so real you wondered what happened to them after the end?"
    },
    {
        "id": "bk-072",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever read a full book in a second language, and what did finishing it mean to you?"
    },
    {
        "id": "bk-073",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a book that taught you deep empathy for someone whose life looks nothing like yours?"
    },
    {
        "id": "bk-074",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a classic novel you avoided for years, then found surprisingly honest once you read it?"
    },
    {
        "id": "bk-075",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever read a book twice at different ages and felt like it became a completely different book?"
    },
    {
        "id": "bk-076",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a biography or memoir whose honesty surprised or inspired you?"
    },
    {
        "id": "bk-077",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think stories teach us truths about human nature that facts alone cannot?"
    },
    {
        "id": "bk-078",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a book that challenged an assumption you held for years?"
    },
    {
        "id": "bk-079",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could sit down for tea with any author—living or historical—what would you ask?"
    },
    {
        "id": "bk-080",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a book whose ending felt bittersweet, true, and impossible to shake?"
    },
    {
        "id": "bk-081",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think physical books will always carry a kind of permanence screens cannot match?"
    },
    {
        "id": "bk-082",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a poem, fable, or short book under 150 pages that changed how you think?"
    },
    {
        "id": "bk-083",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever given a book to a friend because you felt it said something you could not?"
    },
    {
        "id": "bk-084",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a book about history that made an entire era feel human instead of like dry dates?"
    },
    {
        "id": "bk-085",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you prefer stories with hopeful endings or realistic, unresolved endings?"
    },
    {
        "id": "bk-086",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a self-reflection or philosophy book that gave you one practical habit you kept?"
    },
    {
        "id": "bk-087",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "How does reading slowly in a world of 15-second clips change how your mind works?"
    },
    {
        "id": "bk-088",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a book where the setting—a house, an island, a city—felt like a living character?"
    },
    {
        "id": "bk-089",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever read a book while visiting the exact city or landscape where it takes place?"
    },
    {
        "id": "bk-090",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think banning or censoring books ever works, or does curiosity always win?"
    },
    {
        "id": "bk-091",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a book you read in school that you want to revisit with adult eyes?"
    },
    {
        "id": "bk-092",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "If you wrote one book in your lifetime, what story or message would you want to leave?"
    },
    {
        "id": "bk-093",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a science or psychology book that explained human behavior in an eye-opening way?"
    },
    {
        "id": "bk-094",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think people can understand another culture deeply just by reading its literature?"
    },
    {
        "id": "bk-095",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a book that made you cry when you least expected it?"
    },
    {
        "id": "bk-096",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think humans have told myths and stories around fires and pages for thousands of years?"
    },
    {
        "id": "bk-097",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a lesson from a childhood story that turns out to be even truer for adults?"
    },
    {
        "id": "bk-098",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you finish books out of loyalty even when they are not working, or let them go?"
    },
    {
        "id": "bk-099",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a sentence or paragraph feel unforgettable years after closing the cover?"
    },
    {
        "id": "bk-100",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one book you believe everyone in this room would gain something from reading?"
    },
    {
        "id": "wk-001",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What did you want to be when you were eight years old, and how wild was that plan?"
    },
    {
        "id": "wk-002",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest or most awkward moment you survived on a video call or in class?"
    },
    {
        "id": "wk-003",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could shadow ANY random job for one day—zookeeper, chocolate taster, astronaut—which one?"
    },
    {
        "id": "wk-004",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a tiny workplace perk—like free endless snacks or office dogs—that would win your loyalty instantly?"
    },
    {
        "id": "wk-005",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your daily job or studies had a funny movie title, what is it called?"
    },
    {
        "id": "wk-006",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the weirdest part-time job or odd gig you or a friend ever worked?"
    },
    {
        "id": "wk-007",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could permanently ban one corporate buzzword or meeting phrase, which word dies today?"
    },
    {
        "id": "wk-008",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a tiny desk toy, mug, or sticky-note doodle that keeps you sane?"
    },
    {
        "id": "wk-009",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you got paid $100 an hour to do one weirdly specific harmless task, what would you pick?"
    },
    {
        "id": "wk-010",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever accidentally hit 'Reply All' or sent a message to the wrong chat?"
    },
    {
        "id": "wk-011",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a meeting that definitely could have been a two-sentence email?"
    },
    {
        "id": "wk-012",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to give a 5-minute presentation right now on a topic you know nothing about, how do you bluff?"
    },
    {
        "id": "wk-013",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest excuse someone gave for being late to work or school?"
    },
    {
        "id": "wk-014",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If Monday mornings came with a mandatory free pastry delivery, how much happier is the world?"
    },
    {
        "id": "wk-015",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a job from a movie that looks super glamorous until you think about the paperwork?"
    },
    {
        "id": "wk-016",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever dressed professionally from the waist up for a video call while wearing sweatpants?"
    },
    {
        "id": "wk-017",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could automate one annoying task at work or school with a magic button, which task?"
    },
    {
        "id": "wk-018",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the best lunch-break story or office potluck moment you remember?"
    },
    {
        "id": "wk-019",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your computer could sigh out loud every time you opened 40 tabs, how tired would it sound?"
    },
    {
        "id": "wk-020",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny skill you put on a resume—or wish you could—like 'elite snack finder'?"
    },
    {
        "id": "wk-021",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you swapped jobs with your boss or teacher for just one afternoon, what is your first rule?"
    },
    {
        "id": "wk-022",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a fictional workplace from TV—like a cozy bakery or chaotic office—you would join?"
    },
    {
        "id": "wk-023",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever tried to look super busy when someone walked past your desk?"
    },
    {
        "id": "wk-024",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If every Friday afternoon ended at 2 p.m. by law, what is your 2:05 p.m. plan?"
    },
    {
        "id": "wk-025",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest misunderstanding with a client, customer, or classmate?"
    },
    {
        "id": "wk-026",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could add a slide or ping-pong table to your school or office, does productivity go up or down?"
    },
    {
        "id": "wk-027",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a bizarre job from 200 years ago—like human alarm clock—that cracks you up?"
    },
    {
        "id": "wk-028",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you won a tiny trophy for a weirdly specific office habit, what is written on it?"
    },
    {
        "id": "wk-029",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you hoard fancy pens and fresh notebooks you are almost afraid to write in?"
    },
    {
        "id": "wk-030",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the strangest thing you have ever eaten at your desk?"
    },
    {
        "id": "wk-031",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to work from a treehouse, a train, or a quiet beach cafe for a week, which spot?"
    },
    {
        "id": "wk-032",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny typo you caught right before hitting send—or right after?"
    },
    {
        "id": "wk-033",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could take a 20-minute afternoon nap break without anyone judging, would you take it?"
    },
    {
        "id": "wk-034",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a job you think you would be hilariously terrible at?"
    },
    {
        "id": "wk-035",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What was your very first job—paid or volunteer—and what was it like?"
    },
    {
        "id": "wk-036",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer working independently in quiet or collaborating closely with a team?"
    },
    {
        "id": "wk-037",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer remote work from home, an office with coworkers, or a hybrid mix?"
    },
    {
        "id": "wk-038",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a small habit that keeps you organized during a busy week?"
    },
    {
        "id": "wk-039",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you usually celebrate finishing a big project, deadline, or exam?"
    },
    {
        "id": "wk-040",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer starting early in the morning or hitting your focus stride later in the day?"
    },
    {
        "id": "wk-041",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a workspace item—a good lamp, chair, mug, or plant—that makes your day nicer?"
    },
    {
        "id": "wk-042",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer keeping a paper planner, a digital task app, or simple sticky notes?"
    },
    {
        "id": "wk-043",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you unplug and stop thinking about work or studies once the day ends?"
    },
    {
        "id": "wk-044",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy working in cafes or libraries sometimes for a change of scenery?"
    },
    {
        "id": "wk-045",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a small morning routine that sets up your workday smoothly?"
    },
    {
        "id": "wk-046",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer tackling the hardest task first or warming up with two easy wins?"
    },
    {
        "id": "wk-047",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you recharge your brain during a mid-afternoon slump?"
    },
    {
        "id": "wk-048",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer short focused sprints of work or long uninterrupted blocks?"
    },
    {
        "id": "wk-049",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a team ritual—like Friday coffee or shout-outs—that makes work pleasant?"
    },
    {
        "id": "wk-050",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer communicating via quick messages, emails, or a two-minute call?"
    },
    {
        "id": "wk-051",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a practical tip you use to stay calm before an interview, test, or presentation?"
    },
    {
        "id": "wk-052",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy learning new software and tools, or sticking with simple reliable ones?"
    },
    {
        "id": "wk-053",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a subject or workshop you would love to take purely out of interest?"
    },
    {
        "id": "wk-054",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer a steady, predictable schedule or every week bringing variety?"
    },
    {
        "id": "wk-055",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the best lunch-break routine you have ever had?"
    },
    {
        "id": "wk-056",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like listening to music while working, or do you need complete silence?"
    },
    {
        "id": "wk-057",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a hobby skill—like writing, organizing, or patience—that secretly helps your work?"
    },
    {
        "id": "wk-058",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer dressing neatly to feel in work mode or wearing comfy casual clothes?"
    },
    {
        "id": "wk-059",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you keep your desk or desktop from turning into clutter?"
    },
    {
        "id": "wk-060",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a book, talk, or podcast about work or learning you genuinely liked?"
    },
    {
        "id": "wk-061",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer four longer workdays a week or five shorter days?"
    },
    {
        "id": "wk-062",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you decide what to tackle first when five tasks feel equally urgent?"
    },
    {
        "id": "wk-063",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small act of kindness from a coworker or classmate you never forgot?"
    },
    {
        "id": "wk-064",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy teaching or onboarding beginners when someone new joins?"
    },
    {
        "id": "wk-065",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a certification, language test, or milestone you felt good about earning?"
    },
    {
        "id": "wk-066",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a realistic skill you want to practice over the next six months?"
    },
    {
        "id": "wk-067",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a small win from this week—big or tiny—that deserves credit?"
    },
    {
        "id": "wk-068",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a manager, teacher, or leader someone people genuinely respect and trust?"
    },
    {
        "id": "wk-069",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "If money were already taken care of, what kind of work or project would you still do?"
    },
    {
        "id": "wk-070",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the best piece of career or life advice anyone ever gave you?"
    },
    {
        "id": "wk-071",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think passion creates mastery, or does getting really good at something create passion?"
    },
    {
        "id": "wk-072",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a mistake early in your studies or career that taught you an unforgettable lesson?"
    },
    {
        "id": "wk-073",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever had a mentor who believed in you before you believed in yourself?"
    },
    {
        "id": "wk-074",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a job in society that deserves way more respect and fair pay than it receives?"
    },
    {
        "id": "wk-075",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever changed direction completely in your studies or career, and what gave you courage?"
    },
    {
        "id": "wk-076",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you avoid burnout when a demanding season stretches on for months?"
    },
    {
        "id": "wk-077",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "How has speaking another language opened doors—or perspectives—in your work or learning?"
    },
    {
        "id": "wk-078",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a workplace or classroom feel genuinely safe for people to share honest ideas?"
    },
    {
        "id": "wk-079",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you handle imposter syndrome when stepping into something unfamiliar?"
    },
    {
        "id": "wk-080",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a skill that feels rare today—like deep focus or calm listening—that matters hugely?"
    },
    {
        "id": "wk-081",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you balance personal ambition with actually enjoying your life right now?"
    },
    {
        "id": "wk-082",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is something in your field or industry that outsiders completely misunderstand?"
    },
    {
        "id": "wk-083",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you take tough constructive feedback without letting it crush your confidence?"
    },
    {
        "id": "wk-084",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a project that failed or got canceled, yet taught you something priceless?"
    },
    {
        "id": "wk-085",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you make sure quieter voices in a meeting or classroom actually get heard?"
    },
    {
        "id": "wk-086",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is something you wish schools taught everyone before entering the working world?"
    },
    {
        "id": "wk-087",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think work-life balance is a daily boundary or something that shifts by season?"
    },
    {
        "id": "wk-088",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a moment in your work or studies when helping someone else succeed felt amazing?"
    },
    {
        "id": "wk-089",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you keep your curiosity alive when daily work starts feeling repetitive?"
    },
    {
        "id": "wk-090",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What does 'meaningful work' look like to you beyond a paycheck?"
    },
    {
        "id": "wk-091",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you navigate working closely with someone whose style is the total opposite of yours?"
    },
    {
        "id": "wk-092",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think curiosity is the single most valuable career skill anyone can cultivate?"
    },
    {
        "id": "wk-093",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you keep learning and growing once you are no longer in formal school?"
    },
    {
        "id": "wk-094",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a tough decision you made between safety and growth, and what did it teach you?"
    },
    {
        "id": "wk-095",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think taking real, unplugged vacations makes people better at their work?"
    },
    {
        "id": "wk-096",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one piece of honest advice you would give someone just starting out in your path?"
    },
    {
        "id": "wk-097",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "How has your definition of a 'successful career' changed over the last five years?"
    },
    {
        "id": "wk-098",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a company, studio, or organization whose values and mission you genuinely admire?"
    },
    {
        "id": "wk-099",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could take a paid three-month sabbatical to study anything, what would you dive into?"
    },
    {
        "id": "wk-100",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What kind of work makes you feel like your time on Earth genuinely mattered?"
    },
    {
        "id": "md-001",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a silly pep talk or hype phrase you say to yourself in the mirror before something big?"
    },
    {
        "id": "md-002",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your overthinking brain were a cartoon character, what would it look like?"
    },
    {
        "id": "md-003",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a weird little reward—like fancy ice cream or a new pen—you bribe yourself with to finish chores?"
    },
    {
        "id": "md-004",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could press a magic 'mute' button on one annoying worry for a week, which worry?"
    },
    {
        "id": "md-005",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny bad habit you have—like hitting snooze four times—that you have made peace with?"
    },
    {
        "id": "md-006",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your inner critic had a goofy squeaky voice, would it be easier to ignore?"
    },
    {
        "id": "md-007",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a tiny irrational superstition—like knocking on wood or avoiding cracks—you still catch yourself doing?"
    },
    {
        "id": "md-008",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could bottle one feeling—like Friday at 5 p.m.—and sell it in a jar, what is the label?"
    },
    {
        "id": "md-009",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest way you have ever procrastinated when avoiding a serious task?"
    },
    {
        "id": "md-010",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your mood had a battery percentage right now, what percent are you at?"
    },
    {
        "id": "md-011",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a childish, playful thing—like swinging on swings or jumping in puddles—you still enjoy?"
    },
    {
        "id": "md-012",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could swap brains with a carefree golden retriever for just 30 minutes, what do you do?"
    },
    {
        "id": "md-013",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a silly rule you made up for yourself—like 'no checking work email in pajamas'?"
    },
    {
        "id": "md-014",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever given yourself a dramatic slow clap after finally doing one tiny overdue errand?"
    },
    {
        "id": "md-015",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny piece of 'terrible advice' that somehow worked out for you?"
    },
    {
        "id": "md-016",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your brain had a 'clear cache' button like a browser, when would you mash it?"
    },
    {
        "id": "md-017",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a song that instantly turns your grumpy mood around in ten seconds?"
    },
    {
        "id": "md-018",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to write a hilarious disclaimer on your forehead on Monday mornings, what does it say?"
    },
    {
        "id": "md-019",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a weird comfort activity—like reorganizing a drawer or watching power-washing videos—that calms you?"
    },
    {
        "id": "md-020",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If stress burned calories, how rich in fitness would you be right now?"
    },
    {
        "id": "md-021",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a tiny victory today that deserves a marching band?"
    },
    {
        "id": "md-022",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you talk out loud to yourself when figuring out a tricky problem?"
    },
    {
        "id": "md-023",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could send a friendly high-five back in time to yourself last week, why?"
    },
    {
        "id": "md-024",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny 'future me' problem you happily push off by ten minutes?"
    },
    {
        "id": "md-025",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If patience were a video game skill bar, what level are you on today?"
    },
    {
        "id": "md-026",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a harmless daydream you escape into while stuck in a boring line?"
    },
    {
        "id": "md-027",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could adopt a wise, sarcastic parrot to sit on your shoulder, what would it remind you?"
    },
    {
        "id": "md-028",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny realization you had way too late in life—like realizing adults just wing it too?"
    },
    {
        "id": "md-029",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your cozy blanket had a superhero name, what would it be called?"
    },
    {
        "id": "md-030",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a silly thing that always restores your mood faster than serious advice?"
    },
    {
        "id": "md-031",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you celebrate finishing half a to-do list by immediately taking a nap?"
    },
    {
        "id": "md-032",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could replace one stressful daily thought with a cute dog picture, which thought?"
    },
    {
        "id": "md-033",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a goofy laugh or smile trigger that works on you every time?"
    },
    {
        "id": "md-034",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could pick a fun word as your personal motto for this month, what word?"
    },
    {
        "id": "md-035",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple morning habit—like making tea or opening curtains—that anchors your day?"
    },
    {
        "id": "md-036",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you usually recharge when your social battery hits low?"
    },
    {
        "id": "md-037",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What does a calm, satisfying 'good day' look like on an ordinary Wednesday?"
    },
    {
        "id": "md-038",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you journal, go for walks, listen to music, or talk things out when your mind feels full?"
    },
    {
        "id": "md-039",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a tiny everyday joy—like fresh sheets or warm sunlight—that never gets old?"
    },
    {
        "id": "md-040",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a sound, view, or activity that instantly lowers your shoulders?"
    },
    {
        "id": "md-041",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer quiet solitude early in the morning or peaceful late nights?"
    },
    {
        "id": "md-042",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a calming screen-free hour in your day that you enjoy protecting?"
    },
    {
        "id": "md-043",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a physical activity—walking, stretching, swimming—that clears mental fog fastest?"
    },
    {
        "id": "md-044",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you create a relaxed mood on Sunday evenings before a new week begins?"
    },
    {
        "id": "md-045",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small change in your room—plants, soft light, tidy desk—that lifts your mood?"
    },
    {
        "id": "md-046",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer focusing on one calm task at a time or switching between a few?"
    },
    {
        "id": "md-047",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a gentle way you get yourself back on track after breaking a routine?"
    },
    {
        "id": "md-048",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy writing down thoughts on paper to clear your head?"
    },
    {
        "id": "md-049",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small comfort you turn to when you feel tired or homesick?"
    },
    {
        "id": "md-050",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you slow down when everything around you feels rushed?"
    },
    {
        "id": "md-051",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer planning a few months ahead or taking life one season at a time?"
    },
    {
        "id": "md-052",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a soothing routine before bed that helps you sleep well?"
    },
    {
        "id": "md-053",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "What is something simple in nature—clouds, trees, rain—that reminds you to breathe?"
    },
    {
        "id": "md-054",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you find it easy to say 'no' politely when your schedule gets too full?"
    },
    {
        "id": "md-055",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a distraction you turned off that gave you peaceful hours back?"
    },
    {
        "id": "md-056",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer celebrating small daily steps or big finish lines?"
    },
    {
        "id": "md-057",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a gentle reminder you like keeping on your phone lock screen or desk?"
    },
    {
        "id": "md-058",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you deal with waiting in lines or traffic without getting annoyed?"
    },
    {
        "id": "md-059",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is something you used to rush through that you now enjoy doing slowly?"
    },
    {
        "id": "md-060",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy quiet reflection once a week or quick five-minute check-ins daily?"
    },
    {
        "id": "md-061",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple way you practice gratitude on ordinary days?"
    },
    {
        "id": "md-062",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you make Monday mornings feel a little softer?"
    },
    {
        "id": "md-063",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a relaxing hobby or walk route you turn to after a long week?"
    },
    {
        "id": "md-064",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer tackling things calmly today or waiting for the perfect mood?"
    },
    {
        "id": "md-065",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one thing in your life right now going smoother than you expected?"
    },
    {
        "id": "md-066",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you protect your energy when everyone around you is stressed?"
    },
    {
        "id": "md-067",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What makes you feel calm, safe, and unhurried?"
    },
    {
        "id": "md-068",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a mindset shift that genuinely changed how you experience everyday life?"
    },
    {
        "id": "md-069",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How has your definition of 'a successful life' changed over the last five years?"
    },
    {
        "id": "md-070",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a lesson you learned the hard way that you are actually grateful for now?"
    },
    {
        "id": "md-071",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a personal boundary that dramatically improved your peace of mind?"
    },
    {
        "id": "md-072",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you separate what you can control from what you simply have to accept?"
    },
    {
        "id": "md-073",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a fear or self-doubt you pushed past that changed how you see yourself?"
    },
    {
        "id": "md-074",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you stop comparing your behind-the-scenes life to everyone else's highlight reel?"
    },
    {
        "id": "md-075",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a core value—like honesty, kindness, or freedom—that guides your toughest choices?"
    },
    {
        "id": "md-076",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is something your younger self would be genuinely proud to see you doing today?"
    },
    {
        "id": "md-077",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you bounce back with kindness toward yourself after a disappointing setback?"
    },
    {
        "id": "md-078",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a belief about life you held strongly five years ago that you completely changed?"
    },
    {
        "id": "md-079",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you stay hopeful and grounded during uncertain seasons when the next step is unclear?"
    },
    {
        "id": "md-080",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a personal strength you did not realize you had until life tested you?"
    },
    {
        "id": "md-081",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think forgiveness is more for the other person or for freeing your own mind?"
    },
    {
        "id": "md-082",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you take honest criticism without letting it define your self-worth?"
    },
    {
        "id": "md-083",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a goal you outgrew, and why was letting go the wisest choice?"
    },
    {
        "id": "md-084",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think discomfort is usually a warning to stop or a sign you are growing?"
    },
    {
        "id": "md-085",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you practice genuine self-respect without becoming selfish?"
    },
    {
        "id": "md-086",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a quiet victory nobody else saw that meant the world to you?"
    },
    {
        "id": "md-087",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you keep your mind open when meeting someone whose worldview clashes with yours?"
    },
    {
        "id": "md-088",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think asking for help is harder for people than offering help, and why?"
    },
    {
        "id": "md-089",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a memory that reminds you how resilient you actually are?"
    },
    {
        "id": "md-090",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How can someone be both deeply ambitious and genuinely content at the same time?"
    },
    {
        "id": "md-091",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a piece of conventional wisdom you think is completely wrong?"
    },
    {
        "id": "md-092",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you notice early warning signs of burnout before hitting a wall?"
    },
    {
        "id": "md-093",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What does 'being authentic' mean to you when social pressure pushes you to fit in?"
    },
    {
        "id": "md-094",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think happiness is something we chase, or something that grows from meaning?"
    },
    {
        "id": "md-095",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a book, quote, or conversation that permanently shifted your perspective?"
    },
    {
        "id": "md-096",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you stay kind and generous in a world that often rewards cynicism?"
    },
    {
        "id": "md-097",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one honest truth you wish you had believed about yourself earlier?"
    },
    {
        "id": "md-098",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you decide which opinions of others deserve your attention and which do not?"
    },
    {
        "id": "md-099",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a quiet promise to yourself that you want to honor this year?"
    },
    {
        "id": "md-100",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one encouraging truth you would share with someone silently struggling today?"
    },
    {
        "id": "nt-001",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest or boldest wild animal encounter—like a food-stealing seagull or squirrel—you ever had?"
    },
    {
        "id": "nt-002",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could shrink any wild animal—elephant, whale, bear—to puppy size as a house pet, which one?"
    },
    {
        "id": "nt-003",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever tried camping and realized nature had way more bugs than the brochure showed?"
    },
    {
        "id": "nt-004",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is an animal species whose weird survival trick sounds totally made up?"
    },
    {
        "id": "nt-005",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If clouds were flavored like cotton candy, what weather would be your favorite?"
    },
    {
        "id": "nt-006",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever been caught in a sudden downpour with zero umbrella and just laughed?"
    },
    {
        "id": "nt-007",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the weirdest looking sea creature, insect, or bird you have ever seen?"
    },
    {
        "id": "nt-008",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If trees could gossip about the people walking underneath them, what would your street's trees say?"
    },
    {
        "id": "nt-009",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever tried growing a plant that refused to survive no matter how nicely you watered it?"
    },
    {
        "id": "nt-010",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hilarious animal video that never fails to cheer you up?"
    },
    {
        "id": "nt-011",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could breathe underwater for one afternoon just to eavesdrop on fish, where are you diving?"
    },
    {
        "id": "nt-012",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever built an overly ambitious sandcastle, snowman, or stone tower?"
    },
    {
        "id": "nt-013",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is an outdoor sound—like loud cicadas or frogs—that sounds like an alien choir at night?"
    },
    {
        "id": "nt-014",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to live in a cozy treehouse, a cave house, or a floating lilypad, which one?"
    },
    {
        "id": "nt-015",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever gotten playfully chased by a goose, swan, or rooster?"
    },
    {
        "id": "nt-016",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a fruit or vegetable you picked straight off a plant and ate on the spot?"
    },
    {
        "id": "nt-017",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could control just ONE tiny weather effect—like personal shade cloud—for summer, what?"
    },
    {
        "id": "nt-018",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever spotted a funny shape in the clouds and convinced everyone else to see it too?"
    },
    {
        "id": "nt-019",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "What is an animal you think looks permanently grumpy or permanently thrilled?"
    },
    {
        "id": "nt-020",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your city replaced half its parking lots with wildflower meadows and goats, how would that go?"
    },
    {
        "id": "nt-021",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever woken up in a tent to mysterious footsteps outside—only to find a tiny hedgehog or squirrel?"
    },
    {
        "id": "nt-022",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the muddiest or wildest hike you ever survived?"
    },
    {
        "id": "nt-023",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could ask a migrating bird one question about its travel route, what?"
    },
    {
        "id": "nt-024",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever tried skipping flat stones across a lake and kept score?"
    },
    {
        "id": "nt-025",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a plant or flower with a hilarious common name in your language?"
    },
    {
        "id": "nt-026",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "If ocean waves had subtitles, what would they be saying?"
    },
    {
        "id": "nt-027",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever seen fireflies for the first time and felt like you were in a movie?"
    },
    {
        "id": "nt-028",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a weird weather day—like sun shining while pouring rain—you remember clearly?"
    },
    {
        "id": "nt-029",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could be a bird for just two hours to fly over your hometown, where do you swoop first?"
    },
    {
        "id": "nt-030",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever fed ducks or squirrels and suddenly felt surrounded by an army?"
    },
    {
        "id": "nt-031",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a camping snack—like toasted marshmallows—that tastes 10x better outdoors?"
    },
    {
        "id": "nt-032",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could name a newly discovered island, what fun name are you picking?"
    },
    {
        "id": "nt-033",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is an animal you would totally trust to lead a hiking tour?"
    },
    {
        "id": "nt-034",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could teleport to any beach or mountain peak for 20 minutes right now, where?"
    },
    {
        "id": "nt-035",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you feel most at peace near the ocean, in the mountains, in a forest, or in open plains?"
    },
    {
        "id": "nt-036",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite kind of weather—crisp autumn air, warm sun, gentle rain, or snow?"
    },
    {
        "id": "nt-037",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy watching sunrises, sunsets, or starry night skies most?"
    },
    {
        "id": "nt-038",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a sound in nature—ocean waves, rain on leaves, wind, crickets—that calms you instantly?"
    },
    {
        "id": "nt-039",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a local park, river, or trail near you that you love walking through?"
    },
    {
        "id": "nt-040",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you keep houseplants or herbs at home, and how are they doing?"
    },
    {
        "id": "nt-041",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer swimming in the sea, a calm lake, a river, or a pool?"
    },
    {
        "id": "nt-042",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a natural scent—pine trees, wet pavement after rain, sea salt, jasmine—you love?"
    },
    {
        "id": "nt-043",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer early morning walks when air is cool or gentle twilight strolls?"
    },
    {
        "id": "nt-044",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a flower, tree, or plant that reminds you of home?"
    },
    {
        "id": "nt-045",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy visiting botanical gardens and glasshouses when visiting cities?"
    },
    {
        "id": "nt-046",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a favorite outdoor picnic or bonfire memory?"
    },
    {
        "id": "nt-047",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer gentle coastal paths or quiet forest trails?"
    },
    {
        "id": "nt-048",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a river, lake, or waterfall you remember visiting as a kid?"
    },
    {
        "id": "nt-049",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy birdwatching or noticing seasonal birds in your neighborhood?"
    },
    {
        "id": "nt-050",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the clearest night sky full of stars you have ever seen?"
    },
    {
        "id": "nt-051",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer wooden cabins, canvas tents, or cozy countryside cottages?"
    },
    {
        "id": "nt-052",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a tree in your neighborhood or childhood yard that you remember fondly?"
    },
    {
        "id": "nt-053",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy reading or listening to music outside under a shady tree?"
    },
    {
        "id": "nt-054",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a season of the year that smells the best outdoors?"
    },
    {
        "id": "nt-055",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you keep a window open just to hear outside wind or rain?"
    },
    {
        "id": "nt-056",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a coastal town, island, or mountain valley you dream of visiting?"
    },
    {
        "id": "nt-057",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer sleeping in total darkness or waking up with natural morning sunlight?"
    },
    {
        "id": "nt-058",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a natural material—wood, stone, wool, linen—you love having around your home?"
    },
    {
        "id": "nt-059",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer watching waves crash on rocks or gentle ripples on a calm lake?"
    },
    {
        "id": "nt-060",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a favorite memory of playing in autumn leaves, snow, or summer rain?"
    },
    {
        "id": "nt-061",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy cycling along rivers, lakes, or quiet country roads?"
    },
    {
        "id": "nt-062",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a wild animal you would love to see peacefully in its natural habitat?"
    },
    {
        "id": "nt-063",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer crisp, cool mountain air or warm tropical breezes?"
    },
    {
        "id": "nt-064",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a national park or natural wonder anywhere in the world on your bucket list?"
    },
    {
        "id": "nt-065",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever taken a ferry or boat ride purely to enjoy the water view?"
    },
    {
        "id": "nt-066",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one simple outdoor activity you want to do more of this year?"
    },
    {
        "id": "nt-067",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite outdoor memory of all time?"
    },
    {
        "id": "nt-068",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the most breathtaking natural sight you have ever seen with your own eyes?"
    },
    {
        "id": "nt-069",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever had a moment in nature where you felt wonderfully small in a peaceful way?"
    },
    {
        "id": "nt-070",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "How does spending just twenty minutes outdoors change your perspective on daily stress?"
    },
    {
        "id": "nt-071",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think humans feel calmer near water and trees because of evolution or memory?"
    },
    {
        "id": "nt-072",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a natural landmark or ecosystem in your country that urgently deserves protection?"
    },
    {
        "id": "nt-073",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever watched an eclipse, northern lights, or meteor shower and felt pure awe?"
    },
    {
        "id": "nt-074",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What lesson about life, change, or patience do seasons and tides teach us?"
    },
    {
        "id": "nt-075",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think spending time in nature makes people care more deeply about protecting Earth?"
    },
    {
        "id": "nt-076",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a wildlife rescue or conservation success story that gave you genuine hope?"
    },
    {
        "id": "nt-077",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "How has climate or weather in your hometown changed noticeably since you were a kid?"
    },
    {
        "id": "nt-078",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think modern cities forget how deeply humans need green spaces, sunlight, and quiet?"
    },
    {
        "id": "nt-079",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a documentary about oceans, forests, or wildlife that changed how you see the planet?"
    },
    {
        "id": "nt-080",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever planted a tree or helped restore a beach, park, or trail, and how did it feel?"
    },
    {
        "id": "nt-081",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think sitting outside without a phone feels uncomfortable at first, then deeply healing?"
    },
    {
        "id": "nt-082",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a natural phenomenon—volcanoes, glaciers, coral reefs—that reminds you Earth is alive?"
    },
    {
        "id": "nt-083",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think every child should grow up learning how to grow food and care for soil?"
    },
    {
        "id": "nt-084",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a small, realistic daily habit that reduces waste and respects the natural world?"
    },
    {
        "id": "nt-085",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "Have you ever walked through an ancient forest or touched a centuries-old tree?"
    },
    {
        "id": "nt-086",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do different cultures honor mountains, rivers, or harvests as sacred?"
    },
    {
        "id": "nt-087",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a quiet moment in nature you wish you could bottle and return to anytime?"
    },
    {
        "id": "nt-088",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think technology can ever replicate the feeling of fresh mountain or ocean air?"
    },
    {
        "id": "nt-089",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one wild habitat—rainforests, reefs, wetlands—you would protect forever if you could?"
    },
    {
        "id": "nt-090",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "How do animals in your region adapt with resilience to harsh winters or intense summers?"
    },
    {
        "id": "nt-091",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever gotten slightly lost on a trail and discovered a calmer rhythm instead of panicking?"
    },
    {
        "id": "nt-092",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What does our relationship with animals teach us about empathy?"
    },
    {
        "id": "nt-093",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think urban design should put parks and clean rivers ahead of highways?"
    },
    {
        "id": "nt-094",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a childhood outdoor memory that shaped how you feel about the environment today?"
    },
    {
        "id": "nt-095",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "How does watching a sunrise or a 100-year-old tree shrink today's worries down to size?"
    },
    {
        "id": "nt-096",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think future generations will thank us or question us for how we treat nature today?"
    },
    {
        "id": "nt-097",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a natural wonder you want to see responsibly without harming it?"
    },
    {
        "id": "nt-098",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does slowing down outdoors change what you notice—like insects, moss, or wind?"
    },
    {
        "id": "nt-099",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one positive environmental change in your city or country you are proud of?"
    },
    {
        "id": "nt-100",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "If Earth could give humanity one gentle reminder, what do you think it would say?"
    },
    {
        "id": "sp-001",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest sports mishap or missed shot you remember from school PE?"
    },
    {
        "id": "sp-002",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to compete in one Olympic event tomorrow with zero training, which event do you survive best?"
    },
    {
        "id": "sp-003",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a sport you are hilariously terrible at yet still have a blast playing?"
    },
    {
        "id": "sp-004",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could invent a silly new sport combining two existing ones, what are the rules?"
    },
    {
        "id": "sp-005",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a childhood backyard game—like dodgeball or kickball—that felt like the World Cup?"
    },
    {
        "id": "sp-006",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever celebrated a lucky shot way too hard in a casual game?"
    },
    {
        "id": "sp-007",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a winter or water sport where falling down is basically 80% of the experience?"
    },
    {
        "id": "sp-008",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If every sport allowed pets on the team, which animal becomes MVP in soccer or basketball?"
    },
    {
        "id": "sp-009",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a sport that looks super graceful on TV until you try it and look like a baby giraffe?"
    },
    {
        "id": "sp-010",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever played ping-pong, foosball, or badminton with friends and gotten ridiculously intense?"
    },
    {
        "id": "sp-011",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to pick a funny team name for your friend group's weekend league, what is it?"
    },
    {
        "id": "sp-012",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a sports rule that confuses newcomers every single time—like offside or cricket scoring?"
    },
    {
        "id": "sp-013",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever caught a stray ball or souvenir in the stands—or ducked just in time?"
    },
    {
        "id": "sp-014",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could give yourself instant pro skill in one party sport—bowling, darts, or pool—which?"
    },
    {
        "id": "sp-015",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a weird or niche sport—like curling, cheese rolling, or sepak takraw—you love watching?"
    },
    {
        "id": "sp-016",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever tried a group dance-fitness class and gone the exact opposite direction of everyone?"
    },
    {
        "id": "sp-017",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the best post-game snack or reward you ever earned?"
    },
    {
        "id": "sp-018",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your daily commute were an Olympic race, what obstacles would be on the course?"
    },
    {
        "id": "sp-019",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever raced a friend up stairs or to a bus stop and pretended it was no big deal?"
    },
    {
        "id": "sp-020",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a trick shot—like tossing paper into a bin across the room—you nailed once with witnesses?"
    },
    {
        "id": "sp-021",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to wear a giant mascot costume at a stadium, what animal are you hyping the crowd as?"
    },
    {
        "id": "sp-022",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a sport where the uniforms or gear look unexpectedly cool or funny?"
    },
    {
        "id": "sp-023",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever watched a match knowing zero rules and cheered anyway because the crowd cheered?"
    },
    {
        "id": "sp-024",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could add one trampoline to any professional sport, which sport becomes instant comedy?"
    },
    {
        "id": "sp-025",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a plank challenge, step challenge, or friendly bet you did with friends?"
    },
    {
        "id": "sp-026",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever tried rollerblading, skateboarding, or surfing and spent more time sitting than standing?"
    },
    {
        "id": "sp-027",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a sports movie celebration or crowd chant that always pumps you up?"
    },
    {
        "id": "sp-028",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could challenge any friend here to one friendly mini-competition right now, what game?"
    },
    {
        "id": "sp-029",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a traditional playground game from your country that deserves global tournaments?"
    },
    {
        "id": "sp-030",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever played sports in pouring rain or mud and felt like a kid again?"
    },
    {
        "id": "sp-031",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "If sports commentators narrated you parallel parking or grocery shopping, what would they say?"
    },
    {
        "id": "sp-032",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a physical trick—like juggling a soccer ball or doing a cartwheel—you still test out?"
    },
    {
        "id": "sp-033",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever cheered for an underdog team purely because you liked their jersey color?"
    },
    {
        "id": "sp-034",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you won a tiny plastic trophy today, what everyday athletic feat is it for?"
    },
    {
        "id": "sp-035",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "What sport or physical activity did you enjoy most growing up?"
    },
    {
        "id": "sp-036",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer playing sports casually, watching live matches, or a mix of both?"
    },
    {
        "id": "sp-037",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a simple daily movement—walking, cycling, yoga, stretching—that feels great?"
    },
    {
        "id": "sp-038",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer morning movement to wake up or evening walks and workouts to unwind?"
    },
    {
        "id": "sp-039",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer team sports like soccer and basketball or solo sports like swimming and tennis?"
    },
    {
        "id": "sp-040",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you enjoy racket sports like badminton, table tennis, pickleball, or tennis?"
    },
    {
        "id": "sp-041",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer running outdoors on park paths or indoors on a treadmill?"
    },
    {
        "id": "sp-042",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a summer sport you enjoy playing casually at the beach or park?"
    },
    {
        "id": "sp-043",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer quiet workouts with headphones or group classes with friends?"
    },
    {
        "id": "sp-044",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like tracking your steps and pace on a watch, or just moving by feel?"
    },
    {
        "id": "sp-045",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a stretching or posture habit that genuinely helped you feel better?"
    },
    {
        "id": "sp-046",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer indoor courts or outdoor grass fields in fresh air?"
    },
    {
        "id": "sp-047",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a healthy snack or drink you enjoy after exercising?"
    },
    {
        "id": "sp-048",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy cycling through city paths, parks, or countryside roads?"
    },
    {
        "id": "sp-049",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the longest scenic walk or hike you have ever done in a day?"
    },
    {
        "id": "sp-050",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer playing for fun without keeping score or keeping friendly score?"
    },
    {
        "id": "sp-051",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy precision sports like archery, bowling, golf, or billiards?"
    },
    {
        "id": "sp-052",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a piece of gear—good walking shoes, a bike, a racket—that made moving easier?"
    },
    {
        "id": "sp-053",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer listening to upbeat music or calm podcasts while walking or working out?"
    },
    {
        "id": "sp-054",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a winter activity—ice skating, skiing, snowy walks—you enjoy?"
    },
    {
        "id": "sp-055",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer exercising with a buddy for company or solo in your own rhythm?"
    },
    {
        "id": "sp-056",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a sport from another country you enjoy tuning into occasionally?"
    },
    {
        "id": "sp-057",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy swimming laps, kayaking, or paddleboarding on calm water?"
    },
    {
        "id": "sp-058",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer short 20-minute routines or longer weekend sessions?"
    },
    {
        "id": "sp-059",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a sports documentary or highlight reel you enjoyed watching recently?"
    },
    {
        "id": "sp-060",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy following major global tournaments like the Olympics or World Cup?"
    },
    {
        "id": "sp-061",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer cold water or room-temperature water while active?"
    },
    {
        "id": "sp-062",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a childhood neighborhood game you loved playing until dark?"
    },
    {
        "id": "sp-063",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy bodyweight exercises at home or going to a local gym?"
    },
    {
        "id": "sp-064",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a stadium or arena you would love to visit once just for the atmosphere?"
    },
    {
        "id": "sp-065",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer fast-paced games or strategic, slower-paced sports like baseball or cricket?"
    },
    {
        "id": "sp-066",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a gentle physical goal you have for the next three months?"
    },
    {
        "id": "sp-067",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite way to stay active without it feeling like a chore?"
    },
    {
        "id": "sp-068",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the most unforgettable live game, final, or Olympic moment you ever witnessed?"
    },
    {
        "id": "sp-069",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "How does playing a team sport teach lessons about trust and communication off the field?"
    },
    {
        "id": "sp-070",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What is an athlete—past or present—whose humility, grit, or sportsmanship you deeply admire?"
    },
    {
        "id": "sp-071",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think sports bring strangers across different languages and countries together so effortlessly?"
    },
    {
        "id": "sp-072",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever learned a brand-new sport as an adult, and what did being a beginner teach you?"
    },
    {
        "id": "sp-073",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a moment of remarkable sportsmanship—like helping an injured rival—that moved you?"
    },
    {
        "id": "sp-074",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does regular movement affect your mental clarity and mood during hard weeks?"
    },
    {
        "id": "sp-075",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever cheered for an underdog team that pulled off an impossible upset?"
    },
    {
        "id": "sp-076",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think youth sports focus too much on winning early instead of lifelong joy of movement?"
    },
    {
        "id": "sp-077",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a sport where mental calm under pressure matters even more than physical strength?"
    },
    {
        "id": "sp-078",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever watched the Paralympics and felt amazed by what human determination can do?"
    },
    {
        "id": "sp-079",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you handle losing a close match or missing a personal goal gracefully?"
    },
    {
        "id": "sp-080",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a truly great coach or mentor in sports and in life?"
    },
    {
        "id": "sp-081",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think rest and recovery are just as important as pushing hard—both in sports and work?"
    },
    {
        "id": "sp-082",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a fitness myth you believed for years before learning a healthier approach?"
    },
    {
        "id": "sp-083",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever pushed through a tough physical challenge—like a 5K or steep climb—you doubted you could finish?"
    },
    {
        "id": "sp-084",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do local community sports clubs help people feel connected in big cities?"
    },
    {
        "id": "sp-085",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think esports and chess require the same mental stamina as traditional athletics?"
    },
    {
        "id": "sp-086",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a sports tradition—like swapping jerseys or shaking hands—that carries real respect?"
    },
    {
        "id": "sp-087",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "How has your relationship with exercise changed from school PE to choosing how you move today?"
    },
    {
        "id": "sp-088",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a sports movie that captured the real emotional weight of dedication?"
    },
    {
        "id": "sp-089",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think competing against your own personal best is healthier than comparing to others?"
    },
    {
        "id": "sp-090",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a sport where age matters far less than patience and experience?"
    },
    {
        "id": "sp-091",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Have you ever helped a kid or friend learn a sport—like riding a bike or swimming—and seen their pride?"
    },
    {
        "id": "sp-092",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "How does a loud stadium or shared watch party create a sense of belonging?"
    },
    {
        "id": "sp-093",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a rule change or safety improvement in sports that genuinely made a difference?"
    },
    {
        "id": "sp-094",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think walking 30 minutes a day is one of the most underrated habits for long-term health?"
    },
    {
        "id": "sp-095",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a setback or injury that taught you to listen closely to your body?"
    },
    {
        "id": "sp-096",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "How do traditional or indigenous sports preserve cultural history?"
    },
    {
        "id": "sp-097",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a sport you wish had been accessible to everyone regardless of cost?"
    },
    {
        "id": "sp-098",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you stay consistent with moving your body when motivation disappears?"
    },
    {
        "id": "sp-099",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could thank one coach, teammate, or PE teacher who encouraged you, what would you say?"
    },
    {
        "id": "sp-100",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could get front-row tickets to any sporting event in history or the future, which one?"
    },
    {
        "id": "wy-001",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather speak every human language fluently or be able to talk with animals?"
    },
    {
        "id": "wy-002",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a rewind button for awkward moments or a pause button for busy days?"
    },
    {
        "id": "wy-003",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather always get green traffic lights or always find front-row parking?"
    },
    {
        "id": "wy-004",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather fight one horse-sized duck or fifty duck-sized horses?"
    },
    {
        "id": "wy-005",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a tiny robot that folds laundry or one that cleans the whole kitchen?"
    },
    {
        "id": "wy-006",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather only eat breakfast food at midnight or dessert before dinner?"
    },
    {
        "id": "wy-007",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have your pet understand 50 words or understand what your pet is thinking?"
    },
    {
        "id": "wy-008",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather teleport to any cafe for lunch or fly first-class once a month?"
    },
    {
        "id": "wy-009",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather sing like a pro in the shower or take magazine-worthy photos every click?"
    },
    {
        "id": "wy-010",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather live in a giant treehouse or a cozy houseboat?"
    },
    {
        "id": "wy-011",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather never burn food when cooking or never spill coffee on a white shirt?"
    },
    {
        "id": "wy-012",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a secret passage behind a bookshelf or a hidden rooftop garden?"
    },
    {
        "id": "wy-013",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather play every board game at genius level or win every trivia night?"
    },
    {
        "id": "wy-014",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather adopt a polite talking parrot or a super-smart golden retriever?"
    },
    {
        "id": "wy-015",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather breathe underwater or glide smoothly through the air like a flying squirrel?"
    },
    {
        "id": "wy-016",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a magic backpack that weighs zero pounds or shoes that never wear out?"
    },
    {
        "id": "wy-017",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather always have exact change in your pocket or never lose your keys and phone?"
    },
    {
        "id": "wy-018",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather be able to turn invisible for 10 minutes a day or jump 20 feet high?"
    },
    {
        "id": "wy-019",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather live in a world with zero mosquitoes or zero stubbed toes and paper cuts?"
    },
    {
        "id": "wy-020",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have every plant you touch bloom or every recipe turn out restaurant-grade?"
    },
    {
        "id": "wy-021",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather try every street food in Asia or every pastry in Europe?"
    },
    {
        "id": "wy-022",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a personal chef on weekdays or a personal driver everywhere?"
    },
    {
        "id": "wy-023",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather wake up knowing a brand-new fun skill every Monday or remember every joke?"
    },
    {
        "id": "wy-024",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather only use chopsticks for a year or only use a spoon for a year?"
    },
    {
        "id": "wy-025",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather never wait in any checkout line again or never sit in traffic again?"
    },
    {
        "id": "wy-026",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather spend a day volunteering at a puppy sanctuary or a chocolate factory?"
    },
    {
        "id": "wy-027",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have super-fast reading speed or effortless calligraphy handwriting?"
    },
    {
        "id": "wy-028",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather live next door to your best friend or next door to the best bakery in town?"
    },
    {
        "id": "wy-029",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather watch a meteor shower from a desert or northern lights from a glass igloo?"
    },
    {
        "id": "wy-030",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather have unlimited phone battery forever or perfect fast Wi-Fi everywhere?"
    },
    {
        "id": "wy-031",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather only wear sneakers forever or only wear cozy slippers everywhere?"
    },
    {
        "id": "wy-032",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather trade jobs with a museum curator for a week or a wildlife photographer?"
    },
    {
        "id": "wy-033",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather hear every favorite song as if for the first time or relive your best meal?"
    },
    {
        "id": "wy-034",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather ask the next question in this room or answer two rapid-fire questions?"
    },
    {
        "id": "wy-035",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather always get 10 extra minutes to sleep or 10 extra minutes for morning coffee?"
    },
    {
        "id": "wy-036",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather live in a cozy mountain cabin or a bright apartment overlooking the ocean?"
    },
    {
        "id": "wy-037",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather live where it is crisp autumn all year or gentle spring all year?"
    },
    {
        "id": "wy-038",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather spend a rainy Sunday reading by a fireplace or baking with friends?"
    },
    {
        "id": "wy-039",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather never have to do laundry again or never have to wash dishes again?"
    },
    {
        "id": "wy-040",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather wake up to ocean waves or forest birds every morning?"
    },
    {
        "id": "wy-041",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather spend a month on a scenic train across continents or on a calm sailboat?"
    },
    {
        "id": "wy-042",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather own a cozy neighborhood bookstore or a quiet corner coffee shop?"
    },
    {
        "id": "wy-043",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a giant sunroom full of plants or a private movie room at home?"
    },
    {
        "id": "wy-044",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather always have fresh warm bread at home or fresh ripe fruit?"
    },
    {
        "id": "wy-045",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather spend a whole day in a giant library or a giant botanical garden?"
    },
    {
        "id": "wy-046",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather work four 10-hour days or five 7-hour days?"
    },
    {
        "id": "wy-047",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather spend New Year's Eve in a snowy chalet or on a warm beach?"
    },
    {
        "id": "wy-048",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather host a weekly game night or a weekly potluck dinner?"
    },
    {
        "id": "wy-049",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather travel with one light backpack or one organized suitcase?"
    },
    {
        "id": "wy-050",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather have unlimited museum passes worldwide or unlimited national park passes?"
    },
    {
        "id": "wy-051",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather read one amazing 1,000-page novel or ten great 100-page books?"
    },
    {
        "id": "wy-052",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather listen to one great playlist on a road trip or have calm conversation?"
    },
    {
        "id": "wy-053",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather never run out of hot water in the shower or always have cool pillows?"
    },
    {
        "id": "wy-054",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather spend a week offline in a quiet cabin or a week exploring a lively new city?"
    },
    {
        "id": "wy-055",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a week off every three months or one full month off every year?"
    },
    {
        "id": "wy-056",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather live in a walkable historic old town or a sleek modern neighborhood?"
    },
    {
        "id": "wy-057",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather experience zero jet lag when traveling or always get free window seats?"
    },
    {
        "id": "wy-058",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather only drink water and tea forever or only drink water and coffee forever?"
    },
    {
        "id": "wy-059",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather give up cheese for a year or give up chocolate for a year?"
    },
    {
        "id": "wy-060",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather fall asleep in 60 seconds every night or wake up instantly refreshed?"
    },
    {
        "id": "wy-061",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have an extra hour every evening or an extra weekend day once a month?"
    },
    {
        "id": "wy-062",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather learn to sail a small boat or learn to paint landscapes well?"
    },
    {
        "id": "wy-063",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather visit Antarctica for a week or the Amazon rainforest for a week?"
    },
    {
        "id": "wy-064",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather keep a paper travel journal or a digital photo album?"
    },
    {
        "id": "wy-065",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather eat only savory meals for a week or only sweet treats for a week?"
    },
    {
        "id": "wy-066",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather live in a bustling city center with zero commute or a quiet village nearby?"
    },
    {
        "id": "wy-067",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have your home always stay tidy or your fridge always stocked with fresh food?"
    },
    {
        "id": "wy-068",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather travel 100 years into the past to observe or 100 years into the future?"
    },
    {
        "id": "wy-069",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather talk with your 10-year-old self for 15 minutes or your 80-year-old self?"
    },
    {
        "id": "wy-070",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather be famous for inventing something useful or quietly wealthy with total privacy?"
    },
    {
        "id": "wy-071",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather always know when someone is telling the truth or always give wise advice?"
    },
    {
        "id": "wy-072",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a great sense of humor or endless patience?"
    },
    {
        "id": "wy-073",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather master every musical instrument or master every language on Earth?"
    },
    {
        "id": "wy-074",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather always know the right comforting thing to say or always pick the perfect gift?"
    },
    {
        "id": "wy-075",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather write a novel that changes how people think or compose a timeless symphony?"
    },
    {
        "id": "wy-076",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather spend a year traveling solo learning about yourself or in one city building deep community?"
    },
    {
        "id": "wy-077",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather forget every embarrassing memory or keep every memory—good and awkward—as lessons?"
    },
    {
        "id": "wy-078",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather have dinner with a famous historical thinker or your great-great-grandparents?"
    },
    {
        "id": "wy-079",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather be remembered as the funniest person in people's lives or the kindest?"
    },
    {
        "id": "wy-080",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather know how much time any goal will take or never fear starting something new?"
    },
    {
        "id": "wy-081",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather eliminate one global problem—like clean water shortage—or double human empathy?"
    },
    {
        "id": "wy-082",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather live without music for a year or live without books and films for a year?"
    },
    {
        "id": "wy-083",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather have total clarity about your next five years or keep life full of surprises?"
    },
    {
        "id": "wy-084",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather mend one broken relationship from your past or meet a future lifelong friend today?"
    },
    {
        "id": "wy-085",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather explore the deepest ocean floor or walk on the moon?"
    },
    {
        "id": "wy-086",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather be fluent in sign language or fluent in Braille?"
    },
    {
        "id": "wy-087",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather always speak your mind bravely or always listen so deeply people feel healed?"
    },
    {
        "id": "wy-088",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather live a long, quiet, peaceful life or a shorter life packed with wild adventures?"
    },
    {
        "id": "wy-089",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather give up smartphones forever or give up air travel forever?"
    },
    {
        "id": "wy-090",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather know every answer about space or every answer about human history?"
    },
    {
        "id": "wy-091",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather inherit a thriving family business or build something tiny from scratch?"
    },
    {
        "id": "wy-092",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather always forgive easily or never hold a grudge in the first place?"
    },
    {
        "id": "wy-093",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather teach a skill to 1,000 strangers or mentor one person who changes a community?"
    },
    {
        "id": "wy-094",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather live in a world with total honesty (even when it stings) or gentle diplomacy?"
    },
    {
        "id": "wy-095",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather relive one favorite day of your life or preview one joyful day ten years ahead?"
    },
    {
        "id": "wy-096",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather master your emotions in hard moments or never procrastinate again?"
    },
    {
        "id": "wy-097",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather solve an unsolved historical mystery or discover a peaceful new species?"
    },
    {
        "id": "wy-098",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather build something physical that lasts 100 years or inspire one person who passes it on?"
    },
    {
        "id": "wy-099",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather have unlimited time with the people you love or unlimited resources to help them?"
    },
    {
        "id": "wy-100",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather start over at age 18 knowing what you know now, or keep moving forward from today?"
    },
    {
        "id": "dr-001",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you won a tiny eccentric million-dollar prize that could ONLY fund a fun project, what do you build?"
    },
    {
        "id": "dr-002",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could open a quirky little cafe, bookstore, or studio with zero risk, what is its fun theme?"
    },
    {
        "id": "dr-003",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a slightly wild bucket-list item—like riding a hot air balloon or learning circus trapeze—you want to try?"
    },
    {
        "id": "dr-004",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could spend one summer working at a lighthouse, bakery, or national park just for the story, which?"
    },
    {
        "id": "dr-005",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could invent a brand-new world holiday everyone celebrates, what do we do on that day?"
    },
    {
        "id": "dr-006",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a fun, random skill—like latte art, juggling, or moonwalking—you still want to check off?"
    },
    {
        "id": "dr-007",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could safely float in zero gravity for ten minutes, are you doing backflips or eating floating snacks?"
    },
    {
        "id": "dr-008",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could build an epic treehouse or secret cabin with friends, where does it sit?"
    },
    {
        "id": "dr-009",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a festival—like lantern festivals, carnival, or tomato throwing—you want to dance at once?"
    },
    {
        "id": "dr-010",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could live in two completely opposite cities six months each every year, which two?"
    },
    {
        "id": "dr-011",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a childhood dream job—like pirate, ice-cream tester, or astronaut—that still sounds pretty cool?"
    },
    {
        "id": "dr-012",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could throw a giant surprise party or dream dinner for everyone you love, what is the theme?"
    },
    {
        "id": "dr-013",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a ridiculous Guinness World Record you jokingly think you could train for?"
    },
    {
        "id": "dr-014",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could swap lives with any cool profession for one fun month—wildlife diver or film set designer—which?"
    },
    {
        "id": "dr-015",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a bucket-list road trip vehicle—vintage campervan, sleeper train, or sailboat?"
    },
    {
        "id": "dr-016",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could add one fun, impossible room to your dream home—like an indoor slide or bowling lane—what?"
    },
    {
        "id": "dr-017",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a food tour dream—like eating pasta in ten Italian towns—you would love to do?"
    },
    {
        "id": "dr-018",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could attend any live concert, comedy special, or sports final with front-row seats, which?"
    },
    {
        "id": "dr-019",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a silly talent show act you wish you had the confidence to perform once?"
    },
    {
        "id": "dr-020",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could take one fictional adventure—like riding a dragon or exploring Hogwarts—for real, which?"
    },
    {
        "id": "dr-021",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a hobby you are saving for 'someday' that sounds ridiculously entertaining?"
    },
    {
        "id": "dr-022",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could host a huge potluck with friends from five different countries, what chaos happens in the kitchen?"
    },
    {
        "id": "dr-023",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a goofy goal on your bucket list that always makes people smile when you say it?"
    },
    {
        "id": "dr-024",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could learn one dance style to stun everyone at a wedding, which style?"
    },
    {
        "id": "dr-025",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a dream weekend getaway with zero alarms and unlimited pastries?"
    },
    {
        "id": "dr-026",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could design a board game or app with friends purely for laughs, what is it about?"
    },
    {
        "id": "dr-027",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a cool museum, theme park, or natural wonder you want to visit like a kid again?"
    },
    {
        "id": "dr-028",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could instantly play one instrument around a campfire tonight, which instrument?"
    },
    {
        "id": "dr-029",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a movie-scene moment—like driving along coastal cliffs at sunset—you want to recreate?"
    },
    {
        "id": "dr-030",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had a magic passport with unlimited free train rides for a year, where do you ride first?"
    },
    {
        "id": "dr-031",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a fun 30-day challenge—like trying a new fruit daily—you would actually enjoy?"
    },
    {
        "id": "dr-032",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could spend a day behind the scenes at any studio, zoo, or bakery, where?"
    },
    {
        "id": "dr-033",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a dream birthday trip you would love to plan?"
    },
    {
        "id": "dr-034",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could make one harmless fun wish for everyone in this room right now, what happens?"
    },
    {
        "id": "dr-035",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a peaceful place in the world you feel almost certain you will visit one day?"
    },
    {
        "id": "dr-036",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "What kind of home—city loft, countryside cottage, coastal house—do you picture yourself relaxing in?"
    },
    {
        "id": "dr-037",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a language you would love to speak comfortably five years from now?"
    },
    {
        "id": "dr-038",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could design a quiet reading nook or creative corner in your future home, what is inside?"
    },
    {
        "id": "dr-039",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a peaceful retirement hobby you already look forward to having?"
    },
    {
        "id": "dr-040",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a scenic train journey across a continent you would love to ride slowly?"
    },
    {
        "id": "dr-041",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could take a gentle three-month sabbatical just to read, walk, and cook, how does a day look?"
    },
    {
        "id": "dr-042",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cooking or baking milestone—like sourdough bread or handmade pasta—you want to master?"
    },
    {
        "id": "dr-043",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could plant a small orchard or flower garden, what three things would you plant first?"
    },
    {
        "id": "dr-044",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a country whose everyday cafe and neighborhood life you want to experience for a month?"
    },
    {
        "id": "dr-045",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a calm morning routine you hope to build for yourself?"
    },
    {
        "id": "dr-046",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a skill on your bucket list—like photography, gardening, or swimming—you want to learn slowly?"
    },
    {
        "id": "dr-047",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a sunrise or sunset you want to watch from a specific place in the world?"
    },
    {
        "id": "dr-048",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could have a tiny second cabin somewhere quiet, where would it be?"
    },
    {
        "id": "dr-049",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small personal luxury you hope to treat yourself to after reaching a goal?"
    },
    {
        "id": "dr-050",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a book or journal project—like filling a travel sketchbook—you want to start?"
    },
    {
        "id": "dr-051",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "What is an outdoor skill—stargazing, kayaking, identifying birds—you want to get comfortable with?"
    },
    {
        "id": "dr-052",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a milestone you want to celebrate before your next birthday?"
    },
    {
        "id": "dr-053",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could take any university class purely for fun with zero exams, what subject?"
    },
    {
        "id": "dr-054",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a friend you met online or abroad whom you hope to visit in person one day?"
    },
    {
        "id": "dr-055",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a cozy neighborhood tradition—like a weekend book swap—you would love to start?"
    },
    {
        "id": "dr-056",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a museum exhibition, play, or symphony you hope to see someday?"
    },
    {
        "id": "dr-057",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could spend a winter somewhere snowy or a year somewhere sunny, which calls to you?"
    },
    {
        "id": "dr-058",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a habit you hope feels completely natural to you a year from now?"
    },
    {
        "id": "dr-059",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small, realistic dream you could actually begin this very weekend?"
    },
    {
        "id": "dr-060",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a dream meal—cooked by someone special or in a peaceful spot—you want to enjoy?"
    },
    {
        "id": "dr-061",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could keep a travel journal filled with stamps and notes, where is page one?"
    },
    {
        "id": "dr-062",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a daily lifestyle shift—like living near water or walking to shops—you dream about?"
    },
    {
        "id": "dr-063",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a subject you want to explore deeply just out of pure curiosity?"
    },
    {
        "id": "dr-064",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could collect experiences instead of things, what experience is next?"
    },
    {
        "id": "dr-065",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a peaceful personal goal that matters to you even if it sounds simple?"
    },
    {
        "id": "dr-066",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a small step toward one of your dreams that you can take this week?"
    },
    {
        "id": "dr-067",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could check off three realistic bucket-list items in the next two years, which three?"
    },
    {
        "id": "dr-068",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one big dream you have carried since you were young that still feels true to who you are?"
    },
    {
        "id": "dr-069",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you had zero fear of failing or looking foolish, what meaningful project would you start tomorrow?"
    },
    {
        "id": "dr-070",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you imagine an ideal ordinary day in your life ten years from now?"
    },
    {
        "id": "dr-071",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What does 'living a rich, meaningful life' mean to you beyond money or titles?"
    },
    {
        "id": "dr-072",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could write a letter to yourself five years in the future, what do you hope is true?"
    },
    {
        "id": "dr-073",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could create or fund something that helps thousands of strangers, what would it be?"
    },
    {
        "id": "dr-074",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What kind of legacy—big or quiet—would make you feel proud to leave behind?"
    },
    {
        "id": "dr-075",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you want people to feel after spending an hour talking with you?"
    },
    {
        "id": "dr-076",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could take the people you love most on one unforgettable trip, where and why?"
    },
    {
        "id": "dr-077",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a dream you gave yourself permission to chase only recently?"
    },
    {
        "id": "dr-078",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is something you want to look back on at age 80 and say 'I am so glad I tried that'?"
    },
    {
        "id": "dr-079",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could witness one major positive breakthrough for humanity in your lifetime, what?"
    },
    {
        "id": "dr-080",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a fear you hope to look back on a few years from now and smile about overcoming?"
    },
    {
        "id": "dr-081",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a milestone you never thought you would reach—that you have already passed?"
    },
    {
        "id": "dr-082",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could mentor younger students or beginners one day, what life lesson do you pass on?"
    },
    {
        "id": "dr-083",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a bold career or creative leap you have quietly thought about taking?"
    },
    {
        "id": "dr-084",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you tell the difference between a dream that is truly yours and one borrowed from others?"
    },
    {
        "id": "dr-085",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a childhood dream that evolved into something wiser as you grew up?"
    },
    {
        "id": "dr-086",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could volunteer a whole year for one cause you care deeply about, which cause?"
    },
    {
        "id": "dr-087",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one thing you want to be braver about in the next twelve months?"
    },
    {
        "id": "dr-088",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a family or community tradition you want to start for future generations?"
    },
    {
        "id": "dr-089",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could help solve one everyday struggle in your hometown, what would you fix?"
    },
    {
        "id": "dr-090",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a quiet dream you worked toward when nobody else even knew you were trying?"
    },
    {
        "id": "dr-091",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you keep big dreams alive when everyday responsibilities take most of your energy?"
    },
    {
        "id": "dr-092",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one quality inside yourself you hope never fades no matter how old you get?"
    },
    {
        "id": "dr-093",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could restore one threatened natural habitat or endangered species completely, which?"
    },
    {
        "id": "dr-094",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a dream conversation you would love to have with someone you deeply admire?"
    },
    {
        "id": "dr-095",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "How has meeting people from other countries expanded what you believe is possible for your life?"
    },
    {
        "id": "dr-096",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a skill or value you hope to pass down to younger family or friends?"
    },
    {
        "id": "dr-097",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could wake up tomorrow knowing you had plenty of time, what would you stop rushing?"
    },
    {
        "id": "dr-098",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a dream project you would still work on even if nobody ever applauded it?"
    },
    {
        "id": "dr-099",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What gives you the deepest sense of hope when you look toward the future?"
    },
    {
        "id": "dr-100",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If one heartfelt wish came true for everyone listening in this room today, what would you wish for them?"
    }
];

  global.TopicBank = {
    CATEGORIES: CATEGORIES,
    CATEGORY_MAP: CATEGORY_MAP,
    MOODS: MOODS,
    MOOD_MAP: MOOD_MAP,
    LEVELS: LEVELS,
    LEVEL_MAP: LEVEL_MAP,
    TOPICS: TOPICS
  };
})(window);
