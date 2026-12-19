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
        "id": "wouldyourather",
        "label": "Would You Rather",
        "shortLabel": "Would You Rather"
    },
    {
        "id": "food",
        "label": "Food & Cooking",
        "shortLabel": "Food"
    },
    {
        "id": "movies",
        "label": "Movies & TV",
        "shortLabel": "Movies"
    },
    {
        "id": "music",
        "label": "Music & Audio",
        "shortLabel": "Music"
    },
    {
        "id": "culture",
        "label": "Culture & Travel",
        "shortLabel": "Culture"
    },
    {
        "id": "games",
        "label": "Games & Play",
        "shortLabel": "Games"
    },
    {
        "id": "storytime",
        "label": "Storytime",
        "shortLabel": "Storytime"
    },
    {
        "id": "hobbies",
        "label": "Hobbies & Crafts",
        "shortLabel": "Hobbies"
    },
    {
        "id": "friendship",
        "label": "Friendship",
        "shortLabel": "Friends"
    },
    {
        "id": "couples",
        "label": "Couples",
        "shortLabel": "Couples"
    },
    {
        "id": "relationships",
        "label": "Relationships",
        "shortLabel": "Family & Love"
    },
    {
        "id": "debates",
        "label": "Pick a Side",
        "shortLabel": "Pick a Side"
    },
    {
        "id": "politics",
        "label": "City & Life",
        "shortLabel": "City & Life"
    },
    {
        "id": "mindset",
        "label": "Happy Habits",
        "shortLabel": "Habits"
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
        "id": "dreams",
        "label": "Dreams & Bucket List",
        "shortLabel": "Dreams"
    }
];

  const CATEGORY_MAP = {
    "warmup": "Warm-Up",
    "culture": "Culture & Travel",
    "debates": "Pick a Side",
    "storytime": "Storytime",
    "movies": "Movies & TV",
    "games": "Games & Play",
    "hobbies": "Hobbies & Crafts",
    "politics": "City & Life",
    "relationships": "Relationships",
    "friendship": "Friendship",
    "music": "Music & Audio",
    "food": "Food & Cooking",
    "tech": "Tech & Future",
    "books": "Books & Reading",
    "career": "Work & Learning",
    "mindset": "Happy Habits",
    "nature": "Nature & Outdoors",
    "sports": "Sports & Fitness",
    "wouldyourather": "Would You Rather",
    "dreams": "Dreams & Bucket List",
    "couples": "Couples"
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
        "level": "beginner",
        "text": "Hands up: who is talking to us from bed right now?"
    },
    {
        "id": "wu-002",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Choose fast: cold shower at 6 AM or run late with messy hair?"
    },
    {
        "id": "wu-003",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Fast vote: how awake is your brain right now, from 1 to 10?"
    },
    {
        "id": "wu-004",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Be honest: are you wearing nice pants or pajama shorts right now?"
    },
    {
        "id": "wu-005",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Pick one: loud funny laugh or silent shaking shoulders?"
    },
    {
        "id": "wu-006",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here woke up thirty minutes ago?"
    },
    {
        "id": "wu-007",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Say hello in your happiest radio voice right now: ready?"
    },
    {
        "id": "wu-008",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "This or that: sweet breakfast or salty spicy breakfast?"
    },
    {
        "id": "wu-009",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how clean is your room behind you today?"
    },
    {
        "id": "wu-010",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here sings loudly in the shower like a huge pop star?"
    },
    {
        "id": "wu-011",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: fight one horse-sized duck or ten tiny loud ducks?"
    },
    {
        "id": "wu-012",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you talk to yourself out loud when nobody is home?"
    },
    {
        "id": "wu-013",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here smiles at their phone and hides the screen super fast?"
    },
    {
        "id": "wu-014",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Room poll: pineapple on pizza, yes or call the police?"
    },
    {
        "id": "wu-015",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how fast can you fall asleep anywhere?"
    },
    {
        "id": "wu-016",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever laughed so hard you made zero sound?"
    },
    {
        "id": "wu-017",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Fast vote: drop your phone on your face or bite your tongue?"
    },
    {
        "id": "wu-018",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Quick dare: tell us your mood today using only one food name?"
    },
    {
        "id": "wu-019",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest thing sitting right next to your chair right now?"
    },
    {
        "id": "wu-020",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Be honest: what did you do five minutes before joining this room?"
    },
    {
        "id": "wu-021",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If someone opened your phone photos right now, which one scares you most?"
    },
    {
        "id": "wu-022",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Quick dare: say the funniest English word you know with big drama?"
    },
    {
        "id": "wu-023",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever pushed a door that had a big pull sign?"
    },
    {
        "id": "wu-024",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you push a door that clearly says pull?"
    },
    {
        "id": "wu-025",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Quick vote: who in this room sounds like they have a funny secret?"
    },
    {
        "id": "wu-026",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your fridge could talk right now, what would it shout at you?"
    },
    {
        "id": "wu-027",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the last silly lie you told just to leave a chat?"
    },
    {
        "id": "wu-028",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Quick dare: give us a three-second fake laugh like a rich TV boss?"
    },
    {
        "id": "wu-029",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny alarm sound wakes you up and ruins your morning right away?"
    },
    {
        "id": "wu-030",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If this voice room was a funny TV show, what name fits us today?"
    },
    {
        "id": "wu-031",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "Quick poll: do you stay awake using coffee, music, or loud alarms?"
    },
    {
        "id": "wu-032",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If we all shared one hotel room tonight, who snores the loudest?"
    },
    {
        "id": "wu-033",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "What small sign tells you right away that a new person is super funny?"
    },
    {
        "id": "wu-034",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "Tell us one food opinion that makes half this room mad right now?"
    },
    {
        "id": "wu-035",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Pick one: hot tea, iced coffee, or plain boring water?"
    },
    {
        "id": "wu-036",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Are you sitting on a chair, a sofa, or the floor right now?"
    },
    {
        "id": "wu-037",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how charged is your phone battery right now?"
    },
    {
        "id": "wu-038",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: sunny open window or dark cool room all day?"
    },
    {
        "id": "wu-039",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the very last snack you ate today before this chat?"
    },
    {
        "id": "wu-040",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here stops their alarm five times before leaving bed?"
    },
    {
        "id": "wu-041",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Room vote: noisy busy cafe or quiet empty room for talking?"
    },
    {
        "id": "wu-042",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you wave at cute dogs?"
    },
    {
        "id": "wu-043",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how awake is your brain right this minute?"
    },
    {
        "id": "wu-044",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Choose fast: socks on in bed or bare feet?"
    },
    {
        "id": "wu-045",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you check the fridge twice hoping new food magically appeared?"
    },
    {
        "id": "wu-046",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here keeps ten open phone pages they will never read?"
    },
    {
        "id": "wu-047",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Fast vote: rain on the window or bright hot beach sun?"
    },
    {
        "id": "wu-048",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the first app you open right when you wake up?"
    },
    {
        "id": "wu-049",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you say thank you to polite robots and chat apps too?"
    },
    {
        "id": "wu-050",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Pick one: text message, voice note, or sudden phone call?"
    },
    {
        "id": "wu-051",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here makes big weekend plans and then stays home happily?"
    },
    {
        "id": "wu-052",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What tiny good thing already happened to you today before this chat?"
    },
    {
        "id": "wu-053",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what funny hello do friends shout across the street?"
    },
    {
        "id": "wu-054",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you look busy when you have zero work left to do?"
    },
    {
        "id": "wu-055",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the funniest food mix you eat only when nobody watches?"
    },
    {
        "id": "wu-056",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "How many times do you practice a simple food order before calling?"
    },
    {
        "id": "wu-057",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which cartoon character matches your energy on a Monday morning?"
    },
    {
        "id": "wu-058",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could mute one loud sound outside your window, which one?"
    },
    {
        "id": "wu-059",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you always forget to grab before leaving your front door?"
    },
    {
        "id": "wu-060",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what time do people call dinner way too early?"
    },
    {
        "id": "wu-061",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What silly habit do you do while waiting for water to boil?"
    },
    {
        "id": "wu-062",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "When a friend says five minutes away, how long do they really take?"
    },
    {
        "id": "wu-063",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, what polite phrase really means please go home now?"
    },
    {
        "id": "wu-064",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "How can people tell the difference between tired you and hungry you?"
    },
    {
        "id": "wu-065",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "What small lazy habit makes you way too happy every single day?"
    },
    {
        "id": "wu-066",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do we turn down the car radio just to see street signs better?"
    },
    {
        "id": "wu-067",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "If your mood right now was a weather report, what would we hear?"
    },
    {
        "id": "wu-068",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Be honest: do you actually like your own voice on recordings?"
    },
    {
        "id": "wu-069",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Quick vote: tell the hard truth or always stay super polite?"
    },
    {
        "id": "wu-070",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Who here judges a person by how fast they answer messages?"
    },
    {
        "id": "wu-071",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you walk faster when someone walks right behind you?"
    },
    {
        "id": "wu-072",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Room poll: smarter than your phone or your phone runs your life?"
    },
    {
        "id": "wu-073",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Be honest: do you look at old photos of people you just met?"
    },
    {
        "id": "wu-074",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather forget names or always say the wrong name?"
    },
    {
        "id": "wu-075",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you laugh politely even when you missed the whole joke?"
    },
    {
        "id": "wu-076",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "This or that: quiet in groups or the loud funny one?"
    },
    {
        "id": "wu-077",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Have you ever read a message and waited hours just to answer?"
    },
    {
        "id": "wu-078",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you think first thoughts about strangers are usually right or wrong?"
    },
    {
        "id": "wu-079",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Choose fast: know every town secret or sleep happily every night?"
    },
    {
        "id": "wu-080",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Be honest: do you check yourself in every shop window you pass?"
    },
    {
        "id": "wu-081",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you save nice clothes forever waiting for one special day?"
    },
    {
        "id": "wu-082",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Fast vote: loud honest friend or quiet friend who vanishes?"
    },
    {
        "id": "wu-083",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Have you ever said no to plans and stayed happily in pajamas?"
    },
    {
        "id": "wu-084",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What silly rule would make talking to strangers here ten times better?"
    },
    {
        "id": "wu-085",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you act like a different person when you speak English?"
    },
    {
        "id": "wu-086",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What nice word from a stranger makes you smile for a whole week?"
    },
    {
        "id": "wu-087",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do we say sorry to a chair right after hitting it ourselves?"
    },
    {
        "id": "wu-088",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, what funny topic starts a loud fight in ten seconds?"
    },
    {
        "id": "wu-089",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What tiny harmless lie does almost every adult tell every single week?"
    },
    {
        "id": "wu-090",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "When you smile in the mirror, do you look friendly or secretly angry?"
    },
    {
        "id": "wu-091",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do we ask how are you when nobody wants the real answer?"
    },
    {
        "id": "wu-092",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What habit did you swear to stop years ago but still do proudly?"
    },
    {
        "id": "wu-093",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "If a mind reader joined this room for ten seconds, who leaves first?"
    },
    {
        "id": "wu-094",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What normal word in your language makes visitors laugh when they hear it?"
    },
    {
        "id": "wu-095",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Are you really a calm listener, or waiting for your turn to joke?"
    },
    {
        "id": "wu-096",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "Why are online strangers sometimes easier to trust than noisy neighbors?"
    },
    {
        "id": "wu-097",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What tiny clue in a voice tells you someone hides a funny story?"
    },
    {
        "id": "wu-098",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "Should friends tell you when your clothes look bad, or smile and lie?"
    },
    {
        "id": "wu-099",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do we remember one tiny silly mistake from five years ago at night?"
    },
    {
        "id": "wu-100",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could steal one fun habit from another country, which habit wins?"
    },
    {
        "id": "wu-101",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Pizza or burgers for dinner tonight?"
    },
    {
        "id": "wu-102",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you sing in the shower, yes or no?"
    },
    {
        "id": "wu-103",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how hungry are you right now?"
    },
    {
        "id": "wu-104",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a pet penguin or a pet monkey?"
    },
    {
        "id": "wu-105",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest food you ever ate?"
    },
    {
        "id": "wu-106",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Cats or dogs, and why?"
    },
    {
        "id": "wu-107",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What snack do you eat way too fast?"
    },
    {
        "id": "wu-108",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather wear socks with sandals or a winter hat in summer?"
    },
    {
        "id": "wu-109",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how loud is your laugh?"
    },
    {
        "id": "wu-110",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you talk to yourself when you are alone, yes or no?"
    },
    {
        "id": "wu-111",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite silly cartoon or movie?"
    },
    {
        "id": "wu-112",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Morning shower or night shower, which team are you on?"
    },
    {
        "id": "wu-113",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever laughed while trying to drink water?"
    },
    {
        "id": "wu-114",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a funny street food from your country?"
    },
    {
        "id": "wu-115",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like spicy food or sweet food more?"
    },
    {
        "id": "wu-116",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "If you were an ice cream flavor, which flavor would you be?"
    },
    {
        "id": "wu-117",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how funny are your jokes?"
    },
    {
        "id": "wu-118",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather walk slowly all day or run everywhere you go?"
    },
    {
        "id": "wu-119",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest alarm sound you ever used to wake up?"
    },
    {
        "id": "wu-120",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you ever laugh at the wrong moment, and why do you think that happens?"
    },
    {
        "id": "wu-121",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you forgot your phone at home for a full day, what would you do first?"
    },
    {
        "id": "wu-122",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny habit people in your country always do?"
    },
    {
        "id": "wu-123",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather fight one horse-sized duck or ten duck-sized horses?"
    },
    {
        "id": "wu-124",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how fast do you usually reply to text messages?"
    },
    {
        "id": "wu-125",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest wrong word you typed by mistake?"
    },
    {
        "id": "wu-126",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to eat one breakfast dish for a whole month, what would you pick?"
    },
    {
        "id": "wu-127",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you prefer texting with voice notes or typing long messages, and why?"
    },
    {
        "id": "wu-128",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a happy childhood game that made you laugh the hardest?"
    },
    {
        "id": "wu-129",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather dance in front of strangers or sing loud on stage?"
    },
    {
        "id": "wu-130",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If you made one fun new holiday, what would people do?"
    },
    {
        "id": "wu-131",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a harmless little lie that almost everyone tells in daily life, and why?"
    },
    {
        "id": "wu-132",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If your week were a funny TV show, what is the joke?"
    },
    {
        "id": "wu-133",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather speak every language or talk to every animal?"
    },
    {
        "id": "wu-134",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "From 1 to 10, how fast can you make people laugh?"
    },
    {
        "id": "wu-135",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Coffee, tea, or hot chocolate right now?"
    },
    {
        "id": "wu-136",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite cozy sweater or shirt?"
    },
    {
        "id": "wu-137",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Rainy day at home or sunny day outside?"
    },
    {
        "id": "wu-138",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how sleepy do you feel today?"
    },
    {
        "id": "wu-139",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the first thing you do after you wake up?"
    },
    {
        "id": "wu-140",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Beach vacation or mountain cabin?"
    },
    {
        "id": "wu-141",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like sunny afternoons or rainy evenings more?"
    },
    {
        "id": "wu-142",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite song to listen to when you relax?"
    },
    {
        "id": "wu-143",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather nap on a sofa or read a book in bed?"
    },
    {
        "id": "wu-144",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a cozy food from your country?"
    },
    {
        "id": "wu-145",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like cooking at home, yes or no?"
    },
    {
        "id": "wu-146",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite smell in the kitchen?"
    },
    {
        "id": "wu-147",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Hot soup or cold salad on a quiet night?"
    },
    {
        "id": "wu-148",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how relaxing was your week?"
    },
    {
        "id": "wu-149",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What color makes you feel calm and happy?"
    },
    {
        "id": "wu-150",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like taking long walks alone, yes or no?"
    },
    {
        "id": "wu-151",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a nice memory from last weekend?"
    },
    {
        "id": "wu-152",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is your favorite Sunday afternoon routine when you have no plans?"
    },
    {
        "id": "wu-153",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer small cafes or big busy malls to hang out in, and why?"
    },
    {
        "id": "wu-154",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how good are you at doing nothing and just resting?"
    },
    {
        "id": "wu-155",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a traditional drink people in your country love to share with friends?"
    },
    {
        "id": "wu-156",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather travel slowly by train or arrive quickly by plane, and why?"
    },
    {
        "id": "wu-157",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple sound always makes you feel peaceful right away?"
    },
    {
        "id": "wu-158",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a calm place in your hometown that you love to visit?"
    },
    {
        "id": "wu-159",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like watching the sunrise or the sunset more, and why?"
    },
    {
        "id": "wu-160",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the best nap you have ever taken, and where were you?"
    },
    {
        "id": "wu-161",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you had one free evening with zero chores, how would you spend it?"
    },
    {
        "id": "wu-162",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather live near a quiet forest or right next to the ocean?"
    },
    {
        "id": "wu-163",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "What small daily habit quietly improves your mood more than anything else?"
    },
    {
        "id": "wu-164",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "From 1 to 10, how easy is slowing down during busy weeks?"
    },
    {
        "id": "wu-165",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "How do people in your culture usually rest and recharge after a long day?"
    },
    {
        "id": "wu-166",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "Which peaceful day from your past would you visit one more time?"
    },
    {
        "id": "wu-167",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "What is a place you have never visited that already feels calm in your imagination?"
    },
    {
        "id": "wu-168",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes you smile every single day?"
    },
    {
        "id": "wu-169",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Who is a person you always feel happy to call?"
    },
    {
        "id": "wu-170",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how proud are you of yourself this year?"
    },
    {
        "id": "wu-171",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like trying new things, yes or no?"
    },
    {
        "id": "wu-172",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one country you really want to visit one day?"
    },
    {
        "id": "wu-173",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Big dream or small daily goal, which helps you more?"
    },
    {
        "id": "wu-174",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is your happiest memory from school?"
    },
    {
        "id": "wu-175",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one thing you like about your hometown?"
    },
    {
        "id": "wu-176",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have more free time or more travel days?"
    },
    {
        "id": "wu-177",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one nice habit you want to start this year?"
    },
    {
        "id": "wu-178",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you think it is easy to make new friends, yes or no?"
    },
    {
        "id": "wu-179",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is your favorite family holiday in your country?"
    },
    {
        "id": "wu-180",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is a skill you want to learn in the future?"
    },
    {
        "id": "wu-181",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how curious are you about other cultures?"
    },
    {
        "id": "wu-182",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Who was your favorite teacher when you were young?"
    },
    {
        "id": "wu-183",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Are you more of a listener or a talker with friends?"
    },
    {
        "id": "wu-184",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one dream you had as a kid that still sounds fun today?"
    },
    {
        "id": "wu-185",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather stay in your home city forever or live in five different countries, and why?"
    },
    {
        "id": "wu-186",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is something from your country that makes you feel proud when you tell foreigners about it?"
    },
    {
        "id": "wu-187",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happy memory still makes you laugh or smile when you think about it?"
    },
    {
        "id": "wu-188",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how brave are you when you speak English with strangers?"
    },
    {
        "id": "wu-189",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think habits shape who we become, and why?"
    },
    {
        "id": "wu-190",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could send one short note to your younger self, what would it say?"
    },
    {
        "id": "wu-191",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one simple wish you hope comes true in the next twelve months?"
    },
    {
        "id": "wu-192",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you prefer planning every step of life or keeping things open and flexible, and why?"
    },
    {
        "id": "wu-193",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a funny lesson you learned the hard way in everyday life?"
    },
    {
        "id": "wu-194",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a group conversation online feel warm and welcoming to you?"
    },
    {
        "id": "wu-195",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather be remembered for being super funny or for being super kind, and why?"
    },
    {
        "id": "wu-196",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What is a belief or habit you changed in recent years that made your life better?"
    },
    {
        "id": "wu-197",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What fun custom from another country do you wish your town had?"
    },
    {
        "id": "wu-198",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "From 1 to 10, how happy are you with your daily life?"
    },
    {
        "id": "wu-199",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "When you meet someone new from a very different background, what helps you feel connected right away?"
    },
    {
        "id": "wu-200",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What do you hope to thank yourself for five years from now?"
    },
    {
        "id": "wu-201",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "If you could make one silly sound every time you jumped, what sound would you pick?"
    },
    {
        "id": "wu-202",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What two foods taste good together even though they look funny?"
    },
    {
        "id": "wu-203",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What was the funniest thing a teacher ever said in your class?"
    },
    {
        "id": "wu-204",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "How many open tabs or apps are on your phone right now?"
    },
    {
        "id": "wu-205",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the silliest thing you ever bought just because it looked cute?"
    },
    {
        "id": "wu-206",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "If a strong wind blew off your hat, how fast would you run after it?"
    },
    {
        "id": "wu-207",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Can you do one funny face that always makes your friends laugh?"
    },
    {
        "id": "wu-208",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "If one desk button fixed one small problem, what would it fix?"
    },
    {
        "id": "wu-209",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "If everyone in this room had to wave in slow motion, who would look the funniest?"
    },
    {
        "id": "wu-210",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather laugh every time you sit down or clap when you stand up?"
    },
    {
        "id": "wu-211",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the strangest snack mix you ever made when you were hungry?"
    },
    {
        "id": "wu-212",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What instant joke or pun always gets at least a small smile from you?"
    },
    {
        "id": "wu-213",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Which silly excuse did you try to use at school for forgetting your homework?"
    },
    {
        "id": "wu-214",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "If your phone autocorrected one word to bananas all week, which word would be funniest?"
    },
    {
        "id": "wu-215",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What useless item is sitting in your shopping cart online right now?"
    },
    {
        "id": "wu-216",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "If you could dry wet shoes in one second, would you?"
    },
    {
        "id": "wu-217",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: could this group clap together on the first try?"
    },
    {
        "id": "wu-218",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which tiny daily annoyance would you fix with magic if you could?"
    },
    {
        "id": "wu-219",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a harmless mistake you made in public that still makes you laugh out loud?"
    },
    {
        "id": "wu-220",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What crazy new snack flavor would you love to try once?"
    },
    {
        "id": "wu-221",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What strange rule or game did kids at your school invent during break time?"
    },
    {
        "id": "wu-222",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest photo saved in your phone that would confuse a total stranger?"
    },
    {
        "id": "wu-223",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which online shopping fail arrived looking totally different from the picture you saw?"
    },
    {
        "id": "wu-224",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If the weather could match your mood today, what would the sky look like outside?"
    },
    {
        "id": "wu-225",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What completely useless talent are you secretly very proud of being able to do?"
    },
    {
        "id": "wu-226",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If a tiny robot did one house job, what would it do?"
    },
    {
        "id": "wu-227",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If this whole group had to invent a secret handshake right now, which move comes first?"
    },
    {
        "id": "wu-228",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could turn your ringtone into any sound from a cartoon, which sound fits you best?"
    },
    {
        "id": "wu-229",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest mix-up you ever had while trying to spell or say a classmate's name?"
    },
    {
        "id": "wu-230",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If a silly power only worked on Tuesdays, what would you pick?"
    },
    {
        "id": "wu-231",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If this group made a short funny show, what topic comes first?"
    },
    {
        "id": "wu-232",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the wildest snack invention you think a supermarket should actually test for one summer?"
    },
    {
        "id": "wu-233",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny sound would you pick for your phone messages?"
    },
    {
        "id": "wu-234",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "What is one funny thing you bought and almost never used?"
    },
    {
        "id": "wu-235",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of weather makes you feel the most calm and relaxed?"
    },
    {
        "id": "wu-236",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "If you could pick the room temperature right now, warm or cool?"
    },
    {
        "id": "wu-237",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What simple snack always makes you feel cozy on a quiet evening?"
    },
    {
        "id": "wu-238",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What was your favorite spot to sit during lunch at school?"
    },
    {
        "id": "wu-239",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you keep your phone screen bright or dim during the day?"
    },
    {
        "id": "wu-240",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is one small item you bought that you still use almost every day?"
    },
    {
        "id": "wu-241",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like soft rain sounds or bright sunny skies more when you stay inside?"
    },
    {
        "id": "wu-242",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What easy little skill did you learn by accident that still comes in handy?"
    },
    {
        "id": "wu-243",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "If you had a tiny gadget that always found your lost keys, where would you keep it?"
    },
    {
        "id": "wu-244",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Which color in this room makes you feel the most calm when you look at it?"
    },
    {
        "id": "wu-245",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What gentle sound makes you smile as soon as you hear it?"
    },
    {
        "id": "wu-246",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "If you could skip waiting in one kind of slow line forever, which line would you pick?"
    },
    {
        "id": "wu-247",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of salty or sweet crunch do you like best while watching a show?"
    },
    {
        "id": "wu-248",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What class at school always made time feel like it went by quickly?"
    },
    {
        "id": "wu-249",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer texting back right away or saving messages for later?"
    },
    {
        "id": "wu-250",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "If you bought a cozy hoodie that was way too big, would you keep it anyway?"
    },
    {
        "id": "wu-251",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "On a one to ten scale, how breezy and relaxed is your mind right now?"
    },
    {
        "id": "wu-252",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Warm heavy blanket or light cool sheet when you sleep?"
    },
    {
        "id": "wu-253",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple school memory still makes you smile right away?"
    },
    {
        "id": "wu-254",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one phone habit you recently changed that made your evenings feel calmer?"
    },
    {
        "id": "wu-255",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What cheap thing you bought became way more useful than expected?"
    },
    {
        "id": "wu-256",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "How does a sudden thunderstorm outside change the way you want to spend your afternoon?"
    },
    {
        "id": "wu-257",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What tiny everyday trick are you really good at, like folding a bag or peeling fruit cleanly?"
    },
    {
        "id": "wu-258",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could invent a pocket-sized device that fixes one minor annoyance, what would it fix?"
    },
    {
        "id": "wu-259",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "If we stretched right now, what hurts first: neck or back?"
    },
    {
        "id": "wu-260",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What snack from your childhood do you still enjoy even though people call it unusual?"
    },
    {
        "id": "wu-261",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What small moment each week always makes you smile?"
    },
    {
        "id": "wu-262",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which wallpaper photo or color have you kept on your phone the longest because it feels calming?"
    },
    {
        "id": "wu-263",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "If one button made any room calm and quiet, where would you put it?"
    },
    {
        "id": "wu-264",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "What kind of weather makes you slow down and enjoy life?"
    },
    {
        "id": "wu-265",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "Looking back at your old school days, what small break-time tradition do you miss the most today?"
    },
    {
        "id": "wu-266",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "What quick two-minute game would relax everyone in this room?"
    },
    {
        "id": "wu-267",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "Which gentle superpower would make ordinary errands feel smoother without drawing any attention to you?"
    },
    {
        "id": "wu-268",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes you laugh right away even on a tough day?"
    },
    {
        "id": "wu-269",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Which school memory taught you something important about yourself?"
    },
    {
        "id": "wu-270",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you think your phone helps you feel closer to people or more distracted?"
    },
    {
        "id": "wu-271",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one thing you bought that taught you to slow down and check twice?"
    },
    {
        "id": "wu-272",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of weather makes you feel the most thoughtful?"
    },
    {
        "id": "wu-273",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What small talent do you wish more people noticed about you?"
    },
    {
        "id": "wu-274",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "If you could invent one tiny helper to save time for families, what would it do?"
    },
    {
        "id": "wu-275",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "In one word, what kind of energy do you want to bring into this room today?"
    },
    {
        "id": "wu-276",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "If you had one kind superpower to cheer up a sad friend fast, what would it be?"
    },
    {
        "id": "wu-277",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What food or snack always reminds you of someone you care about?"
    },
    {
        "id": "wu-278",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Who was the first person at school who made you feel welcome?"
    },
    {
        "id": "wu-279",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is the last message on your phone that made your whole day better?"
    },
    {
        "id": "wu-280",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you ever share a laugh with strangers when something funny happens in public?"
    },
    {
        "id": "wu-281",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What small buying habit says a lot about your personality?"
    },
    {
        "id": "wu-282",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of weather day would you send a faraway friend?"
    },
    {
        "id": "wu-283",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "If we went around the room sharing one small win from this week, what would you say?"
    },
    {
        "id": "wu-284",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you help a quiet person feel happy in a group?"
    },
    {
        "id": "wu-285",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do you think shared laughs with new people break the ice so quickly?"
    },
    {
        "id": "wu-286",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What unusual snack from another place or friend taught you to stay open to new things?"
    },
    {
        "id": "wu-287",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What lesson from a hard school project still helps you when you face something new today?"
    },
    {
        "id": "wu-288",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What do your oldest phone photos show about your past?"
    },
    {
        "id": "wu-289",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you decide if a shopping mistake is worth fixing or just worth laughing off?"
    },
    {
        "id": "wu-290",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What seasonal weather shift usually makes you feel ready for a fresh start?"
    },
    {
        "id": "wu-291",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What playful talent from your younger years do you want to bring back into your life?"
    },
    {
        "id": "wu-292",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What easy thing helps shy people start talking in a room?"
    },
    {
        "id": "wu-293",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What question helps you relax in a room of new people?"
    },
    {
        "id": "wu-294",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one funny memory from your past that actually brought you closer to a friend?"
    },
    {
        "id": "wu-295",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What one small change in your phone habits would give you more time for real-life fun?"
    },
    {
        "id": "wu-296",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could see one good thing in everyone, how does that help?"
    },
    {
        "id": "wu-297",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "Looking back, how has your sense of humor changed what you notice about stressful moments?"
    },
    {
        "id": "wu-298",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What one simple thing helps people stop feeling rushed every day?"
    },
    {
        "id": "wu-299",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "Which school rule still helps you work well in groups today?"
    },
    {
        "id": "wu-300",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What simple icebreaker game reveals the warmest side of a group without putting anyone on the spot?"
    },
    {
        "id": "ct-001",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Who packs way too many shoes for a two-day trip?"
    },
    {
        "id": "ct-002",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever sat on a suitcase just to zip it shut?"
    },
    {
        "id": "ct-003",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how early do you go to the airport?"
    },
    {
        "id": "ct-004",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Yes or no: do you take photos of every meal while traveling?"
    },
    {
        "id": "ct-005",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you eat street food you do not know for ten dollars?"
    },
    {
        "id": "ct-006",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Who gets totally lost even with a phone map open?"
    },
    {
        "id": "ct-007",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest thing you forgot to pack on a trip?"
    },
    {
        "id": "ct-008",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you talk louder when someone does not speak your language?"
    },
    {
        "id": "ct-009",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Window seat to sleep, or aisle seat to reach the toilet?"
    },
    {
        "id": "ct-010",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever bought a silly fridge magnet at an airport?"
    },
    {
        "id": "ct-011",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Who buys five bags of snacks before a one-hour flight?"
    },
    {
        "id": "ct-012",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather miss your bus or drop your ice cream abroad?"
    },
    {
        "id": "ct-013",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you take hotel soap and tiny shampoo bottles home with you?"
    },
    {
        "id": "ct-014",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Yes or no: do you pack clean clothes for trips you never take?"
    },
    {
        "id": "ct-015",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the silliest souvenir sitting in your house right now?"
    },
    {
        "id": "ct-016",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Who runs to the airport gate even when there is time?"
    },
    {
        "id": "ct-017",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever smiled and nodded when you understood zero words?"
    },
    {
        "id": "ct-018",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What silly mistake have you made using a map in another city?"
    },
    {
        "id": "ct-019",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "How fast do tourists stand out in your city without saying anything?"
    },
    {
        "id": "ct-020",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the strangest thing you saw someone carry on a plane?"
    },
    {
        "id": "ct-021",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever ordered food abroad by just pointing at the menu?"
    },
    {
        "id": "ct-022",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which food from your country scares visitors the most on first sight?"
    },
    {
        "id": "ct-023",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you step onto the wrong hotel floor?"
    },
    {
        "id": "ct-024",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever tried to open a train door before it stopped?"
    },
    {
        "id": "ct-025",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest wrong word you said in a foreign language?"
    },
    {
        "id": "ct-026",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who in your family turns every relaxing trip into a fast race?"
    },
    {
        "id": "ct-027",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever used only your hands to direct a taxi driver?"
    },
    {
        "id": "ct-028",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do tourists always wear that makes people in your city laugh?"
    },
    {
        "id": "ct-029",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What was your biggest surprise when you saw a hotel bathroom abroad?"
    },
    {
        "id": "ct-030",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "If your suitcase could speak after a trip, what would it say?"
    },
    {
        "id": "ct-031",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "Which country has the funniest rule that surprised you the first time?"
    },
    {
        "id": "ct-032",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "If tourists had to pass one silly test in your city, what is it?"
    },
    {
        "id": "ct-033",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the biggest lie people tell after returning from a beach trip?"
    },
    {
        "id": "ct-034",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "What crazy food habit from abroad did you copy and keep doing?"
    },
    {
        "id": "ct-035",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Train ride with nice views or super fast plane flight?"
    },
    {
        "id": "ct-036",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer a tiny beach town or a loud big city?"
    },
    {
        "id": "ct-037",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at reading paper maps?"
    },
    {
        "id": "ct-038",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Who loves walking around supermarkets in a brand new country?"
    },
    {
        "id": "ct-039",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Yes or no: do you take shoes off inside a friend's house?"
    },
    {
        "id": "ct-040",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Night street food market or fancy sit-down cafe in the morning?"
    },
    {
        "id": "ct-041",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you pack three days early or ten minutes before leaving?"
    },
    {
        "id": "ct-042",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather visit a snowy mountain town or a hot desert?"
    },
    {
        "id": "ct-043",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Who buys more postcards than they actually send to friends?"
    },
    {
        "id": "ct-044",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you sleep the whole flight or watch three bad movies?"
    },
    {
        "id": "ct-045",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the first snack you buy in a new country?"
    },
    {
        "id": "ct-046",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like funny bus tours or walking slowly by yourself?"
    },
    {
        "id": "ct-047",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you hate airport security lines?"
    },
    {
        "id": "ct-048",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Hot soup on a rainy trip or cold juice on a sunny day?"
    },
    {
        "id": "ct-049",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Who brings a neck pillow even on short car rides?"
    },
    {
        "id": "ct-050",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you copy the local greeting or just say hello loudly?"
    },
    {
        "id": "ct-051",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you try spicy street rice at midnight on a busy road?"
    },
    {
        "id": "ct-052",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What everyday sound in your city tells you that you are home?"
    },
    {
        "id": "ct-053",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which small habit from your country surprises visitors from abroad the most?"
    },
    {
        "id": "ct-054",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you plan every hour of a trip or just wake up and walk?"
    },
    {
        "id": "ct-055",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the best free thing a tourist can enjoy in your country?"
    },
    {
        "id": "ct-056",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do people wait in line in your city, calmly or pushing?"
    },
    {
        "id": "ct-057",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What food smells amazing at home but surprises visitors at first?"
    },
    {
        "id": "ct-058",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather travel with five loud friends or one quiet friend?"
    },
    {
        "id": "ct-059",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which movie or song made you want to visit another country?"
    },
    {
        "id": "ct-060",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the most surprising free thing a stranger gave you while traveling?"
    },
    {
        "id": "ct-061",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you ask people nearby for directions or walk in circles first?"
    },
    {
        "id": "ct-062",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What time do people eat dinner in your city, early or late?"
    },
    {
        "id": "ct-063",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "Which country makes the best street food, and who says no?"
    },
    {
        "id": "ct-064",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "If everyone got a free flight tonight, where are we all going?"
    },
    {
        "id": "ct-065",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "What makes a city feel friendly within your first five minutes there?"
    },
    {
        "id": "ct-066",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "Which fun holiday from your country should every other country copy?"
    },
    {
        "id": "ct-067",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "What is one thing about airports that secretly makes you feel happy?"
    },
    {
        "id": "ct-068",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes you feel at home in a new place?"
    },
    {
        "id": "ct-069",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "How do people in your country welcome a guest?"
    },
    {
        "id": "ct-070",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What family meal do you remember best from your childhood?"
    },
    {
        "id": "ct-071",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "How do people politely greet older people in your country?"
    },
    {
        "id": "ct-072",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "Which food from your home reminds you of family?"
    },
    {
        "id": "ct-073",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you help a new neighbor feel welcome?"
    },
    {
        "id": "ct-074",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What holiday brings your whole family together each year?"
    },
    {
        "id": "ct-075",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What helps you feel comfortable talking with someone from another country?"
    },
    {
        "id": "ct-076",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What did you learn from a friend from another place?"
    },
    {
        "id": "ct-077",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "How do people show care for neighbors in your town?"
    },
    {
        "id": "ct-078",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What small act makes a stranger smile in your city?"
    },
    {
        "id": "ct-079",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "Which place in your hometown feels peaceful and safe?"
    },
    {
        "id": "ct-080",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is it important to learn a few local words?"
    },
    {
        "id": "ct-081",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What song or sound reminds you of your home?"
    },
    {
        "id": "ct-082",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you share your home culture with new friends?"
    },
    {
        "id": "ct-083",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What one thing do you miss most when traveling far?"
    },
    {
        "id": "ct-084",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What tradition from your childhood do you hope to keep forever?"
    },
    {
        "id": "ct-085",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What surprised you most about daily life in another country?"
    },
    {
        "id": "ct-086",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do people in your culture celebrate a new baby or new home?"
    },
    {
        "id": "ct-087",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "When you live far away, what keeps you close to home?"
    },
    {
        "id": "ct-088",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What helpful tip should visitors know before coming to your country?"
    },
    {
        "id": "ct-089",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has living in a different place changed your daily habits?"
    },
    {
        "id": "ct-090",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a city feel friendly to people who just moved there?"
    },
    {
        "id": "ct-091",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do people feel proud when someone tries to speak their language?"
    },
    {
        "id": "ct-092",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What cultural value from your parents do you still follow today?"
    },
    {
        "id": "ct-093",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you stay patient when another culture feels confusing at first?"
    },
    {
        "id": "ct-094",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What simple meal or drink brings people together in your hometown?"
    },
    {
        "id": "ct-095",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which daily habit from home would you keep if you moved abroad?"
    },
    {
        "id": "ct-096",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How does meeting people from other countries change the way you see life?"
    },
    {
        "id": "ct-097",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "Can you feel like you belong in a new country without speaking fluently?"
    },
    {
        "id": "ct-098",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How can people keep their own traditions while still welcoming new customs?"
    },
    {
        "id": "ct-099",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What do people often misunderstand about your culture until they visit in person?"
    },
    {
        "id": "ct-100",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How do different ideas of time and personal space affect friendships across cultures?"
    },
    {
        "id": "db-001",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Yes or no: does pineapple belong on a hot pizza?"
    },
    {
        "id": "db-002",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Socks with sandals: smart fashion move or total fashion crime?"
    },
    {
        "id": "db-003",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Who claps loudly when the airplane finally touches the ground?"
    },
    {
        "id": "db-004",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Breakfast for dinner or cold pizza right out of the fridge?"
    },
    {
        "id": "db-005",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "One morning alarm or ten alarms set five minutes apart?"
    },
    {
        "id": "db-006",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Reply to a text in two seconds or wait three whole days?"
    },
    {
        "id": "db-007",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Crunchy peanut butter or smooth peanut butter: which side wins?"
    },
    {
        "id": "db-008",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Yes or no: is a hot dog actually a sandwich?"
    },
    {
        "id": "db-009",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Shower right after waking up or right before going to bed?"
    },
    {
        "id": "db-010",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Cats or dogs: which one really runs the whole house?"
    },
    {
        "id": "db-011",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Ketchup on eggs: tasty normal habit or totally wrong?"
    },
    {
        "id": "db-012",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Ice cream in a crunchy cone or safely inside a cup?"
    },
    {
        "id": "db-013",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Fold your pizza slice in half or eat it flat?"
    },
    {
        "id": "db-014",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Yes or no: do you put milk in before the cereal?"
    },
    {
        "id": "db-015",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Window open while sleeping or room closed up and warm?"
    },
    {
        "id": "db-016",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Who talks loudly during movies and ruins the best part?"
    },
    {
        "id": "db-017",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Milk chocolate or dark chocolate: which one is the real winner?"
    },
    {
        "id": "db-018",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is it okay to steal fries from your friend's plate without asking?"
    },
    {
        "id": "db-019",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should people lean their plane seat back on a short flight?"
    },
    {
        "id": "db-020",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Five-minute voice messages: sweet gift or way too long to listen?"
    },
    {
        "id": "db-021",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "If a waiter brings the wrong meal, do you tell them?"
    },
    {
        "id": "db-022",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is putting ketchup on plain white rice okay or totally banned?"
    },
    {
        "id": "db-023",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Must you reply fast after reading a message in a group chat?"
    },
    {
        "id": "db-024",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who eats cake with a spoon instead of a fork, and why?"
    },
    {
        "id": "db-025",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is wearing pajamas to the corner store lazy or super smart?"
    },
    {
        "id": "db-026",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "If a cookie hits the kitchen floor, can you still eat it?"
    },
    {
        "id": "db-027",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should you stop a boring movie or watch until the end?"
    },
    {
        "id": "db-028",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Are friends who come thirty minutes early helpful or making you nervous?"
    },
    {
        "id": "db-029",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is crunching ice loudly in a quiet room okay or terrible?"
    },
    {
        "id": "db-030",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "Should cafes ban phones at tables or allow food photos?"
    },
    {
        "id": "db-031",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "Is canceling dinner by text one hour before rude or totally fine?"
    },
    {
        "id": "db-032",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "Who wins a trip race: the light packer or the heavy packer?"
    },
    {
        "id": "db-033",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "Should people who stop walking on stairs pay a small fine?"
    },
    {
        "id": "db-034",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "If you invite someone to lunch, should you pay or split it?"
    },
    {
        "id": "db-035",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Early morning person or late-night person still wide awake at two?"
    },
    {
        "id": "db-036",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Hot coffee in summer or iced coffee in freezing winter?"
    },
    {
        "id": "db-037",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Reading the real book or watching the movie version first?"
    },
    {
        "id": "db-038",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Loud music in the car or singing alone with no radio?"
    },
    {
        "id": "db-039",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Yes or no: must the TV volume be on an even number?"
    },
    {
        "id": "db-040",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Text message or surprise phone call: which one do you answer?"
    },
    {
        "id": "db-041",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Big messy desk or super clean empty desk with one pen?"
    },
    {
        "id": "db-042",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Sweet popcorn at the movies or salty butter popcorn every time?"
    },
    {
        "id": "db-043",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Super fast walking speed or slow walk like a sleepy turtle?"
    },
    {
        "id": "db-044",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Yes or no: do you use subtitles in your own language?"
    },
    {
        "id": "db-045",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Thick warm socks in bed or cold bare feet outside the blanket?"
    },
    {
        "id": "db-046",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Tea with milk or plain black tea: which team is stronger?"
    },
    {
        "id": "db-047",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Friday night out with friends or Saturday night sleeping at nine?"
    },
    {
        "id": "db-048",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Paper shopping list or phone notes app inside the store?"
    },
    {
        "id": "db-049",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Ice cold water or warm water right after waking up?"
    },
    {
        "id": "db-050",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Who pauses a movie every two minutes just to talk about it?"
    },
    {
        "id": "db-051",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Which is better: a long hot bath or a fast cold shower?"
    },
    {
        "id": "db-052",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is it better to leave your bed messy or make it right away?"
    },
    {
        "id": "db-053",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you wash dishes right after dinner or wait until morning?"
    },
    {
        "id": "db-054",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Who keeps fifty open tabs on their phone and feels totally fine?"
    },
    {
        "id": "db-055",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is eating a whole birthday cake alone sad or actually cool?"
    },
    {
        "id": "db-056",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should people take off sunglasses when talking to a friend indoors?"
    },
    {
        "id": "db-057",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you press the elevator button five times hoping it comes faster?"
    },
    {
        "id": "db-058",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is scrolling your phone in bed relaxing or hurting your morning?"
    },
    {
        "id": "db-059",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should you say hello to strangers inside a tiny quiet elevator?"
    },
    {
        "id": "db-060",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "When buying clothes, do you grab fast or stare for one hour?"
    },
    {
        "id": "db-061",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Can friends tell you the ending of a ten-year-old movie?"
    },
    {
        "id": "db-062",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should birthday songs be sung fast and loud or slow and sweet?"
    },
    {
        "id": "db-063",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Should weekends be three days long with slightly longer workdays?"
    },
    {
        "id": "db-064",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Is it better to spend money on tasty dinners or nice clothes?"
    },
    {
        "id": "db-065",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Should friends split a bill equally if one person ordered only salad?"
    },
    {
        "id": "db-066",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you live above a noisy bakery or on a quiet street?"
    },
    {
        "id": "db-067",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Should workers answer messages after seven at night or just ignore them?"
    },
    {
        "id": "db-068",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is more free time better than having more money?"
    },
    {
        "id": "db-069",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is life calmer in a small town than a city?"
    },
    {
        "id": "db-070",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Should we always tell the truth, even when it hurts?"
    },
    {
        "id": "db-071",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is working hard more important than getting enough rest?"
    },
    {
        "id": "db-072",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Do rules help people feel safe or stop their freedom?"
    },
    {
        "id": "db-073",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is it better to have many friends or a few close ones?"
    },
    {
        "id": "db-074",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Should children spend more time playing outside than studying?"
    },
    {
        "id": "db-075",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is listening well harder than speaking well in a talk?"
    },
    {
        "id": "db-076",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is it better to save money now or enjoy today?"
    },
    {
        "id": "db-077",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Can a person be happy with very little money?"
    },
    {
        "id": "db-078",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Should people say sorry first, even when both were wrong?"
    },
    {
        "id": "db-079",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is it better to live near family or move somewhere new?"
    },
    {
        "id": "db-080",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Do we learn more from school books or real life?"
    },
    {
        "id": "db-081",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is being kind more important than winning when people disagree?"
    },
    {
        "id": "db-082",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Should workers have shorter work days with the same pay?"
    },
    {
        "id": "db-083",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is living alone better for young adults than living with family?"
    },
    {
        "id": "db-084",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should honesty always come before protecting a close friend's feelings?"
    },
    {
        "id": "db-085",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is it better to choose a job you love or stable pay?"
    },
    {
        "id": "db-086",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do people today have too many choices to feel truly satisfied?"
    },
    {
        "id": "db-087",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is it fairer to forgive someone quickly or wait until they change?"
    },
    {
        "id": "db-088",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should parents set strict rules or let teenagers learn from mistakes?"
    },
    {
        "id": "db-089",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is working from home healthier for life balance than working in an office?"
    },
    {
        "id": "db-090",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do strict deadlines help you do better work or lower the quality?"
    },
    {
        "id": "db-091",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is it wiser to plan every year carefully or stay flexible?"
    },
    {
        "id": "db-092",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should schools spend more time teaching life skills than test subjects?"
    },
    {
        "id": "db-093",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Does living in a small town build stronger trust than living in a city?"
    },
    {
        "id": "db-094",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is it better to keep quiet during conflict or speak up calmly?"
    },
    {
        "id": "db-095",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should we trust our first feeling about people or take time to know them?"
    },
    {
        "id": "db-096",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "How should we balance our own freedom with our duty to other people?"
    },
    {
        "id": "db-097",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Can a person stay fully honest in daily life without hurting people needlessly?"
    },
    {
        "id": "db-098",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Does chasing big success make people forget to enjoy the life they already have?"
    },
    {
        "id": "db-099",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "When rules seem unfair, is it better to follow them or question them openly?"
    },
    {
        "id": "db-100",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "How do we decide when to keep trying and when it is healthier to stop?"
    },
    {
        "id": "st-001",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever waved back at someone waving behind you?"
    },
    {
        "id": "st-002",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Who pushed a door hard when the sign clearly said pull?"
    },
    {
        "id": "st-003",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever tripped on flat ground and looked back at nothing?"
    },
    {
        "id": "st-004",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Who accidentally called a teacher Mom or Dad in class?"
    },
    {
        "id": "st-005",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever opened the wrong car thinking it was your friend's?"
    },
    {
        "id": "st-006",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Who laughed loudly in a quiet room and could not stop?"
    },
    {
        "id": "st-007",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever sent a secret message to the exact wrong person?"
    },
    {
        "id": "st-008",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Who burnt plain toast or even boiled water wrong while cooking?"
    },
    {
        "id": "st-009",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever said 'you too' after 'enjoy your meal'?"
    },
    {
        "id": "st-010",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Who kept talking after the phone call had already hung up?"
    },
    {
        "id": "st-011",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever looked everywhere for your phone while holding it?"
    },
    {
        "id": "st-012",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Who wore a shirt backwards all day without anyone saying anything?"
    },
    {
        "id": "st-013",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever waved at a stranger who looked like your friend?"
    },
    {
        "id": "st-014",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Who dropped fresh food on the floor and just stared sadly?"
    },
    {
        "id": "st-015",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever tried unlocking your front door with a work key?"
    },
    {
        "id": "st-016",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Who fell asleep on the bus and reached the last stop?"
    },
    {
        "id": "st-017",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever forgotten someone's name two seconds after meeting them?"
    },
    {
        "id": "st-018",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest thing you accidentally dropped inside a store?"
    },
    {
        "id": "st-019",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "When did you pretend to know a song everyone else was singing?"
    },
    {
        "id": "st-020",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever tried fixing something tiny and made it way worse?"
    },
    {
        "id": "st-021",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the worst haircut where you still said it looks great?"
    },
    {
        "id": "st-022",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What cooking fail made everyone quickly order pizza instead?"
    },
    {
        "id": "st-023",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever locked yourself outside in pajamas or bedroom slippers?"
    },
    {
        "id": "st-024",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who accidentally liked a five-year-old photo while scrolling late at night?"
    },
    {
        "id": "st-025",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever started dancing before realizing someone was watching you?"
    },
    {
        "id": "st-026",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happened when you laughed with water in your mouth?"
    },
    {
        "id": "st-027",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever walked the wrong way and pretended you planned it?"
    },
    {
        "id": "st-028",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest wrong word your phone keyboard ever sent?"
    },
    {
        "id": "st-029",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever stepped into a puddle that soaked your whole shoe?"
    },
    {
        "id": "st-030",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the silliest excuse you gave a boss that actually worked?"
    },
    {
        "id": "st-031",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny lie did you tell as a kid that your parents still tell?"
    },
    {
        "id": "st-032",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "What was the worst moment your stomach made a loud noise in class?"
    },
    {
        "id": "st-033",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "What happened the day you tried acting cool and failed right away?"
    },
    {
        "id": "st-034",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "What wild story happened on your school bus when you were young?"
    },
    {
        "id": "st-035",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever put salt instead of sugar in tea or coffee?"
    },
    {
        "id": "st-036",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who put glasses on their head and looked everywhere for them?"
    },
    {
        "id": "st-037",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever walked into a room and forgotten why you went there?"
    },
    {
        "id": "st-038",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who stayed home all weekend just because the weather looked lazy?"
    },
    {
        "id": "st-039",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever said goodbye and then walked the same way?"
    },
    {
        "id": "st-040",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who bought weekly snacks and ate all of them in one night?"
    },
    {
        "id": "st-041",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever sung the wrong song words loudly for years?"
    },
    {
        "id": "st-042",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who fell asleep during a movie you actually picked and paid for?"
    },
    {
        "id": "st-043",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever dropped your phone right onto your face in bed?"
    },
    {
        "id": "st-044",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who pressed the wrong elevator floor and walked off anyway?"
    },
    {
        "id": "st-045",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever smiled big for a photo with your eyes closed?"
    },
    {
        "id": "st-046",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who opened the fridge five times hoping new snacks would appear?"
    },
    {
        "id": "st-047",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever stepped on a friend's shoe right after saying hello?"
    },
    {
        "id": "st-048",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who got stuck trying to pull off a super tight sweater?"
    },
    {
        "id": "st-049",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever waited in the wrong line for twenty whole minutes?"
    },
    {
        "id": "st-050",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who hid a broken cup instead of telling your mom right away?"
    },
    {
        "id": "st-051",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever talked to a pet like it was a real person?"
    },
    {
        "id": "st-052",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the funniest birthday gift a friend or relative gave you?"
    },
    {
        "id": "st-053",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever tried paying at a store with a gym card?"
    },
    {
        "id": "st-054",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What silly habit did a family pet have that nobody believes today?"
    },
    {
        "id": "st-055",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever woken up scared you were late on a Saturday?"
    },
    {
        "id": "st-056",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What crazy thing did you buy online late and forget you ordered?"
    },
    {
        "id": "st-057",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever tried taking a cute selfie and dropped your phone?"
    },
    {
        "id": "st-058",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What was the funniest mix-up you had with a neighbor at home?"
    },
    {
        "id": "st-059",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever mixed up two twins who looked almost the same?"
    },
    {
        "id": "st-060",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happened when your weather app lied and you forgot an umbrella?"
    },
    {
        "id": "st-061",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever told the same story twice to the same friend?"
    },
    {
        "id": "st-062",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the funniest dream you still remember after waking up?"
    },
    {
        "id": "st-063",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "What silly rule did you make up when playing as a kid?"
    },
    {
        "id": "st-064",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "Which silly old photo would you hide from everyone in this room?"
    },
    {
        "id": "st-065",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "What simple kitchen tool completely confused you the first time you used it?"
    },
    {
        "id": "st-066",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "What small surprise turned a really bad day into a funny memory?"
    },
    {
        "id": "st-067",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "If friends told one story about you tonight, which story wins?"
    },
    {
        "id": "st-068",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What is a moment that made you feel really proud?"
    },
    {
        "id": "st-069",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Can you tell us about a stranger who helped you?"
    },
    {
        "id": "st-070",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What day in your life changed you the most?"
    },
    {
        "id": "st-071",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Who gave you good advice that you still follow today?"
    },
    {
        "id": "st-072",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What was the hardest thing you learned to do alone?"
    },
    {
        "id": "st-073",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Who was a teacher who always believed in you?"
    },
    {
        "id": "st-074",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "When did a good friend help you through a hard day?"
    },
    {
        "id": "st-075",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What small memory from childhood still makes you feel calm?"
    },
    {
        "id": "st-076",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "When did you first feel like a true adult?"
    },
    {
        "id": "st-077",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind thing did someone do for you this year?"
    },
    {
        "id": "st-078",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Have you ever lost something important and learned a lesson?"
    },
    {
        "id": "st-079",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Who taught you the most useful skill in your life?"
    },
    {
        "id": "st-080",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What was a promise you kept even when it was hard?"
    },
    {
        "id": "st-081",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "When did you feel brave even though you were scared?"
    },
    {
        "id": "st-082",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind words did you say that really helped someone else?"
    },
    {
        "id": "st-083",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Which trip or walk taught you something about yourself?"
    },
    {
        "id": "st-084",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What lesson did you learn from a mistake in the past?"
    },
    {
        "id": "st-085",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Can you share a moment when you surprised yourself by staying calm?"
    },
    {
        "id": "st-086",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What difficult time in your life taught you how strong you are?"
    },
    {
        "id": "st-087",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "When did you change your mind about someone after talking to them?"
    },
    {
        "id": "st-088",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What was a decision you were afraid to make that went well?"
    },
    {
        "id": "st-089",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Who listened carefully to you when you felt completely alone?"
    },
    {
        "id": "st-090",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one missed chance that taught you something useful later?"
    },
    {
        "id": "st-091",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "When did someone forgive you even though you knew you were wrong?"
    },
    {
        "id": "st-092",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What unexpected event ended up bringing something good into your life?"
    },
    {
        "id": "st-093",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Can you describe a quiet day that you remember as truly happy?"
    },
    {
        "id": "st-094",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What simple words from another person stayed with you for many years?"
    },
    {
        "id": "st-095",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "When did you finally feel ready to start something completely new?"
    },
    {
        "id": "st-096",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "Looking back, which ordinary day ended up changing the rest of your life?"
    },
    {
        "id": "st-097",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "How did one honest conversation repair a relationship or teach you something lasting?"
    },
    {
        "id": "st-098",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "What personal failure took years to accept, and what did it finally teach you?"
    },
    {
        "id": "st-099",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "When did helping someone else unexpectedly end up helping you even more?"
    },
    {
        "id": "st-100",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "What story from an older relative changed how you think about your own life?"
    },
    {
        "id": "mv-001",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you eat all your popcorn before the movie even starts?"
    },
    {
        "id": "mv-002",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever cried hard during a funny kids cartoon?"
    },
    {
        "id": "mv-003",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you yell at stupid characters on the TV screen?"
    },
    {
        "id": "mv-004",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Raise your hand if you cover your eyes during scary parts?"
    },
    {
        "id": "mv-005",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how often do you watch movies twice?"
    },
    {
        "id": "mv-006",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "A bad movie with funny friends, or a great movie alone?"
    },
    {
        "id": "mv-007",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever fallen asleep in the movie theater and snored?"
    },
    {
        "id": "mv-008",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Who in this room survives longest inside a scary movie?"
    },
    {
        "id": "mv-009",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you copy movie voices around your house after watching?"
    },
    {
        "id": "mv-010",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather fight a movie robot or a giant frog?"
    },
    {
        "id": "mv-011",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you clap when a movie finishes at the cinema?"
    },
    {
        "id": "mv-012",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever jumped off the sofa from a scary scene?"
    },
    {
        "id": "mv-013",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you open the dark basement door in a scary movie?"
    },
    {
        "id": "mv-014",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you check your phone five times during a boring movie?"
    },
    {
        "id": "mv-015",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you hide your tears when a cartoon dog gets lost?"
    },
    {
        "id": "mv-016",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever walked into the wrong movie room by mistake?"
    },
    {
        "id": "mv-017",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you drop snacks on the theater floor and still eat them?"
    },
    {
        "id": "mv-018",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when your friend tells the movie ending early?"
    },
    {
        "id": "mv-019",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If a movie was about your life, which funny actor plays you?"
    },
    {
        "id": "mv-020",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Why do movie characters never turn on the light in dark houses?"
    },
    {
        "id": "mv-021",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the silliest movie mistake that made you laugh hard?"
    },
    {
        "id": "mv-022",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather be the hero or the funny best friend?"
    },
    {
        "id": "mv-023",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "How long can you sit before asking who is that guy?"
    },
    {
        "id": "mv-024",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you ever pretend you liked a movie because everyone else did?"
    },
    {
        "id": "mv-025",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when a kissing scene starts beside your parents?"
    },
    {
        "id": "mv-026",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you got trapped inside one cartoon, which one is safest?"
    },
    {
        "id": "mv-027",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, do people laugh out loud in the cinema?"
    },
    {
        "id": "mv-028",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What terrible movie ending made you want your two hours back?"
    },
    {
        "id": "mv-029",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who makes more noise in cinemas, kids with candy or coughing dads?"
    },
    {
        "id": "mv-030",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "If your family became a TV comedy show, who gets fired first?"
    },
    {
        "id": "mv-031",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could play one tiny movie role forever, what is it?"
    },
    {
        "id": "mv-032",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "Why do we yell run faster at people who cannot hear us?"
    },
    {
        "id": "mv-033",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "If movies told the truth, what scene lasts two boring hours?"
    },
    {
        "id": "mv-034",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "Which scary movie monster could you easily beat with a broom?"
    },
    {
        "id": "mv-035",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you watch old kids shows when you eat lunch alone?"
    },
    {
        "id": "mv-036",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Salty popcorn, sweet popcorn, or mixing both in one big cup?"
    },
    {
        "id": "mv-037",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you watch the same favorite movie more than six times?"
    },
    {
        "id": "mv-038",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Big cinema screen with strangers, or bed with warm soup?"
    },
    {
        "id": "mv-039",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you read subtitles even when the movie is in your language?"
    },
    {
        "id": "mv-040",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how fast do you sleep during Sunday movies?"
    },
    {
        "id": "mv-041",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you skip the opening song or sing along every time?"
    },
    {
        "id": "mv-042",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Fast movies with explosions, or funny shows about normal friends?"
    },
    {
        "id": "mv-043",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you sit in the front row, middle, or way at the back?"
    },
    {
        "id": "mv-044",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you eat loud chips during quiet scenes or wait silently?"
    },
    {
        "id": "mv-045",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Short funny clips for two hours, or one real movie?"
    },
    {
        "id": "mv-046",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you watch movies with the lights on or totally dark?"
    },
    {
        "id": "mv-047",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Raise your hand if you only pick movies by the poster?"
    },
    {
        "id": "mv-048",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you stay for the secret extra clip after the credits?"
    },
    {
        "id": "mv-049",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "One new episode every week, or eight episodes in one night?"
    },
    {
        "id": "mv-050",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you ever watch a movie trailer and think it looks awful?"
    },
    {
        "id": "mv-051",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Original voices with subtitles, or voices changed to your language?"
    },
    {
        "id": "mv-052",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "How many minutes do you spend scrolling before picking zero movies?"
    },
    {
        "id": "mv-053",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you rewind a funny five-second scene three times in a row?"
    },
    {
        "id": "mv-054",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What food tastes way better when you watch a movie?"
    },
    {
        "id": "mv-055",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever defended a bad movie just because you love it?"
    },
    {
        "id": "mv-056",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do when you miss four minutes getting snacks?"
    },
    {
        "id": "mv-057",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what old TV show does every grandma watch?"
    },
    {
        "id": "mv-058",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather pause every ten minutes or never pause once?"
    },
    {
        "id": "mv-059",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you talk during movies or stare angrily at whispering people?"
    },
    {
        "id": "mv-060",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which cartoon food still makes you hungry every time you see it?"
    },
    {
        "id": "mv-061",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you lie about watching a famous movie so you fit in?"
    },
    {
        "id": "mv-062",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the funniest fake job you saw in a TV show?"
    },
    {
        "id": "mv-063",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "Why is watching a trailer more fun than picking the actual movie?"
    },
    {
        "id": "mv-064",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "If your pet watched your favorite show, who would it like most?"
    },
    {
        "id": "mv-065",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, are local movie actors super dramatic or very calm?"
    },
    {
        "id": "mv-066",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "What rule should everyone follow when sharing a cinema seat arm?"
    },
    {
        "id": "mv-067",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could delete one terrible movie from Earth, which one goes?"
    },
    {
        "id": "mv-068",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Which movie stayed in your mind for a long time?"
    },
    {
        "id": "mv-069",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "What story from a film gave you hope on bad days?"
    },
    {
        "id": "mv-070",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Can a movie teach you how other people really feel?"
    },
    {
        "id": "mv-071",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Which movie character feels the most like a real person?"
    },
    {
        "id": "mv-072",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like movies with quiet scenes and slow stories?"
    },
    {
        "id": "mv-073",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "What film made you cry and still feel hopeful afterward?"
    },
    {
        "id": "mv-074",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Which movie reminds you of your childhood or old friends?"
    },
    {
        "id": "mv-075",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you think movies should show real life or happy endings?"
    },
    {
        "id": "mv-076",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "What movie taught you something new about another country?"
    },
    {
        "id": "mv-077",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Which film do you watch again when you feel tired?"
    },
    {
        "id": "mv-078",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Have you ever learned a life lesson from a cartoon?"
    },
    {
        "id": "mv-079",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of movie story helps you understand your family?"
    },
    {
        "id": "mv-080",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do people love watching stories about true friendships?"
    },
    {
        "id": "mv-081",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Which movie ending did you think about all week?"
    },
    {
        "id": "mv-082",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like watching serious movies alone or with friends?"
    },
    {
        "id": "mv-083",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "What movie song brings back a strong memory for you?"
    },
    {
        "id": "mv-084",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Has a movie ever helped you understand someone very different from you?"
    },
    {
        "id": "mv-085",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which film showed real daily life in a way that surprised you?"
    },
    {
        "id": "mv-086",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do sad stories sometimes make us feel closer to other people?"
    },
    {
        "id": "mv-087",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What movie character taught you how to stay calm in hard times?"
    },
    {
        "id": "mv-088",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can a film from another language feel personal to your life?"
    },
    {
        "id": "mv-089",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which movie would you recommend to a friend who feels lost right now?"
    },
    {
        "id": "mv-090",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think open endings are more truthful than simple happy endings?"
    },
    {
        "id": "mv-091",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What true story movie made you want to learn more about real people?"
    },
    {
        "id": "mv-092",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does watching a film in your twenties differ from watching as a kid?"
    },
    {
        "id": "mv-093",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do quiet movies about ordinary families often feel deeper than action films?"
    },
    {
        "id": "mv-094",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What movie line or speech helped you think differently about your choices?"
    },
    {
        "id": "mv-095",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Can sharing a meaningful film build trust between two people who just met?"
    },
    {
        "id": "mv-096",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do fictional stories sometimes help us understand real pain more easily than news?"
    },
    {
        "id": "mv-097",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "When a film shows a main character making mistakes, does it make us more understanding?"
    },
    {
        "id": "mv-098",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "How do movies from different countries help people notice what all humans share?"
    },
    {
        "id": "mv-099",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a simple story stay meaningful even twenty or thirty years after release?"
    },
    {
        "id": "mv-100",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do hopeful movies help people face real trouble, or do they hide hard truths?"
    },
    {
        "id": "gm-001",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you press every button fast and hope you win?"
    },
    {
        "id": "gm-002",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever thrown a game controller onto the bed?"
    },
    {
        "id": "gm-003",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Raise your hand if you get super mad when you lose?"
    },
    {
        "id": "gm-004",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you lean your whole body when playing a racing game?"
    },
    {
        "id": "gm-005",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how loud do you yell at phone games?"
    },
    {
        "id": "gm-006",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever secretly peeked at another player's cards?"
    },
    {
        "id": "gm-007",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you say the internet is slow when you actually lose?"
    },
    {
        "id": "gm-008",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Beat your friend by luck, or lose with total honor?"
    },
    {
        "id": "gm-009",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever turned off the game right before losing?"
    },
    {
        "id": "gm-010",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you blame the controller when your character jumps off a cliff?"
    },
    {
        "id": "gm-011",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever hidden a game card under your leg?"
    },
    {
        "id": "gm-012",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you do a silly victory dance after winning one round?"
    },
    {
        "id": "gm-013",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you let a cute five-year-old kid beat you at chess?"
    },
    {
        "id": "gm-014",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you use the same silly game nickname since middle school?"
    },
    {
        "id": "gm-015",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Who in this room cheats fastest during a board game?"
    },
    {
        "id": "gm-016",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever yelled I touched you first during tag?"
    },
    {
        "id": "gm-017",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you argue out loud with computer characters in video games?"
    },
    {
        "id": "gm-018",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What silly excuse do you make right after losing five games?"
    },
    {
        "id": "gm-019",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you laugh or get quiet after losing to your little brother?"
    },
    {
        "id": "gm-020",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest street game fight you had as a kid?"
    },
    {
        "id": "gm-021",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "How fast do you flip the board when luck hates you?"
    },
    {
        "id": "gm-022",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather cheat to win or lose and complain loudly?"
    },
    {
        "id": "gm-023",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when your friend pauses a game to eat?"
    },
    {
        "id": "gm-024",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, which card game starts the loudest family fights?"
    },
    {
        "id": "gm-025",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny nickname did you give yourself inside a game?"
    },
    {
        "id": "gm-026",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever pretended you forgot the rules right after losing?"
    },
    {
        "id": "gm-027",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "How good is your lying face when you hold terrible cards?"
    },
    {
        "id": "gm-028",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when a game boss beats you twenty times?"
    },
    {
        "id": "gm-029",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever spent real money on a silly hat in a game?"
    },
    {
        "id": "gm-030",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "If your mom played your favorite video game, what happens first?"
    },
    {
        "id": "gm-031",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "Who becomes the loudest player in your family during board games?"
    },
    {
        "id": "gm-032",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "If you lost one dollar per game loss, how poor are you?"
    },
    {
        "id": "gm-033",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "What sneaky trick did you invent to beat your friends as kids?"
    },
    {
        "id": "gm-034",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could ban one annoying gamer habit forever, which goes?"
    },
    {
        "id": "gm-035",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Board games at a table, or video games on the sofa?"
    },
    {
        "id": "gm-036",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you read the rules first or just start playing immediately?"
    },
    {
        "id": "gm-037",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Play alone in peace, or play loud games with six friends?"
    },
    {
        "id": "gm-038",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you pick the red player piece or the blue one?"
    },
    {
        "id": "gm-039",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Easy game mode for fun, or super hard mode for stress?"
    },
    {
        "id": "gm-040",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how serious are you about rock paper scissors?"
    },
    {
        "id": "gm-041",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Phone puzzle games on the bus, or staring out the window?"
    },
    {
        "id": "gm-042",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you spend an hour building your character's face before playing?"
    },
    {
        "id": "gm-043",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Fast action games, or slow games about planting fake carrots?"
    },
    {
        "id": "gm-044",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you keep the same lucky seat when you win a game?"
    },
    {
        "id": "gm-045",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Hide and seek at night, or running tag in the park?"
    },
    {
        "id": "gm-046",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you ever play simple card games against your own left hand?"
    },
    {
        "id": "gm-047",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Raise your hand if you still keep old childhood toys or cards?"
    },
    {
        "id": "gm-048",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you turn game music off or listen to every song?"
    },
    {
        "id": "gm-049",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Team games with strangers, or games where you beat everyone alone?"
    },
    {
        "id": "gm-050",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you collect useless gold coins in games and never spend them?"
    },
    {
        "id": "gm-051",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Winning slowly with a plan, or rushing in and yelling loud?"
    },
    {
        "id": "gm-052",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what park game did every single kid play?"
    },
    {
        "id": "gm-053",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you have a lucky sentence you say before throwing dice?"
    },
    {
        "id": "gm-054",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "How many games do you download on your phone and never open?"
    },
    {
        "id": "gm-055",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the funniest thing you built inside a building game?"
    },
    {
        "id": "gm-056",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you ever stop playing to just watch your friend play?"
    },
    {
        "id": "gm-057",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever made up totally fake rules for a card game?"
    },
    {
        "id": "gm-058",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What game snack keeps your fingers clean from orange cheese dust?"
    },
    {
        "id": "gm-059",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you feel proud after finding the best hiding spot in hide-and-seek?"
    },
    {
        "id": "gm-060",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which classic game feels completely unfair even when you play nicely?"
    },
    {
        "id": "gm-061",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you ever wave at cute background animals inside a game?"
    },
    {
        "id": "gm-062",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "How long does it take before you quit a boring game?"
    },
    {
        "id": "gm-063",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do we save strong healing items until the game already ends?"
    },
    {
        "id": "gm-064",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather play with a slow friend or an angry expert?"
    },
    {
        "id": "gm-065",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, do grandmas and grandpas play mobile phone games too?"
    },
    {
        "id": "gm-066",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "What makes a fake online nickname sound super cool or super silly?"
    },
    {
        "id": "gm-067",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "If life had a save button, when do you press it?"
    },
    {
        "id": "gm-068",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do nice people turn evil during a money board game?"
    },
    {
        "id": "gm-069",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Is pressing buttons randomly a real skill or pure luck?"
    },
    {
        "id": "gm-070",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Do games show who you really are when you lose?"
    },
    {
        "id": "gm-071",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Should you ever let your best friend win on purpose?"
    },
    {
        "id": "gm-072",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is jumping on a bed still fun after age ten?"
    },
    {
        "id": "gm-073",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Is cheating slightly funny when everyone at the table laughs?"
    },
    {
        "id": "gm-074",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather always win easily or lose exciting close games?"
    },
    {
        "id": "gm-075",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do we love hiding in tiny spots during games?"
    },
    {
        "id": "gm-076",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Should angry losers buy pizza for the whole room?"
    },
    {
        "id": "gm-077",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Are tiny phone games real games or just for waiting in lines?"
    },
    {
        "id": "gm-078",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do kids invent ten new rules during one street game?"
    },
    {
        "id": "gm-079",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Is yelling at a game screen actually good for stress?"
    },
    {
        "id": "gm-080",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Should parents tell kids they are cheating or just laugh?"
    },
    {
        "id": "gm-081",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Can you trust a friend who lies easily during card games?"
    },
    {
        "id": "gm-082",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do we blow on old games like it actually fixes them?"
    },
    {
        "id": "gm-083",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Is throwing your controller okay if you aim at soft pillows?"
    },
    {
        "id": "gm-084",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do friends argue for an hour over fake board game money?"
    },
    {
        "id": "gm-085",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should couples stop playing hard team games before they start fighting?"
    },
    {
        "id": "gm-086",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is worse, a loud mad loser or a winner who brags?"
    },
    {
        "id": "gm-087",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do grown adults get scared of losing a simple card game?"
    },
    {
        "id": "gm-088",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you won a world game cup, how silly is your speech?"
    },
    {
        "id": "gm-089",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do hard games teach patience or just teach you new bad words?"
    },
    {
        "id": "gm-090",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, do kids still play games outside without phones?"
    },
    {
        "id": "gm-091",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why does picking your character take longer than actually playing the game?"
    },
    {
        "id": "gm-092",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Could you play a whole board game without saying one angry word?"
    },
    {
        "id": "gm-093",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a silly party game better than a giant expensive game?"
    },
    {
        "id": "gm-094",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you respect someone who quits early or someone who loses badly?"
    },
    {
        "id": "gm-095",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "If your pet played video games, which game would it win fast?"
    },
    {
        "id": "gm-096",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Why does winning a game with zero prizes feel so super important?"
    },
    {
        "id": "gm-097",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "If real life had a cheat code, what silly thing do you get?"
    },
    {
        "id": "gm-098",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you play a game where the winner has to wash dishes?"
    },
    {
        "id": "gm-099",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "In your country, what old street game is hardest to explain?"
    },
    {
        "id": "gm-100",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "If you had to play one game for twenty-four hours, which survives?"
    },
    {
        "id": "hb-001",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you still keep an ugly drawing you feel proud of?"
    },
    {
        "id": "hb-002",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever bought expensive hobby tools and never opened them?"
    },
    {
        "id": "hb-003",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Raise your hand if you sing really badly in the shower?"
    },
    {
        "id": "hb-004",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how messy is your desk right this second?"
    },
    {
        "id": "hb-005",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever burned water or simple eggs while cooking?"
    },
    {
        "id": "hb-006",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you dance badly alone in your room when cleaning?"
    },
    {
        "id": "hb-007",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever made a craft that looks completely wrong?"
    },
    {
        "id": "hb-008",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "A super messy art room, or a neat desk with zero fun?"
    },
    {
        "id": "hb-009",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you collect random empty glass jars just in case?"
    },
    {
        "id": "hb-010",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever tried cutting your own hair at two AM?"
    },
    {
        "id": "hb-011",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you pretend your spoon is a microphone while cooking dinner?"
    },
    {
        "id": "hb-012",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever painted a cat that looked like a potato?"
    },
    {
        "id": "hb-013",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you wear a messy scarf you spent six months making?"
    },
    {
        "id": "hb-014",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you buy pretty notebooks and feel scared to write inside them?"
    },
    {
        "id": "hb-015",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Who in this room starts the most weekend projects without finishing?"
    },
    {
        "id": "hb-016",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever put salt instead of sugar into a cake?"
    },
    {
        "id": "hb-017",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you show off tiny ugly crafts to your poor family?"
    },
    {
        "id": "hb-018",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest cooking fail you still forced yourself to eat?"
    },
    {
        "id": "hb-019",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "How many house plants have died on your window this year?"
    },
    {
        "id": "hb-020",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What hobby item sits unused inside your closet right now?"
    },
    {
        "id": "hb-021",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when your weekend craft breaks into twenty pieces?"
    },
    {
        "id": "hb-022",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather sing badly on stage or show your ugliest drawing?"
    },
    {
        "id": "hb-023",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the strangest thing you tried collecting as a kid?"
    },
    {
        "id": "hb-024",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever watched a five-minute craft video and ruined your shirt?"
    },
    {
        "id": "hb-025",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you follow a recipe and get soup?"
    },
    {
        "id": "hb-026",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, what funny hobby do dads suddenly start after forty?"
    },
    {
        "id": "hb-027",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "How fast do you quit a new hobby once it gets hard?"
    },
    {
        "id": "hb-028",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever tried to fix something and made it twice worse?"
    },
    {
        "id": "hb-029",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What song do you scream loudly when nobody is home?"
    },
    {
        "id": "hb-030",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "If your messy desk could talk, what complaint would it scream first?"
    },
    {
        "id": "hb-031",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to sell your worst drawing, what price is fair?"
    },
    {
        "id": "hb-032",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "What silly weekend project sounded smart at midnight and awful at noon?"
    },
    {
        "id": "hb-033",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "If hobbies had honest names, what would you rename your favorite one?"
    },
    {
        "id": "hb-034",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "Which unfinished project in your house stares at you every single day?"
    },
    {
        "id": "hb-035",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Drawing on paper with pencils, or drawing on a bright tablet?"
    },
    {
        "id": "hb-036",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you draw funny little pictures during boring school or work?"
    },
    {
        "id": "hb-037",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Cooking with a loud song, or cooking in quiet peace?"
    },
    {
        "id": "hb-038",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you take fifty photos of your lunch before taking one bite?"
    },
    {
        "id": "hb-039",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Growing cute green plants, or buying plastic plants that never die?"
    },
    {
        "id": "hb-040",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how clean is your kitchen after baking cookies?"
    },
    {
        "id": "hb-041",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Making things with your hands, or reading books in a chair?"
    },
    {
        "id": "hb-042",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you save pretty shopping bags in a giant secret bag?"
    },
    {
        "id": "hb-043",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Raising a tiny fish, or building huge cardboard houses at home?"
    },
    {
        "id": "hb-044",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you buy fancy pens and still only use the cheap one?"
    },
    {
        "id": "hb-045",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Baking sweet cakes, or making messy salty pizza at midnight?"
    },
    {
        "id": "hb-046",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you put cute stickers all over your laptop and water bottle?"
    },
    {
        "id": "hb-047",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Raise your hand if you collect cool rocks from the street?"
    },
    {
        "id": "hb-048",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you fold paper planes when you feel bored at your desk?"
    },
    {
        "id": "hb-049",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Quiet solo craft time, or loud messy painting with three friends?"
    },
    {
        "id": "hb-050",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you rearrange your bedroom furniture at eleven PM for fun?"
    },
    {
        "id": "hb-051",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Trying new recipes from videos, or eating the same toast forever?"
    },
    {
        "id": "hb-052",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what cheap craft did every kid do after school?"
    },
    {
        "id": "hb-053",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "How many half-used paint tubes or markers live in your drawer?"
    },
    {
        "id": "hb-054",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you enjoy shopping for hobby stuff more than actually using it?"
    },
    {
        "id": "hb-055",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What tiny collection on your shelf makes visitors ask funny questions?"
    },
    {
        "id": "hb-056",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you take pictures of funny clouds or cute street dogs?"
    },
    {
        "id": "hb-057",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever glued two things together by total silly mistake?"
    },
    {
        "id": "hb-058",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do when your cookies come out completely flat?"
    },
    {
        "id": "hb-059",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you name your house plants and talk to them every morning?"
    },
    {
        "id": "hb-060",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which craft skill looks super easy on videos but feels impossible offline?"
    },
    {
        "id": "hb-061",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you hide your messy desk behind your back on video calls?"
    },
    {
        "id": "hb-062",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What homemade gift made your friend smile even though it looked funny?"
    },
    {
        "id": "hb-063",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do brand new art markers make us suddenly feel like experts?"
    },
    {
        "id": "hb-064",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, what homemade snack does every family swear tastes best?"
    },
    {
        "id": "hb-065",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "If someone saw your phone photo album, what funny hobby appears?"
    },
    {
        "id": "hb-066",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather clean your whole messy room or build a chair?"
    },
    {
        "id": "hb-067",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you hide a huge ugly paint stain on your wall?"
    },
    {
        "id": "hb-068",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What hobby helps you feel calm after a busy day?"
    },
    {
        "id": "hb-069",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Why does making something with your hands feel so good?"
    },
    {
        "id": "hb-070",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What do you like to do away from your phone?"
    },
    {
        "id": "hb-071",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Which slow hobby teaches you how to wait and try again?"
    },
    {
        "id": "hb-072",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Is it okay to enjoy a hobby without being good at it?"
    },
    {
        "id": "hb-073",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What skill would you love to learn slowly this year?"
    },
    {
        "id": "hb-074",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you enjoy hobbies more alone or with other people?"
    },
    {
        "id": "hb-075",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What small object you made still makes you feel proud?"
    },
    {
        "id": "hb-076",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "How does time outside in nature change your mood?"
    },
    {
        "id": "hb-077",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Who taught you a hobby when you were young?"
    },
    {
        "id": "hb-078",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is resting from screens good for our minds?"
    },
    {
        "id": "hb-079",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What simple creative thing do you make for your friends?"
    },
    {
        "id": "hb-080",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Which hobby helps you stop thinking about daily problems?"
    },
    {
        "id": "hb-081",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What hobby do you enjoy sharing with your family at home?"
    },
    {
        "id": "hb-082",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What hobby would you like to teach a younger person?"
    },
    {
        "id": "hb-083",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "How much time each week feels right for your hobbies?"
    },
    {
        "id": "hb-084",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What hobby has taught you the most about being patient with yourself?"
    },
    {
        "id": "hb-085",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do we often feel pressure to turn every hobby into money?"
    },
    {
        "id": "hb-086",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What simple hobby gives you energy instead of making you feel tired?"
    },
    {
        "id": "hb-087",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What skill did you almost quit before you finally started enjoying it?"
    },
    {
        "id": "hb-088",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does sharing a hobby with someone make it easier to talk openly?"
    },
    {
        "id": "hb-089",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "When you learn a new hobby, how do you handle slow progress?"
    },
    {
        "id": "hb-090",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What hobby from your past would you like to start again slowly?"
    },
    {
        "id": "hb-091",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why does it feel relaxing to try something new with no pressure?"
    },
    {
        "id": "hb-092",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can learning something slowly change the way you handle daily stress?"
    },
    {
        "id": "hb-093",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What handmade gift meant more to you than anything bought in a store?"
    },
    {
        "id": "hb-094",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "When you teach your skill to someone else, what do you learn too?"
    },
    {
        "id": "hb-095",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you protect time for hobbies during very busy weeks of work?"
    },
    {
        "id": "hb-096",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Why is making something imperfect yourself more rewarding than buying something perfect?"
    },
    {
        "id": "hb-097",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "How does practicing a slow skill help you rest from fast modern life?"
    },
    {
        "id": "hb-098",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What changes in our minds when we learn simply for joy instead of results?"
    },
    {
        "id": "hb-099",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "How can shared hobbies build real community among people of very different ages?"
    },
    {
        "id": "hb-100",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "In a world focused on fast results, why do slow hobbies still matter?"
    },
    {
        "id": "pl-001",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: should Monday mornings start after lunch?"
    },
    {
        "id": "pl-002",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should every city have a free ice cream Friday?"
    },
    {
        "id": "pl-003",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Free pizza day or three-day weekends every week?"
    },
    {
        "id": "pl-004",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should sleeping in class be a legal sport?"
    },
    {
        "id": "pl-005",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you make rain illegal on Saturday nights?"
    },
    {
        "id": "pl-006",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should every bus play loud party music on Fridays?"
    },
    {
        "id": "pl-007",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Free chocolate for students or free coffee for workers?"
    },
    {
        "id": "pl-008",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should shops give free water to everyone?"
    },
    {
        "id": "pl-009",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: should red traffic lights turn green when you clap?"
    },
    {
        "id": "pl-010",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should homework be banned forever starting right now?"
    },
    {
        "id": "pl-011",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you put giant slides next to city stairs?"
    },
    {
        "id": "pl-012",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should pajamas be allowed in fancy city restaurants?"
    },
    {
        "id": "pl-013",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Free bus rides or free movie tickets every Sunday?"
    },
    {
        "id": "pl-014",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should every park have free snacks on the benches?"
    },
    {
        "id": "pl-015",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should dogs be allowed to vote for best park?"
    },
    {
        "id": "pl-016",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should talking loudly on speakerphone cost five coins?"
    },
    {
        "id": "pl-017",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: should every birthday give you a free day off?"
    },
    {
        "id": "pl-018",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you ruled your city for one day, what silly rule starts first?"
    },
    {
        "id": "pl-019",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather wait in traffic for two hours or walk in slippers?"
    },
    {
        "id": "pl-020",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny school rule from your childhood still makes you laugh today?"
    },
    {
        "id": "pl-021",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your town banned one boring food, which food leaves first?"
    },
    {
        "id": "pl-022",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when a neighbor plays loud music at midnight?"
    },
    {
        "id": "pl-023",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather live above a noisy bakery or a loud music shop?"
    },
    {
        "id": "pl-024",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If drivers got gold stars for being polite, who wins first?"
    },
    {
        "id": "pl-025",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, how loud do drivers honk when traffic stops?"
    },
    {
        "id": "pl-026",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If every city worker wore a funny hat, what hat would you pick?"
    },
    {
        "id": "pl-027",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should people who walk super slowly stay in a separate sidewalk lane?"
    },
    {
        "id": "pl-028",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens if your city cancels alarm clocks for one whole week?"
    },
    {
        "id": "pl-029",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have free public Wi-Fi everywhere or zero traffic ever?"
    },
    {
        "id": "pl-030",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If you invented one silly city fine, what bad habit costs money first?"
    },
    {
        "id": "pl-031",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "Should neighbors who cut grass at six in the morning pay everyone breakfast?"
    },
    {
        "id": "pl-032",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If your city gave free ice cream every Sunday, how long would it last?"
    },
    {
        "id": "pl-033",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you trade all shopping malls for one giant street food night market?"
    },
    {
        "id": "pl-034",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If schools taught one funny survival class, should it be avoiding angry neighbors?"
    },
    {
        "id": "pl-035",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Which city rule makes zero sense to you?"
    },
    {
        "id": "pl-036",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer quiet streets or loud busy markets?"
    },
    {
        "id": "pl-037",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how crazy is traffic in your town?"
    },
    {
        "id": "pl-038",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Early morning garbage trucks or late night barking dogs?"
    },
    {
        "id": "pl-039",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Should every street have free cold drinking water?"
    },
    {
        "id": "pl-040",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you greet your neighbors or hide behind your door?"
    },
    {
        "id": "pl-041",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Long weekend in the city or cabin in the trees?"
    },
    {
        "id": "pl-042",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Should supermarkets open all night for snack emergencies?"
    },
    {
        "id": "pl-043",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you actually read the signs inside city buses?"
    },
    {
        "id": "pl-044",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Should benches in parks have soft pillows on them?"
    },
    {
        "id": "pl-045",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Tiny quiet street or giant sunny city square?"
    },
    {
        "id": "pl-046",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "In your city, do people actually follow crosswalk lights?"
    },
    {
        "id": "pl-047",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Should gyms give free donuts after every workout?"
    },
    {
        "id": "pl-048",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you secretly love watching street traffic from a window?"
    },
    {
        "id": "pl-049",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Should every elevator have a comfy chair inside?"
    },
    {
        "id": "pl-050",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Are bike lanes safer than sidewalks in your town?"
    },
    {
        "id": "pl-051",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Should every train have a quiet reading car?"
    },
    {
        "id": "pl-052",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do when someone stands on the wrong side of stairs?"
    },
    {
        "id": "pl-053",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, how early do noisy neighbors start doing chores?"
    },
    {
        "id": "pl-054",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you added one free thing to every park, what goes there?"
    },
    {
        "id": "pl-055",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have shorter workdays or one extra weekend day?"
    },
    {
        "id": "pl-056",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What tiny city change would make everyone smile every morning?"
    },
    {
        "id": "pl-057",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you act when you miss the bus by two seconds?"
    },
    {
        "id": "pl-058",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your town, do drivers actually stop for walking people?"
    },
    {
        "id": "pl-059",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the funniest sign you ever saw on a city street?"
    },
    {
        "id": "pl-060",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "If every cafe had a free cat corner, would you visit daily?"
    },
    {
        "id": "pl-061",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "How often do you complain about weather like it is a person?"
    },
    {
        "id": "pl-062",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should city libraries lend umbrellas, tools, and board games too?"
    },
    {
        "id": "pl-063",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "If people in your town had to share one rule card, what is rule one?"
    },
    {
        "id": "pl-064",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think strict school dress codes ever actually made students behave better?"
    },
    {
        "id": "pl-065",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "If every supermarket removed slow shopping carts, how much happier would your city be?"
    },
    {
        "id": "pl-066",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "Should neighborhoods vote once a year on the loudest allowed time for parties?"
    },
    {
        "id": "pl-067",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "Would your city feel friendlier if everyone smiled at strangers in the elevator?"
    },
    {
        "id": "pl-068",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a neighborhood feel safe and friendly for everyone?"
    },
    {
        "id": "pl-069",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "How can we help older people who live near us?"
    },
    {
        "id": "pl-070",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Why are clean parks important for families in a city?"
    },
    {
        "id": "pl-071",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one small way to be a good neighbor?"
    },
    {
        "id": "pl-072",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you greet new people who move onto your street?"
    },
    {
        "id": "pl-073",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Why should children learn to care about public places?"
    },
    {
        "id": "pl-074",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What helps people from different backgrounds live well together?"
    },
    {
        "id": "pl-075",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "How can a city make streets safer for kids walking?"
    },
    {
        "id": "pl-076",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Who helped you when you were new in a place?"
    },
    {
        "id": "pl-077",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is it important to keep our streets free of trash?"
    },
    {
        "id": "pl-078",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What quiet place in your city helps you feel calm?"
    },
    {
        "id": "pl-079",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "How can we teach young kids to respect older people?"
    },
    {
        "id": "pl-080",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a bus or train feel safe at night?"
    },
    {
        "id": "pl-081",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "When did a stranger in your city do something kind?"
    },
    {
        "id": "pl-082",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "How can neighbors share things to save money and waste?"
    },
    {
        "id": "pl-083",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a town feel like home to you?"
    },
    {
        "id": "pl-084",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can people with busy jobs still find time to help their neighbors?"
    },
    {
        "id": "pl-085",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a public space welcoming for both young children and older adults?"
    },
    {
        "id": "pl-086",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do people sometimes stop trusting strangers in very large cities?"
    },
    {
        "id": "pl-087",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can a community support families who are having a hard time?"
    },
    {
        "id": "pl-088",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "What simple rule would make your neighborhood fairer for everyone living there?"
    },
    {
        "id": "pl-089",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why is it helpful when people listen calmly before they complain?"
    },
    {
        "id": "pl-090",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do local libraries and parks bring very different people together?"
    },
    {
        "id": "pl-091",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the best way to teach teenagers to respect shared spaces?"
    },
    {
        "id": "pl-092",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can we make life easier for people who cannot walk well?"
    },
    {
        "id": "pl-093",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "When should you speak up if something in your neighborhood feels unfair?"
    },
    {
        "id": "pl-094",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do small acts of kindness change the feeling of a whole street?"
    },
    {
        "id": "pl-095",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can cities stay clean when millions of people share the same roads?"
    },
    {
        "id": "pl-096",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What do we owe to neighbors we have never even spoken to?"
    },
    {
        "id": "pl-097",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "How can a growing city care for older people who feel lonely or forgotten?"
    },
    {
        "id": "pl-098",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "When does keeping a neighborhood safe start to feel like watching people too closely?"
    },
    {
        "id": "pl-099",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What quiet daily habits build real trust between people who do not know each other?"
    },
    {
        "id": "pl-100",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could plan one public place to be fairer, what would you add?"
    },
    {
        "id": "rl-001",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: are you the favorite child in your family?"
    },
    {
        "id": "rl-002",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Does your mom text one letter like K when mad?"
    },
    {
        "id": "rl-003",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Who wins the TV remote fight in your house?"
    },
    {
        "id": "rl-004",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever hidden snacks from your own family?"
    },
    {
        "id": "rl-005",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Dad jokes or mom's dramatic stories at dinner?"
    },
    {
        "id": "rl-006",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Does your mom find lost things in two seconds?"
    },
    {
        "id": "rl-007",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how loud is your family dinner?"
    },
    {
        "id": "rl-008",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Who answers slowest inside your family group chat?"
    },
    {
        "id": "rl-009",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Does your dad say turn off that light every hour?"
    },
    {
        "id": "rl-010",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Mom's flying slipper or dad's quiet angry stare?"
    },
    {
        "id": "rl-011",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Who takes the longest inside the bathroom every morning?"
    },
    {
        "id": "rl-012",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Does your grandma say you look too thin every visit?"
    },
    {
        "id": "rl-013",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: should siblings pay rent for stealing your fries?"
    },
    {
        "id": "rl-014",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Who tells the exact same story at every family party?"
    },
    {
        "id": "rl-015",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you steal your partner's or sibling's soft hoodies?"
    },
    {
        "id": "rl-016",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Who wakes up the whole house by making midnight snacks?"
    },
    {
        "id": "rl-017",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Does your family group chat send fifty good morning pictures?"
    },
    {
        "id": "rl-018",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest text your mom or dad ever sent you?"
    },
    {
        "id": "rl-019",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather share a tiny room with a snorer or a talker?"
    },
    {
        "id": "rl-020",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when your sibling steals your last slice of pizza?"
    },
    {
        "id": "rl-021",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your house, how fast does a joke turn into a tiny fight?"
    },
    {
        "id": "rl-022",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your family had a funny team name, what would you call it?"
    },
    {
        "id": "rl-023",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens when someone leaves the fridge door open at your house?"
    },
    {
        "id": "rl-024",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who in your family always brings giant plastic boxes for leftover food?"
    },
    {
        "id": "rl-025",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny excuse did your parents use to say no when you asked?"
    },
    {
        "id": "rl-026",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, what funny question do aunts always ask at weddings?"
    },
    {
        "id": "rl-027",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather let your mom read your texts or pick your outfit?"
    },
    {
        "id": "rl-028",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when your partner steals the whole blanket at night?"
    },
    {
        "id": "rl-029",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "How many times does your mom say dinner is ready before it actually is?"
    },
    {
        "id": "rl-030",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "If your family group chat had a strict referee, who gets a red card first?"
    },
    {
        "id": "rl-031",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "Could you spend a whole weekend trip with zero phone chargers?"
    },
    {
        "id": "rl-032",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "If your mom opened a detective school for finding missing socks, would she be rich?"
    },
    {
        "id": "rl-033",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "Be honest: who in your house starts a silly fight and then blames the cat?"
    },
    {
        "id": "rl-034",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "If siblings had to write a tiny contract before sharing snacks, what is rule one?"
    },
    {
        "id": "rl-035",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Who cooks the best comfort meal in your family?"
    },
    {
        "id": "rl-036",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you call your parents daily or mostly text them?"
    },
    {
        "id": "rl-037",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Big loud family dinners or tiny cozy meals at home?"
    },
    {
        "id": "rl-038",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Who sends the funniest memes in your family chat?"
    },
    {
        "id": "rl-039",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do your siblings borrow your clothes without asking first?"
    },
    {
        "id": "rl-040",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Are you the calm one or the loud one at home?"
    },
    {
        "id": "rl-041",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how funny is your mom's laugh?"
    },
    {
        "id": "rl-042",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Does your dad keep empty boxes for ten whole years?"
    },
    {
        "id": "rl-043",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Morning huggers or do not touch me before coffee people?"
    },
    {
        "id": "rl-044",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Who always forgets to charge their phone in your house?"
    },
    {
        "id": "rl-045",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you eat dessert before dinner when parents are away?"
    },
    {
        "id": "rl-046",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Who takes twenty blurry photos before one good family picture?"
    },
    {
        "id": "rl-047",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Movie night on the sofa or noisy board game night?"
    },
    {
        "id": "rl-048",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Does your family fight over where to eat dinner?"
    },
    {
        "id": "rl-049",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Who is the family repair hero for broken Wi-Fi routers?"
    },
    {
        "id": "rl-050",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you save funny voice notes from people you love?"
    },
    {
        "id": "rl-051",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Who eats the most snacks during a family movie night?"
    },
    {
        "id": "rl-052",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What cute habit does someone in your family do every single day?"
    },
    {
        "id": "rl-053",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, who usually grabs the bill first after family dinner?"
    },
    {
        "id": "rl-054",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What funny rule did your mom have about shoes inside the house?"
    },
    {
        "id": "rl-055",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How does your family react when you change your hair a tiny bit?"
    },
    {
        "id": "rl-056",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What tiny thing makes your mom happier than buying expensive gifts?"
    },
    {
        "id": "rl-057",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "Who in your family always arrives thirty minutes too early to everything?"
    },
    {
        "id": "rl-058",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do when you and your partner cannot pick dinner?"
    },
    {
        "id": "rl-059",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How long does your family wave goodbye after you leave their house?"
    },
    {
        "id": "rl-060",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What funny nickname does your family still call you by mistake?"
    },
    {
        "id": "rl-061",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "Who in your family takes one hundred photos of every tiny pet?"
    },
    {
        "id": "rl-062",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather cook together slowly or order takeout and tease each other?"
    },
    {
        "id": "rl-063",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "What funny rule from your parents did you hate at ten but use yourself now?"
    },
    {
        "id": "rl-064",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "If your family could only keep one silly holiday tradition forever, which one stays?"
    },
    {
        "id": "rl-065",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think texting makes families closer or just funnier when parents misunderstand jokes?"
    },
    {
        "id": "rl-066",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "In your house, how can you tell someone loves you without saying a word?"
    },
    {
        "id": "rl-067",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather date someone super funny who forgets dates or super organized and serious?"
    },
    {
        "id": "rl-068",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Be honest: who was really the favorite child at home?"
    },
    {
        "id": "rl-069",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you ever blame your sibling for something you broke?"
    },
    {
        "id": "rl-070",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Real talk: do you read family texts and forget to reply?"
    },
    {
        "id": "rl-071",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how hard is it to prove your mom wrong?"
    },
    {
        "id": "rl-072",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Who says I am sorry first after a tiny fight?"
    },
    {
        "id": "rl-073",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Have you ever secretly eaten a sibling's labeled fridge food?"
    },
    {
        "id": "rl-074",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Admit it: do you mute the family group chat sometimes?"
    },
    {
        "id": "rl-075",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you secretly love getting teased by people close to you?"
    },
    {
        "id": "rl-076",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Who forgets birthdays more often: you or your best friend?"
    },
    {
        "id": "rl-077",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Hands up: do you pretend to sleep to skip chores?"
    },
    {
        "id": "rl-078",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Can you keep a tiny surprise secret for one whole week?"
    },
    {
        "id": "rl-079",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Who gives better advice: your mom or your dad?"
    },
    {
        "id": "rl-080",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Be honest: have you ever borrowed money and bought snacks?"
    },
    {
        "id": "rl-081",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you tell your parents everything or keep funny secrets?"
    },
    {
        "id": "rl-082",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how dramatic are you when hungry?"
    },
    {
        "id": "rl-083",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Who cries faster at cute dog videos in your house?"
    },
    {
        "id": "rl-084",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "Be honest: which family rule did you break the second parents left?"
    },
    {
        "id": "rl-085",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What funny lie did your parents tell you when you were tiny?"
    },
    {
        "id": "rl-086",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "When someone you love is mad, do you make a joke or stay quiet?"
    },
    {
        "id": "rl-087",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What habit from your parents do you catch yourself doing in surprise?"
    },
    {
        "id": "rl-088",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "Be honest: how fast do you judge someone by how they treat waiters?"
    },
    {
        "id": "rl-089",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What funny secret about a sibling do you still laugh about today?"
    },
    {
        "id": "rl-090",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, how do parents show love without saying I love you?"
    },
    {
        "id": "rl-091",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What do you do when your mom asks who broke her favorite cup?"
    },
    {
        "id": "rl-092",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you ever give your phone password to a partner with no fear?"
    },
    {
        "id": "rl-093",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which tiny lie do people tell most inside a family group chat?"
    },
    {
        "id": "rl-094",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "If your family told one honest story about young you, should you panic?"
    },
    {
        "id": "rl-095",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the funniest reason you and a sibling ever stopped talking?"
    },
    {
        "id": "rl-096",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Be honest: would your parents actually pass a surprise quiz about your favorite food?"
    },
    {
        "id": "rl-097",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Do cute teasing jokes make couples stronger, or sometimes go too far?"
    },
    {
        "id": "rl-098",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "If your family heard your inner thoughts at Sunday dinner, who leaves first?"
    },
    {
        "id": "rl-099",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Why is it easy to love mom, yet hard to say she is right?"
    },
    {
        "id": "rl-100",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you want a partner like you, or someone totally opposite?"
    },
    {
        "id": "fr-001",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is always late in your friend group?"
    },
    {
        "id": "fr-002",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who eats the most food in your group?"
    },
    {
        "id": "fr-003",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who laughs the loudest when you hang out?"
    },
    {
        "id": "fr-004",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Call a friend or send ten short texts?"
    },
    {
        "id": "fr-005",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is the funniest person in your group?"
    },
    {
        "id": "fr-006",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Pizza night with friends or game night?"
    },
    {
        "id": "fr-007",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who takes the best group photos?"
    },
    {
        "id": "fr-008",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who forgets names the fastest in your group?"
    },
    {
        "id": "fr-009",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how crazy are your friends?"
    },
    {
        "id": "fr-010",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how often are you late?"
    },
    {
        "id": "fr-011",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Big friend group or just two best friends?"
    },
    {
        "id": "fr-012",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who always picks the music on a trip?"
    },
    {
        "id": "fr-013",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who falls asleep first at a sleepover?"
    },
    {
        "id": "fr-014",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you give funny nicknames to your friends?"
    },
    {
        "id": "fr-015",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is the best cook among your friends?"
    },
    {
        "id": "fr-016",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Silly selfies with friends or normal smiles?"
    },
    {
        "id": "fr-017",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who sends the funniest videos in group chat?"
    },
    {
        "id": "fr-018",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest thing you and your friends did at school?"
    },
    {
        "id": "fr-019",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who in your friend group would win a cooking show on TV?"
    },
    {
        "id": "fr-020",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when your friend tells a really bad joke?"
    },
    {
        "id": "fr-021",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your friend group started a band, what would you play?"
    },
    {
        "id": "fr-022",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who in your group would last longest on a small island?"
    },
    {
        "id": "fr-023",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the silliest rule your friend group has when hanging out?"
    },
    {
        "id": "fr-024",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who always forgets their wallet when you go out to eat?"
    },
    {
        "id": "fr-025",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you swapped phones with a friend for one hour, who worries first?"
    },
    {
        "id": "fr-026",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What game always makes your friends shout and laugh the most?"
    },
    {
        "id": "fr-027",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who is most likely to get lost in a small shopping mall?"
    },
    {
        "id": "fr-028",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather go camping with friends or stay in a fun city hotel?"
    },
    {
        "id": "fr-029",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny story do your friends love to tell about you?"
    },
    {
        "id": "fr-030",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "If you and your friends won 1,000 dollars for one day only, how would you spend it?"
    },
    {
        "id": "fr-031",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "If someone made a funny movie about your friend group, what would happen first?"
    },
    {
        "id": "fr-032",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "Which friend would you call first if you needed help with a crazy plan?"
    },
    {
        "id": "fr-033",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest trick or silly surprise you and your friends ever planned?"
    },
    {
        "id": "fr-034",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "If your friend group had to live in one big house together, what problem happens first?"
    },
    {
        "id": "fr-035",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Coffee with one friend or dinner with five?"
    },
    {
        "id": "fr-036",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Movie at home or walk outside with friends?"
    },
    {
        "id": "fr-037",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Who do you text first with good news?"
    },
    {
        "id": "fr-038",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like quiet hangouts or loud parties?"
    },
    {
        "id": "fr-039",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Short visits or all-day hangouts with friends?"
    },
    {
        "id": "fr-040",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how fast do you text back?"
    },
    {
        "id": "fr-041",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite snack to share with friends?"
    },
    {
        "id": "fr-042",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Who is your favorite friend from school days?"
    },
    {
        "id": "fr-043",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like making new friends while traveling?"
    },
    {
        "id": "fr-044",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Morning walk with friends or late night talk?"
    },
    {
        "id": "fr-045",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Who in your group gives the best advice?"
    },
    {
        "id": "fr-046",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Sharing food at restaurants, yes or no?"
    },
    {
        "id": "fr-047",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Weekend trip with friends or beach day together?"
    },
    {
        "id": "fr-048",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Voice message from a friend or quick call?"
    },
    {
        "id": "fr-049",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What song makes you think of your friends?"
    },
    {
        "id": "fr-050",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you still talk to friends from childhood?"
    },
    {
        "id": "fr-051",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Board games or video games with your friends?"
    },
    {
        "id": "fr-052",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Where do you and your friends usually go when you want to relax?"
    },
    {
        "id": "fr-053",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is your favorite memory from a road trip or day trip with friends?"
    },
    {
        "id": "fr-054",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, how do friends usually celebrate a big birthday together?"
    },
    {
        "id": "fr-055",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like surprise visits from friends or planning days before?"
    },
    {
        "id": "fr-056",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple food or drink always brings your friends back to one table?"
    },
    {
        "id": "fr-057",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Who in your friend group is the best listener after a long week?"
    },
    {
        "id": "fr-058",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you and your friends decide where to eat when everyone wants something different?"
    },
    {
        "id": "fr-059",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What fun free thing do you love doing with friends on weekends?"
    },
    {
        "id": "fr-060",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how active is your favorite friend group chat?"
    },
    {
        "id": "fr-061",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What new hobby would be way more fun if your best friend joined you?"
    },
    {
        "id": "fr-062",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather take a long train trip or a fun bus ride with friends?"
    },
    {
        "id": "fr-063",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could plan one perfect Saturday with your best friends, what would you do?"
    },
    {
        "id": "fr-064",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you keep a good friendship fun when everyone gets busy with work?"
    },
    {
        "id": "fr-065",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "What makes a hangout with good friends feel fun even when you do nothing special?"
    },
    {
        "id": "fr-066",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "If your friends from other countries visited your town, what would you show them first?"
    },
    {
        "id": "fr-067",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do old jokes with old friends still feel funny after years?"
    },
    {
        "id": "fr-068",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Funny friend or super loyal friend? Why?"
    },
    {
        "id": "fr-069",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you make new friends easily today?"
    },
    {
        "id": "fr-070",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Who makes you smile even on bad days?"
    },
    {
        "id": "fr-071",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how good a friend are you?"
    },
    {
        "id": "fr-072",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Can online friends become real best friends?"
    },
    {
        "id": "fr-073",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Should best friends tell each other the truth?"
    },
    {
        "id": "fr-074",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Who knows your secrets better than anyone?"
    },
    {
        "id": "fr-075",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes you trust a new friend fast?"
    },
    {
        "id": "fr-076",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Should friends share everything or keep some secrets?"
    },
    {
        "id": "fr-077",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like friends who are like you?"
    },
    {
        "id": "fr-078",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Is one great friend better than ten ok ones?"
    },
    {
        "id": "fr-079",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Who cheers you up the fastest?"
    },
    {
        "id": "fr-080",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you say thank you to your friends often?"
    },
    {
        "id": "fr-081",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one happy rule for real friends?"
    },
    {
        "id": "fr-082",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you lend money to your best friend?"
    },
    {
        "id": "fr-083",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Can two opposite people be great best friends?"
    },
    {
        "id": "fr-084",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the nicest thing a friend ever did that surprised you?"
    },
    {
        "id": "fr-085",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "How did you and your best friend meet for the very first time?"
    },
    {
        "id": "fr-086",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a friend feel like family even without the same blood?"
    },
    {
        "id": "fr-087",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think it is easier to make friends as a kid or adult?"
    },
    {
        "id": "fr-088",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one fun thing you want to thank your best friend for today?"
    },
    {
        "id": "fr-089",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you cheer up a close friend who had a really hard week?"
    },
    {
        "id": "fr-090",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "When friends live in different cities, what helps you stay close and happy?"
    },
    {
        "id": "fr-091",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the best lesson a good friend taught you just by being kind?"
    },
    {
        "id": "fr-092",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how easy is it for you to forgive a friend?"
    },
    {
        "id": "fr-093",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind of friend do you hope to become in the next five years?"
    },
    {
        "id": "fr-094",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a friend who tells funny jokes or always keeps secrets?"
    },
    {
        "id": "fr-095",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small act shows right away that someone is a true friend?"
    },
    {
        "id": "fr-096",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could repeat one happy day with friends, which day wins?"
    },
    {
        "id": "fr-097",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes some friendships stay fun and strong even after moving far away?"
    },
    {
        "id": "fr-098",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do laughing together and sharing silly moments help friends feel closer?"
    },
    {
        "id": "fr-099",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "If your best friend had one big wish come true tomorrow, what would you hope for them?"
    },
    {
        "id": "fr-100",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the best piece of friendly advice someone ever gave you when you felt stuck?"
    },
    {
        "id": "ms-001",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: do you sing loudly inside the shower?"
    },
    {
        "id": "ms-002",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever danced alone in your kitchen holding a spoon?"
    },
    {
        "id": "ms-003",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you play fake guitar when a great song comes on?"
    },
    {
        "id": "ms-004",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever sung the wrong words for five whole years?"
    },
    {
        "id": "ms-005",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how wild is your car singing energy?"
    },
    {
        "id": "ms-006",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Shower singer or secret bedroom dancer?"
    },
    {
        "id": "ms-007",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Has your phone ever played a loud ringtone in class?"
    },
    {
        "id": "ms-008",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you drum on tables like a rock star?"
    },
    {
        "id": "ms-009",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever used a hairbrush as a shiny mic?"
    },
    {
        "id": "ms-010",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Happy fast songs or dramatic sad songs while cleaning?"
    },
    {
        "id": "ms-011",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: do you wear headphones with no music playing?"
    },
    {
        "id": "ms-012",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you dance in the mirror before leaving your house?"
    },
    {
        "id": "ms-013",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever cried while singing a happy pop song?"
    },
    {
        "id": "ms-014",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Loud speaker party or secret solo headphone concert?"
    },
    {
        "id": "ms-015",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you hum in public and forget people can hear?"
    },
    {
        "id": "ms-016",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever jumped up and danced to a TV ad?"
    },
    {
        "id": "ms-017",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good is your fake piano playing?"
    },
    {
        "id": "ms-018",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What song makes you sing wrong words with full confidence every time?"
    },
    {
        "id": "ms-019",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when someone catches you dancing alone in the kitchen?"
    },
    {
        "id": "ms-020",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a squeaky ringtone forever or hum to every alarm?"
    },
    {
        "id": "ms-021",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What song instantly turns a boring car ride into a full concert?"
    },
    {
        "id": "ms-022",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, what old song makes every single guest start dancing?"
    },
    {
        "id": "ms-023",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens when your morning alarm ruins your favorite happy song?"
    },
    {
        "id": "ms-024",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather whisper every song or shout only the best part?"
    },
    {
        "id": "ms-025",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny ringtone would instantly embarrass you inside a quiet library?"
    },
    {
        "id": "ms-026",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "How fast do you press skip when a sad song plays at parties?"
    },
    {
        "id": "ms-027",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your cooking had background music, would it sound calm or crazy?"
    },
    {
        "id": "ms-028",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you pretend to know every word when friends play a foreign song?"
    },
    {
        "id": "ms-029",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What childhood cartoon theme song can you still sing right now?"
    },
    {
        "id": "ms-030",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "If your life played loud battle music when you entered rooms, which song blasts first?"
    },
    {
        "id": "ms-031",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather sing one wrong line at a wedding or dance totally off beat?"
    },
    {
        "id": "ms-032",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "Which annoying ringtone should be banned from every city bus right now?"
    },
    {
        "id": "ms-033",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny song would make your neighbors wonder if you started a kitchen circus?"
    },
    {
        "id": "ms-034",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "If everyone in this room formed a terrible band tonight, what instrument do you fake?"
    },
    {
        "id": "ms-035",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you listen to music while taking a walk?"
    },
    {
        "id": "ms-036",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how loud are your headphones right now?"
    },
    {
        "id": "ms-037",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Old classic songs or brand new pop hits?"
    },
    {
        "id": "ms-038",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you make playlists for cooking, cleaning, and sleeping?"
    },
    {
        "id": "ms-039",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Morning upbeat music or late night calm songs?"
    },
    {
        "id": "ms-040",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you secretly love slow silly elevator music?"
    },
    {
        "id": "ms-041",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Fast drums or soft guitar on a rainy afternoon?"
    },
    {
        "id": "ms-042",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you sing to pets like they understand every word?"
    },
    {
        "id": "ms-043",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you turn down the car music just to see signs?"
    },
    {
        "id": "ms-044",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Happy movie songs or catchy video game music?"
    },
    {
        "id": "ms-045",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you listen to one favorite song ten times straight?"
    },
    {
        "id": "ms-046",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Live concert crowd or comfy sofa with big headphones?"
    },
    {
        "id": "ms-047",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you whistle in the kitchen while making tea?"
    },
    {
        "id": "ms-048",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Does a good song instantly make cleaning feel ten times faster?"
    },
    {
        "id": "ms-049",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you keep secret guilty songs off your main playlist?"
    },
    {
        "id": "ms-050",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Pop chorus you shout or soft piano you hum?"
    },
    {
        "id": "ms-051",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you clap on the right beat at live shows?"
    },
    {
        "id": "ms-052",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What song makes you tap your foot even when you feel sleepy?"
    },
    {
        "id": "ms-053",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what music plays in supermarkets while people buy bread?"
    },
    {
        "id": "ms-054",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you react when a stranger sings your favorite song on the street?"
    },
    {
        "id": "ms-055",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What song do you play to pretend you are in a sunny movie?"
    },
    {
        "id": "ms-056",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather lose your headphones for a week or skip every chorus?"
    },
    {
        "id": "ms-057",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "Why do we all suddenly lower the radio volume while parking a car?"
    },
    {
        "id": "ms-058",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What funny sound from nature beats every calm sleep song on phones?"
    },
    {
        "id": "ms-059",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "How many songs do you skip before finding the right mood song?"
    },
    {
        "id": "ms-060",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you opened a tiny cafe, what style of music plays all morning?"
    },
    {
        "id": "ms-061",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What song always makes your whole family stop talking and smile?"
    },
    {
        "id": "ms-062",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you read the song words or just dance to the beat?"
    },
    {
        "id": "ms-063",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could hear one song again for the very first time, which one wins?"
    },
    {
        "id": "ms-064",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think elevator music is actually peaceful or just a funny joke?"
    },
    {
        "id": "ms-065",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "If your favorite movie had zero music, would the funny scenes feel flat?"
    },
    {
        "id": "ms-066",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "Should cafes let guests pick every song, or would fights start fast?"
    },
    {
        "id": "ms-067",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "What song on your phone would surprise friends if it played on random?"
    },
    {
        "id": "ms-068",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of music helps you feel better when you are sad?"
    },
    {
        "id": "ms-069",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Which song reminds you of a happy time from your childhood?"
    },
    {
        "id": "ms-070",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "How does slow music change the way your body feels?"
    },
    {
        "id": "ms-071",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "When do you prefer quiet silence instead of playing music?"
    },
    {
        "id": "ms-072",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "What song makes you think of someone you love?"
    },
    {
        "id": "ms-073",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do people like singing together at family parties?"
    },
    {
        "id": "ms-074",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Does listening to music help you sleep better at night?"
    },
    {
        "id": "ms-075",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "What song from another country made you feel something strong?"
    },
    {
        "id": "ms-076",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "How does morning music change the start of your day?"
    },
    {
        "id": "ms-077",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "What instrument sounds the most peaceful to your ears?"
    },
    {
        "id": "ms-078",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Can a sad song help you feel less alone?"
    },
    {
        "id": "ms-079",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "When do you turn off music so you can think clearly?"
    },
    {
        "id": "ms-080",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Which song from your parents do you still enjoy today?"
    },
    {
        "id": "ms-081",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "How does music help you focus when you study or work?"
    },
    {
        "id": "ms-082",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "What music do people play at sad family times?"
    },
    {
        "id": "ms-083",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do babies often stop crying when someone sings softly?"
    },
    {
        "id": "ms-084",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why can one old song bring back a clear memory in seconds?"
    },
    {
        "id": "ms-085",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can music help two people connect when they speak different languages?"
    },
    {
        "id": "ms-086",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do many people listen to sad music when they already feel sad?"
    },
    {
        "id": "ms-087",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "What song teaches an important lesson about life in its words?"
    },
    {
        "id": "ms-088",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does your taste in music change as you grow older?"
    },
    {
        "id": "ms-089",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why does live music feel more special than hearing a song alone?"
    },
    {
        "id": "ms-090",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind of music helps you stay patient during a hard week?"
    },
    {
        "id": "ms-091",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do traditional songs teach young people about their own culture?"
    },
    {
        "id": "ms-092",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do songs about love and loss sound true in every culture?"
    },
    {
        "id": "ms-093",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "When is the music playing in public places too loud for real rest?"
    },
    {
        "id": "ms-094",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has singing or listening to music helped you during a hard time?"
    },
    {
        "id": "ms-095",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "What song would you share with a friend who feels lonely right now?"
    },
    {
        "id": "ms-096",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Why does music sometimes say feelings that regular spoken words cannot clearly explain?"
    },
    {
        "id": "ms-097",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "How does listening to traditional music from another country change how you see its people?"
    },
    {
        "id": "ms-098",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Is silence more helpful than music when you are trying to understand your own feelings?"
    },
    {
        "id": "ms-099",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What one song best matches the hardest and happiest parts of your life so far?"
    },
    {
        "id": "ms-100",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "How does hearing the same song years later show you how much you have changed?"
    },
    {
        "id": "fd-001",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Hands up: who ate cake for breakfast and felt proud of it?"
    },
    {
        "id": "fd-002",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you steal one fry from your friend, or ask first?"
    },
    {
        "id": "fd-003",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Could you somehow burn plain water if nobody watched the pot?"
    },
    {
        "id": "fd-004",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Pineapple on pizza: yes forever, or call the police?"
    },
    {
        "id": "fd-005",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Which food makes you cry happy tears because it is so spicy?"
    },
    {
        "id": "fd-006",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you check the fridge five times, hoping new food appeared?"
    },
    {
        "id": "fd-007",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how scary is your cooking to guests?"
    },
    {
        "id": "fd-008",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: cold pizza from yesterday or warm toast right now?"
    },
    {
        "id": "fd-009",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever eaten food right after dropping it on the floor?"
    },
    {
        "id": "fd-010",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny food mix do you love that shocks your friends?"
    },
    {
        "id": "fd-011",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you eat all your snacks on the way home from the store?"
    },
    {
        "id": "fd-012",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather eat soup with a fork or rice with chopsticks?"
    },
    {
        "id": "fd-013",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Which sound makes you run faster: dinner bell or microwave beep?"
    },
    {
        "id": "fd-014",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever pretended a burnt dinner tasted great to be polite?"
    },
    {
        "id": "fd-015",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: eat the fries first, or save them for last?"
    },
    {
        "id": "fd-016",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you hide good snacks in a secret spot at home?"
    },
    {
        "id": "fd-017",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest cooking fail you ever saw in your kitchen?"
    },
    {
        "id": "fd-018",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you watch cooking videos while eating dry bread at midnight?"
    },
    {
        "id": "fd-019",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when your friend orders better food than you?"
    },
    {
        "id": "fd-020",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather lose all salt forever or lose all sugar forever?"
    },
    {
        "id": "fd-021",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Hands up: who says just one cookie and finishes the whole box?"
    },
    {
        "id": "fd-022",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which restaurant mistake made your whole table laugh for ten minutes?"
    },
    {
        "id": "fd-023",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your fridge could talk at 2 AM, what would it shout?"
    },
    {
        "id": "fd-024",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you lick the yogurt lid or throw it straight in the trash?"
    },
    {
        "id": "fd-025",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Quick vote: spicy food challenge for money, or eat plain rice forever?"
    },
    {
        "id": "fd-026",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever lied and said you were full just to skip dishes?"
    },
    {
        "id": "fd-027",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you fight a friend over the very last slice of pizza?"
    },
    {
        "id": "fd-028",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is one breakfast food from your country that surprises hungry tourists?"
    },
    {
        "id": "fd-029",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "How fast do you drink water after eating a super spicy pepper?"
    },
    {
        "id": "fd-030",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to eat one meal at every birthday, what wins?"
    },
    {
        "id": "fd-031",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "Do you tell the chef honestly when your food is way too salty?"
    },
    {
        "id": "fd-032",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "Which food rule from your family makes zero sense to your friends?"
    },
    {
        "id": "fd-033",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather cook for 20 hungry kids or one picky chef?"
    },
    {
        "id": "fd-034",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "Quick vote: is cereal with milk a soup, a salad, or just cereal?"
    },
    {
        "id": "fd-035",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: hot soup or cold salad for lunch?"
    },
    {
        "id": "fd-036",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how hungry are you right this second?"
    },
    {
        "id": "fd-037",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you eat ice cream in winter under a warm blanket?"
    },
    {
        "id": "fd-038",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Which smells better: fresh coffee, warm bread, or fried garlic?"
    },
    {
        "id": "fd-039",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: ketchup on eggs, yes or no?"
    },
    {
        "id": "fd-040",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you share your dessert, or guard it with your spoon?"
    },
    {
        "id": "fd-041",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What snack saves your mood after a very long day?"
    },
    {
        "id": "fd-042",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: crispy thin pizza or thick cheesy pizza?"
    },
    {
        "id": "fd-043",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you drink soup loudly, or try to stay super quiet?"
    },
    {
        "id": "fd-044",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Which fruit is secretly the hardest one to eat cleanly?"
    },
    {
        "id": "fd-045",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Hands up: who takes photos of food before taking one bite?"
    },
    {
        "id": "fd-046",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What midnight snack do people in your country love the most?"
    },
    {
        "id": "fd-047",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you eat pizza with your hands or with a fork?"
    },
    {
        "id": "fd-048",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: iced tea with lemon or hot chocolate with cream?"
    },
    {
        "id": "fd-049",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "How many cups of coffee or tea make you feel awake?"
    },
    {
        "id": "fd-050",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What easy meal can you cook with your eyes half closed?"
    },
    {
        "id": "fd-051",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you dip cookies in milk until they break and sink?"
    },
    {
        "id": "fd-052",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how picky are you at a new restaurant?"
    },
    {
        "id": "fd-053",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you always read the whole menu, then order the same dish?"
    },
    {
        "id": "fd-054",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Quick vote: eat street food from a tiny cart, or fancy restaurant?"
    },
    {
        "id": "fd-055",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What food did you hate as a kid but love right now?"
    },
    {
        "id": "fd-056",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "If someone cooks for you, do you sneak extra sauce later?"
    },
    {
        "id": "fd-057",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you eat dinner at 6 PM or closer to midnight?"
    },
    {
        "id": "fd-058",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "This or that: spicy lunch that wakes you up, or sleepy sweet lunch?"
    },
    {
        "id": "fd-059",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "How long can a bag of chips really last in your house?"
    },
    {
        "id": "fd-060",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which dish from another country do you want to try this week?"
    },
    {
        "id": "fd-061",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you eat faster when you are talking to funny friends?"
    },
    {
        "id": "fd-062",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What drink always matches perfectly with a rainy Sunday snack?"
    },
    {
        "id": "fd-063",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you pick a restaurant by its food photos or by long lines?"
    },
    {
        "id": "fd-064",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "If you opened a tiny midnight cafe, what one silly dish would you sell?"
    },
    {
        "id": "fd-065",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "Which country has the funniest polite eating habit compared to yours?"
    },
    {
        "id": "fd-066",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather eat slow dinners with friends or quick snacks alone?"
    },
    {
        "id": "fd-067",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "From 1 to 10, how brave are you when ordering mystery street food?"
    },
    {
        "id": "fd-068",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Who taught you how to cook your favorite simple meal?"
    },
    {
        "id": "fd-069",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What family meal makes you feel most happy and cared for?"
    },
    {
        "id": "fd-070",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is eating together better than eating alone in silence?"
    },
    {
        "id": "fd-071",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "How do people show love with food in your family?"
    },
    {
        "id": "fd-072",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What meal from your childhood do you miss the most?"
    },
    {
        "id": "fd-073",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Why should we try not to throw away good food?"
    },
    {
        "id": "fd-074",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What simple habit helps you eat healthier every single day?"
    },
    {
        "id": "fd-075",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you feel when someone cooks a meal for you?"
    },
    {
        "id": "fd-076",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What food brings your whole family to the same table?"
    },
    {
        "id": "fd-077",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do holidays always feel special when we share food?"
    },
    {
        "id": "fd-078",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "How can we help people who do not have enough food?"
    },
    {
        "id": "fd-079",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What dish from your hometown makes you feel proud?"
    },
    {
        "id": "fd-080",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you eat more slowly when you sit with good friends?"
    },
    {
        "id": "fd-081",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one easy way to waste less food at home?"
    },
    {
        "id": "fd-082",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What tea or drink helps you rest after a long day?"
    },
    {
        "id": "fd-083",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Who would you love to share a quiet dinner with?"
    },
    {
        "id": "fd-084",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do families often talk more honestly when they share a slow meal?"
    },
    {
        "id": "fd-085",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does cooking for other people help you show care without many words?"
    },
    {
        "id": "fd-086",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What local food tradition do you want children in your country to remember?"
    },
    {
        "id": "fd-087",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do busy modern lives make it harder for families to eat together?"
    },
    {
        "id": "fd-088",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "How did your parents teach you to respect the food on your plate?"
    },
    {
        "id": "fd-089",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happens when we sit down and share a meal with strangers?"
    },
    {
        "id": "fd-090",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do people sometimes forget how much work it takes to grow food?"
    },
    {
        "id": "fd-091",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does eating healthier food change your mood and energy during the week?"
    },
    {
        "id": "fd-092",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What old family dish would be sad to lose in the future?"
    },
    {
        "id": "fd-093",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do we often remember who we ate with more than the food itself?"
    },
    {
        "id": "fd-094",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can people with less time still make healthy meals at home?"
    },
    {
        "id": "fd-095",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What food rule from your grandparents do you still follow today?"
    },
    {
        "id": "fd-096",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "How can sharing a meal with someone from another country reduce fear and misunderstanding?"
    },
    {
        "id": "fd-097",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What does the way a family wastes or saves food teach children about respect?"
    },
    {
        "id": "fd-098",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "In what ways do fast meals change how close family members feel to each other?"
    },
    {
        "id": "fd-099",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could give your children just one family meal story, which would you choose?"
    },
    {
        "id": "fd-100",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Why does cooking for someone at home feel more caring than buying a meal?"
    },
    {
        "id": "tc-001",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Hands up: who gets nervous when phone battery hits 1 percent?"
    },
    {
        "id": "tc-002",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "How many tabs are open on your phone right this second?"
    },
    {
        "id": "tc-003",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever laughed out loud at your phone's silly voice answer?"
    },
    {
        "id": "tc-004",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when the Wi-Fi dies for five whole minutes?"
    },
    {
        "id": "tc-005",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: accidentally like an old photo, or throw your phone?"
    },
    {
        "id": "tc-006",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you say please and thank you to a smart robot voice?"
    },
    {
        "id": "tc-007",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever forgotten a password you made two minutes ago?"
    },
    {
        "id": "tc-008",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how scary is your front camera by accident?"
    },
    {
        "id": "tc-009",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you shake your phone when the internet is moving too slow?"
    },
    {
        "id": "tc-010",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny photo is hiding deep inside your phone gallery right now?"
    },
    {
        "id": "tc-011",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Hands up: who takes ten selfies just to pick the first one?"
    },
    {
        "id": "tc-012",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever walked into a wall while staring at your screen?"
    },
    {
        "id": "tc-013",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: send a voice message for five minutes, or short texts?"
    },
    {
        "id": "tc-014",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you pretend to check your phone just to escape small talk?"
    },
    {
        "id": "tc-015",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens when autocorrect changes your text to something totally wrong?"
    },
    {
        "id": "tc-016",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you let a funny robot wash all your dirty dishes?"
    },
    {
        "id": "tc-017",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever used your phone light to look for your phone?"
    },
    {
        "id": "tc-018",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you wave your phone in the air hoping for one signal bar?"
    },
    {
        "id": "tc-019",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you accidentally call someone you barely know?"
    },
    {
        "id": "tc-020",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Hands up: who keeps 500 blurry photos and never deletes one?"
    },
    {
        "id": "tc-021",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your robot cleaner got mad at you, what would it do?"
    },
    {
        "id": "tc-022",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have no phone for a week or super slow Wi-Fi?"
    },
    {
        "id": "tc-023",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever made a funny face because your video call froze?"
    },
    {
        "id": "tc-024",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny password rule drove you crazy while making an account?"
    },
    {
        "id": "tc-025",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Quick vote: leave a group chat quietly, or stay muted forever?"
    },
    {
        "id": "tc-026",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever turned your TV off and on hoping for magic?"
    },
    {
        "id": "tc-027",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how fast do you run when your phone drops?"
    },
    {
        "id": "tc-028",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What emoji do you send even when your face is completely blank?"
    },
    {
        "id": "tc-029",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If a smart fridge locked its door after 10 PM, would you cry?"
    },
    {
        "id": "tc-030",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "If your search history played on a big TV, how fast do you leave?"
    },
    {
        "id": "tc-031",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you hire a robot to wake you up by singing badly?"
    },
    {
        "id": "tc-032",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "Which mistake is worse: replying to all at work or liking an ex's photo?"
    },
    {
        "id": "tc-033",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "Do you argue with GPS when it tells you to turn right?"
    },
    {
        "id": "tc-034",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "If your battery lasted one hundred years, what silly app stays open?"
    },
    {
        "id": "tc-035",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: dark mode forever or bright white screen forever?"
    },
    {
        "id": "tc-036",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how messy is your phone home screen?"
    },
    {
        "id": "tc-037",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you plug in your phone early, or wait until the screen goes black?"
    },
    {
        "id": "tc-038",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: phone on silent forever, or loud ringtone?"
    },
    {
        "id": "tc-039",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "How many unread emails are sleeping in your inbox right now?"
    },
    {
        "id": "tc-040",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you use earphones with no music just so people leave you alone?"
    },
    {
        "id": "tc-041",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: type with two thumbs or only one finger?"
    },
    {
        "id": "tc-042",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What app do you open first every morning before getting out of bed?"
    },
    {
        "id": "tc-043",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you set five alarms in a row just to wake up?"
    },
    {
        "id": "tc-044",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: text me first, or call me out of nowhere?"
    },
    {
        "id": "tc-045",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Which notification sound makes your heart jump the most?"
    },
    {
        "id": "tc-046",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you read the instruction book or just press buttons and hope?"
    },
    {
        "id": "tc-047",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: laptop with a mouse or phone on the sofa?"
    },
    {
        "id": "tc-048",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "How many screenshots of things you never buy are on your phone?"
    },
    {
        "id": "tc-049",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you smile when you type lol, or sit with a straight face?"
    },
    {
        "id": "tc-050",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What tiny phone trick did you learn way too late in life?"
    },
    {
        "id": "tc-051",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Hands up: who keeps charging cables from ten years ago in a drawer?"
    },
    {
        "id": "tc-052",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how fast do you skip ads on online videos?"
    },
    {
        "id": "tc-053",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you fall asleep while holding your phone above your face?"
    },
    {
        "id": "tc-054",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Quick vote: robot cook, robot cleaner, or robot that folds clothes?"
    },
    {
        "id": "tc-055",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What old game or phone from your school days do you still miss?"
    },
    {
        "id": "tc-056",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you say bye five times before finally ending a video call?"
    },
    {
        "id": "tc-057",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "This or that: super fast typing on a keyboard or super neat writing?"
    },
    {
        "id": "tc-058",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do people in your country react when the power goes out?"
    },
    {
        "id": "tc-059",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you keep old broken phones in a box just in case?"
    },
    {
        "id": "tc-060",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "When a website asks if you are a robot, do you ever doubt yourself?"
    },
    {
        "id": "tc-061",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What funny name do you give to your home Wi-Fi network?"
    },
    {
        "id": "tc-062",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you clean your phone screen with your shirt every single day?"
    },
    {
        "id": "tc-063",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you delete apps you never open, or keep them on page five?"
    },
    {
        "id": "tc-064",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "If a flying car got stuck in traffic, would you still buy one?"
    },
    {
        "id": "tc-065",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "Which simple house job do you refuse to give to a smart robot?"
    },
    {
        "id": "tc-066",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "From 1 to 10, how brave are you when clicking skip update ten times?"
    },
    {
        "id": "tc-067",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you live in a smart house that jokes back when you complain?"
    },
    {
        "id": "tc-068",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "When do you put your phone away to rest your mind?"
    },
    {
        "id": "tc-069",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "How do video calls help you feel close to family far away?"
    },
    {
        "id": "tc-070",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is it hard to listen well when phones are near?"
    },
    {
        "id": "tc-071",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one useful thing you learned online this year?"
    },
    {
        "id": "tc-072",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you check your phone too early in the morning?"
    },
    {
        "id": "tc-073",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "How can we stay polite when messaging friends on a phone?"
    },
    {
        "id": "tc-074",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Why should people keep their personal photos private online?"
    },
    {
        "id": "tc-075",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "When do you prefer calling someone instead of sending a text?"
    },
    {
        "id": "tc-076",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "How can phones help older people feel less lonely at home?"
    },
    {
        "id": "tc-077",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "What helps you stop looking at your phone before sleep?"
    },
    {
        "id": "tc-078",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "How does sitting outside without a phone make you feel?"
    },
    {
        "id": "tc-079",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is it important to take breaks from computer work?"
    },
    {
        "id": "tc-080",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Who taught you how to stay safe when using the internet?"
    },
    {
        "id": "tc-081",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you feel calmer after a quiet day without social media?"
    },
    {
        "id": "tc-082",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "How do online videos help people who cannot afford a school?"
    },
    {
        "id": "tc-083",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you show someone they have your full attention?"
    },
    {
        "id": "tc-084",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do people sometimes feel more lonely even after chatting online all day?"
    },
    {
        "id": "tc-085",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can families set kind phone rules during dinner without making people angry?"
    },
    {
        "id": "tc-086",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "What personal information should people never share with apps they do not trust?"
    },
    {
        "id": "tc-087",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has online learning helped people who live in small towns or far places?"
    },
    {
        "id": "tc-088",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why is it easy to misunderstand someone when you only read their text?"
    },
    {
        "id": "tc-089",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you protect your quiet thinking time in a very noisy online world?"
    },
    {
        "id": "tc-090",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one important rule children need to learn before using the internet alone?"
    },
    {
        "id": "tc-091",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does checking messages every few minutes change the way we pay attention?"
    },
    {
        "id": "tc-092",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why should we think carefully before sharing photos of other people online?"
    },
    {
        "id": "tc-093",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "When does staying connected all day start to stop us from resting well?"
    },
    {
        "id": "tc-094",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can older family members feel safe and included when everything moves online?"
    },
    {
        "id": "tc-095",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "What real human skill becomes more important when computers do more of our work?"
    },
    {
        "id": "tc-096",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How can we stay close to friends far away without losing our focus on people nearby?"
    },
    {
        "id": "tc-097",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "What do people lose when they stop having real talks face to face?"
    },
    {
        "id": "tc-098",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do apps make it so hard to notice how much time passes?"
    },
    {
        "id": "tc-099",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "How can parents keep children safe online while also teaching them to decide for themselves?"
    },
    {
        "id": "tc-100",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "In a world full of fast answers online, why do slow patient talks still matter?"
    },
    {
        "id": "bk-001",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Hands up: who buys five books and reads zero of them?"
    },
    {
        "id": "bk-002",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "How many pages do you read before falling asleep on the book?"
    },
    {
        "id": "bk-003",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you judge a book by its cool cover first?"
    },
    {
        "id": "bk-004",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever read a comic book hiding under your school desk?"
    },
    {
        "id": "bk-005",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when you lose your page and forget everything?"
    },
    {
        "id": "bk-006",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: smell new books in the shop, yes or no?"
    },
    {
        "id": "bk-007",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever hidden a fun book inside a big math textbook?"
    },
    {
        "id": "bk-008",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how dusty is the book next to your bed?"
    },
    {
        "id": "bk-009",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you read the very last page first just to cheat?"
    },
    {
        "id": "bk-010",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever dropped a thick book right onto your own face?"
    },
    {
        "id": "bk-011",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Hands up: who bought a huge dictionary and only used it once?"
    },
    {
        "id": "bk-012",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather read a tiny comic or carry a 900-page book?"
    },
    {
        "id": "bk-013",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever read under the blanket with a flashlight at midnight?"
    },
    {
        "id": "bk-014",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you fold the page corner or stick a food wrapper inside?"
    },
    {
        "id": "bk-015",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Which funny book character would be terrible as your roommate?"
    },
    {
        "id": "bk-016",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: say you read the book, or admit you watched the movie?"
    },
    {
        "id": "bk-017",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever laughed out loud on a quiet bus while reading?"
    },
    {
        "id": "bk-018",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you walk into a bookstore for one pen and leave with four books?"
    },
    {
        "id": "bk-019",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when a friend asks for their borrowed book back?"
    },
    {
        "id": "bk-020",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Hands up: who reads the same page three times while thinking about dinner?"
    },
    {
        "id": "bk-021",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your pile of unread books could talk, what would it yell?"
    },
    {
        "id": "bk-022",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather sleep in a library or a noisy comic book shop?"
    },
    {
        "id": "bk-023",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What book did your parents try to ban when you were a kid?"
    },
    {
        "id": "bk-024",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest bookmark you ever used when nothing was nearby?"
    },
    {
        "id": "bk-025",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Quick vote: yell at a bad book ending, or throw it on the sofa?"
    },
    {
        "id": "bk-026",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever skipped a boring chapter and hoped nobody noticed?"
    },
    {
        "id": "bk-027",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how mad are you when a book stops before the ending?"
    },
    {
        "id": "bk-028",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which school book made your whole class fall asleep in five minutes?"
    },
    {
        "id": "bk-029",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If a book had a funny warning label, what would yours say?"
    },
    {
        "id": "bk-030",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to act out one book scene at work, which one?"
    },
    {
        "id": "bk-031",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather forget every book you read or only reread one forever?"
    },
    {
        "id": "bk-032",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "Which famous book hero clearly needed a long nap and a good snack?"
    },
    {
        "id": "bk-033",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "Do you lend your favorite book to a friend who eats messy chips?"
    },
    {
        "id": "bk-034",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "If a bookstore offered money for every finished book, how rich are you?"
    },
    {
        "id": "bk-035",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: paper book in hand or ebook on a screen?"
    },
    {
        "id": "bk-036",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how often do you read before going to sleep?"
    },
    {
        "id": "bk-037",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you read fast with music or slow in total quiet?"
    },
    {
        "id": "bk-038",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: funny short stories or huge books with maps?"
    },
    {
        "id": "bk-039",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Where is your favorite cozy chair for reading at home?"
    },
    {
        "id": "bk-040",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: audiobook while walking or real pages on the sofa?"
    },
    {
        "id": "bk-041",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you read the back of a book first before buying it?"
    },
    {
        "id": "bk-042",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "How many books are sitting on your desk right now?"
    },
    {
        "id": "bk-043",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you keep old comics from when you were a little kid?"
    },
    {
        "id": "bk-044",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: big colorful pictures in a book, yes or no?"
    },
    {
        "id": "bk-045",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Which drink belongs next to a good book on a rainy day?"
    },
    {
        "id": "bk-046",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you finish a boring book or quit on page ten?"
    },
    {
        "id": "bk-047",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: borrow from the library or own your own copy?"
    },
    {
        "id": "bk-048",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you buy books on vacation and carry them back too heavy?"
    },
    {
        "id": "bk-049",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Hands up: who has more bookmarks than books actually being read?"
    },
    {
        "id": "bk-050",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you read on the bus, or does it make your head dizzy?"
    },
    {
        "id": "bk-051",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What easy cartoon or comic is super popular in your country?"
    },
    {
        "id": "bk-052",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how neat are your bookshelves at home right now?"
    },
    {
        "id": "bk-053",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you sort books by color, by size, or just random piles?"
    },
    {
        "id": "bk-054",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Quick vote: read one book at a time, or start five at once?"
    },
    {
        "id": "bk-055",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What book made you stay awake way past your normal bedtime?"
    },
    {
        "id": "bk-056",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you write notes next to the words, or keep pages super clean?"
    },
    {
        "id": "bk-057",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "This or that: detective story with clues or silly travel diary?"
    },
    {
        "id": "bk-058",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "How long does it take you to finish one thin funny book?"
    },
    {
        "id": "bk-059",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you ever buy the same book twice because you forgot you owned it?"
    },
    {
        "id": "bk-060",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "When you visit a friend, do you sneak a look at their bookshelf?"
    },
    {
        "id": "bk-061",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What snack makes walking around a bookstore twice as fun?"
    },
    {
        "id": "bk-062",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you tell your friends the ending by accident, or keep it secret?"
    },
    {
        "id": "bk-063",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you pick books by a friend's excited scream or online star scores?"
    },
    {
        "id": "bk-064",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "If you opened a tiny bookshop, what funny rule would be on the door?"
    },
    {
        "id": "bk-065",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "Which habit is sweeter: trading used books or giving friends your favorite copy?"
    },
    {
        "id": "bk-066",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "From 1 to 10, how excited are you when a new comic comes out?"
    },
    {
        "id": "bk-067",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather read in a noisy cafe or a super quiet treehouse?"
    },
    {
        "id": "bk-068",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "How does reading a quiet book help slow down your mind?"
    },
    {
        "id": "bk-069",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Which book do you like to open again when you feel worried?"
    },
    {
        "id": "bk-070",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do you think people still love holding paper books?"
    },
    {
        "id": "bk-071",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Which story from your childhood do you still remember clearly?"
    },
    {
        "id": "bk-072",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Where is your favorite quiet place to sit and read?"
    },
    {
        "id": "bk-073",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "How does reading before bed help you sleep better?"
    },
    {
        "id": "bk-074",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of story helps you understand other people better?"
    },
    {
        "id": "bk-075",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Who first read stories to you when you were young?"
    },
    {
        "id": "bk-076",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is reading slowly sometimes better than reading very fast?"
    },
    {
        "id": "bk-077",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one book you would give to a good friend?"
    },
    {
        "id": "bk-078",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you feel when you finish a long book?"
    },
    {
        "id": "bk-079",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Can a short story teach a big lesson about kindness?"
    },
    {
        "id": "bk-080",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Why are free public libraries important for young people?"
    },
    {
        "id": "bk-081",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "What book helped you feel calm during a hard week?"
    },
    {
        "id": "bk-082",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you prefer reading alone or talking about books with friends?"
    },
    {
        "id": "bk-083",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Which book helped you learn something new about another country?"
    },
    {
        "id": "bk-084",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "How is reading a book different from watching short videos on your phone?"
    },
    {
        "id": "bk-085",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "What lesson from a book stayed with you for many years after reading?"
    },
    {
        "id": "bk-086",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why does reading about a character with a hard life build patience and care?"
    },
    {
        "id": "bk-087",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can parents help children enjoy reading without forcing them to do it?"
    },
    {
        "id": "bk-088",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do some books feel completely different when you read them ten years later?"
    },
    {
        "id": "bk-089",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "What quiet wisdom from a book do you wish more people would read?"
    },
    {
        "id": "bk-090",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does writing notes in a book help you think about your own life?"
    },
    {
        "id": "bk-091",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do true stories about ordinary people often feel more real than famous ones?"
    },
    {
        "id": "bk-092",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "What book helped you understand a person who thinks very differently from you?"
    },
    {
        "id": "bk-093",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do you think sharing a favorite book feels like sharing part of yourself?"
    },
    {
        "id": "bk-094",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can a busy adult build a calm reading habit every single night?"
    },
    {
        "id": "bk-095",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why are old books written long ago still helpful for problems we face today?"
    },
    {
        "id": "bk-096",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What happens to how deeply we think when we stop reading long books carefully?"
    },
    {
        "id": "bk-097",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "How can reading a story from another country change the way we treat newcomers?"
    },
    {
        "id": "bk-098",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could keep only one book for the next twenty years, why that one?"
    },
    {
        "id": "bk-099",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do books still matter so much when every short answer is already online?"
    },
    {
        "id": "bk-100",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What line or idea from a book still guides the way you treat people?"
    },
    {
        "id": "wk-001",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever called your teacher Mom or Dad by mistake?"
    },
    {
        "id": "wk-002",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: work in pajamas or dress up like a boss?"
    },
    {
        "id": "wk-003",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever fallen asleep in class with your eyes open?"
    },
    {
        "id": "wk-004",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have five Mondays or zero Friday nights?"
    },
    {
        "id": "wk-005",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when you forget your homework at home?"
    },
    {
        "id": "wk-006",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how fast do you run home at five?"
    },
    {
        "id": "wk-007",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here clicks random buttons just to look busy at work?"
    },
    {
        "id": "wk-008",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather sleep under your desk or inside a closet?"
    },
    {
        "id": "wk-009",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "This or that: easy boss with low pay or loud boss?"
    },
    {
        "id": "wk-010",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest excuse you used for coming late?"
    },
    {
        "id": "wk-011",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you use a calculator to add two plus two?"
    },
    {
        "id": "wk-012",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather be a toy tester or a bed tester?"
    },
    {
        "id": "wk-013",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever dropped all your pens in a quiet class?"
    },
    {
        "id": "wk-014",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here eats lunch before noon during a boring day?"
    },
    {
        "id": "wk-015",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "This or that: sit in front of the teacher or hide?"
    },
    {
        "id": "wk-016",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens if you drop your pen in a silent test?"
    },
    {
        "id": "wk-017",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: camera on in bed or camera always off?"
    },
    {
        "id": "wk-018",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever typed really loudly just to sound super busy?"
    },
    {
        "id": "wk-019",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather wear slippers to work or forget your boss's name?"
    },
    {
        "id": "wk-020",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What lie did you tell when skipping a hard class?"
    },
    {
        "id": "wk-021",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how strong is your fake smile in meetings?"
    },
    {
        "id": "wk-022",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever nodded yes while your brain was fast asleep?"
    },
    {
        "id": "wk-023",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather teach little kids or teach ten angry bosses?"
    },
    {
        "id": "wk-024",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who here checks the clock every two minutes after three o'clock?"
    },
    {
        "id": "wk-025",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever sent a funny text to your boss by mistake?"
    },
    {
        "id": "wk-026",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What crazy job would you pick just for the free food?"
    },
    {
        "id": "wk-027",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "This or that: forget to mute yourself or share the wrong tab?"
    },
    {
        "id": "wk-028",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever started packing your bag before class really ended?"
    },
    {
        "id": "wk-029",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest thing you wore during a video call?"
    },
    {
        "id": "wk-030",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "If your job only lasted ten minutes a day, what would you do?"
    },
    {
        "id": "wk-031",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather speak with zero notes or eat with your boss?"
    },
    {
        "id": "wk-032",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever pretended to read while actually staring at one word?"
    },
    {
        "id": "wk-033",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "If everyone at work traded jobs tomorrow, who would break something first?"
    },
    {
        "id": "wk-034",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "What new rule would you add to every Monday morning?"
    },
    {
        "id": "wk-035",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: study in the morning or late at night?"
    },
    {
        "id": "wk-036",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you drink coffee, tea, or juice on Monday mornings?"
    },
    {
        "id": "wk-037",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: paper notebook or laptop for lazy class notes?"
    },
    {
        "id": "wk-038",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What snack makes a long work day feel ten times better?"
    },
    {
        "id": "wk-039",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how messy is your desk right now?"
    },
    {
        "id": "wk-040",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you wear socks or slippers when working from home?"
    },
    {
        "id": "wk-041",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather get free lunch or leave one hour early?"
    },
    {
        "id": "wk-042",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here steals pens from work or school by accident?"
    },
    {
        "id": "wk-043",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "In your country, do students nap at their desks at noon?"
    },
    {
        "id": "wk-044",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: work with music or in a quiet room?"
    },
    {
        "id": "wk-045",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the best seat in any classroom or office?"
    },
    {
        "id": "wk-046",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you read class notes later or never open them again?"
    },
    {
        "id": "wk-047",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how awake is your Monday morning face?"
    },
    {
        "id": "wk-048",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have a cool boss or a funny teacher?"
    },
    {
        "id": "wk-049",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here brings too many bags to school or work?"
    },
    {
        "id": "wk-050",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like working alone or talking with work friends all day?"
    },
    {
        "id": "wk-051",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: blue pen, black pen, or borrow from a friend?"
    },
    {
        "id": "wk-052",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What small thing on your desk always makes you smile?"
    },
    {
        "id": "wk-053",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, do bosses laugh and joke with their team?"
    },
    {
        "id": "wk-054",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "How fast does your energy go up after your first snack?"
    },
    {
        "id": "wk-055",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather work from a beach or from your bed?"
    },
    {
        "id": "wk-056",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What line did your favorite teacher say every single day?"
    },
    {
        "id": "wk-057",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you finish easy jobs first or save them for last?"
    },
    {
        "id": "wk-058",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "Who here buys cute pens and never uses half of them?"
    },
    {
        "id": "wk-059",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, is calling your teacher by first name okay?"
    },
    {
        "id": "wk-060",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happens when your friend tells a joke during a meeting?"
    },
    {
        "id": "wk-061",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "This or that: long lunch break or two extra short naps?"
    },
    {
        "id": "wk-062",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which day feels longer: Monday morning or Friday at four?"
    },
    {
        "id": "wk-063",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, what school rule surprised new students most?"
    },
    {
        "id": "wk-064",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "What tiny change would make every office ten times happier?"
    },
    {
        "id": "wk-065",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather keep one fun job forever or try twenty jobs?"
    },
    {
        "id": "wk-066",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do all group projects have one worker and three watchers?"
    },
    {
        "id": "wk-067",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could add one nap hour at work, when?"
    },
    {
        "id": "wk-068",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a job feel good to you?"
    },
    {
        "id": "wk-069",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a boss kind and fair?"
    },
    {
        "id": "wk-070",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Which teacher helped you the most in school?"
    },
    {
        "id": "wk-071",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What new skill do you want to learn this year?"
    },
    {
        "id": "wk-072",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you rest after a hard day of work?"
    },
    {
        "id": "wk-073",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is it important to be kind to coworkers?"
    },
    {
        "id": "wk-074",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What is the best lesson you learned at work?"
    },
    {
        "id": "wk-075",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What helps you think clearly on a busy work day?"
    },
    {
        "id": "wk-076",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "When do you do your best work with a team?"
    },
    {
        "id": "wk-077",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of work helps other people the most?"
    },
    {
        "id": "wk-078",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Who gave you good advice about your work?"
    },
    {
        "id": "wk-079",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What matters more to you: free time or high pay?"
    },
    {
        "id": "wk-080",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a workplace feel safe and warm?"
    },
    {
        "id": "wk-081",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you feel when you finish a hard task?"
    },
    {
        "id": "wk-082",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What simple thing makes a good teacher?"
    },
    {
        "id": "wk-083",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "When did you feel proud of your work?"
    },
    {
        "id": "wk-084",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a leader earn real respect from their team?"
    },
    {
        "id": "wk-085",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you keep a healthy balance between work and home?"
    },
    {
        "id": "wk-086",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What gives you the courage to start a new job?"
    },
    {
        "id": "wk-087",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why is it hard for some adults to learn something new?"
    },
    {
        "id": "wk-088",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can a good teacher change the way you see yourself?"
    },
    {
        "id": "wk-089",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What signs tell you it is time to change your job?"
    },
    {
        "id": "wk-090",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which part of your daily work brings you the most meaning?"
    },
    {
        "id": "wk-091",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you handle a mistake at work without feeling upset?"
    },
    {
        "id": "wk-092",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes honest feedback helpful instead of painful to hear?"
    },
    {
        "id": "wk-093",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "Who taught you something useful outside of a classroom?"
    },
    {
        "id": "wk-094",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has your idea of a good job changed over time?"
    },
    {
        "id": "wk-095",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What helps you stay patient while learning a difficult skill?"
    },
    {
        "id": "wk-096",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you choose between a safe job and one that helps you grow?"
    },
    {
        "id": "wk-097",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What should a good leader give to people who work hard every day?"
    },
    {
        "id": "wk-098",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do many people stay in jobs that no longer make them happy?"
    },
    {
        "id": "wk-099",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "When work takes too much time, what important parts of life suffer?"
    },
    {
        "id": "wk-100",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What important lesson from a great teacher still helps you treat others well?"
    },
    {
        "id": "md-001",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "How many morning alarms do you set to wake up?"
    },
    {
        "id": "md-002",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: wake up happy or sleep five more minutes?"
    },
    {
        "id": "md-003",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever put your phone in the fridge by mistake?"
    },
    {
        "id": "md-004",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather talk out loud to yourself or sing in your head?"
    },
    {
        "id": "md-005",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here has one chair only for wearing clothes again?"
    },
    {
        "id": "md-006",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you talk to yourself in the bathroom mirror every day?"
    },
    {
        "id": "md-007",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "This or that: clean your room now or hide the mess?"
    },
    {
        "id": "md-008",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how lazy are you on Sundays?"
    },
    {
        "id": "md-009",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever danced alone while brushing your teeth at night?"
    },
    {
        "id": "md-010",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when guests knock in five minutes?"
    },
    {
        "id": "md-011",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here opens the fridge five times hoping for new food?"
    },
    {
        "id": "md-012",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather give up sleeping in or give up snacks?"
    },
    {
        "id": "md-013",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever clapped for yourself after doing one small job?"
    },
    {
        "id": "md-014",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: jump out of bed or roll like a ball?"
    },
    {
        "id": "md-015",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you sing loud in the shower when nobody is home?"
    },
    {
        "id": "md-016",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the silliest habit you do every single morning?"
    },
    {
        "id": "md-017",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever stopped your alarm ten times and woken up late?"
    },
    {
        "id": "md-018",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Where do you hide your messy stuff before a friend visits?"
    },
    {
        "id": "md-019",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather forget your password or lose your favorite sock?"
    },
    {
        "id": "md-020",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever practiced a cool face in the mirror alone?"
    },
    {
        "id": "md-021",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how hard is leaving your bed at seven?"
    },
    {
        "id": "md-022",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who here promises to sleep early then stays up watching videos?"
    },
    {
        "id": "md-023",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you whisper to yourself when you drop your food?"
    },
    {
        "id": "md-024",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever opened the fridge and just stared inside?"
    },
    {
        "id": "md-025",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "This or that: soft music alarm or loud bell alarm?"
    },
    {
        "id": "md-026",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny reward do you give yourself after washing two dishes?"
    },
    {
        "id": "md-027",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever pretended to read a book just to feel smart?"
    },
    {
        "id": "md-028",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather be ten minutes early or run fast and late?"
    },
    {
        "id": "md-029",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who here wins fake fights in their head inside the shower?"
    },
    {
        "id": "md-030",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "If your bed could talk every morning, what would it say?"
    },
    {
        "id": "md-031",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "If someone filmed your messy room today, what would you hide first?"
    },
    {
        "id": "md-032",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather fix all bad habits or keep one fun one?"
    },
    {
        "id": "md-033",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "What silly rule do you break every night after turning lights off?"
    },
    {
        "id": "md-034",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "If you got paid for being lazy, how rich would you be?"
    },
    {
        "id": "md-035",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: warm shower morning or cold face wash wake up?"
    },
    {
        "id": "md-036",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: love early mornings or love late nights?"
    },
    {
        "id": "md-037",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you make your bed every morning or leave it messy?"
    },
    {
        "id": "md-038",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What small song puts you in a super happy mood fast?"
    },
    {
        "id": "md-039",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how fast do you get dressed in mornings?"
    },
    {
        "id": "md-040",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you check your phone first thing or stretch first?"
    },
    {
        "id": "md-041",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather brush teeth with hot water or cold water?"
    },
    {
        "id": "md-042",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here likes walking slowly while listening to happy music?"
    },
    {
        "id": "md-043",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you drink water first or run straight for hot coffee?"
    },
    {
        "id": "md-044",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: tidy small desk or cozy messy room?"
    },
    {
        "id": "md-045",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What lazy weekend plan makes you smile before Friday even ends?"
    },
    {
        "id": "md-046",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you fold clothes right away or wait three full days?"
    },
    {
        "id": "md-047",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at taking afternoon naps?"
    },
    {
        "id": "md-048",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "In your country, what small habit helps people feel less tired?"
    },
    {
        "id": "md-049",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: big morning breakfast or eat nothing until lunch?"
    },
    {
        "id": "md-050",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here forgets to drink water until night time?"
    },
    {
        "id": "md-051",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What color makes your whole bedroom feel fresh and happy?"
    },
    {
        "id": "md-052",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What silly little thing gives you big confidence before going out?"
    },
    {
        "id": "md-053",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you talk nicely to yourself or laugh at your funny mistakes?"
    },
    {
        "id": "md-054",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, is taking a midday nap cool or lazy?"
    },
    {
        "id": "md-055",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you cheer yourself up in less than five minutes?"
    },
    {
        "id": "md-056",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather lose your sleep time or lose your phone charger?"
    },
    {
        "id": "md-057",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What fun habit did you steal from your best friend or mom?"
    },
    {
        "id": "md-058",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Who here buys new clothes then waits weeks to wear them?"
    },
    {
        "id": "md-059",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "This or that: plan every hour or decide when you wake up?"
    },
    {
        "id": "md-060",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happens when you finally clean the mess under your bed?"
    },
    {
        "id": "md-061",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you write lists just to mark easy things done?"
    },
    {
        "id": "md-062",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What nice smell at home right away makes you smile?"
    },
    {
        "id": "md-063",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, what daily habit do all moms share at home?"
    },
    {
        "id": "md-064",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "What easy daily habit makes a boring week feel ten times better?"
    },
    {
        "id": "md-065",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather always feel super fresh or always stay super calm?"
    },
    {
        "id": "md-066",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "Why does cleaning feel way more fun when homework is waiting?"
    },
    {
        "id": "md-067",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "If you had one extra free hour today, what would you do?"
    },
    {
        "id": "md-068",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What small habit helps you feel calm every morning?"
    },
    {
        "id": "md-069",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes an ordinary day feel really good?"
    },
    {
        "id": "md-070",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you cheer up after a difficult day?"
    },
    {
        "id": "md-071",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "When do you feel the most peaceful at home?"
    },
    {
        "id": "md-072",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What helps you sleep well when you feel worried?"
    },
    {
        "id": "md-073",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you speak kindly to yourself after a mistake?"
    },
    {
        "id": "md-074",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one thing that makes you smile easily?"
    },
    {
        "id": "md-075",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you stay patient when things move slowly?"
    },
    {
        "id": "md-076",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What simple evening habit helps your mind rest?"
    },
    {
        "id": "md-077",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "Who helps you stay calm during hard times?"
    },
    {
        "id": "md-078",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What small win made you happy this week?"
    },
    {
        "id": "md-079",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you spend quiet time alone to feel calm?"
    },
    {
        "id": "md-080",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What helps you stop thinking about small problems?"
    },
    {
        "id": "md-081",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you build trust in yourself step by step?"
    },
    {
        "id": "md-082",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What simple moment makes you feel truly thankful?"
    },
    {
        "id": "md-083",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "When is it good to slow down and rest?"
    },
    {
        "id": "md-084",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you let go of worries you cannot control today?"
    },
    {
        "id": "md-085",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What helps you be as kind to yourself as to a friend?"
    },
    {
        "id": "md-086",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "How did you slowly grow more confident over the last few years?"
    },
    {
        "id": "md-087",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What daily habit keeps your mind clear when life gets busy?"
    },
    {
        "id": "md-088",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why is patience often harder with people we love the most?"
    },
    {
        "id": "md-089",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you notice small good moments in a normal week?"
    },
    {
        "id": "md-090",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What helps you stay hopeful during a long and difficult time?"
    },
    {
        "id": "md-091",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "When you compare yourself to others, what helps you feel calm again?"
    },
    {
        "id": "md-092",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What old worry seems much smaller to you now than before?"
    },
    {
        "id": "md-093",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you accept change when you feel afraid of it?"
    },
    {
        "id": "md-094",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What quiet activity gives your tired mind the best rest?"
    },
    {
        "id": "md-095",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why does saying thank you more often change how a day feels?"
    },
    {
        "id": "md-096",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you find real peace when your mind keeps repeating yesterday's mistakes?"
    },
    {
        "id": "md-097",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a person truly strong inside when life does not go as planned?"
    },
    {
        "id": "md-098",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "Why is it so hard for us to enjoy simple days without wanting more?"
    },
    {
        "id": "md-099",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "When have you learned the most by pausing before you answered someone?"
    },
    {
        "id": "md-100",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What quiet habit helped you become a gentler person than you were before?"
    },
    {
        "id": "nt-001",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever run screaming from one tiny flying bee?"
    },
    {
        "id": "nt-002",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: big happy dog or lazy sleepy cat?"
    },
    {
        "id": "nt-003",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when a spider sits on your pillow?"
    },
    {
        "id": "nt-004",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather fight one bee or ten loud mosquitoes?"
    },
    {
        "id": "nt-005",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever talked to a cat like a real human?"
    },
    {
        "id": "nt-006",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "This or that: stuck in heavy rain or burning hot sun?"
    },
    {
        "id": "nt-007",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how fast do you run from bugs?"
    },
    {
        "id": "nt-008",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here gets scared when a tiny bug touches their neck?"
    },
    {
        "id": "nt-009",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever slipped on wet grass in front of everyone?"
    },
    {
        "id": "nt-010",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "What crazy thing does your dog or cat do every day?"
    },
    {
        "id": "nt-011",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather sleep on cold rocks or in wet shoes?"
    },
    {
        "id": "nt-012",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Quick vote: jump in mud puddles or stay super dry?"
    },
    {
        "id": "nt-013",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you talk back when a street dog barks at you?"
    },
    {
        "id": "nt-014",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens when your umbrella turns inside out in strong wind?"
    },
    {
        "id": "nt-015",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever gotten wet because you forgot your umbrella again?"
    },
    {
        "id": "nt-016",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here hates sand getting inside shoes at the beach?"
    },
    {
        "id": "nt-017",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how scary is a frog jumping at you?"
    },
    {
        "id": "nt-018",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever tried to fight a mosquito in the dark?"
    },
    {
        "id": "nt-019",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather camp with no bathroom or with loud frogs?"
    },
    {
        "id": "nt-020",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What habit makes cats act like little bosses at home?"
    },
    {
        "id": "nt-021",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever jumped high because a leaf touched your leg?"
    },
    {
        "id": "nt-022",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how hard is leaving warm blankets in winter?"
    },
    {
        "id": "nt-023",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest problem you had on an outdoor trip?"
    },
    {
        "id": "nt-024",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who here tries to pet every single dog walking down the street?"
    },
    {
        "id": "nt-025",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "This or that: hot summer fans or wearing five coats in winter?"
    },
    {
        "id": "nt-026",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever yelled at a plant because it keeps dying?"
    },
    {
        "id": "nt-027",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny noise do you make when freezing water hits you?"
    },
    {
        "id": "nt-028",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather chase your hat or drop your ice cream?"
    },
    {
        "id": "nt-029",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever sat down on wet grass and stayed all day?"
    },
    {
        "id": "nt-030",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "If mosquitoes could talk at night, what would they tell you?"
    },
    {
        "id": "nt-031",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny rule would you tell pets before guests come over?"
    },
    {
        "id": "nt-032",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather sleep outside once or walk home super wet?"
    },
    {
        "id": "nt-033",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "If cats ran a restaurant outdoors, what would they throw down?"
    },
    {
        "id": "nt-034",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "Why do spiders only disappear right when you grab a shoe?"
    },
    {
        "id": "nt-035",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: sunny beach day or cool snowy mountain?"
    },
    {
        "id": "nt-036",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: love rain sounds or love bright sunny skies?"
    },
    {
        "id": "nt-037",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer watching dogs run or watching cats sleep all day?"
    },
    {
        "id": "nt-038",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What smell outside makes you smile right after rain stops?"
    },
    {
        "id": "nt-039",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how happy do trees make you feel?"
    },
    {
        "id": "nt-040",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like walking with no shoes on grass or sand?"
    },
    {
        "id": "nt-041",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have warm weather forever or snowy winters forever?"
    },
    {
        "id": "nt-042",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here takes fifty photos of the exact same sunset sky?"
    },
    {
        "id": "nt-043",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you listen to birds outside or close your window tight?"
    },
    {
        "id": "nt-044",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "In your country, what silly clothes do people wear in winter?"
    },
    {
        "id": "nt-045",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: big green park or quiet blue lake?"
    },
    {
        "id": "nt-046",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What outdoor snack tastes ten times better outside in the sun?"
    },
    {
        "id": "nt-047",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at keeping plants alive?"
    },
    {
        "id": "nt-048",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Quick vote: sleep in a tent or sleep in a car?"
    },
    {
        "id": "nt-049",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here forgets water and gets thirsty five minutes into walks?"
    },
    {
        "id": "nt-050",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like chasing butterflies or taking funny videos of ducks?"
    },
    {
        "id": "nt-051",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the best season to just sit outside doing nothing?"
    },
    {
        "id": "nt-052",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What funny sound do ducks or chickens make near your home?"
    },
    {
        "id": "nt-053",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, how do people stay cool during super hot summers?"
    },
    {
        "id": "nt-054",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "How fast do you cancel outdoor plans when dark clouds show up?"
    },
    {
        "id": "nt-055",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather own five tiny cats or one giant dog?"
    },
    {
        "id": "nt-056",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What tasty thing did a pet steal right off your table?"
    },
    {
        "id": "nt-057",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you name the street animals living near your home or work?"
    },
    {
        "id": "nt-058",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "Who here jumps over small rain puddles like they are fire?"
    },
    {
        "id": "nt-059",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, is sitting outside in winter crazy or normal?"
    },
    {
        "id": "nt-060",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happens when your dog hears the word walk or treat?"
    },
    {
        "id": "nt-061",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "This or that: camp fire food outside or rain with hot tea?"
    },
    {
        "id": "nt-062",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which wild animal looks way too funny when it runs fast?"
    },
    {
        "id": "nt-063",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, what weather joke does everyone always say?"
    },
    {
        "id": "nt-064",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "What tiny thing in nature always stops you to take a photo?"
    },
    {
        "id": "nt-065",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather wake up to birds singing or ocean waves?"
    },
    {
        "id": "nt-066",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "Why does sudden rain always hit right after washing the car?"
    },
    {
        "id": "nt-067",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "If you lived near a river, what silly boat would you buy?"
    },
    {
        "id": "nt-068",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What place in nature makes you feel most calm?"
    },
    {
        "id": "nt-069",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you feel after walking near trees?"
    },
    {
        "id": "nt-070",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Which season of the year brings you the most peace?"
    },
    {
        "id": "nt-071",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What simple thing do you do to save water?"
    },
    {
        "id": "nt-072",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What outdoor weather makes you want to sit and listen?"
    },
    {
        "id": "nt-073",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Why should we plant more trees in our cities?"
    },
    {
        "id": "nt-074",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What sound from nature helps you feel relaxed?"
    },
    {
        "id": "nt-075",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "How can we keep local parks clean every day?"
    },
    {
        "id": "nt-076",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Where do you feel more peaceful: mountains or the sea?"
    },
    {
        "id": "nt-077",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What outdoor place did you love visiting as a child?"
    },
    {
        "id": "nt-078",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "How does sunlight in the morning change your mood?"
    },
    {
        "id": "nt-079",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What small habit helps you use less plastic?"
    },
    {
        "id": "nt-080",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you feel when you watch a quiet sunset?"
    },
    {
        "id": "nt-081",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is fresh air good for our body and mind?"
    },
    {
        "id": "nt-082",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What flowers or plants make your home feel brighter?"
    },
    {
        "id": "nt-083",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you enjoy nature during a busy week?"
    },
    {
        "id": "nt-084",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What do the changing seasons teach you about waiting with patience?"
    },
    {
        "id": "nt-085",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does spending time outdoors help you slow down a busy mind?"
    },
    {
        "id": "nt-086",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What daily habit can one family change to care for the earth?"
    },
    {
        "id": "nt-087",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why does clean water matter more than people often notice?"
    },
    {
        "id": "nt-088",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can parents teach children to respect animals and trees?"
    },
    {
        "id": "nt-089",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What part of nature near your home needs better care today?"
    },
    {
        "id": "nt-090",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you feel when you put your phone away outside?"
    },
    {
        "id": "nt-091",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does watching plants grow slowly help you become more patient?"
    },
    {
        "id": "nt-092",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes walking in the morning better than staying inside?"
    },
    {
        "id": "nt-093",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does sitting near a river or forest help you think clearly?"
    },
    {
        "id": "nt-094",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has the weather or land changed where you grew up?"
    },
    {
        "id": "nt-095",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small choice at the store helps protect our planet?"
    },
    {
        "id": "nt-096",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "How can busy city life still make room for quiet time in nature?"
    },
    {
        "id": "nt-097",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What duty do we have to protect clean rivers and forests for future children?"
    },
    {
        "id": "nt-098",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do we often forget how much we depend on the natural world?"
    },
    {
        "id": "nt-099",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What changes when a city values clean air and green spaces over fast building?"
    },
    {
        "id": "nt-100",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "If more people slowed down outdoors every week, how might communities change?"
    },
    {
        "id": "sp-001",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever missed an empty goal right in front of you?"
    },
    {
        "id": "sp-002",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how fast can you run for a bus?"
    },
    {
        "id": "sp-003",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you shout at the TV during matches?"
    },
    {
        "id": "sp-004",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Fast vote: fifty push-ups or ten laps around the park?"
    },
    {
        "id": "sp-005",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever stopped a workout after just five minutes?"
    },
    {
        "id": "sp-006",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Who here wants to cry when the coach says one more?"
    },
    {
        "id": "sp-007",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you check your arms in the mirror after one workout?"
    },
    {
        "id": "sp-008",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your silly dance after you win a game?"
    },
    {
        "id": "sp-009",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever kicked a ball and hit the wrong person?"
    },
    {
        "id": "sp-010",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Pick one: heavy weights or lying on the yoga mat?"
    },
    {
        "id": "sp-011",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather run uphill or carry your friend uphill?"
    },
    {
        "id": "sp-012",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Did you ever hide behind a tree during school running class?"
    },
    {
        "id": "sp-013",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "After leg day, can you walk down stairs normally?"
    },
    {
        "id": "sp-014",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you buy new gym shoes just to walk to the fridge?"
    },
    {
        "id": "sp-015",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny face do you make when lifting something heavy?"
    },
    {
        "id": "sp-016",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever fallen over your own feet in a game?"
    },
    {
        "id": "sp-017",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "This or that: win ugly or lose looking super cool?"
    },
    {
        "id": "sp-018",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you miss an easy ball and everyone watches?"
    },
    {
        "id": "sp-019",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Tell us your funniest fail inside a gym or sports field?"
    },
    {
        "id": "sp-020",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "How do you pretend you are running fast when someone watches you?"
    },
    {
        "id": "sp-021",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What fake pain did you use to skip school PE class?"
    },
    {
        "id": "sp-022",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the loudest thing you ever shouted at a TV match?"
    },
    {
        "id": "sp-023",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your body could speak after leg day, what would it shout?"
    },
    {
        "id": "sp-024",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever joined a game and not known one single rule?"
    },
    {
        "id": "sp-025",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "How fast do you leave the gym after taking one nice photo?"
    },
    {
        "id": "sp-026",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest way you celebrated scoring one tiny point?"
    },
    {
        "id": "sp-027",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which sport makes you look the funniest when you try it?"
    },
    {
        "id": "sp-028",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you eat right after telling yourself today is healthy?"
    },
    {
        "id": "sp-029",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you became a football coach for one day, what would you yell?"
    },
    {
        "id": "sp-030",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could add one silly rule to football, what would it be?"
    },
    {
        "id": "sp-031",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "In your country, how crazy do fans act when their team scores late?"
    },
    {
        "id": "sp-032",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "What new lazy sport should enter the next Olympic games right now?"
    },
    {
        "id": "sp-033",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "Why do gym people lift heavy weights and cry carrying food bags?"
    },
    {
        "id": "sp-034",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny excuse would you give after scoring on your own goal?"
    },
    {
        "id": "sp-035",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Choose fast: morning walk or late-night game on the sofa?"
    },
    {
        "id": "sp-036",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you pay for a gym you almost never visit?"
    },
    {
        "id": "sp-037",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: sporty clothes for running or for sleeping?"
    },
    {
        "id": "sp-038",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how tired are you after ten squats?"
    },
    {
        "id": "sp-039",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you carry a huge water bottle for a tiny ten-minute walk?"
    },
    {
        "id": "sp-040",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Have you ever hurt your back just reaching for the TV remote?"
    },
    {
        "id": "sp-041",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here likes watching sports more than playing them?"
    },
    {
        "id": "sp-042",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you wear loud bright socks when you go to exercise?"
    },
    {
        "id": "sp-043",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Which is harder: starting the workout or stopping after you start?"
    },
    {
        "id": "sp-044",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you talk more or sweat more when you go to the gym?"
    },
    {
        "id": "sp-045",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather lose at chess or lose at table tennis?"
    },
    {
        "id": "sp-046",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "How many seconds can you stand on one leg before falling?"
    },
    {
        "id": "sp-047",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Does walking inside a big shopping mall count as real exercise?"
    },
    {
        "id": "sp-048",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Who here always picks the easy side of the ping-pong table?"
    },
    {
        "id": "sp-049",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you stretch before running, or just hope nothing breaks?"
    },
    {
        "id": "sp-050",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "What song makes you run way faster at the gym right away?"
    },
    {
        "id": "sp-051",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you still keep old sports clothes from five years ago?"
    },
    {
        "id": "sp-052",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What funny thing do you do at the gym when nobody watches?"
    },
    {
        "id": "sp-053",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you act normal while your legs hurt on the stairs?"
    },
    {
        "id": "sp-054",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the shortest workout you felt super proud about this year?"
    },
    {
        "id": "sp-055",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "Who in your family acts like a crazy referee during friendly games?"
    },
    {
        "id": "sp-056",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, which sport do old men play most in the park?"
    },
    {
        "id": "sp-057",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What silly sports item did you buy and use only one time?"
    },
    {
        "id": "sp-058",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you spend the first ten minutes after finishing a hard run?"
    },
    {
        "id": "sp-059",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a strict angry coach or a funny lazy coach?"
    },
    {
        "id": "sp-060",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happened the last time a little kid beat you at a game?"
    },
    {
        "id": "sp-061",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which Olympic sport do you secretly think you could do from your sofa?"
    },
    {
        "id": "sp-062",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "How long does it take to find gym clothes and actually leave home?"
    },
    {
        "id": "sp-063",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, do people really exercise in gyms or mostly take photos?"
    },
    {
        "id": "sp-064",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "Why does playing one game with friends feel harder than running alone?"
    },
    {
        "id": "sp-065",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "Should walking up stairs with full food bags count as a real sport?"
    },
    {
        "id": "sp-066",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "How would you trick your lazy self into going for a morning run?"
    },
    {
        "id": "sp-067",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do we buy nice running shoes and get mad when they get dirty?"
    },
    {
        "id": "sp-068",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What simple exercise makes your body feel good?"
    },
    {
        "id": "sp-069",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you stay active on busy days?"
    },
    {
        "id": "sp-070",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What does being a good teammate mean to you?"
    },
    {
        "id": "sp-071",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you show respect when you lose a game?"
    },
    {
        "id": "sp-072",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is daily walking good for our health?"
    },
    {
        "id": "sp-073",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What sport taught you to keep trying every day?"
    },
    {
        "id": "sp-074",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "How can teams make every player feel welcome?"
    },
    {
        "id": "sp-075",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you feel after moving your body outside?"
    },
    {
        "id": "sp-076",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What helps you start exercising when you feel tired?"
    },
    {
        "id": "sp-077",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is rest important after hard training?"
    },
    {
        "id": "sp-078",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Who encouraged you to take care of your health?"
    },
    {
        "id": "sp-079",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a good coach calm and helpful?"
    },
    {
        "id": "sp-080",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "How can sports help shy people make friends?"
    },
    {
        "id": "sp-081",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What healthy habit do you want to keep forever?"
    },
    {
        "id": "sp-082",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Why should winners always be kind to other players?"
    },
    {
        "id": "sp-083",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What gentle exercise is good as people grow older?"
    },
    {
        "id": "sp-084",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What does losing a match calmly teach you about a person?"
    },
    {
        "id": "sp-085",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you keep a regular exercise habit during very busy weeks?"
    },
    {
        "id": "sp-086",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why does steady daily effort matter more than one hard workout?"
    },
    {
        "id": "sp-087",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has playing on a team helped you work better with others?"
    },
    {
        "id": "sp-088",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What advice would you give to someone starting exercise at age fifty?"
    },
    {
        "id": "sp-089",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you balance pushing yourself hard and listening to your body?"
    },
    {
        "id": "sp-090",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why is respecting the rules more important than winning at any cost?"
    },
    {
        "id": "sp-091",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What changed in your mind once you started caring for your health?"
    },
    {
        "id": "sp-092",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What does it mean to stay kind when a game feels unfair?"
    },
    {
        "id": "sp-093",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What helps you come back to training after taking a long break?"
    },
    {
        "id": "sp-094",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which values from sports do you still use in your daily life?"
    },
    {
        "id": "sp-095",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can parents help children enjoy moving without too much pressure?"
    },
    {
        "id": "sp-096",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "How does daily practice in sport build patience for hard times outside it?"
    },
    {
        "id": "sp-097",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What changes when you care more about staying healthy than beating other people?"
    },
    {
        "id": "sp-098",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Why can a kind teammate teach you more than the strongest player?"
    },
    {
        "id": "sp-099",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "How should our idea of taking care of our body change with age?"
    },
    {
        "id": "sp-100",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What does the way we treat a losing team say about our respect?"
    },
    {
        "id": "wy-001",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather fly like a bird or swim like a fish?"
    },
    {
        "id": "wy-002",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather only whisper or only shout for one day?"
    },
    {
        "id": "wy-003",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather always be one hour early or one hour late?"
    },
    {
        "id": "wy-004",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather lose your shoes at a party or lose your phone?"
    },
    {
        "id": "wy-005",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather eat pizza every day or eat ice cream every day?"
    },
    {
        "id": "wy-006",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather talk to dogs or talk to cats?"
    },
    {
        "id": "wy-007",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather wear winter clothes in summer or shorts in winter?"
    },
    {
        "id": "wy-008",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have ten pet dogs or ten pet cats?"
    },
    {
        "id": "wy-009",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather walk backwards everywhere or hop on one foot?"
    },
    {
        "id": "wy-010",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather eat cake for breakfast or soup for breakfast?"
    },
    {
        "id": "wy-011",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather sing every sentence or dance when you walk?"
    },
    {
        "id": "wy-012",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a talking dog or a talking chair?"
    },
    {
        "id": "wy-013",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather forget your own name or forget your best friend?"
    },
    {
        "id": "wy-014",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather sleep on the floor or sleep in a car?"
    },
    {
        "id": "wy-015",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather only drink hot water or only drink cold milk?"
    },
    {
        "id": "wy-016",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather wear one red shoe or two different socks?"
    },
    {
        "id": "wy-017",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have huge ears or have very long fingers?"
    },
    {
        "id": "wy-018",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather laugh at every sad movie or cry at jokes?"
    },
    {
        "id": "wy-019",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather call your boss mom or fall off your chair?"
    },
    {
        "id": "wy-020",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather never use a spoon or never use a fork?"
    },
    {
        "id": "wy-021",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather get stuck in an elevator or lose your wallet?"
    },
    {
        "id": "wy-022",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather wear wet socks all day or wear tight shoes?"
    },
    {
        "id": "wy-023",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather stop time for ten seconds or jump ten feet?"
    },
    {
        "id": "wy-024",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have no hair or have bright green hair forever?"
    },
    {
        "id": "wy-025",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather always say what you think or never speak again?"
    },
    {
        "id": "wy-026",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather eat a whole lemon or drink salty black coffee?"
    },
    {
        "id": "wy-027",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather live without music or live without funny videos?"
    },
    {
        "id": "wy-028",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather drop your cake on the floor or sit on it?"
    },
    {
        "id": "wy-029",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather only watch old movies or only watch baby shows?"
    },
    {
        "id": "wy-030",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather swap lives with your pet or your neighbor?"
    },
    {
        "id": "wy-031",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather everyone hear your thoughts or see your phone photos?"
    },
    {
        "id": "wy-032",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather never tell a joke or always tell bad jokes?"
    },
    {
        "id": "wy-033",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather pause real life or replay your funniest mistake?"
    },
    {
        "id": "wy-034",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather become famous for dancing badly or singing loudly?"
    },
    {
        "id": "wy-035",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live near the beach or near the mountains?"
    },
    {
        "id": "wy-036",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather sleep in late or wake up very early?"
    },
    {
        "id": "wy-037",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather drink hot tea or drink iced coffee?"
    },
    {
        "id": "wy-038",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live in a big city or a small town?"
    },
    {
        "id": "wy-039",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather read a good book or watch a movie?"
    },
    {
        "id": "wy-040",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have summer all year or winter all year?"
    },
    {
        "id": "wy-041",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather travel by train or travel by airplane?"
    },
    {
        "id": "wy-042",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather cook dinner at home or eat at a cafe?"
    },
    {
        "id": "wy-043",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have a big yard or a sunny balcony?"
    },
    {
        "id": "wy-044",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather walk in the rain or sit in the sun?"
    },
    {
        "id": "wy-045",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather own a quiet cat or a playful dog?"
    },
    {
        "id": "wy-046",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather take a warm bath or a quick cold shower?"
    },
    {
        "id": "wy-047",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather eat sweet snacks or eat salty snacks?"
    },
    {
        "id": "wy-048",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather stay home on Friday or go out with friends?"
    },
    {
        "id": "wy-049",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather listen to soft music or enjoy total silence?"
    },
    {
        "id": "wy-050",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather take a short nap or drink strong coffee?"
    },
    {
        "id": "wy-051",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather wear soft pajamas or wear clean new jeans?"
    },
    {
        "id": "wy-052",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather never wash dishes again or never clean the floor?"
    },
    {
        "id": "wy-053",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have free coffee forever or free movie tickets forever?"
    },
    {
        "id": "wy-054",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have no phone or no TV for a week?"
    },
    {
        "id": "wy-055",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather always find a good seat or always skip lines?"
    },
    {
        "id": "wy-056",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather work four long days or five short days?"
    },
    {
        "id": "wy-057",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a private pool or a home movie room?"
    },
    {
        "id": "wy-058",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather take photos of places or just enjoy the view?"
    },
    {
        "id": "wy-059",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather visit every country once or know one place well?"
    },
    {
        "id": "wy-060",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather never feel too hot or never feel too cold?"
    },
    {
        "id": "wy-061",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have great sleep every night or endless free time?"
    },
    {
        "id": "wy-062",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather get a quiet Sunday or an extra Friday night?"
    },
    {
        "id": "wy-063",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather live slowly in nature or fast in the city?"
    },
    {
        "id": "wy-064",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather forget old songs or never hear new songs again?"
    },
    {
        "id": "wy-065",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather have more mornings or have more quiet late nights?"
    },
    {
        "id": "wy-066",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather keep one cozy home or move every year?"
    },
    {
        "id": "wy-067",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather give up social media or give up online shopping?"
    },
    {
        "id": "wy-068",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be rich alone or be happy with close friends?"
    },
    {
        "id": "wy-069",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather know every language or play every music instrument?"
    },
    {
        "id": "wy-070",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather see the past or see the future once?"
    },
    {
        "id": "wy-071",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather always tell the truth or always stay polite?"
    },
    {
        "id": "wy-072",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather lose all your photos or lose all your books?"
    },
    {
        "id": "wy-073",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be very smart or be very kind to others?"
    },
    {
        "id": "wy-074",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather live forever or live one very happy life?"
    },
    {
        "id": "wy-075",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather never be sad or never feel bored again?"
    },
    {
        "id": "wy-076",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be famous worldwide or loved by your small town?"
    },
    {
        "id": "wy-077",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather help ten friends or help one thousand strangers?"
    },
    {
        "id": "wy-078",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather change one big mistake or get one free wish?"
    },
    {
        "id": "wy-079",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather know who loves you or know your future job?"
    },
    {
        "id": "wy-080",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather always forgive fast or always forget bad days fast?"
    },
    {
        "id": "wy-081",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have more time or have much more money?"
    },
    {
        "id": "wy-082",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather never tell a lie or always catch every lie?"
    },
    {
        "id": "wy-083",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather start school over or start your first job over?"
    },
    {
        "id": "wy-084",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather know every secret or be trusted by everyone?"
    },
    {
        "id": "wy-085",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather be respected by all or be understood by one?"
    },
    {
        "id": "wy-086",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather chase a big dream or enjoy a safe life?"
    },
    {
        "id": "wy-087",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather lose all old memories or make no new memories?"
    },
    {
        "id": "wy-088",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather fix one world problem or fix your own life?"
    },
    {
        "id": "wy-089",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather always know the answer or ask the best question?"
    },
    {
        "id": "wy-090",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather be brave every day or be calm every day?"
    },
    {
        "id": "wy-091",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather hear honest feedback or hear kind words from friends?"
    },
    {
        "id": "wy-092",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather give up pride or give up being right always?"
    },
    {
        "id": "wy-093",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have no fear or have no regrets at all?"
    },
    {
        "id": "wy-094",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather live by strict plans or follow your heart daily?"
    },
    {
        "id": "wy-095",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather be remembered for kindness or remembered for great work?"
    },
    {
        "id": "wy-096",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather keep your past self or meet your future self?"
    },
    {
        "id": "wy-097",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather know the exact truth or keep a happy hope?"
    },
    {
        "id": "wy-098",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather shape your own luck or trust what happens next?"
    },
    {
        "id": "wy-099",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather always choose safety or always choose a bold risk?"
    },
    {
        "id": "wy-100",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather give up control or give up your daily comfort?"
    },
    {
        "id": "wy-101",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have free food forever or free travel forever?"
    },
    {
        "id": "wy-102",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather dance every time you walk or sing when you talk?"
    },
    {
        "id": "wy-103",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather live in a tree house or live on a boat?"
    },
    {
        "id": "wy-104",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather eat only soup or only noodles for one week?"
    },
    {
        "id": "wy-105",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather wear winter coats in summer or shorts in winter?"
    },
    {
        "id": "wy-106",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather jump very high or run very fast?"
    },
    {
        "id": "wy-107",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather lose your house keys or lose your favorite jacket?"
    },
    {
        "id": "wy-108",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather never brush your teeth or never wash your hair?"
    },
    {
        "id": "wy-109",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather only whisper or only shout all day long?"
    },
    {
        "id": "wy-110",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a pet lion or a pet monkey?"
    },
    {
        "id": "wy-111",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather eat only sweet food or only salty food?"
    },
    {
        "id": "wy-112",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather wear two different shoes or a shirt backwards?"
    },
    {
        "id": "wy-113",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather live in a treehouse or live on a boat?"
    },
    {
        "id": "wy-114",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather always wear blue clothes or always wear red clothes?"
    },
    {
        "id": "wy-115",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather forget your own name or forget your phone password?"
    },
    {
        "id": "wy-116",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather never eat chocolate again or never eat cake again?"
    },
    {
        "id": "wy-117",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have two extra hands or two extra feet?"
    },
    {
        "id": "wy-118",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather win 1 million dollars or get a free house?"
    },
    {
        "id": "wy-119",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather only watch movies from 1990 or never watch movies?"
    },
    {
        "id": "wy-120",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a chef cook dinner or a driver everywhere?"
    },
    {
        "id": "wy-121",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather text with your feet or call with no sound?"
    },
    {
        "id": "wy-122",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather swap clothes with your boss or your best friend?"
    },
    {
        "id": "wy-123",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather eat soup with a fork or rice with a spoon?"
    },
    {
        "id": "wy-124",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have loud music follow you or bright lights always on?"
    },
    {
        "id": "wy-125",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather drop your phone in water or drop your lunch?"
    },
    {
        "id": "wy-126",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather live with ten dogs or live with ten cats?"
    },
    {
        "id": "wy-127",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather laugh at bad news or cry at funny jokes?"
    },
    {
        "id": "wy-128",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather take cold showers forever or wear wet socks forever?"
    },
    {
        "id": "wy-129",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have 1000 dollars now or 5000 dollars next year?"
    },
    {
        "id": "wy-130",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather forget your phone charger or forget your headphones all day?"
    },
    {
        "id": "wy-131",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather restart your phone every hour or lose WiFi daily?"
    },
    {
        "id": "wy-132",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather give up your weekend or give up your coffee?"
    },
    {
        "id": "wy-133",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather speak every language poorly or one language perfectly?"
    },
    {
        "id": "wy-134",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather stand in every meeting or sit on the floor?"
    },
    {
        "id": "wy-135",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather never sleep again or sleep 12 hours a day?"
    },
    {
        "id": "wy-136",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live by the beach or live in the mountains?"
    },
    {
        "id": "wy-137",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live where it rains often or shines all day?"
    },
    {
        "id": "wy-138",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather drink hot tea or drink cold juice every morning?"
    },
    {
        "id": "wy-139",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather read a good book or watch a funny show?"
    },
    {
        "id": "wy-140",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather wake up at five or sleep at three?"
    },
    {
        "id": "wy-141",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather wake up early or go to bed very late?"
    },
    {
        "id": "wy-142",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have rain every Sunday or sun every single day?"
    },
    {
        "id": "wy-143",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have a big bed or a very big kitchen?"
    },
    {
        "id": "wy-144",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather listen to music or listen to rain sounds?"
    },
    {
        "id": "wy-145",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather travel by train or travel by car with friends?"
    },
    {
        "id": "wy-146",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have breakfast for dinner or dinner for breakfast?"
    },
    {
        "id": "wy-147",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather wear soft pajamas all day or comfortable jeans everywhere?"
    },
    {
        "id": "wy-148",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have a quiet room or a big sunny garden?"
    },
    {
        "id": "wy-149",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather watch the sunrise or watch the sunset every day?"
    },
    {
        "id": "wy-150",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather take a long nap or go for a walk?"
    },
    {
        "id": "wy-151",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live in a tall tower or a cozy farm house?"
    },
    {
        "id": "wy-152",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather work from home forever or travel for your job?"
    },
    {
        "id": "wy-153",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have three-day weekends or shorter workdays every single week?"
    },
    {
        "id": "wy-154",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather delete all social media or give up video games?"
    },
    {
        "id": "wy-155",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather learn to play guitar or learn to paint well?"
    },
    {
        "id": "wy-156",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather always have perfect weather or always avoid heavy traffic?"
    },
    {
        "id": "wy-157",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather visit every country once or live abroad for years?"
    },
    {
        "id": "wy-158",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have no alarm clock or never feel tired again?"
    },
    {
        "id": "wy-159",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather only eat home food or only eat restaurant food?"
    },
    {
        "id": "wy-160",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a phone with no internet or no camera?"
    },
    {
        "id": "wy-161",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather spend Sunday cleaning house or shopping at crowded stores?"
    },
    {
        "id": "wy-162",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather forget your favorite song or forget your favorite movie?"
    },
    {
        "id": "wy-163",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather stop time for one hour or fly to work?"
    },
    {
        "id": "wy-164",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather live without internet or live without air conditioning?"
    },
    {
        "id": "wy-165",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather never wait in line or always get free seats?"
    },
    {
        "id": "wy-166",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather have a calm simple job or an exciting busy job?"
    },
    {
        "id": "wy-167",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather never wait in lines or always find good parking?"
    },
    {
        "id": "wy-168",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather read minds or know what happens tomorrow?"
    },
    {
        "id": "wy-169",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be very rich or have very good friends?"
    },
    {
        "id": "wy-170",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather always tell the truth or always keep every secret?"
    },
    {
        "id": "wy-171",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather visit the past or visit the future one time?"
    },
    {
        "id": "wy-172",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be famous online or stay happy and unknown?"
    },
    {
        "id": "wy-173",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather remember every good day or forget every bad day?"
    },
    {
        "id": "wy-174",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have more free time or have more money?"
    },
    {
        "id": "wy-175",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather never feel sad or never feel scared again?"
    },
    {
        "id": "wy-176",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather live for 200 years or stay young forever?"
    },
    {
        "id": "wy-177",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather help ten friends or help one hundred strangers?"
    },
    {
        "id": "wy-178",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be super smart or be super kind to everyone?"
    },
    {
        "id": "wy-179",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather lose your old photos or lose your old messages?"
    },
    {
        "id": "wy-180",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather know when people lie or never lie yourself?"
    },
    {
        "id": "wy-181",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather stop time once or go back one day?"
    },
    {
        "id": "wy-182",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have one best friend or ten good friends?"
    },
    {
        "id": "wy-183",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather never work again or do a job you love?"
    },
    {
        "id": "wy-184",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather take 1 million dollars or fix one big mistake?"
    },
    {
        "id": "wy-185",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather know your future job or know your future home?"
    },
    {
        "id": "wy-186",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather be loved by everyone or respected by everyone?"
    },
    {
        "id": "wy-187",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather move to a new country or stay near family?"
    },
    {
        "id": "wy-188",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather go back to school days or stop working now?"
    },
    {
        "id": "wy-189",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather never get sick again or always sleep very well?"
    },
    {
        "id": "wy-190",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather lose all your money or lose all your memories?"
    },
    {
        "id": "wy-191",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather always know what to say or always stay calm?"
    },
    {
        "id": "wy-192",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather change one world problem or change your own life?"
    },
    {
        "id": "wy-193",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather live honestly alone or live happily with white lies?"
    },
    {
        "id": "wy-194",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather save your phone or save your old paper letters?"
    },
    {
        "id": "wy-195",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather give up your phone or give up all travel?"
    },
    {
        "id": "wy-196",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather know how life ends or live with full surprise?"
    },
    {
        "id": "wy-197",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather forgive someone easily or forget the bad moment completely?"
    },
    {
        "id": "wy-198",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather trade ten years of life for 10 million dollars?"
    },
    {
        "id": "wy-199",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather be remembered for being rich or being truly helpful?"
    },
    {
        "id": "wy-200",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather restart life at age ten or age twenty today?"
    },
    {
        "id": "wy-201",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a talking dog or a cooking cat?"
    },
    {
        "id": "wy-202",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather forget your own birthday or forget your best friend's?"
    },
    {
        "id": "wy-203",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather dance at a wedding or sing at a party?"
    },
    {
        "id": "wy-204",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather laugh loudly in class or fall asleep at work?"
    },
    {
        "id": "wy-205",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather drop your cake or spill your drink at a party?"
    },
    {
        "id": "wy-206",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather ride a horse to school or an elephant to work?"
    },
    {
        "id": "wy-207",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather eat only pizza or only ice cream for a week?"
    },
    {
        "id": "wy-208",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather drop your birthday cake or spill juice on your shirt?"
    },
    {
        "id": "wy-209",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather be a funny monkey or a fast horse for a day?"
    },
    {
        "id": "wy-210",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather send a love text to your boss or your mom?"
    },
    {
        "id": "wy-211",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a pet lion or a pet bear?"
    },
    {
        "id": "wy-212",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather wear bright yellow socks or a giant green hat?"
    },
    {
        "id": "wy-213",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather lose your keys every day or lose your phone charger?"
    },
    {
        "id": "wy-214",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather tell a bad joke or hear a really loud laugh?"
    },
    {
        "id": "wy-215",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather always whisper or always talk very loudly?"
    },
    {
        "id": "wy-216",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a bird on your head or a fish in your bag?"
    },
    {
        "id": "wy-217",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather dance with your dad or sing with your grandma?"
    },
    {
        "id": "wy-218",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather text your crush by mistake or call your ex by mistake?"
    },
    {
        "id": "wy-219",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather show your old photos or read your old messages out loud?"
    },
    {
        "id": "wy-220",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather host a big birthday party or surprise your best friend?"
    },
    {
        "id": "wy-221",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather win every game night or make everyone laugh all evening?"
    },
    {
        "id": "wy-222",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have your mom read your texts or follow you on dates?"
    },
    {
        "id": "wy-223",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather act in a comedy movie or sing in a pop group?"
    },
    {
        "id": "wy-224",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather give a bad haircut or get a bad haircut?"
    },
    {
        "id": "wy-225",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather laugh during a serious meeting or trip during a first date?"
    },
    {
        "id": "wy-226",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a surprise party every year or one huge dream gift?"
    },
    {
        "id": "wy-227",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather play video games all night or watch funny movies all weekend?"
    },
    {
        "id": "wy-228",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather always arrive one hour early or thirty minutes late to parties?"
    },
    {
        "id": "wy-229",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather forget someone's name twice or wave at the wrong person?"
    },
    {
        "id": "wy-230",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather tell your family a funny lie or a silly true story?"
    },
    {
        "id": "wy-231",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather plan a wedding in one day or throw a party for strangers?"
    },
    {
        "id": "wy-232",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather trade lives with your best friend or your favorite movie star?"
    },
    {
        "id": "wy-233",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather have a friend who copies your clothes or steals your jokes?"
    },
    {
        "id": "wy-234",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather repeat your funniest mistake or your worst first date?"
    },
    {
        "id": "wy-235",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live in a big city or near the beach?"
    },
    {
        "id": "wy-236",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather enjoy sunny summer days or snowy winter nights?"
    },
    {
        "id": "wy-237",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather stay home with movies or go out with friends?"
    },
    {
        "id": "wy-238",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather drink hot tea in winter or cold juice in summer?"
    },
    {
        "id": "wy-239",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather take a long nap after lunch or go to bed early?"
    },
    {
        "id": "wy-240",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather listen to soft music or watch the rain outside?"
    },
    {
        "id": "wy-241",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have a big garden or a sunny balcony?"
    },
    {
        "id": "wy-242",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather own a quiet cat or a happy dog?"
    },
    {
        "id": "wy-243",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather get a handwritten card or a thoughtful gift?"
    },
    {
        "id": "wy-244",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live by a quiet lake or in a green forest?"
    },
    {
        "id": "wy-245",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live near the ocean or in the green mountains?"
    },
    {
        "id": "wy-246",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather eat picnic food outside or order takeout at home?"
    },
    {
        "id": "wy-247",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather read a good book or play an easy game?"
    },
    {
        "id": "wy-248",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather take a long walk or take a warm bath?"
    },
    {
        "id": "wy-249",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have cool rainy mornings or warm sunny afternoons?"
    },
    {
        "id": "wy-250",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather spend Sunday with family or alone in your room?"
    },
    {
        "id": "wy-251",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather travel by train or drive a car with music?"
    },
    {
        "id": "wy-252",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather live in a small wooden house or a modern city flat?"
    },
    {
        "id": "wy-253",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a picnic with friends or a quiet dinner date?"
    },
    {
        "id": "wy-254",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather listen to one favorite song forever or try new music daily?"
    },
    {
        "id": "wy-255",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather keep a tiny house clean or share a huge cozy home?"
    },
    {
        "id": "wy-256",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather enjoy autumn leaves every month or warm summer evenings all year?"
    },
    {
        "id": "wy-257",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather get flowers on a random day or gifts on your birthday?"
    },
    {
        "id": "wy-258",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather watch old classic movies or new shows with your partner?"
    },
    {
        "id": "wy-259",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather celebrate holidays with twenty family members or three close friends?"
    },
    {
        "id": "wy-260",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather wake up to soft rain or warm morning sun?"
    },
    {
        "id": "wy-261",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a slow Sunday breakfast or a late Friday movie night?"
    },
    {
        "id": "wy-262",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather own a dream kitchen or a huge comfortable living room?"
    },
    {
        "id": "wy-263",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather live somewhere with four clear seasons or gentle warm weather forever?"
    },
    {
        "id": "wy-264",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather spend every holiday in one cozy town or explore new cities?"
    },
    {
        "id": "wy-265",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather have a partner who cooks well or plans sweet weekend trips?"
    },
    {
        "id": "wy-266",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather keep a small circle of friends or know everyone in town?"
    },
    {
        "id": "wy-267",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather trade your busy phone for calm weekends or extra sleep daily?"
    },
    {
        "id": "wy-268",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have ten close friends or one million followers?"
    },
    {
        "id": "wy-269",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather live near your family or in a new country?"
    },
    {
        "id": "wy-270",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather always tell the truth or always stay kind?"
    },
    {
        "id": "wy-271",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be very brave or very patient every day?"
    },
    {
        "id": "wy-272",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather remember every happy day or forget every sad day?"
    },
    {
        "id": "wy-273",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have one true love or ten great friends?"
    },
    {
        "id": "wy-274",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather learn a new language or learn to play music?"
    },
    {
        "id": "wy-275",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather help your parents or help a close friend first?"
    },
    {
        "id": "wy-276",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be famous worldwide or happy in a quiet town?"
    },
    {
        "id": "wy-277",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather give a big gift or spend a whole day together?"
    },
    {
        "id": "wy-278",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather always feel calm or always feel excited about life?"
    },
    {
        "id": "wy-279",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather live in your hometown or start a new life?"
    },
    {
        "id": "wy-280",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather keep old family photos or make new travel memories?"
    },
    {
        "id": "wy-281",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be loved by many or deeply loved by one?"
    },
    {
        "id": "wy-282",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather say sorry first or wait for the other person?"
    },
    {
        "id": "wy-283",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather know your future or change one past day?"
    },
    {
        "id": "wy-284",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather marry your best friend or meet someone completely new?"
    },
    {
        "id": "wy-285",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather get your dream job or build a happy family first?"
    },
    {
        "id": "wy-286",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather forgive someone quickly or take time to trust them again?"
    },
    {
        "id": "wy-287",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather always know when friends lie or never notice small lies?"
    },
    {
        "id": "wy-288",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather keep a promise that hurts you or break it kindly?"
    },
    {
        "id": "wy-289",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather raise a family in the city or in the countryside?"
    },
    {
        "id": "wy-290",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather visit your childhood home or see your future dream house?"
    },
    {
        "id": "wy-291",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather be remembered for being funny or for being honest?"
    },
    {
        "id": "wy-292",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather live a short exciting life or a long peaceful life?"
    },
    {
        "id": "wy-293",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather spend your last birthday with family or with close friends?"
    },
    {
        "id": "wy-294",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather follow your heart in love or listen to your family?"
    },
    {
        "id": "wy-295",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a partner who shares your hobbies or teaches you more?"
    },
    {
        "id": "wy-296",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather give up your dream city for love or choose your dream?"
    },
    {
        "id": "wy-297",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather know the exact reason friendships end or simply move on?"
    },
    {
        "id": "wy-298",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather hear a painful truth from family or a kind soft lie?"
    },
    {
        "id": "wy-299",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather grant your parents' biggest wish or follow your own quiet path?"
    },
    {
        "id": "wy-300",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather save one memory forever or let every new day surprise you?"
    },
    {
        "id": "dr-001",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "You win one million dollars today: what stupid thing do you buy first?"
    },
    {
        "id": "dr-002",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Fast vote: indoor swimming pool or giant slide from bed to kitchen?"
    },
    {
        "id": "dr-003",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather fly in the sky or turn invisible for one day?"
    },
    {
        "id": "dr-004",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "If you are famous for one day, what do you do first?"
    },
    {
        "id": "dr-005",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "What crazy room would you build inside your giant dream house?"
    },
    {
        "id": "dr-006",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "This or that: private plane or private cook for every meal?"
    },
    {
        "id": "dr-007",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather talk to dogs and cats or speak every language?"
    },
    {
        "id": "dr-008",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "If you had a magic button, what boring house job disappears first?"
    },
    {
        "id": "dr-009",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "What wild food would fall from the sky in your dream world?"
    },
    {
        "id": "dr-010",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you buy a tiny castle or a giant boat on the sea?"
    },
    {
        "id": "dr-011",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how crazy would your rich birthday party be?"
    },
    {
        "id": "dr-012",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "If you could stop time for one hour, what silly thing happens?"
    },
    {
        "id": "dr-013",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather own a helicopter or a fast red sports car?"
    },
    {
        "id": "dr-014",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "What crazy color would you paint your giant dream house outside?"
    },
    {
        "id": "dr-015",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "If your bed had wheels and drove to work, would you buy it?"
    },
    {
        "id": "dr-016",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Pick one: live on the moon or under the sea?"
    },
    {
        "id": "dr-017",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is the first funny friend you invite to your private island?"
    },
    {
        "id": "dr-018",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you got huge money tonight, how fast would you tell your boss?"
    },
    {
        "id": "dr-019",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny future machine do you wish existed before next Monday?"
    },
    {
        "id": "dr-020",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "You get one wild party wish with zero rules: what happens that night?"
    },
    {
        "id": "dr-021",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could switch lives with a famous star for one day, who?"
    },
    {
        "id": "dr-022",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What secret room behind a bookcase would you hide in your dream house?"
    },
    {
        "id": "dr-023",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had a funny superpower once a week only, which one wins?"
    },
    {
        "id": "dr-024",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What silly shop would you open if money was never a problem?"
    },
    {
        "id": "dr-025",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you became president for 24 hours, what funny rule starts tomorrow?"
    },
    {
        "id": "dr-026",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What crazy thing would you put right inside your giant living room?"
    },
    {
        "id": "dr-027",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could read minds for ten minutes at dinner, whose table?"
    },
    {
        "id": "dr-028",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny song must play every time you walk into a party room?"
    },
    {
        "id": "dr-029",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you won a free trip for three friends, who gets left behind?"
    },
    {
        "id": "dr-030",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If everyone got rich for one week, what job would nobody want to do?"
    },
    {
        "id": "dr-031",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "You build a dream house for this room: what wild part comes first?"
    },
    {
        "id": "dr-032",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny future machine would save lazy people ten hours every week?"
    },
    {
        "id": "dr-033",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "You must spend one million dollars in two hours: what is your plan?"
    },
    {
        "id": "dr-034",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "What silly world record do you really think you could break tomorrow?"
    },
    {
        "id": "dr-035",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Choose fast: house by the beach or cabin on a mountain?"
    },
    {
        "id": "dr-036",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "If you never had to work again, what time would you wake up?"
    },
    {
        "id": "dr-037",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have a free cinema room or an ice cream room?"
    },
    {
        "id": "dr-038",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Which crazy animal would you bring home if your house was huge?"
    },
    {
        "id": "dr-039",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "If you could learn one skill while sleeping tonight, which one?"
    },
    {
        "id": "dr-040",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Room poll: travel the world first or build a dream home first?"
    },
    {
        "id": "dr-041",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather eat free pizza forever or drink free coffee forever?"
    },
    {
        "id": "dr-042",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the first country you fly to with a free golden ticket?"
    },
    {
        "id": "dr-043",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "If you had a robot helper at home, what is its first job?"
    },
    {
        "id": "dr-044",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live in a treehouse or on a cozy river boat?"
    },
    {
        "id": "dr-045",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how messy would your giant dream bedroom stay?"
    },
    {
        "id": "dr-046",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "If you could turn invisible just to nap, where do you sleep?"
    },
    {
        "id": "dr-047",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you tell your whole family if you won a huge cash prize?"
    },
    {
        "id": "dr-048",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What silly shape would your dream swimming pool have in the backyard?"
    },
    {
        "id": "dr-049",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "This or that: giant kitchen for cooking or giant sofa for movies?"
    },
    {
        "id": "dr-050",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "If your dream car could drive itself, what do you do inside?"
    },
    {
        "id": "dr-051",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have summer every day or cozy snow every week?"
    },
    {
        "id": "dr-052",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you had one extra hour every morning, how would you enjoy it?"
    },
    {
        "id": "dr-053",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What silly expensive thing would you buy every day if you were rich?"
    },
    {
        "id": "dr-054",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "Where in your house would you hide a small fridge full of snacks?"
    },
    {
        "id": "dr-055",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could eat lunch with any funny person in history, who comes?"
    },
    {
        "id": "dr-056",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What silly dream job did you want when you were seven years old?"
    },
    {
        "id": "dr-057",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what crazy thing do people buy first after getting rich?"
    },
    {
        "id": "dr-058",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you threw a free pajama party for 100 people, what food goes first?"
    },
    {
        "id": "dr-059",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What boring machine in your house needs a funny talking voice right now?"
    },
    {
        "id": "dr-060",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you moved to a sunny island tomorrow, what three random things come along?"
    },
    {
        "id": "dr-061",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple thing on a normal Tuesday still makes you feel super rich?"
    },
    {
        "id": "dr-062",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you owned a giant cinema, what silly rule is for loud eaters?"
    },
    {
        "id": "dr-063",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "If you had endless money but only one small room, what stays inside?"
    },
    {
        "id": "dr-064",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, what does the classic dream house look like to most people?"
    },
    {
        "id": "dr-065",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "Which future invention sounds super fun at first but makes us even lazier?"
    },
    {
        "id": "dr-066",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could freeze your favorite age forever, which age and why?"
    },
    {
        "id": "dr-067",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "Would being rich really make you happier, or just give you funnier problems?"
    },
    {
        "id": "dr-068",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one real goal for your next five years?"
    },
    {
        "id": "dr-069",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What does a good life mean to you today?"
    },
    {
        "id": "dr-070",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you want to help your family more?"
    },
    {
        "id": "dr-071",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What place do you hope to visit one day?"
    },
    {
        "id": "dr-072",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "Who inspires you to keep working on your goals?"
    },
    {
        "id": "dr-073",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What small step can you take toward your dream today?"
    },
    {
        "id": "dr-074",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of person do you hope to become?"
    },
    {
        "id": "dr-075",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What good change do you want to make at home?"
    },
    {
        "id": "dr-076",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What dream did you have when you were young?"
    },
    {
        "id": "dr-077",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a person feel truly successful in life?"
    },
    {
        "id": "dr-078",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you celebrate small steps toward a big goal?"
    },
    {
        "id": "dr-079",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What simple thing brings hope to your future?"
    },
    {
        "id": "dr-080",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you stay strong when a goal takes time?"
    },
    {
        "id": "dr-081",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What good thing do you want to build with others?"
    },
    {
        "id": "dr-082",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What skill do you hope to learn well as you grow older?"
    },
    {
        "id": "dr-083",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "Why is it never too late to start again?"
    },
    {
        "id": "dr-084",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "How has your idea of success changed since you were twenty?"
    },
    {
        "id": "dr-085",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What quiet way of helping your family matters the most to you?"
    },
    {
        "id": "dr-086",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which old dream did you let go of to find peace?"
    },
    {
        "id": "dr-087",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a five-year goal feel real instead of just a wish?"
    },
    {
        "id": "dr-088",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you want your kindness to help people after you are gone?"
    },
    {
        "id": "dr-089",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What fear sometimes stops you from working toward an important goal?"
    },
    {
        "id": "dr-090",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do some dreams matter more once we grow a little older?"
    },
    {
        "id": "dr-091",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you balance caring for your family and following personal goals?"
    },
    {
        "id": "dr-092",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small promise to yourself are you working hard to keep?"
    },
    {
        "id": "dr-093",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "Who believed in your dream before you believed in it yourself?"
    },
    {
        "id": "dr-094",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can helping your local community become part of your future?"
    },
    {
        "id": "dr-095",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What peaceful life do you picture for yourself ten years from now?"
    },
    {
        "id": "dr-096",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If success meant peace and kindness instead of money, how would your goals change?"
    },
    {
        "id": "dr-097",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What kind mark do you hope to leave on the people around you?"
    },
    {
        "id": "dr-098",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you know when to keep working for a dream or change it?"
    },
    {
        "id": "dr-099",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What hope do you have for the younger people in your family or town?"
    },
    {
        "id": "dr-100",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "When you look back in twenty years, what choices will make you feel proud?"
    },
    {
        "id": "cp-001",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is the bigger flirt, you or your partner?"
    },
    {
        "id": "cp-002",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Cute funny love lines: sweet or super silly?"
    },
    {
        "id": "cp-003",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you kiss your partner in front of friends?"
    },
    {
        "id": "cp-004",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Neck kiss or cheek kiss? Which is cuter?"
    },
    {
        "id": "cp-005",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like playful teasing with your partner?"
    },
    {
        "id": "cp-006",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Stealing your partner's hoodie: cute or annoying?"
    },
    {
        "id": "cp-007",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "First kiss on date one or wait longer?"
    },
    {
        "id": "cp-008",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who usually gets jealous faster in a couple?"
    },
    {
        "id": "cp-009",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Late-night flirty texts or sweet voice notes?"
    },
    {
        "id": "cp-010",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how flirty are you?"
    },
    {
        "id": "cp-011",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how jealous are you?"
    },
    {
        "id": "cp-012",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Biting lip or winking: which is more flirty?"
    },
    {
        "id": "cp-013",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Good morning kiss or surprise hug from behind?"
    },
    {
        "id": "cp-014",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you ever secretly check your partner's phone?"
    },
    {
        "id": "cp-015",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Dancing close together or wild party dancing?"
    },
    {
        "id": "cp-016",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Cute baby voice with your partner, yes or no?"
    },
    {
        "id": "cp-017",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Forehead kiss or hand kiss? Which is sweeter?"
    },
    {
        "id": "cp-018",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather get a surprise kiss in the rain or a sneaky wink in public?"
    },
    {
        "id": "cp-019",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest line someone used to flirt with you?"
    },
    {
        "id": "cp-020",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever sent a flirty text to the wrong person by mistake?"
    },
    {
        "id": "cp-021",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when a stranger stares at your boyfriend or girlfriend?"
    },
    {
        "id": "cp-022",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather be caught kissing by your boss or by your parents?"
    },
    {
        "id": "cp-023",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who should make the first move when you really like someone new?"
    },
    {
        "id": "cp-024",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What cute little thing makes you blush right away around a crush?"
    },
    {
        "id": "cp-025",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your partner wears a perfume you love, how close do you stay?"
    },
    {
        "id": "cp-026",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how good are you at keeping a secret crush?"
    },
    {
        "id": "cp-027",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather play truth or dare with your crush or dance alone?"
    },
    {
        "id": "cp-028",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the boldest way you ever showed someone you liked them?"
    },
    {
        "id": "cp-029",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you think playful jealousy is cute or annoying in a relationship?"
    },
    {
        "id": "cp-030",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had one night with zero rules for a fun date, what would you plan?"
    },
    {
        "id": "cp-031",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest excuse someone used just to sit closer to their crush?"
    },
    {
        "id": "cp-032",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "Why do shy people often turn out to be the most flirty once they trust you?"
    },
    {
        "id": "cp-033",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "If you and your partner played truth or dare tonight, what dare would you pick?"
    },
    {
        "id": "cp-034",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "What playful joke between couples keeps the spark alive even after many months?"
    },
    {
        "id": "cp-035",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Slow dancing at home or kissing under the stars?"
    },
    {
        "id": "cp-036",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Soft whisper in your ear or warm tight hug?"
    },
    {
        "id": "cp-037",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Warm hug on the sofa or long night talk?"
    },
    {
        "id": "cp-038",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Candlelight dinner or midnight snacks in pajamas?"
    },
    {
        "id": "cp-039",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like back rubs after a long day?"
    },
    {
        "id": "cp-040",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Holding hands under the table: cute or silly?"
    },
    {
        "id": "cp-041",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "What song puts you in a romantic mood?"
    },
    {
        "id": "cp-042",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Eyes or smile: what do you notice first?"
    },
    {
        "id": "cp-043",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you love hugs?"
    },
    {
        "id": "cp-044",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Cooking breakfast together or baking late-night cookies together?"
    },
    {
        "id": "cp-045",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like falling asleep on someone's shoulder?"
    },
    {
        "id": "cp-046",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Deep voice or soft laugh: which is more attractive?"
    },
    {
        "id": "cp-047",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "What smell makes you want to hug someone?"
    },
    {
        "id": "cp-048",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Long night drive or cozy hotel room weekend?"
    },
    {
        "id": "cp-049",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Messy hair in the morning: cute or funny?"
    },
    {
        "id": "cp-050",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like playful nicknames only you two know?"
    },
    {
        "id": "cp-051",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Kissing in the elevator or in the car?"
    },
    {
        "id": "cp-052",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a romantic beach night or a cozy cabin with no phones?"
    },
    {
        "id": "cp-053",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What small look or touch from a partner makes your heart beat faster?"
    },
    {
        "id": "cp-054",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do couples flirt in your country without making things too obvious?"
    },
    {
        "id": "cp-055",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is the sweetest late-night message you would love to wake up to?"
    },
    {
        "id": "cp-056",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What cute outfit on a partner makes you look twice every single time?"
    },
    {
        "id": "cp-057",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Holding hands while walking or arms around each other?"
    },
    {
        "id": "cp-058",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could steal your partner away for one secret weekend, where would you go?"
    },
    {
        "id": "cp-059",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do when you miss your partner late at night?"
    },
    {
        "id": "cp-060",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how easily do you blush when someone compliments you?"
    },
    {
        "id": "cp-061",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather get a long neck massage or a surprise dinner at midnight?"
    },
    {
        "id": "cp-062",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What little habit of someone you like do you find secretly very attractive?"
    },
    {
        "id": "cp-063",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "If you planned a romantic night in at home with zero interruptions, what would happen?"
    },
    {
        "id": "cp-064",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you keep attraction and romance feeling fresh after the first year together?"
    },
    {
        "id": "cp-065",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "What makes quiet eye contact with someone you like feel better than talking?"
    },
    {
        "id": "cp-066",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think teasing each other lightly helps couples feel more relaxed and close?"
    },
    {
        "id": "cp-067",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "What kind of romantic surprise feels more exciting than an expensive fancy gift?"
    },
    {
        "id": "cp-068",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Is chemistry or trust more important for love?"
    },
    {
        "id": "cp-069",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Should couples share their phone passwords or not?"
    },
    {
        "id": "cp-070",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you forgive a white lie from a partner?"
    },
    {
        "id": "cp-071",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you believe in crush at first sight?"
    },
    {
        "id": "cp-072",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how loyal are you?"
    },
    {
        "id": "cp-073",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how romantic is your type?"
    },
    {
        "id": "cp-074",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What is your biggest turn-off on a first date?"
    },
    {
        "id": "cp-075",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Can a guy and girl be just friends?"
    },
    {
        "id": "cp-076",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you date someone older or younger than you?"
    },
    {
        "id": "cp-077",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one sweet secret you love hearing?"
    },
    {
        "id": "cp-078",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Confidence or shyness: which attracts you more?"
    },
    {
        "id": "cp-079",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Should exes stay friends after a breakup?"
    },
    {
        "id": "cp-080",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Is texting someone else behind a partner's back cheating?"
    },
    {
        "id": "cp-081",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes someone instantly attractive to you?"
    },
    {
        "id": "cp-082",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you tell your partner about your past crushes?"
    },
    {
        "id": "cp-083",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you say what you want or wait for hints?"
    },
    {
        "id": "cp-084",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small thing on a date makes your heart beat fast?"
    },
    {
        "id": "cp-085",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can you tell if someone is flirting or just being friendly?"
    },
    {
        "id": "cp-086",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a partner who is super bold or sweetly shy with you?"
    },
    {
        "id": "cp-087",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Where is the line between playful flirting and being rude?"
    },
    {
        "id": "cp-088",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one romantic wish you have always been a little shy to say out loud?"
    },
    {
        "id": "cp-089",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think opposites have stronger chemistry, or do similar people match better?"
    },
    {
        "id": "cp-090",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small act of honesty makes you trust a partner even more closely?"
    },
    {
        "id": "cp-091",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you tell a close friend if you had a crush on them?"
    },
    {
        "id": "cp-092",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, is it common for girls to ask guys out first?"
    },
    {
        "id": "cp-093",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how open are you when talking about your feelings?"
    },
    {
        "id": "cp-094",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one crush or date story from your past that still makes you smile?"
    },
    {
        "id": "cp-095",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think a little mystery makes someone more interesting when dating?"
    },
    {
        "id": "cp-096",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a couple feel strongly attracted to each other even after many years?"
    },
    {
        "id": "cp-097",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could ask a partner one honest question, what is it?"
    },
    {
        "id": "cp-098",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do couples sometimes stop flirting with each other once they get too comfortable?"
    },
    {
        "id": "cp-099",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you balance giving a partner freedom while still showing you care deeply?"
    },
    {
        "id": "cp-100",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the biggest difference between a fun crush and real lasting love to you?"
    },
    {
        "id": "cp-101",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who says sorry first after a silly fight?"
    },
    {
        "id": "cp-102",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Matching couple outfits: cute or way too much?"
    },
    {
        "id": "cp-103",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who takes longer to get ready for a date?"
    },
    {
        "id": "cp-104",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Forehead kiss or nose kiss: which is sweeter?"
    },
    {
        "id": "cp-105",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you steal fries from your partner's plate?"
    },
    {
        "id": "cp-106",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how cheesy are your love notes?"
    },
    {
        "id": "cp-107",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Movie theater seat or park bench for flirting?"
    },
    {
        "id": "cp-108",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you sing a love song in public to make your crush smile?"
    },
    {
        "id": "cp-109",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like playful pillow fights or no way?"
    },
    {
        "id": "cp-110",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who steals all the blanket at night?"
    },
    {
        "id": "cp-111",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Texting back fast or waiting to look cool?"
    },
    {
        "id": "cp-112",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Funny meme or sweet selfie: which wins your heart?"
    },
    {
        "id": "cp-113",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you wear a silly hat just for your date?"
    },
    {
        "id": "cp-114",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Holding hands in public or sneaking a pinky hold?"
    },
    {
        "id": "cp-115",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at winking?"
    },
    {
        "id": "cp-116",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who falls asleep first on a video call?"
    },
    {
        "id": "cp-117",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Coffee date or ice cream walk for a first date?"
    },
    {
        "id": "cp-118",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest thing you ever did to impress a crush?"
    },
    {
        "id": "cp-119",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a surprise picnic or a crazy arcade date?"
    },
    {
        "id": "cp-120",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "How do you react when your partner gives you a cheeky compliment in public?"
    },
    {
        "id": "cp-121",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever laughed so hard on a date that you forgot to talk?"
    },
    {
        "id": "cp-122",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What cute nickname would you secretly hate being called in front of friends?"
    },
    {
        "id": "cp-123",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather win a couples dance battle or a cheesy trivia game?"
    },
    {
        "id": "cp-124",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the sneakiest way you ever got a crush's phone number?"
    },
    {
        "id": "cp-125",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your partner took a funny candid photo of you, would you post it?"
    },
    {
        "id": "cp-126",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how dramatic are you when you want extra attention?"
    },
    {
        "id": "cp-127",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, what is a funny superstition about love or dating?"
    },
    {
        "id": "cp-128",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What playful bet would you make with your partner on a weekend night?"
    },
    {
        "id": "cp-129",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever pretended to drop something just to talk to someone cute?"
    },
    {
        "id": "cp-130",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "What tiny funny mistake on a first date actually made you like someone more?"
    },
    {
        "id": "cp-131",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "If you and a partner cooked in a TV contest, who leads?"
    },
    {
        "id": "cp-132",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "Why do funny mistakes often bring couples closer together?"
    },
    {
        "id": "cp-133",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "If your friends secretly dared you to flirt with your partner like strangers, how would you start?"
    },
    {
        "id": "cp-134",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "What silly little surprise would make your partner laugh out loud?"
    },
    {
        "id": "cp-135",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Morning hugs or goodnight video calls?"
    },
    {
        "id": "cp-136",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Rainy day movie or sunny walk in the park?"
    },
    {
        "id": "cp-137",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like getting surprise flowers for no reason?"
    },
    {
        "id": "cp-138",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Handwritten letter or cute playlist made for you?"
    },
    {
        "id": "cp-139",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Holding arms or fingers locked together?"
    },
    {
        "id": "cp-140",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you love compliments?"
    },
    {
        "id": "cp-141",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Stargazing on a blanket or city lights on a rooftop?"
    },
    {
        "id": "cp-142",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like when someone plays with your hair?"
    },
    {
        "id": "cp-143",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Breakfast in bed or late-night dessert together?"
    },
    {
        "id": "cp-144",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Quiet coffee shop or sunset walk by the water?"
    },
    {
        "id": "cp-145",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Who makes the better cup of tea or coffee?"
    },
    {
        "id": "cp-146",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you save cute screenshots of sweet texts?"
    },
    {
        "id": "cp-147",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Dim warm lights or twinkling fairy lights at home?"
    },
    {
        "id": "cp-148",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Slow weekend sleep-in or early sunrise date together?"
    },
    {
        "id": "cp-149",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how fast do you smile at a sweet text?"
    },
    {
        "id": "cp-150",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Sharing one umbrella or running together in the rain?"
    },
    {
        "id": "cp-151",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like short sweet calls during a busy day?"
    },
    {
        "id": "cp-152",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a simple weekend date that always makes you feel super happy?"
    },
    {
        "id": "cp-153",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather watch a sunset silently together or talk all night under blankets?"
    },
    {
        "id": "cp-154",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What small souvenir from a date would you keep in your wallet forever?"
    },
    {
        "id": "cp-155",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you show someone you miss them without sending a long message?"
    },
    {
        "id": "cp-156",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What cozy cafe moment with a partner sounds like a dream to you?"
    },
    {
        "id": "cp-157",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how romantic do you feel when it rains outside?"
    },
    {
        "id": "cp-158",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what is the sweetest simple gift people give a partner?"
    },
    {
        "id": "cp-159",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What little daily habit from a partner instantly calms you down?"
    },
    {
        "id": "cp-160",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could repeat one calm afternoon with someone special, which one?"
    },
    {
        "id": "cp-161",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer surprising your partner with snacks or planning a whole cozy evening?"
    },
    {
        "id": "cp-162",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What song lyric always makes you think of someone you like?"
    },
    {
        "id": "cp-163",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "What makes a comfortable silence with the right person feel warmer than a busy room?"
    },
    {
        "id": "cp-164",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could design a slow, screen-free Sunday for two, what three moments would you keep?"
    },
    {
        "id": "cp-165",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "How does sharing a small daily routine turn ordinary mornings into something quietly romantic?"
    },
    {
        "id": "cp-166",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "What kind of gentle compliment sticks in your memory long after the conversation ends?"
    },
    {
        "id": "cp-167",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do simple unplanned evenings together often feel better than expensive fancy dates?"
    },
    {
        "id": "cp-168",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Words of love or warm hugs: which means more?"
    },
    {
        "id": "cp-169",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you fall in love fast or slowly?"
    },
    {
        "id": "cp-170",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how easy is it to win your heart?"
    },
    {
        "id": "cp-171",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you believe everyone has a soulmate?"
    },
    {
        "id": "cp-172",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Sweet partner or funny partner: which do you pick?"
    },
    {
        "id": "cp-173",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you move to a new city for true love?"
    },
    {
        "id": "cp-174",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Is remembering small dates really important to you?"
    },
    {
        "id": "cp-175",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like talking about your future together early?"
    },
    {
        "id": "cp-176",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how much do you value honesty?"
    },
    {
        "id": "cp-177",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Is a good listener more attractive than a smooth talker?"
    },
    {
        "id": "cp-178",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you hide your feelings when you feel shy?"
    },
    {
        "id": "cp-179",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you introduce a new partner to your family soon?"
    },
    {
        "id": "cp-180",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Small kind acts or big grand gestures: which wins?"
    },
    {
        "id": "cp-181",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Are you brave enough to say I love you first?"
    },
    {
        "id": "cp-182",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you forgive quickly when someone truly says sorry?"
    },
    {
        "id": "cp-183",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Is loyalty your number one green flag in dating?"
    },
    {
        "id": "cp-184",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the biggest green flag that makes you instantly trust someone new?"
    },
    {
        "id": "cp-185",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a partner who reads your mood or always asks directly?"
    },
    {
        "id": "cp-186",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one kind thing a past partner or crush did that you still respect?"
    },
    {
        "id": "cp-187",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you know the difference between liking the attention and liking the person?"
    },
    {
        "id": "cp-188",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, how long do couples usually wait before saying I love you?"
    },
    {
        "id": "cp-189",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one small fear people sometimes hide when starting a new relationship?"
    },
    {
        "id": "cp-190",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how patient are you when a partner needs time to open up?"
    },
    {
        "id": "cp-191",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think saying thank you for small favors keeps love stronger over time?"
    },
    {
        "id": "cp-192",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What dream trip or goal would you love to chase side by side with a partner?"
    },
    {
        "id": "cp-193",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does it feel when someone remembers a tiny detail you mentioned weeks ago?"
    },
    {
        "id": "cp-194",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you stay friends with someone before dating, or do you prefer jumping right in?"
    },
    {
        "id": "cp-195",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one promise you think every loving couple should always try to keep?"
    },
    {
        "id": "cp-196",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "What shows more love: happy cheers or quiet help on bad days?"
    },
    {
        "id": "cp-197",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "How do couples stay interested in each other after many years?"
    },
    {
        "id": "cp-198",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "What does emotional safety look like in the quiet, unglamorous moments of a relationship?"
    },
    {
        "id": "cp-199",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could give your younger self one honest piece of dating advice, what would you say?"
    },
    {
        "id": "cp-200",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "Why does choosing someone kindly on ordinary days matter more than big romantic speeches?"
    },
    {
        "id": "cp-201",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Swipe left or swipe right: what photo gets your click first?"
    },
    {
        "id": "cp-202",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who eats more fries from the other plate, you or your partner?"
    },
    {
        "id": "cp-203",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Cute meme or flirty voice note: which makes you smile faster?"
    },
    {
        "id": "cp-204",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Double date with friends or solo date night: which is more fun?"
    },
    {
        "id": "cp-205",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who takes longer to get ready before a date night?"
    },
    {
        "id": "cp-206",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you copy your partner's funny catchphrases without noticing?"
    },
    {
        "id": "cp-207",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at playful winking?"
    },
    {
        "id": "cp-208",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Matching pajamas or matching couple hoodies: yes or no?"
    },
    {
        "id": "cp-209",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who sings louder and worse during a couple road trip?"
    },
    {
        "id": "cp-210",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you let your dog pick your next date?"
    },
    {
        "id": "cp-211",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who says sorry first after a silly little argument?"
    },
    {
        "id": "cp-212",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Text back right away or wait ten minutes to be cheeky?"
    },
    {
        "id": "cp-213",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you ever make funny faces when your partner takes a selfie?"
    },
    {
        "id": "cp-214",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how competitive are you on a game night date?"
    },
    {
        "id": "cp-215",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest bio line you saw on a dating app?"
    },
    {
        "id": "cp-216",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Stealing the blanket at night: guilty or innocent?"
    },
    {
        "id": "cp-217",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who laughs harder when you two tell inside jokes?"
    },
    {
        "id": "cp-218",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have your partner's cat glare at you all night or steal your seat?"
    },
    {
        "id": "cp-219",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What mixed signal from a crush confused you the most and made you laugh later?"
    },
    {
        "id": "cp-220",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever pretended to love a movie just to stay close to someone you liked?"
    },
    {
        "id": "cp-221",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your friends secretly rated your flirting skills, what score from 1 to 10 would you get?"
    },
    {
        "id": "cp-222",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What cheeky dare would you give your partner during a boring dinner party?"
    },
    {
        "id": "cp-223",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the silliest argument a couple can have over choosing where to eat?"
    },
    {
        "id": "cp-224",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather post a silly couple blooper video or a super cheesy love note online?"
    },
    {
        "id": "cp-225",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "How did your partner's friends first react when they heard stories about you?"
    },
    {
        "id": "cp-226",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever sent a dramatic voice note over something tiny just to get a cute reaction?"
    },
    {
        "id": "cp-227",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you and your partner got lost on a road trip, who would blame the map first?"
    },
    {
        "id": "cp-228",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, what funny teasing do friends do when someone gets a new partner?"
    },
    {
        "id": "cp-229",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a harmless habit you tease your partner about every single week?"
    },
    {
        "id": "cp-230",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny warning would you tell someone before dating you?"
    },
    {
        "id": "cp-231",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "What small disaster on a double date actually makes the night way more memorable?"
    },
    {
        "id": "cp-232",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "Why does teasing someone about their tiny flaws sometimes feel like the sweetest kind of flirting?"
    },
    {
        "id": "cp-233",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "If you swapped phones with a partner, what would make them laugh?"
    },
    {
        "id": "cp-234",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest gap between your calm first impression and your real goofy side in love?"
    },
    {
        "id": "cp-235",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Morning coffee together in silence or chatting in bed right away?"
    },
    {
        "id": "cp-236",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like getting random compliments about your smile or your brain?"
    },
    {
        "id": "cp-237",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Short sweet hug or long makeup hug after a small fight?"
    },
    {
        "id": "cp-238",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite romantic movie to watch with someone special?"
    },
    {
        "id": "cp-239",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Window seat or driver seat on a sunny road trip with your partner?"
    },
    {
        "id": "cp-240",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you save old sweet voice notes to replay when you miss them?"
    },
    {
        "id": "cp-241",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you love sharing playlists with a partner?"
    },
    {
        "id": "cp-242",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Who makes the better morning pancakes in your dream couple routine?"
    },
    {
        "id": "cp-243",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Cute pet name like honey or just using their real name softly?"
    },
    {
        "id": "cp-244",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like when a partner brushes your hair gently?"
    },
    {
        "id": "cp-245",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Walking slowly with ice cream or sitting on a bench watching the sunset?"
    },
    {
        "id": "cp-246",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "What is one sweet morning text that instantly makes your day better?"
    },
    {
        "id": "cp-247",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Handwritten love note in a bag or a surprise voice note?"
    },
    {
        "id": "cp-248",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how picky are you about who picks the car music?"
    },
    {
        "id": "cp-249",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like showing off your partner softly when you meet friends?"
    },
    {
        "id": "cp-250",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Rainy Sunday naps together or baking cookies together?"
    },
    {
        "id": "cp-251",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "What small compliment from your partner do you still remember?"
    },
    {
        "id": "cp-252",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather laugh every morning or get tight hugs every night?"
    },
    {
        "id": "cp-253",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What romantic song lyric makes you think of a sweet moment with someone?"
    },
    {
        "id": "cp-254",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you feel when a pet gets jealous and squeezes right between you and your partner?"
    },
    {
        "id": "cp-255",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one easy weekend couple goal you would love to try this month?"
    },
    {
        "id": "cp-256",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What makes a simple makeup hug after a tiny misunderstanding feel so good?"
    },
    {
        "id": "cp-257",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what is a sweet sign that a couple is getting really serious?"
    },
    {
        "id": "cp-258",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you remember the exact first impression you had when you met someone you really liked?"
    },
    {
        "id": "cp-259",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather get a small funny gift or big red roses?"
    },
    {
        "id": "cp-260",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What quiet detail in a morning routine makes living or traveling with a partner feel cozy?"
    },
    {
        "id": "cp-261",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you give a shy partner a compliment that actually makes them smile instead of freeze?"
    },
    {
        "id": "cp-262",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What road trip snack and song mix would make your dream drive with your partner perfect?"
    },
    {
        "id": "cp-263",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "What quiet moment during a normal weekday makes you suddenly feel grateful for your partner?"
    },
    {
        "id": "cp-264",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "What do you want to remember after your first great date?"
    },
    {
        "id": "cp-265",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "How does hearing your partner's tired voice at the end of a long day change your mood?"
    },
    {
        "id": "cp-266",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do small habits like saving the last bite feel so sweet?"
    },
    {
        "id": "cp-267",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "What kind of movie couple feels realistic and cute to you instead of overly dramatic?"
    },
    {
        "id": "cp-268",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Is honesty or playful humor more important in a happy couple?"
    },
    {
        "id": "cp-269",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like sharing your small secrets with a partner?"
    },
    {
        "id": "cp-270",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how easily do you forgive after a cute fight?"
    },
    {
        "id": "cp-271",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Are dating apps good for finding real love, yes or no?"
    },
    {
        "id": "cp-272",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What matters more to you: meeting their friends or meeting their family first?"
    },
    {
        "id": "cp-273",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you move to a new city for the right partner?"
    },
    {
        "id": "cp-274",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Kind words or helpful actions: which shows love better to you?"
    },
    {
        "id": "cp-275",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like it when a partner gives you gentle feedback?"
    },
    {
        "id": "cp-276",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is matching music taste in a couple?"
    },
    {
        "id": "cp-277",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Is it okay to go to bed after a small fight, or fix it first?"
    },
    {
        "id": "cp-278",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What is your biggest green flag on a dating app profile?"
    },
    {
        "id": "cp-279",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you believe people change a little for the better when they fall in love?"
    },
    {
        "id": "cp-280",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one dream trip you want to take with your future partner?"
    },
    {
        "id": "cp-281",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Should a partner always tell you if their friends tease you?"
    },
    {
        "id": "cp-282",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What sweet promise do you want in your next relationship?"
    },
    {
        "id": "cp-283",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have lots of passion or lots of peace in love?"
    },
    {
        "id": "cp-284",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, how important is it that your best friends approve of your partner?"
    },
    {
        "id": "cp-285",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one cute misunderstanding from a past relationship that taught you how to communicate better?"
    },
    {
        "id": "cp-286",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you tell the difference between cute playful teasing and a comment that actually hurts?"
    },
    {
        "id": "cp-287",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What secret hope about your future home together makes you excited to build a life with someone?"
    },
    {
        "id": "cp-288",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Partner who remembers every date or always listens on hard days?"
    },
    {
        "id": "cp-289",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do mixed signals sometimes feel exciting at first even when they are tiring later?"
    },
    {
        "id": "cp-290",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how comfortable are you showing your goofy, unpolished side to someone new?"
    },
    {
        "id": "cp-291",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind word from a partner means the most to you?"
    },
    {
        "id": "cp-292",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What shared couple goal sounds small to other people but means a lot to you?"
    },
    {
        "id": "cp-293",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Have you ever completely misjudged someone from a first impression and fallen for them later?"
    },
    {
        "id": "cp-294",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does a good makeup hug change the energy between two people after a stubborn disagreement?"
    },
    {
        "id": "cp-295",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small secret from your childhood would you trust only a really close partner to hear?"
    },
    {
        "id": "cp-296",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a couple feel like a real team around strangers?"
    },
    {
        "id": "cp-297",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "Why is it sometimes harder to take a nice word than give one?"
    },
    {
        "id": "cp-298",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you keep fighting fair and staying affectionate when both of you are tired and stubborn?"
    },
    {
        "id": "cp-299",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one unrealistic idea from romantic movies that you happily threw away in real life?"
    },
    {
        "id": "cp-300",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "In ten years, what small habit with your partner should stay?"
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
