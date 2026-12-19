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
        "text": "Do you like dogs or cats more? Why?"
    },
    {
        "id": "wu-002",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Coffee, tea, or hot chocolate today?"
    },
    {
        "id": "wu-003",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite snack to eat at night?"
    },
    {
        "id": "wu-004",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite funny animal?"
    },
    {
        "id": "wu-005",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a talking cat or a talking dog?"
    },
    {
        "id": "wu-006",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather jump super high or run super fast?"
    },
    {
        "id": "wu-007",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you sing in the shower? Why or why not?"
    },
    {
        "id": "wu-008",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you talk to pets when you see them?"
    },
    {
        "id": "wu-009",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What is one funny word in your language?"
    },
    {
        "id": "wu-010",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What cartoon did you love as a kid?"
    },
    {
        "id": "wu-011",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What superpower do you want for one day?"
    },
    {
        "id": "wu-012",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "If you found 50 dollars, what snack would you buy?"
    },
    {
        "id": "wu-013",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when your phone hits 1 percent?"
    },
    {
        "id": "wu-014",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens when you forget someone's name?"
    },
    {
        "id": "wu-015",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at cooking?"
    },
    {
        "id": "wu-016",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how funny are you today?"
    },
    {
        "id": "wu-017",
        "category": "warmup",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you eat breakfast fast or slow every morning?"
    },
    {
        "id": "wu-018",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a pet monkey or a talking parrot at home?"
    },
    {
        "id": "wu-019",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather wear bright orange shoes or a giant hat every day?"
    },
    {
        "id": "wu-020",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What silly habit do you have when nobody is watching you?"
    },
    {
        "id": "wu-021",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is one popular snack from your country everyone should try once?"
    },
    {
        "id": "wu-022",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "If a funny movie was made about your week, what happens in it?"
    },
    {
        "id": "wu-023",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you usually do when you wave at the wrong person?"
    },
    {
        "id": "wu-024",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you walk into a room and forget why?"
    },
    {
        "id": "wu-025",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how lucky are you in small everyday games?"
    },
    {
        "id": "wu-026",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how good is your dancing in the kitchen?"
    },
    {
        "id": "wu-027",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you prefer texting with short words or sending long voice notes?"
    },
    {
        "id": "wu-028",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "What toy or silly game made your friends laugh when you were young?"
    },
    {
        "id": "wu-029",
        "category": "warmup",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you think animals can understand what humans say? Why or why not?"
    },
    {
        "id": "wu-030",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could invite three famous people to a fun dinner party, who comes?"
    },
    {
        "id": "wu-031",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest trend from your country that confuses visitors from other places?"
    },
    {
        "id": "wu-032",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had to teach a class about one fun hobby, what would it be?"
    },
    {
        "id": "wu-033",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "What small everyday problem always makes you laugh even when it is a little annoying?"
    },
    {
        "id": "wu-034",
        "category": "warmup",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather wake up knowing every language or knowing how to play every instrument?"
    },
    {
        "id": "wu-035",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Morning sun or quiet night sky? Which do you like?"
    },
    {
        "id": "wu-036",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like the beach or the mountains more?"
    },
    {
        "id": "wu-037",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite time of the day?"
    },
    {
        "id": "wu-038",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite color to wear at home?"
    },
    {
        "id": "wu-039",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the first thing you do every morning?"
    },
    {
        "id": "wu-040",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you relax after a long day?"
    },
    {
        "id": "wu-041",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you open your curtains right after you wake up?"
    },
    {
        "id": "wu-042",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like rainy days? Why or why not?"
    },
    {
        "id": "wu-043",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like quiet cafes or busy parks more?"
    },
    {
        "id": "wu-044",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a nice smell in your country?"
    },
    {
        "id": "wu-045",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What weather do you enjoy most on Sundays?"
    },
    {
        "id": "wu-046",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Window seat or middle seat on a bus or plane?"
    },
    {
        "id": "wu-047",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What game did you enjoy quietly as a child?"
    },
    {
        "id": "wu-048",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "Where do you want to sleep on your next holiday?"
    },
    {
        "id": "wu-049",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how calm is your room today?"
    },
    {
        "id": "wu-050",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you love weekends?"
    },
    {
        "id": "wu-051",
        "category": "warmup",
        "mood": "chill",
        "level": "beginner",
        "text": "What music do you play while cleaning your room?"
    },
    {
        "id": "wu-052",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is your favorite meal to cook when you want something warm and easy?"
    },
    {
        "id": "wu-053",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you usually do during your free hour after dinner?"
    },
    {
        "id": "wu-054",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather live near a quiet lake or in a green forest?"
    },
    {
        "id": "wu-055",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you enjoy taking long walks without looking at your phone? Why?"
    },
    {
        "id": "wu-056",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do people in your city usually relax on a sunny weekend?"
    },
    {
        "id": "wu-057",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple sound makes you feel peaceful when you hear it outside?"
    },
    {
        "id": "wu-058",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could have a slow free day tomorrow, how would you spend it?"
    },
    {
        "id": "wu-059",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do when you wake up early on a day off?"
    },
    {
        "id": "wu-060",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how much do you enjoy staying home on Friday night?"
    },
    {
        "id": "wu-061",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "What childhood smell or food still makes you feel calm right away?"
    },
    {
        "id": "wu-062",
        "category": "warmup",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer hot summer evenings or cool autumn mornings? Why?"
    },
    {
        "id": "wu-063",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "What small part of your daily life brings you the most peace right now?"
    },
    {
        "id": "wu-064",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you help your mind slow down after a busy week of work or study?"
    },
    {
        "id": "wu-065",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could build a cozy reading corner anywhere, what would you put inside it?"
    },
    {
        "id": "wu-066",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "What quiet place in your hometown do you like showing to friends who visit?"
    },
    {
        "id": "wu-067",
        "category": "warmup",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather have one extra hour to sleep or one extra hour outside each day?"
    },
    {
        "id": "wu-068",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Who makes you smile the most in your life?"
    },
    {
        "id": "wu-069",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one kind thing someone did for you?"
    },
    {
        "id": "wu-070",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Are you a better listener or a better talker?"
    },
    {
        "id": "wu-071",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you make new friends fast or slowly? Why?"
    },
    {
        "id": "wu-072",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is your favorite family day of the year?"
    },
    {
        "id": "wu-073",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is a nice way to greet people in your country?"
    },
    {
        "id": "wu-074",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What teacher helped you a lot in school?"
    },
    {
        "id": "wu-075",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Who was your best friend when you were ten?"
    },
    {
        "id": "wu-076",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one small dream you have for this year?"
    },
    {
        "id": "wu-077",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather give a gift or get a gift?"
    },
    {
        "id": "wu-078",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you call your family every week? Why or why not?"
    },
    {
        "id": "wu-079",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes you feel at home in a new room?"
    },
    {
        "id": "wu-080",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how kind are you to strangers?"
    },
    {
        "id": "wu-081",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how easy is saying sorry?"
    },
    {
        "id": "wu-082",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What do you say when a friend feels sad?"
    },
    {
        "id": "wu-083",
        "category": "warmup",
        "mood": "deep",
        "level": "beginner",
        "text": "What good habit are you proud of right now?"
    },
    {
        "id": "wu-084",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one quality you really like in a close friend?"
    },
    {
        "id": "wu-085",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind lesson did your parents or grandparents teach you as a child?"
    },
    {
        "id": "wu-086",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is something nice about your hometown that people always remember?"
    },
    {
        "id": "wu-087",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather be remembered for being very kind or very smart?"
    },
    {
        "id": "wu-088",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think it is easy to meet kind strangers online? Why?"
    },
    {
        "id": "wu-089",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small goal would make you feel proud six months from now?"
    },
    {
        "id": "wu-090",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you usually cheer yourself up after making a silly mistake?"
    },
    {
        "id": "wu-091",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one thing from your week that you feel thankful for?"
    },
    {
        "id": "wu-092",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how open are you when meeting new people?"
    },
    {
        "id": "wu-093",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you prefer one close friend or a big friend group?"
    },
    {
        "id": "wu-094",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happy memory from last year still warms your heart today?"
    },
    {
        "id": "wu-095",
        "category": "warmup",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do you enjoy practicing English with people from other countries?"
    },
    {
        "id": "wu-096",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What small habit could you start tomorrow that would make your everyday life happier?"
    },
    {
        "id": "wu-097",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "How has learning another language changed the way you talk with new people?"
    },
    {
        "id": "wu-098",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could send one short note to yourself five years ago, what would it say?"
    },
    {
        "id": "wu-099",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a simple conversation with a stranger turn into a really warm memory?"
    },
    {
        "id": "wu-100",
        "category": "warmup",
        "mood": "deep",
        "level": "advanced",
        "text": "Who in your life always listens carefully and makes you feel completely welcome?"
    },
    {
        "id": "ct-001",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Window seat or aisle seat on an airplane? Why?"
    },
    {
        "id": "ct-002",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Big busy city or small beach town for holiday?"
    },
    {
        "id": "ct-003",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite street food from your country?"
    },
    {
        "id": "ct-004",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite holiday in the whole year?"
    },
    {
        "id": "ct-005",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather ride a train or sail on a boat?"
    },
    {
        "id": "ct-006",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather travel by fast train or big ship?"
    },
    {
        "id": "ct-007",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like trying spicy food when you travel?"
    },
    {
        "id": "ct-008",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you buy magnets when you visit new cities?"
    },
    {
        "id": "ct-009",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What fun dance is popular in your country?"
    },
    {
        "id": "ct-010",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What was your best school trip as a child?"
    },
    {
        "id": "ct-011",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "If you could fly anywhere tomorrow, where do you go?"
    },
    {
        "id": "ct-012",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "If you won a free hotel week, which city wins?"
    },
    {
        "id": "ct-013",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when you miss your bus abroad?"
    },
    {
        "id": "ct-014",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens when you pack too many shoes for travel?"
    },
    {
        "id": "ct-015",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good is your map reading?"
    },
    {
        "id": "ct-016",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how heavy is your travel bag?"
    },
    {
        "id": "ct-017",
        "category": "culture",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you buy small fridge magnets when you visit new places?"
    },
    {
        "id": "ct-018",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather sleep in an ice hotel or in a tree house?"
    },
    {
        "id": "ct-019",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather visit Tokyo for food or Paris for sweet bread?"
    },
    {
        "id": "ct-020",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What fun festival in your country has music, lights, or great street food?"
    },
    {
        "id": "ct-021",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is one funny thing you always forget to pack in your suitcase?"
    },
    {
        "id": "ct-022",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you order food and something totally different arrives?"
    },
    {
        "id": "ct-023",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you usually eat first when you arrive in a new city?"
    },
    {
        "id": "ct-024",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you enjoy going to big busy markets when you visit another country?"
    },
    {
        "id": "ct-025",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how good are you at using hands to order food?"
    },
    {
        "id": "ct-026",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What fun family holiday game did you play every year as a kid?"
    },
    {
        "id": "ct-027",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you opened a small food truck abroad, what dish would you sell?"
    },
    {
        "id": "ct-028",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you prefer planning every travel hour or walking around with no plan?"
    },
    {
        "id": "ct-029",
        "category": "culture",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is your favorite sweet drink or dessert from another part of the world?"
    },
    {
        "id": "ct-030",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny rule in your country always surprises tourists when they see it first?"
    },
    {
        "id": "ct-031",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could spend one weekend celebrating a festival from any country, which one?"
    },
    {
        "id": "ct-032",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest mix-up that can happen when talking with a shopkeeper abroad?"
    },
    {
        "id": "ct-033",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather try new street snacks in Asia or visit ten castles in Europe?"
    },
    {
        "id": "ct-034",
        "category": "culture",
        "mood": "fun",
        "level": "advanced",
        "text": "What small gift from your country makes foreign friends smile the most when they open it?"
    },
    {
        "id": "ct-035",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Camping in a tent or staying in a hotel?"
    },
    {
        "id": "ct-036",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Summer trip to the sea or winter snow trip?"
    },
    {
        "id": "ct-037",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite city in your own country?"
    },
    {
        "id": "ct-038",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite drink to try in cafes?"
    },
    {
        "id": "ct-039",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you normally get to work or school?"
    },
    {
        "id": "ct-040",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you take shoes off inside your house? Why?"
    },
    {
        "id": "ct-041",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like slow train rides through green hills?"
    },
    {
        "id": "ct-042",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What is one famous place near your home city?"
    },
    {
        "id": "ct-043",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What time do shops usually close in your town?"
    },
    {
        "id": "ct-044",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Where did your family go on summer holidays before?"
    },
    {
        "id": "ct-045",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Which sunny island do you want to see someday?"
    },
    {
        "id": "ct-046",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather see the ocean or snowy mountains?"
    },
    {
        "id": "ct-047",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What do you do during a long airport wait?"
    },
    {
        "id": "ct-048",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you enjoy long car rides?"
    },
    {
        "id": "ct-049",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how easy is bus travel in your city?"
    },
    {
        "id": "ct-050",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "What song do you listen to on a bus trip?"
    },
    {
        "id": "ct-051",
        "category": "culture",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like visiting museums or walking in parks more?"
    },
    {
        "id": "ct-052",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a normal breakfast for most people where you live right now?"
    },
    {
        "id": "ct-053",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather spend one month on a small island or in a mountain village?"
    },
    {
        "id": "ct-054",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is your favorite quiet place in your country to watch the sunset?"
    },
    {
        "id": "ct-055",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer traveling with your family or taking a trip by yourself? Why?"
    },
    {
        "id": "ct-056",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple thing makes a hotel room feel comfortable after a long flight?"
    },
    {
        "id": "ct-057",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could live by the sea in any country, which place would you choose?"
    },
    {
        "id": "ct-058",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What calm park or street from your childhood trips do you still remember clearly?"
    },
    {
        "id": "ct-059",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you usually do on your very first slow morning in a new city?"
    },
    {
        "id": "ct-060",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how relaxed do you feel when you are near water?"
    },
    {
        "id": "ct-061",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do people in your country stay cool on very hot summer afternoons?"
    },
    {
        "id": "ct-062",
        "category": "culture",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happens when rain suddenly changes your outdoor plans during a holiday?"
    },
    {
        "id": "ct-063",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "When you visit a new city, do you prefer famous sights or quiet local streets?"
    },
    {
        "id": "ct-064",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "What kind of weather and landscape makes a country feel peaceful to you right away?"
    },
    {
        "id": "ct-065",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could take one slow month to drive across one country, where would you go?"
    },
    {
        "id": "ct-066",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "What daily tea, coffee, or meal custom in your home country brings people close together?"
    },
    {
        "id": "ct-067",
        "category": "culture",
        "mood": "chill",
        "level": "advanced",
        "text": "What little detail from another country's daily life would you love to bring home?"
    },
    {
        "id": "ct-068",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What do you love most about your home country?"
    },
    {
        "id": "ct-069",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What polite word do people use often in your country?"
    },
    {
        "id": "ct-070",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like welcoming guests to your house? Why?"
    },
    {
        "id": "ct-071",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you miss your home food when you travel?"
    },
    {
        "id": "ct-072",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "Home trip with family or solo trip abroad?"
    },
    {
        "id": "ct-073",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What family holiday food makes you feel very happy?"
    },
    {
        "id": "ct-074",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one kind custom in your home town?"
    },
    {
        "id": "ct-075",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What place made you smile on a childhood trip?"
    },
    {
        "id": "ct-076",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What country do you want your parents to visit?"
    },
    {
        "id": "ct-077",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather live abroad or stay near family?"
    },
    {
        "id": "ct-078",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What do you always call home to tell your mom?"
    },
    {
        "id": "ct-079",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how easy is your city to walk?"
    },
    {
        "id": "ct-080",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how proud are you of your city?"
    },
    {
        "id": "ct-081",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What gift do people bring when they visit friends?"
    },
    {
        "id": "ct-082",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "What happens when neighbors share food in your country?"
    },
    {
        "id": "ct-083",
        "category": "culture",
        "mood": "deep",
        "level": "beginner",
        "text": "Who do you miss most during long holidays away?"
    },
    {
        "id": "ct-084",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one warm holiday memory from your family when you were growing up?"
    },
    {
        "id": "ct-085",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do people in your country show respect to grandparents and older neighbors?"
    },
    {
        "id": "ct-086",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one thing you learned about yourself after visiting a new place?"
    },
    {
        "id": "ct-087",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think traveling makes people kinder to each other? Why or why not?"
    },
    {
        "id": "ct-088",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather see twenty countries fast or live slowly in two countries?"
    },
    {
        "id": "ct-089",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "If a visitor had only one evening in your city, what should they see?"
    },
    {
        "id": "ct-090",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What do you do when you feel lonely or tired in a brand new city?"
    },
    {
        "id": "ct-091",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how important is it to learn hello in a new country?"
    },
    {
        "id": "ct-092",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is your favorite way to stay close to home friends when you move away?"
    },
    {
        "id": "ct-093",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What meal from your grandparents' house always reminds you of love and family?"
    },
    {
        "id": "ct-094",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you prefer staying in one hometown forever or living in different cities over time?"
    },
    {
        "id": "ct-095",
        "category": "culture",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind smile or small help from a stranger made your trip happier?"
    },
    {
        "id": "ct-096",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What part of your family's culture do you hope to pass on to younger people?"
    },
    {
        "id": "ct-097",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "How does eating a meal with people from another country help you become real friends?"
    },
    {
        "id": "ct-098",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a city feel like home even if you were not born there?"
    },
    {
        "id": "ct-099",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could return to one trip from your past for one day, which trip?"
    },
    {
        "id": "ct-100",
        "category": "culture",
        "mood": "deep",
        "level": "advanced",
        "text": "What simple thing do almost all people around the world share when they are happy?"
    },
    {
        "id": "db-001",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Pizza or burger for dinner? Which one wins?"
    },
    {
        "id": "db-002",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is pineapple good on pizza? Yes or no?"
    },
    {
        "id": "db-003",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Cats or dogs as a better pet? Why?"
    },
    {
        "id": "db-004",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Morning person or night person? Who is happier?"
    },
    {
        "id": "db-005",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the best ice cream flavor ever?"
    },
    {
        "id": "db-006",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is cereal soup or not? Why do you say so?"
    },
    {
        "id": "db-007",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you fold pizza or eat it flat?"
    },
    {
        "id": "db-008",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather fight one big duck or ten small cats?"
    },
    {
        "id": "db-009",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather lose socks or lose keys forever?"
    },
    {
        "id": "db-010",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Is it okay to eat fries with ice cream?"
    },
    {
        "id": "db-011",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Should movie tickets be cheaper on weekday mornings? Why?"
    },
    {
        "id": "db-012",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Were old cartoons better than cartoons today? Why?"
    },
    {
        "id": "db-013",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Should schools give free pizza every Friday? Why?"
    },
    {
        "id": "db-014",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Who should get the last slice of pizza?"
    },
    {
        "id": "db-015",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good is ketchup on eggs?"
    },
    {
        "id": "db-016",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good are cold leftovers?"
    },
    {
        "id": "db-017",
        "category": "debates",
        "mood": "fun",
        "level": "beginner",
        "text": "Crunchy cookies or soft cookies? Which is better?"
    },
    {
        "id": "db-018",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should we wear socks to sleep in winter, or is that strange?"
    },
    {
        "id": "db-019",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is it better to watch a movie at home or at the cinema?"
    },
    {
        "id": "db-020",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you put toothpaste on dry or wet? Does it even matter?"
    },
    {
        "id": "db-021",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a free pizza card or free coffee every day?"
    },
    {
        "id": "db-022",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should every weekend be three days long instead of two? Why or why not?"
    },
    {
        "id": "db-023",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is sweet breakfast food better than salty breakfast food in your country?"
    },
    {
        "id": "db-024",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "When we were kids, was playing outside more fun than video games?"
    },
    {
        "id": "db-025",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could ban one silly chore forever, would you choose dishes or laundry?"
    },
    {
        "id": "db-026",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "What should you do when a friend reads your message and replies days later?"
    },
    {
        "id": "db-027",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how wrong is wearing sandals with white socks?"
    },
    {
        "id": "db-028",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the best dip for fries: ketchup, mayo, cheese, or something else?"
    },
    {
        "id": "db-029",
        "category": "debates",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should breakfast food be served all day at every restaurant? Why or why not?"
    },
    {
        "id": "db-030",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "Is eating cake for breakfast totally fine when nobody is looking at you?"
    },
    {
        "id": "db-031",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "If your city made one fun holiday tomorrow, should it be nap day or game day?"
    },
    {
        "id": "db-032",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "When two friends share snacks, is splitting in half fair or does the buyer get more?"
    },
    {
        "id": "db-033",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather live in a world with no chocolate or a world with no cheese?"
    },
    {
        "id": "db-034",
        "category": "debates",
        "mood": "fun",
        "level": "advanced",
        "text": "Is cooking at home always better than eating out, or do restaurants sometimes win easily?"
    },
    {
        "id": "db-035",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Summer sun or winter snow? Which is better?"
    },
    {
        "id": "db-036",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Long summer break or shorter breaks all year? Why?"
    },
    {
        "id": "db-037",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the best season of the year?"
    },
    {
        "id": "db-038",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the best drink for cold days?"
    },
    {
        "id": "db-039",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Should you make your bed every morning? Why?"
    },
    {
        "id": "db-040",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you shower in the morning or at night?"
    },
    {
        "id": "db-041",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather sit by a warm fire or near a fan?"
    },
    {
        "id": "db-042",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Should Sunday shops close so people can rest?"
    },
    {
        "id": "db-043",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like tea or coffee more in your country?"
    },
    {
        "id": "db-044",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Was life calmer when we had no smart phones?"
    },
    {
        "id": "db-045",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Should every home have a small sunny garden?"
    },
    {
        "id": "db-046",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "What do you do when someone calls without texting?"
    },
    {
        "id": "db-047",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how good are afternoon naps?"
    },
    {
        "id": "db-048",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how relaxing is rain outside?"
    },
    {
        "id": "db-049",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Big city apartment or small house in nature?"
    },
    {
        "id": "db-050",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Is working from home better than office work?"
    },
    {
        "id": "db-051",
        "category": "debates",
        "mood": "chill",
        "level": "beginner",
        "text": "Text messages or phone calls for long chats?"
    },
    {
        "id": "db-052",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is it better to sleep with a heavy blanket or only a light sheet?"
    },
    {
        "id": "db-053",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer soft music while studying or total silence in the room? Why?"
    },
    {
        "id": "db-054",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is spring nicer than autumn, or is autumn actually the most peaceful season?"
    },
    {
        "id": "db-055",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a big living room or a big sunny kitchen?"
    },
    {
        "id": "db-056",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should schools start one hour later in the morning so students sleep more?"
    },
    {
        "id": "db-057",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is dinner better at six in the evening or late at nine o'clock?"
    },
    {
        "id": "db-058",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Did board games bring families closer than watching movies on TV together?"
    },
    {
        "id": "db-059",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "What would be nicer: living ten minutes from work or near the ocean?"
    },
    {
        "id": "db-060",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is it polite to wear headphones when you walk next to a friend?"
    },
    {
        "id": "db-061",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how nice is a quiet weekend with zero plans?"
    },
    {
        "id": "db-062",
        "category": "debates",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you think handwritten letters are nicer than fast email messages? Why?"
    },
    {
        "id": "db-063",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Is it better to finish chores right away or save them all for Sunday afternoon?"
    },
    {
        "id": "db-064",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "When friends meet at a cafe, should phones stay in bags the whole time?"
    },
    {
        "id": "db-065",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather spend one month with no television or one month with no social apps?"
    },
    {
        "id": "db-066",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Do cities need more quiet green parks or more cozy places to eat and talk?"
    },
    {
        "id": "db-067",
        "category": "debates",
        "mood": "chill",
        "level": "advanced",
        "text": "Is living in a warm place all year better than having all four seasons change?"
    },
    {
        "id": "db-068",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is honesty always best, even for small white lies?"
    },
    {
        "id": "db-069",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Big birthday party or quiet dinner with family?"
    },
    {
        "id": "db-070",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is talent or hard work more helpful in life?"
    },
    {
        "id": "db-071",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Should students wear school uniforms every day? Why?"
    },
    {
        "id": "db-072",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "What is the best gift: money or a handmade card?"
    },
    {
        "id": "db-073",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Should young kids get less homework after school?"
    },
    {
        "id": "db-074",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Are pets part of the family in your country?"
    },
    {
        "id": "db-075",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Was elementary school easier or more fun than high school?"
    },
    {
        "id": "db-076",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have more free time or more money?"
    },
    {
        "id": "db-077",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is it okay to be five minutes late to meetups?"
    },
    {
        "id": "db-078",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is smiling at strangers?"
    },
    {
        "id": "db-079",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is eating dinner together?"
    },
    {
        "id": "db-080",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Should people learn cooking at school? Why or why not?"
    },
    {
        "id": "db-081",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Book smart or street smart? Which helps you more?"
    },
    {
        "id": "db-082",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "Is saying thank you once enough, or should we say it often?"
    },
    {
        "id": "db-083",
        "category": "debates",
        "mood": "deep",
        "level": "beginner",
        "text": "If you could change one school rule, which one?"
    },
    {
        "id": "db-084",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is it better to spend money on nice trips or nice things you keep?"
    },
    {
        "id": "db-085",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Can online friends become just as close as friends from your hometown? Why?"
    },
    {
        "id": "db-086",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should parents limit phone time for teenagers, or let teens decide for themselves?"
    },
    {
        "id": "db-087",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a job you love or a job with short hours?"
    },
    {
        "id": "db-088",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is it more polite to visit friends with a gift or just show up happy?"
    },
    {
        "id": "db-089",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do we learn more from good teachers or from making our own mistakes?"
    },
    {
        "id": "db-090",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "If everyone took one free class, should it be cooking or first aid?"
    },
    {
        "id": "db-091",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "What should you do when a friend forgets your birthday by mistake?"
    },
    {
        "id": "db-092",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how much does living near family matter to you?"
    },
    {
        "id": "db-093",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is it better to keep trying one hobby forever or try many new hobbies?"
    },
    {
        "id": "db-094",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Are surprises always fun, or is it better to know the plan first?"
    },
    {
        "id": "db-095",
        "category": "debates",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should English class focus more on speaking practice or on grammar tests? Why?"
    },
    {
        "id": "db-096",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is it better to save money carefully for later or enjoy fun memories right now?"
    },
    {
        "id": "db-097",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "When people grow up, do old friendships stay strong easily or need extra care?"
    },
    {
        "id": "db-098",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather have a calm simple life or an exciting busy life with big changes?"
    },
    {
        "id": "db-099",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Do we feel happier when we have many choices or when life stays simple?"
    },
    {
        "id": "db-100",
        "category": "debates",
        "mood": "deep",
        "level": "advanced",
        "text": "Is being good at listening more helpful than being good at giving advice?"
    },
    {
        "id": "st-001",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Funny trip mistake or funny cooking mistake story?"
    },
    {
        "id": "st-002",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Funny school day or funny pet story first?"
    },
    {
        "id": "st-003",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite funny family story?"
    },
    {
        "id": "st-004",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest gift you ever got?"
    },
    {
        "id": "st-005",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "When did you last laugh really hard this week?"
    },
    {
        "id": "st-006",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Did you ever lose something in a funny place?"
    },
    {
        "id": "st-007",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather tell a joke or hear one?"
    },
    {
        "id": "st-008",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather forget your lunch or your umbrella?"
    },
    {
        "id": "st-009",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Did you ever laugh during a quiet class? Why?"
    },
    {
        "id": "st-010",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you have a funny holiday story from home?"
    },
    {
        "id": "st-011",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny rule did your friends make as kids?"
    },
    {
        "id": "st-012",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "What silly birthday party memory do you still love?"
    },
    {
        "id": "st-013",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "What movie adventure do you want to live once?"
    },
    {
        "id": "st-014",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "What happened when you got on the wrong bus?"
    },
    {
        "id": "st-015",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens when you send a text too fast?"
    },
    {
        "id": "st-016",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how funny are your childhood photos?"
    },
    {
        "id": "st-017",
        "category": "storytime",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at telling stories?"
    },
    {
        "id": "st-018",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest thing that ever happened to you in the kitchen?"
    },
    {
        "id": "st-019",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever said hello to someone who was not looking at you?"
    },
    {
        "id": "st-020",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a funny haircut story or a funny travel story?"
    },
    {
        "id": "st-021",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What silly story from a holiday in your country always makes everyone laugh?"
    },
    {
        "id": "st-022",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny mistake did you make at school that you laugh about now?"
    },
    {
        "id": "st-023",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could film one funny day with your friends, what day happens?"
    },
    {
        "id": "st-024",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you drop food on your shirt by mistake?"
    },
    {
        "id": "st-025",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever looked for your phone while holding it in your hand?"
    },
    {
        "id": "st-026",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how careful are you when carrying a full drink?"
    },
    {
        "id": "st-027",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is your favorite story about a pet doing something clever or silly?"
    },
    {
        "id": "st-028",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you remember a time when bad weather ruined plans but turned out fun?"
    },
    {
        "id": "st-029",
        "category": "storytime",
        "mood": "fun",
        "level": "intermediate",
        "text": "When did you try a brand new food and make a funny face?"
    },
    {
        "id": "st-030",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a short funny story about trying to fix something at home by yourself?"
    },
    {
        "id": "st-031",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever told a story and forgotten the ending right in the middle?"
    },
    {
        "id": "st-032",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "If your friends told one funny story about your younger self, which one wins?"
    },
    {
        "id": "st-033",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny mistake happened when you spoke English or another language with someone new?"
    },
    {
        "id": "st-034",
        "category": "storytime",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather lose your luggage for one day or walk in wet shoes everywhere?"
    },
    {
        "id": "st-035",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Beach holiday story or mountain cabin story?"
    },
    {
        "id": "st-036",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Old photo album or phone photos for memories?"
    },
    {
        "id": "st-037",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite Sunday memory from childhood?"
    },
    {
        "id": "st-038",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite bedtime story from long ago?"
    },
    {
        "id": "st-039",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who usually tells the best stories in your home?"
    },
    {
        "id": "st-040",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like keeping a small daily notebook? Why?"
    },
    {
        "id": "st-041",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you remember your very first day of school?"
    },
    {
        "id": "st-042",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "What story do parents tell kids in your country?"
    },
    {
        "id": "st-043",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "What simple game made rainy afternoons happy at home?"
    },
    {
        "id": "st-044",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Where do you want to make a happy memory?"
    },
    {
        "id": "st-045",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather read old letters or watch home videos?"
    },
    {
        "id": "st-046",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "What happens during a power cut at your house?"
    },
    {
        "id": "st-047",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how good is your memory?"
    },
    {
        "id": "st-048",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how cozy was your childhood bedroom?"
    },
    {
        "id": "st-049",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "What nice surprise happened to you this month?"
    },
    {
        "id": "st-050",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "Who taught you how to ride a bike?"
    },
    {
        "id": "st-051",
        "category": "storytime",
        "mood": "chill",
        "level": "beginner",
        "text": "What food reminds you of your grandma's kitchen?"
    },
    {
        "id": "st-052",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What quiet afternoon with your friends or family do you still remember very well?"
    },
    {
        "id": "st-053",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What was the very first song or movie that made you feel really happy?"
    },
    {
        "id": "st-054",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather relive one calm summer holiday or one cozy winter holiday?"
    },
    {
        "id": "st-055",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you keep old tickets, notes, or postcards from trips you took? Why?"
    },
    {
        "id": "st-056",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What old folk story from your country did your grandparents tell before bedtime?"
    },
    {
        "id": "st-057",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you remember about the first house or apartment you lived in?"
    },
    {
        "id": "st-058",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could spend one quiet afternoon back at your old school, what happens?"
    },
    {
        "id": "st-059",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What rainy day do you remember when you stayed inside and felt peaceful?"
    },
    {
        "id": "st-060",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how often do you look back at old photos?"
    },
    {
        "id": "st-061",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple thing made your daily walk to school fun when you were small?"
    },
    {
        "id": "st-062",
        "category": "storytime",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happened on a small road trip or bus ride you enjoyed a lot?"
    },
    {
        "id": "st-063",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "What calm evening with family around the dinner table still feels clear in your memory?"
    },
    {
        "id": "st-064",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could save one ordinary day from last year in a photo book, which day?"
    },
    {
        "id": "st-065",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "What small corner of your hometown holds the most peaceful memories from growing up?"
    },
    {
        "id": "st-066",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "When did a small surprise turn a boring day into a really lovely one?"
    },
    {
        "id": "st-067",
        "category": "storytime",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather remember every meal you shared abroad or every sunset you watched?"
    },
    {
        "id": "st-068",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What happy day made you feel very proud before?"
    },
    {
        "id": "st-069",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Who gave you the best gift in your life?"
    },
    {
        "id": "st-070",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you remember meeting your best friend for the first time?"
    },
    {
        "id": "st-071",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Did a stranger ever help you when you got lost?"
    },
    {
        "id": "st-072",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you prefer stories from grandparents or from parents?"
    },
    {
        "id": "st-073",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What was your first job or school team?"
    },
    {
        "id": "st-074",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What family celebration made everyone smile in your country?"
    },
    {
        "id": "st-075",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Who helped you when you felt scared as a child?"
    },
    {
        "id": "st-076",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Which old friend would you love to meet again?"
    },
    {
        "id": "st-077",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather write a family book or film videos?"
    },
    {
        "id": "st-078",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What small mistake taught you a good lesson?"
    },
    {
        "id": "st-079",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how close is your family?"
    },
    {
        "id": "st-080",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how happy were your school years?"
    },
    {
        "id": "st-081",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What nice words from a teacher stayed with you?"
    },
    {
        "id": "st-082",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "When did you feel brave for the first time?"
    },
    {
        "id": "st-083",
        "category": "storytime",
        "mood": "deep",
        "level": "beginner",
        "text": "What toy or book meant a lot to you?"
    },
    {
        "id": "st-084",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one kind moment with a friend that you will never forget?"
    },
    {
        "id": "st-085",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small piece of advice from an older person helped you in real life?"
    },
    {
        "id": "st-086",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a warm family story your parents always love telling at holidays?"
    },
    {
        "id": "st-087",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Have you ever helped a stranger and felt really warm and happy afterward?"
    },
    {
        "id": "st-088",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather revisit your favorite childhood summer or see your happy future home?"
    },
    {
        "id": "st-089",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "When did you first feel proud of speaking English with someone from abroad?"
    },
    {
        "id": "st-090",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a happy memory from a festival or wedding in your home country?"
    },
    {
        "id": "st-091",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Who was the first person to cheer for you when you tried something new?"
    },
    {
        "id": "st-092",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could relive one birthday from your childhood, which age would you pick?"
    },
    {
        "id": "st-093",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happened on a day that started badly but ended with a big smile?"
    },
    {
        "id": "st-094",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how much have your old dreams changed since school?"
    },
    {
        "id": "st-095",
        "category": "storytime",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you prefer telling honest stories about your mistakes or only your happy wins?"
    },
    {
        "id": "st-096",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "What short story from your family's past teaches you something warm about where you come from?"
    },
    {
        "id": "st-097",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "When did one small act of kindness from someone change how you saw a whole week?"
    },
    {
        "id": "st-098",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could sit down with your younger self and share one happy story, which one?"
    },
    {
        "id": "st-099",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "What moment from moving, starting school, or starting work made you feel more grown up?"
    },
    {
        "id": "st-100",
        "category": "storytime",
        "mood": "deep",
        "level": "advanced",
        "text": "What friendship story from your life still reminds you why good people matter so much?"
    },
    {
        "id": "mv-001",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Popcorn or candy when you watch a movie?"
    },
    {
        "id": "mv-002",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite cartoon from childhood?"
    },
    {
        "id": "mv-003",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like funny movies? Why or why not?"
    },
    {
        "id": "mv-004",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather be a funny hero or a smart detective?"
    },
    {
        "id": "mv-005",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Which movie animal would you like as a pet?"
    },
    {
        "id": "mv-006",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "How much do you like action movies, from 1 to 10?"
    },
    {
        "id": "mv-007",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a famous comedy movie from your country?"
    },
    {
        "id": "mv-008",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Comedy or superhero movies? Which is better?"
    },
    {
        "id": "mv-009",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do during a boring movie scene?"
    },
    {
        "id": "mv-010",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you talk during movies or stay quiet?"
    },
    {
        "id": "mv-011",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is a funny actor from your country?"
    },
    {
        "id": "mv-012",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "What snack do you eat most while watching TV?"
    },
    {
        "id": "mv-013",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather fly like Superman or shrink very small?"
    },
    {
        "id": "mv-014",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Which TV show theme song can you still sing?"
    },
    {
        "id": "mv-015",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "Between 1 and 10, how brave are you with scary movies?"
    },
    {
        "id": "mv-016",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "How well do you remember movie lines, from 1 to 10?"
    },
    {
        "id": "mv-017",
        "category": "movies",
        "mood": "fun",
        "level": "beginner",
        "text": "If you were in a cartoon, what color would you be?"
    },
    {
        "id": "mv-018",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when a friend tells you a movie ending too early?"
    },
    {
        "id": "mv-019",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather watch a bad movie with friends or a great one alone?"
    },
    {
        "id": "mv-020",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny TV show that people in your country still love?"
    },
    {
        "id": "mv-021",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you ever copy funny lines from movies with your friends?"
    },
    {
        "id": "mv-022",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "On a scale of 1 to 10, how easily can you guess a movie ending?"
    },
    {
        "id": "mv-023",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could visit one cartoon town for a weekend, where would you go?"
    },
    {
        "id": "mv-024",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever laughed so hard at a cinema that people looked at you?"
    },
    {
        "id": "mv-025",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Short funny videos or long movies with big adventures? Why?"
    },
    {
        "id": "mv-026",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens when two people in your house want different TV shows?"
    },
    {
        "id": "mv-027",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which cartoon character did you want to be when you were ten?"
    },
    {
        "id": "mv-028",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you like movies where animals can talk like humans? Why?"
    },
    {
        "id": "mv-029",
        "category": "movies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had to eat one movie snack forever, what would you pick?"
    },
    {
        "id": "mv-030",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "If a movie camera followed your daily life for one week, what would look funny?"
    },
    {
        "id": "mv-031",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather play the main hero or a funny side character in a movie?"
    },
    {
        "id": "mv-032",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "How do comedy movies in your country make jokes different from foreign movies?"
    },
    {
        "id": "mv-033",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could jump inside any movie world for one day, what would you do first?"
    },
    {
        "id": "mv-034",
        "category": "movies",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny mistake happens in almost every action movie that makes you smile?"
    },
    {
        "id": "mv-035",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Cinema or watching at home? Why?"
    },
    {
        "id": "mv-036",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "How often do you watch a movie?"
    },
    {
        "id": "mv-037",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer subtitles or voice translation? Why?"
    },
    {
        "id": "mv-038",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite movie to watch on rainy days?"
    },
    {
        "id": "mv-039",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "One long movie or three short TV episodes?"
    },
    {
        "id": "mv-040",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you watch movies on your phone or on a TV?"
    },
    {
        "id": "mv-041",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "How late do you usually stay up watching TV?"
    },
    {
        "id": "mv-042",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What drink goes best with a quiet movie night?"
    },
    {
        "id": "mv-043",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "How much do you enjoy cooking shows, from 1 to 10?"
    },
    {
        "id": "mv-044",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you fall asleep when watching movies in bed?"
    },
    {
        "id": "mv-045",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What TV show is popular in your country right now?"
    },
    {
        "id": "mv-046",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like nature shows about oceans and animals?"
    },
    {
        "id": "mv-047",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather watch with lights off or soft lights on?"
    },
    {
        "id": "mv-048",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Who do you watch TV with most often?"
    },
    {
        "id": "mv-049",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of movie do you watch on a Friday night?"
    },
    {
        "id": "mv-050",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like movies from other countries? Why?"
    },
    {
        "id": "mv-051",
        "category": "movies",
        "mood": "chill",
        "level": "beginner",
        "text": "What was the first movie you saw in a cinema?"
    },
    {
        "id": "mv-052",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "How long does it usually take you to choose a movie at night?"
    },
    {
        "id": "mv-053",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you enjoy watching the same comfortable movie again and again? Why?"
    },
    {
        "id": "mv-054",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you miss five minutes of a show, do you go back or keep watching?"
    },
    {
        "id": "mv-055",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Old black-and-white movies or new colorful movies? Which do you enjoy more?"
    },
    {
        "id": "mv-056",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "On a scale of 1 to 10, how important is good music in movies?"
    },
    {
        "id": "mv-057",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What TV show did your whole family watch together when you were young?"
    },
    {
        "id": "mv-058",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you watched one movie outside under the stars, which would you pick?"
    },
    {
        "id": "mv-059",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you read movie reviews first or just press play and see?"
    },
    {
        "id": "mv-060",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a quiet movie or show that helps you relax after work?"
    },
    {
        "id": "mv-061",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Have you ever learned a new English phrase from a TV show?"
    },
    {
        "id": "mv-062",
        "category": "movies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather watch travel shows about food or shows about old towns?"
    },
    {
        "id": "mv-063",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "What small detail like clothes, food, or music makes a movie feel cozy to you?"
    },
    {
        "id": "mv-064",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "How has the way you watch movies changed since you were a child?"
    },
    {
        "id": "mv-065",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "If you opened a small town cinema, what kind of movies would you show?"
    },
    {
        "id": "mv-066",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "What makes a weekend movie afternoon with friends better than going out to a busy mall?"
    },
    {
        "id": "mv-067",
        "category": "movies",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think slower movies can feel just as exciting as fast action movies? Why?"
    },
    {
        "id": "mv-068",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "What movie always makes you feel happy inside?"
    },
    {
        "id": "mv-069",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like movies with happy endings? Why?"
    },
    {
        "id": "mv-070",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Which movie character reminds you of yourself?"
    },
    {
        "id": "mv-071",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Have you ever cried during a sweet movie scene?"
    },
    {
        "id": "mv-072",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "What movie teaches a good lesson about friendship?"
    },
    {
        "id": "mv-073",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "True stories or fairy tales? Which moves you more?"
    },
    {
        "id": "mv-074",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Who is your favorite movie parent or grandparent?"
    },
    {
        "id": "mv-075",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "How much can a movie change your mood, from 1 to 10?"
    },
    {
        "id": "mv-076",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "What movie made you want to travel somewhere?"
    },
    {
        "id": "mv-077",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Did a childhood movie teach you something important?"
    },
    {
        "id": "mv-078",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Which famous movie from your country makes you proud?"
    },
    {
        "id": "mv-079",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "If you made a movie about friendship, who would play you?"
    },
    {
        "id": "mv-080",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Do movies help us understand other countries better?"
    },
    {
        "id": "mv-081",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "What movie brings back warm memories of your family?"
    },
    {
        "id": "mv-082",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather live a quiet life or a movie life?"
    },
    {
        "id": "mv-083",
        "category": "movies",
        "mood": "deep",
        "level": "beginner",
        "text": "How often do you talk about a movie after finishing it?"
    },
    {
        "id": "mv-084",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What movie helped you feel better during a tiring or hard week?"
    },
    {
        "id": "mv-085",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could ask one actor for life advice, who would you pick?"
    },
    {
        "id": "mv-086",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how well do movies show real family life?"
    },
    {
        "id": "mv-087",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a movie scene from childhood that you still remember very clearly?"
    },
    {
        "id": "mv-088",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather watch a movie about the past or a hopeful future?"
    },
    {
        "id": "mv-089",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think stories from your country should be shared more in cinemas?"
    },
    {
        "id": "mv-090",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind of movie story makes you feel proud to be human?"
    },
    {
        "id": "mv-091",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Have you ever changed your mind about something after watching a movie?"
    },
    {
        "id": "mv-092",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is a great movie about exciting places or about kind people? Why?"
    },
    {
        "id": "mv-093",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "When a great movie ends, do you talk about it or sit quietly?"
    },
    {
        "id": "mv-094",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which book from your school days would make a wonderful movie today?"
    },
    {
        "id": "mv-095",
        "category": "movies",
        "mood": "deep",
        "level": "intermediate",
        "text": "If someone made a short film about your hometown, what should they show?"
    },
    {
        "id": "mv-096",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think people love watching stories about ordinary people doing kind things?"
    },
    {
        "id": "mv-097",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "What movie showed you a different way of living that you had never seen?"
    },
    {
        "id": "mv-098",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could forget one movie and watch it fresh again, which one?"
    },
    {
        "id": "mv-099",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think watching movies together with others feels stronger than watching alone? Why?"
    },
    {
        "id": "mv-100",
        "category": "movies",
        "mood": "deep",
        "level": "advanced",
        "text": "If you made a movie about your happiest memory, what title would you choose?"
    },
    {
        "id": "gm-001",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Board games or phone games? Why?"
    },
    {
        "id": "gm-002",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite game to play with friends?"
    },
    {
        "id": "gm-003",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like card games? Which one?"
    },
    {
        "id": "gm-004",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "How lucky are you with dice, from 1 to 10?"
    },
    {
        "id": "gm-005",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Did you ever cheat at a board game just for fun?"
    },
    {
        "id": "gm-006",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather play hide and seek or jump rope?"
    },
    {
        "id": "gm-007",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is the best game player in your family?"
    },
    {
        "id": "gm-008",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you get excited when you win a small game?"
    },
    {
        "id": "gm-009",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a fun kids game from your country?"
    },
    {
        "id": "gm-010",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "How do you react when you lose at cards?"
    },
    {
        "id": "gm-011",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Racing games or cooking games? Which is more fun?"
    },
    {
        "id": "gm-012",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "How often do you play games on your phone?"
    },
    {
        "id": "gm-013",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever laughed too hard during a party game?"
    },
    {
        "id": "gm-014",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather play on a team or play alone?"
    },
    {
        "id": "gm-015",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest board game rule you know?"
    },
    {
        "id": "gm-016",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "If you won a toy prize, what would you choose?"
    },
    {
        "id": "gm-017",
        "category": "games",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good are your card game skills?"
    },
    {
        "id": "gm-018",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when someone forgets the rules halfway through a game?"
    },
    {
        "id": "gm-019",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather play a drawing game or a word guessing game at parties?"
    },
    {
        "id": "gm-020",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What traditional street game do children still play in your hometown today?"
    },
    {
        "id": "gm-021",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever played a funny game during a long bus or car trip?"
    },
    {
        "id": "gm-022",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "On a scale of 1 to 10, can you hide your smile in games?"
    },
    {
        "id": "gm-023",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you like games that need fast hands or games that need smart thinking?"
    },
    {
        "id": "gm-024",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could invent a silly new sport, what ball would people use?"
    },
    {
        "id": "gm-025",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens in your family when someone wins three rounds in a row?"
    },
    {
        "id": "gm-026",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you prefer short five-minute games or long games that last all evening?"
    },
    {
        "id": "gm-027",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which video game character would be the funniest roommate to live with?"
    },
    {
        "id": "gm-028",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "Board games around a table or running games outside in the grass? Why?"
    },
    {
        "id": "gm-029",
        "category": "games",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny excuse do you give when you lose a game by one point?"
    },
    {
        "id": "gm-030",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "If you created a party game for strangers learning English, how would people play it?"
    },
    {
        "id": "gm-031",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather play in a big game arcade for free or have a game table?"
    },
    {
        "id": "gm-032",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "What makes a simple game with paper and pen feel just as fun as digital games?"
    },
    {
        "id": "gm-033",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "Why do people sometimes laugh even more when everyone is losing a silly game together?"
    },
    {
        "id": "gm-034",
        "category": "games",
        "mood": "fun",
        "level": "advanced",
        "text": "If every adult had to play one schoolyard game once a week, which should we choose?"
    },
    {
        "id": "gm-035",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Chess or puzzles? Which relaxes you more?"
    },
    {
        "id": "gm-036",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like putting puzzles together? Why or why not?"
    },
    {
        "id": "gm-037",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "How often do you play word games?"
    },
    {
        "id": "gm-038",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite game for a rainy Sunday?"
    },
    {
        "id": "gm-039",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you play games before you go to sleep?"
    },
    {
        "id": "gm-040",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Morning games or evening games? When do you play?"
    },
    {
        "id": "gm-041",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Between 1 and 10, how patient are you with puzzles?"
    },
    {
        "id": "gm-042",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you know how to play chess?"
    },
    {
        "id": "gm-043",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What card game do older people play in your country?"
    },
    {
        "id": "gm-044",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like quiet farm or building games?"
    },
    {
        "id": "gm-045",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Playing cards in a cafe or at home?"
    },
    {
        "id": "gm-046",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "How many puzzle pieces can you finish in one day?"
    },
    {
        "id": "gm-047",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What toy did you love most as a small child?"
    },
    {
        "id": "gm-048",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather build with wooden blocks or clay?"
    },
    {
        "id": "gm-049",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you listen to music while you play games?"
    },
    {
        "id": "gm-050",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "What game helps you wake up your brain?"
    },
    {
        "id": "gm-051",
        "category": "games",
        "mood": "chill",
        "level": "beginner",
        "text": "How popular are board games in your country, from 1 to 10?"
    },
    {
        "id": "gm-052",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like doing a crossword puzzle with tea or coffee in the morning?"
    },
    {
        "id": "gm-053",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What was the first board game or card game you learned to play well?"
    },
    {
        "id": "gm-054",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you find it relaxing to build small houses or gardens inside a game?"
    },
    {
        "id": "gm-055",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happens if the last piece of your picture puzzle goes missing?"
    },
    {
        "id": "gm-056",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Word search puzzles on paper or on a tablet screen? Which feels better?"
    },
    {
        "id": "gm-057",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how often do you play games just to pass time waiting?"
    },
    {
        "id": "gm-058",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which slow game from your country do neighbors play outside on warm evenings?"
    },
    {
        "id": "gm-059",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could spend an afternoon playing one old game again, which would you pick?"
    },
    {
        "id": "gm-060",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you ever make up your own easy house rules for a card game?"
    },
    {
        "id": "gm-061",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather solve a mystery puzzle alone or talk through clues with someone?"
    },
    {
        "id": "gm-062",
        "category": "games",
        "mood": "chill",
        "level": "intermediate",
        "text": "How long do you usually play a phone game before taking a short break?"
    },
    {
        "id": "gm-063",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do you think calm games like chess or puzzles stay popular for hundreds of years?"
    },
    {
        "id": "gm-064",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "If you opened a cozy board game cafe, what snacks and seats would you offer?"
    },
    {
        "id": "gm-065",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "What makes sitting at a table with real wooden game pieces feel different from a screen?"
    },
    {
        "id": "gm-066",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you decide when a phone game is relaxing versus taking too much free time?"
    },
    {
        "id": "gm-067",
        "category": "games",
        "mood": "chill",
        "level": "advanced",
        "text": "What peaceful game or activity would you teach a friend who feels very tired after work?"
    },
    {
        "id": "gm-068",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Is a fair game better than an easy win? Why?"
    },
    {
        "id": "gm-069",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Who taught you your favorite childhood game?"
    },
    {
        "id": "gm-070",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Do games help people make new friends easily?"
    },
    {
        "id": "gm-071",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "What popular game reminds you of your hometown?"
    },
    {
        "id": "gm-072",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Should adults still play games every week? Why?"
    },
    {
        "id": "gm-073",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Playing fair or winning fast? Which matters more?"
    },
    {
        "id": "gm-074",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Have you ever let a young child win on purpose?"
    },
    {
        "id": "gm-075",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "How kind are you when losing, from 1 to 10?"
    },
    {
        "id": "gm-076",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "What can a team game teach young children?"
    },
    {
        "id": "gm-077",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you play games with your grandparents or parents?"
    },
    {
        "id": "gm-078",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Which game brings your whole family together?"
    },
    {
        "id": "gm-079",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Which old game would you love to teach young kids?"
    },
    {
        "id": "gm-080",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "How should friends handle someone who breaks a game rule?"
    },
    {
        "id": "gm-081",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you remember a happy game day from school?"
    },
    {
        "id": "gm-082",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather play with everyone or only best players?"
    },
    {
        "id": "gm-083",
        "category": "games",
        "mood": "deep",
        "level": "beginner",
        "text": "How often do families play together in your country?"
    },
    {
        "id": "gm-084",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one helpful life lesson you learned from playing games as a kid?"
    },
    {
        "id": "gm-085",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think games where everyone works as a team are nicer than racing games?"
    },
    {
        "id": "gm-086",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how calm do you stay during a close game?"
    },
    {
        "id": "gm-087",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happens when a player encourages their teammate instead of getting angry?"
    },
    {
        "id": "gm-088",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Have you ever become close friends with someone you first met through a game?"
    },
    {
        "id": "gm-089",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should schools give students more time for outdoor play every day? Why?"
    },
    {
        "id": "gm-090",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "What game memory from childhood still puts a big smile on your face?"
    },
    {
        "id": "gm-091",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather learn a game from another country or share one from yours?"
    },
    {
        "id": "gm-092",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you help a shy person feel welcome during a group game?"
    },
    {
        "id": "gm-093",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you kept only one board game for your family, which would it be?"
    },
    {
        "id": "gm-094",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think losing kindly is a harder skill than winning? Why?"
    },
    {
        "id": "gm-095",
        "category": "games",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do people of different ages still laugh together over a simple card game?"
    },
    {
        "id": "gm-096",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "How can playing a simple game help two people who speak different languages feel connected?"
    },
    {
        "id": "gm-097",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "What do you notice about a person's character when you play a long game with them?"
    },
    {
        "id": "gm-098",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Which playful habit from childhood would you love to bring back into adult life?"
    },
    {
        "id": "gm-099",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Why is it healthy for busy adults to spend an hour doing something just for fun?"
    },
    {
        "id": "gm-100",
        "category": "games",
        "mood": "deep",
        "level": "advanced",
        "text": "Do modern video games bring friends closer together, or are outdoor games still better? Why?"
    },
    {
        "id": "hb-001",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Drawing or taking photos? Which do you prefer?"
    },
    {
        "id": "hb-002",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite fun weekend hobby?"
    },
    {
        "id": "hb-003",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like baking sweet cakes or cookies?"
    },
    {
        "id": "hb-004",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at drawing?"
    },
    {
        "id": "hb-005",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Did you collect stickers or cards as a child?"
    },
    {
        "id": "hb-006",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather learn to dance or play guitar?"
    },
    {
        "id": "hb-007",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny thing do you enjoy making by hand?"
    },
    {
        "id": "hb-008",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "How often do you sing in the shower?"
    },
    {
        "id": "hb-009",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "What is a popular craft hobby in your country?"
    },
    {
        "id": "hb-010",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your first move when your homemade cake burns?"
    },
    {
        "id": "hb-011",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like painting with water or with colored pencils?"
    },
    {
        "id": "hb-012",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather paint with bright colors or fold paper flowers?"
    },
    {
        "id": "hb-013",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Which new hobby would you love to learn for free?"
    },
    {
        "id": "hb-014",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever made pizza dough at home?"
    },
    {
        "id": "hb-015",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "How messy is your kitchen after cooking, from 1 to 10?"
    },
    {
        "id": "hb-016",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like trying new hairstyles or fun clothes?"
    },
    {
        "id": "hb-017",
        "category": "hobbies",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny gift did you make for a friend?"
    },
    {
        "id": "hb-018",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens when you try a new cooking recipe without checking all steps?"
    },
    {
        "id": "hb-019",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather make cute clay mugs or paint bright pictures on shirts?"
    },
    {
        "id": "hb-020",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever started a hobby for one week and then stopped? What was it?"
    },
    {
        "id": "hb-021",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What handmade craft or food do people in your country love making during holidays?"
    },
    {
        "id": "hb-022",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "On a scale of 1 to 10, how good does fixing something feel?"
    },
    {
        "id": "hb-023",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you got a box full of art supplies today, what would you make first?"
    },
    {
        "id": "hb-024",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you like taking funny selfies with friends or pretty photos of the sky?"
    },
    {
        "id": "hb-025",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Making paper planes or folding little paper animals? Which can you do better?"
    },
    {
        "id": "hb-026",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny painting or drawing did you make when you were in primary school?"
    },
    {
        "id": "hb-027",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you buy too many notebooks or pens just because they look cute?"
    },
    {
        "id": "hb-028",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "What silly collection do you have or would you love to start one day?"
    },
    {
        "id": "hb-029",
        "category": "hobbies",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you had a whole free Saturday to try magic tricks, would you do it?"
    },
    {
        "id": "hb-030",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you taught a fun one-hour class about something you enjoy, what would students learn?"
    },
    {
        "id": "hb-031",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a funny mistake that happened when you tried making or cooking something new?"
    },
    {
        "id": "hb-032",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather have a big craft room with every tool or a sunny garden kitchen?"
    },
    {
        "id": "hb-033",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "Why do people enjoy making cute things even when they do not look perfect at all?"
    },
    {
        "id": "hb-034",
        "category": "hobbies",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could swap hobbies with your best friend for a month, what would you try?"
    },
    {
        "id": "hb-035",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Reading a book or listening to music? Why?"
    },
    {
        "id": "hb-036",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "How often do you water plants at home?"
    },
    {
        "id": "hb-037",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like walking in parks or by water?"
    },
    {
        "id": "hb-038",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite quiet hobby after work?"
    },
    {
        "id": "hb-039",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Gardening outside or knitting on the sofa?"
    },
    {
        "id": "hb-040",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you keep a small notebook or diary?"
    },
    {
        "id": "hb-041",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Between 1 and 10, how much do you like cooking?"
    },
    {
        "id": "hb-042",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of flowers would you like to grow?"
    },
    {
        "id": "hb-043",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like sewing buttons or fixing old clothes?"
    },
    {
        "id": "hb-044",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "How many hours of free time do you have daily?"
    },
    {
        "id": "hb-045",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy coloring books for adults?"
    },
    {
        "id": "hb-046",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What hobby did your mom or dad enjoy?"
    },
    {
        "id": "hb-047",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What calm hobby do older people love in your country?"
    },
    {
        "id": "hb-048",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer indoor hobbies or outdoor hobbies?"
    },
    {
        "id": "hb-049",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather go fishing or go bird watching?"
    },
    {
        "id": "hb-050",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "What do you do with free time on Sundays?"
    },
    {
        "id": "hb-051",
        "category": "hobbies",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how tidy is your kitchen table?"
    },
    {
        "id": "hb-052",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you enjoy taking slow evening walks and noticing small things in nature?"
    },
    {
        "id": "hb-053",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What vegetable or herb would you love to grow on a sunny window shelf?"
    },
    {
        "id": "hb-054",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you had a whole quiet weekend with no phone, what hobby would you do?"
    },
    {
        "id": "hb-055",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Writing letters by hand or painting small postcards? Which sounds nicer to you?"
    },
    {
        "id": "hb-056",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "How happy do you feel after cleaning a room, from 1 to 10?"
    },
    {
        "id": "hb-057",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you spend a rainy afternoon when you feel bored?"
    },
    {
        "id": "hb-058",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "What quiet craft like knitting or tea making is loved in your country?"
    },
    {
        "id": "hb-059",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like keeping old photos in paper albums or only on your phone?"
    },
    {
        "id": "hb-060",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Did you enjoy art class or music class more when you were young?"
    },
    {
        "id": "hb-061",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "How often do you visit a library, bookshop, or quiet park near your home?"
    },
    {
        "id": "hb-062",
        "category": "hobbies",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather learn to paint pictures or make small clay cups?"
    },
    {
        "id": "hb-063",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "What hobby helps you slow down and forget about busy work messages for a while?"
    },
    {
        "id": "hb-064",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "If you built a cozy hobby corner at home, what would you put inside?"
    },
    {
        "id": "hb-065",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "How have your favorite free-time activities changed over the last five or ten years?"
    },
    {
        "id": "hb-066",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think working with your hands feels more restful than looking at a phone? Why?"
    },
    {
        "id": "hb-067",
        "category": "hobbies",
        "mood": "chill",
        "level": "advanced",
        "text": "What simple weekend habit from your country helps people feel calm and rested?"
    },
    {
        "id": "hb-068",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What hobby makes you feel proud of yourself?"
    },
    {
        "id": "hb-069",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Do hobbies help us feel happier every week?"
    },
    {
        "id": "hb-070",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Who gave you your first hobby tool or book?"
    },
    {
        "id": "hb-071",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you prefer doing hobbies alone or with friends?"
    },
    {
        "id": "hb-072",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What skill do you wish to keep for life?"
    },
    {
        "id": "hb-073",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Handmade gifts or store gifts? Which feels warmer?"
    },
    {
        "id": "hb-074",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "How creative do you feel, from 1 to 10?"
    },
    {
        "id": "hb-075",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What traditional craft from your country do you love?"
    },
    {
        "id": "hb-076",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Have you ever shared food you cooked with neighbors?"
    },
    {
        "id": "hb-077",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "How often do you make time for your hobby?"
    },
    {
        "id": "hb-078",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What hobby did you enjoy most as a child?"
    },
    {
        "id": "hb-079",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather make music or write short stories?"
    },
    {
        "id": "hb-080",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Should every child learn to cook one easy meal?"
    },
    {
        "id": "hb-081",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you stay patient when a craft project goes wrong?"
    },
    {
        "id": "hb-082",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "Can a hobby help you meet kind people?"
    },
    {
        "id": "hb-083",
        "category": "hobbies",
        "mood": "deep",
        "level": "beginner",
        "text": "What hobby would you love to try next year?"
    },
    {
        "id": "hb-084",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is it better to try many hobbies or become very good at just one?"
    },
    {
        "id": "hb-085",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What handmade item from a family member still means a lot to you today?"
    },
    {
        "id": "hb-086",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how happy does it make you to give a handmade gift?"
    },
    {
        "id": "hb-087",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think every person needs at least one hobby that is not about money?"
    },
    {
        "id": "hb-088",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could teach one traditional skill to young people, which would you pick?"
    },
    {
        "id": "hb-089",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What hobby helped you learn patience when something took a long time to finish?"
    },
    {
        "id": "hb-090",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Have you ever kept doing a hobby only because it made you feel calm?"
    },
    {
        "id": "hb-091",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you enjoy learning a new hobby from a grandparent or from online videos?"
    },
    {
        "id": "hb-092",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather join a neighborhood garden group or a local singing group? Why?"
    },
    {
        "id": "hb-093",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you make time for hobbies during a very busy week?"
    },
    {
        "id": "hb-094",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small project gave you a really good memory while you were making it?"
    },
    {
        "id": "hb-095",
        "category": "hobbies",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should schools teach practical hobbies like sewing, cooking, and growing food to students?"
    },
    {
        "id": "hb-096",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think turning a favorite hobby into a paid job changes how fun it feels?"
    },
    {
        "id": "hb-097",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "What old skill from your grandparents' time do you hope people never stop learning?"
    },
    {
        "id": "hb-098",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "How can doing a hobby with a local club help lonely people feel at home?"
    },
    {
        "id": "hb-099",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could encourage your younger self to start one hobby sooner, what would it be?"
    },
    {
        "id": "hb-100",
        "category": "hobbies",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do people feel so happy when they share something they baked, drew, or grew?"
    },
    {
        "id": "pl-001",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Free buses or free bike sharing in your city?"
    },
    {
        "id": "pl-002",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "More parks or more shopping malls in town?"
    },
    {
        "id": "pl-003",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "What new fun holiday should your country add?"
    },
    {
        "id": "pl-004",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should lunch breaks be two hours long? Why?"
    },
    {
        "id": "pl-005",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a free zoo or a free pool in town?"
    },
    {
        "id": "pl-006",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how clean is your street?"
    },
    {
        "id": "pl-007",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "What fun rule did your school have?"
    },
    {
        "id": "pl-008",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Do people say hello to neighbors in your town?"
    },
    {
        "id": "pl-009",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you say if someone cuts ahead in line?"
    },
    {
        "id": "pl-010",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should every street have cute cat houses? Why?"
    },
    {
        "id": "pl-011",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "If you ran your city, what color would buses be?"
    },
    {
        "id": "pl-012",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "How often do you go to a city park?"
    },
    {
        "id": "pl-013",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Should weekends be three days long every week?"
    },
    {
        "id": "pl-014",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather add a pool or a big garden?"
    },
    {
        "id": "pl-015",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite street festival in your country?"
    },
    {
        "id": "pl-016",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "How good are your town buses, from 1 to 10?"
    },
    {
        "id": "pl-017",
        "category": "politics",
        "mood": "fun",
        "level": "beginner",
        "text": "If your street had a lucky animal, which one?"
    },
    {
        "id": "pl-018",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What fun rule would you make for your neighborhood for just one day?"
    },
    {
        "id": "pl-019",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should every city plant fruit trees along sidewalks so people can pick snacks?"
    },
    {
        "id": "pl-020",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather turn a closed parking lot into a market or a playground?"
    },
    {
        "id": "pl-021",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "How do you react when a friendly dog visits your bus stop?"
    },
    {
        "id": "pl-022",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how fun are the public festivals in your hometown?"
    },
    {
        "id": "pl-023",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could add one silly rule for schools everywhere, what would it be?"
    },
    {
        "id": "pl-024",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Big street food markets or quiet indoor cafes? Which makes a town livelier?"
    },
    {
        "id": "pl-025",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny rule did your teacher make when you were in primary school?"
    },
    {
        "id": "pl-026",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest sign or rule you saw in a public place?"
    },
    {
        "id": "pl-027",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "If everyone got one free bus ride anywhere on Sundays, where would you go?"
    },
    {
        "id": "pl-028",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "Should libraries allow quiet cats to nap on chairs near the books? Why?"
    },
    {
        "id": "pl-029",
        "category": "politics",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens in your town when someone forgets to take their laundry in before rain?"
    },
    {
        "id": "pl-030",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If your street won 1000 dollars for a fun day, how should neighbors spend it?"
    },
    {
        "id": "pl-031",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather live on a street with free morning music or free Friday movie nights?"
    },
    {
        "id": "pl-032",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "What playful painting, swing, or bench would make your daily bus wait much happier?"
    },
    {
        "id": "pl-033",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "If students ran a town for one day each year, what funny improvements would they make?"
    },
    {
        "id": "pl-034",
        "category": "politics",
        "mood": "fun",
        "level": "advanced",
        "text": "What cheerful rule could help neighbors smile and talk more in apartment building elevators?"
    },
    {
        "id": "pl-035",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Public library or bookstore? Which do you visit more?"
    },
    {
        "id": "pl-036",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "How often do you recycle paper and plastic?"
    },
    {
        "id": "pl-037",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like walking to shops near home?"
    },
    {
        "id": "pl-038",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Quiet village or busy city? Which fits you?"
    },
    {
        "id": "pl-039",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "How safe is your neighborhood, from 1 to 10?"
    },
    {
        "id": "pl-040",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite public place in town?"
    },
    {
        "id": "pl-041",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Should shops close earlier on Sundays? Why?"
    },
    {
        "id": "pl-042",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite local market or bakery?"
    },
    {
        "id": "pl-043",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of trees grow near your street?"
    },
    {
        "id": "pl-044",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "How do people wait in line in your country?"
    },
    {
        "id": "pl-045",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "How easy is walking around your town, from 1 to 10?"
    },
    {
        "id": "pl-046",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Is your city louder during the day or at night?"
    },
    {
        "id": "pl-047",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite park bench or walking path?"
    },
    {
        "id": "pl-048",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have wider sidewalks or brighter lamps?"
    },
    {
        "id": "pl-049",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you remember visiting a library as a kid?"
    },
    {
        "id": "pl-050",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the nicest street or square in your town?"
    },
    {
        "id": "pl-051",
        "category": "politics",
        "mood": "chill",
        "level": "beginner",
        "text": "How often do you talk with your local shopkeeper?"
    },
    {
        "id": "pl-052",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What small change would make walking to work or school safer in your town?"
    },
    {
        "id": "pl-053",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Should more streets near schools be closed to fast cars during morning hours?"
    },
    {
        "id": "pl-054",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how easy is it to find a clean park bench nearby?"
    },
    {
        "id": "pl-055",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do people in your town share extra fruit, books, or tools with their neighbors?"
    },
    {
        "id": "pl-056",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happens in your building when someone needs help carrying heavy grocery bags?"
    },
    {
        "id": "pl-057",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "More buses running every five minutes or more trains between towns? Which helps more?"
    },
    {
        "id": "pl-058",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "What public square, bridge, or park reminds you of happy walks during childhood?"
    },
    {
        "id": "pl-059",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could add one peaceful feature to your local library, what would it be?"
    },
    {
        "id": "pl-060",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer small family shops or big supermarkets in your neighborhood?"
    },
    {
        "id": "pl-061",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "How often do neighbors clean up trash together on your street or local park?"
    },
    {
        "id": "pl-062",
        "category": "politics",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a free outdoor gym or a quiet flower garden nearby?"
    },
    {
        "id": "pl-063",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "What simple details like shade trees, benches, and lights make a city feel friendly?"
    },
    {
        "id": "pl-064",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "How has your hometown neighborhood changed since you were a kid walking to school?"
    },
    {
        "id": "pl-065",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "If you planned a calm town for families, what three places belong in the center?"
    },
    {
        "id": "pl-066",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do small local libraries stay so helpful even when everyone owns a phone today?"
    },
    {
        "id": "pl-067",
        "category": "politics",
        "mood": "chill",
        "level": "advanced",
        "text": "Should public buildings save a special quiet hour each week for older people or kids?"
    },
    {
        "id": "pl-068",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a good and kind neighbor?"
    },
    {
        "id": "pl-069",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Should public buses be free for older people?"
    },
    {
        "id": "pl-070",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like helping people in your town?"
    },
    {
        "id": "pl-071",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Keep old buildings or build new ones? Why?"
    },
    {
        "id": "pl-072",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how friendly is your city?"
    },
    {
        "id": "pl-073",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one kind thing neighbors did for you?"
    },
    {
        "id": "pl-074",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Should every school serve free healthy lunch?"
    },
    {
        "id": "pl-075",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "How do people help each other during bad weather?"
    },
    {
        "id": "pl-076",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What rule helps everyone share a park nicely?"
    },
    {
        "id": "pl-077",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "If you could fix one street problem, what would it be?"
    },
    {
        "id": "pl-078",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you give your bus seat to older people?"
    },
    {
        "id": "pl-079",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Should libraries stay free for every person? Why?"
    },
    {
        "id": "pl-080",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What did your parents teach you about sharing?"
    },
    {
        "id": "pl-081",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather plant trees or paint a school?"
    },
    {
        "id": "pl-082",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "What small habit keeps our streets clean?"
    },
    {
        "id": "pl-083",
        "category": "politics",
        "mood": "deep",
        "level": "beginner",
        "text": "How often do you give old clothes to others?"
    },
    {
        "id": "pl-084",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the nicest way to welcome a new family moving onto your street?"
    },
    {
        "id": "pl-085",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should every town have a free repair shop where people help fix broken things?"
    },
    {
        "id": "pl-086",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how important is it to keep streets clean for everyone?"
    },
    {
        "id": "pl-087",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think young people should spend a few hours helping older neighbors each month?"
    },
    {
        "id": "pl-088",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you help a lost stranger looking at a map?"
    },
    {
        "id": "pl-089",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Free sports clubs for children or free music lessons for children? Which first?"
    },
    {
        "id": "pl-090",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind custom in your country helps people take care of guests and visitors?"
    },
    {
        "id": "pl-091",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "If your city could open one free center for everyone, what should people do there?"
    },
    {
        "id": "pl-092",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you remember a time when people in your school worked together nicely?"
    },
    {
        "id": "pl-093",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "How can a city make buses and sidewalks easier for grandparents and young parents?"
    },
    {
        "id": "pl-094",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why does saying thank you to bus drivers and cleaners make a day brighter?"
    },
    {
        "id": "pl-095",
        "category": "politics",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should neighborhoods build little free book boxes on the street for sharing stories?"
    },
    {
        "id": "pl-096",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What simple everyday actions make people feel trusted and safe where they live?"
    },
    {
        "id": "pl-097",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "When neighbors disagree about noise or parking, what is the kindest way to solve it?"
    },
    {
        "id": "pl-098",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "If every town taught children one lesson about fairness, what example should teachers use?"
    },
    {
        "id": "pl-099",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do shared places like parks and markets help different generations stay close?"
    },
    {
        "id": "pl-100",
        "category": "politics",
        "mood": "deep",
        "level": "advanced",
        "text": "What change in your hometown would help the most people enjoy happier everyday lives?"
    },
    {
        "id": "rl-001",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Big family dinner or small family picnic? Why?"
    },
    {
        "id": "rl-002",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is the funniest person in your family?"
    },
    {
        "id": "rl-003",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you take lots of family photos? Why?"
    },
    {
        "id": "rl-004",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have five brothers or five sisters?"
    },
    {
        "id": "rl-005",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how loud is your family home?"
    },
    {
        "id": "rl-006",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Who usually falls asleep first during family movie night?"
    },
    {
        "id": "rl-007",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "A surprise gift or a surprise party? Which one?"
    },
    {
        "id": "rl-008",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "What silly game did you play with cousins as kids?"
    },
    {
        "id": "rl-009",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like matching shirts with your partner? Why?"
    },
    {
        "id": "rl-010",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "If your family had a pet dragon, who would feed it?"
    },
    {
        "id": "rl-011",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "In your country, how do people say I love you?"
    },
    {
        "id": "rl-012",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather cook with mom or shop with dad?"
    },
    {
        "id": "rl-013",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when your mom calls you twice?"
    },
    {
        "id": "rl-014",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at giving gifts?"
    },
    {
        "id": "rl-015",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite holiday with your whole family?"
    },
    {
        "id": "rl-016",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Who tells the best jokes at your dinner table?"
    },
    {
        "id": "rl-017",
        "category": "relationships",
        "mood": "fun",
        "level": "beginner",
        "text": "Text message or voice note to say good morning?"
    },
    {
        "id": "rl-018",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather switch phones with your sibling or your partner for one day?"
    },
    {
        "id": "rl-019",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens when two people in your family want the same last snack?"
    },
    {
        "id": "rl-020",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, what funny nickname do parents often give their children?"
    },
    {
        "id": "rl-021",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how easily can your family make you laugh?"
    },
    {
        "id": "rl-022",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is one funny rule your parents had when you were younger?"
    },
    {
        "id": "rl-023",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather plan a family trip or let your parents plan everything?"
    },
    {
        "id": "rl-024",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you dance at family weddings or stay near the food table? Why?"
    },
    {
        "id": "rl-025",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who in your family always brings home the best snacks without asking?"
    },
    {
        "id": "rl-026",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could trade places with one family member tomorrow, who would it be?"
    },
    {
        "id": "rl-027",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when a relative forgets your name at a big party?"
    },
    {
        "id": "rl-028",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "Morning hugs or funny bedtime jokes with someone you love? Which is better?"
    },
    {
        "id": "rl-029",
        "category": "relationships",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, do people clap or sing loudly during birthday cake time?"
    },
    {
        "id": "rl-030",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "If your family made a short travel show, what funny job would everyone take?"
    },
    {
        "id": "rl-031",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather visit every aunt in one weekend or host everyone at home?"
    },
    {
        "id": "rl-032",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny story from your childhood do your parents still love telling new guests?"
    },
    {
        "id": "rl-033",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "What do you usually say when someone in your family asks who cooks best?"
    },
    {
        "id": "rl-034",
        "category": "relationships",
        "mood": "fun",
        "level": "advanced",
        "text": "From 1 to 10, how dramatic is your family group chat when planning dinner?"
    },
    {
        "id": "rl-035",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Who do you talk to first every morning?"
    },
    {
        "id": "rl-036",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Coffee walk or cozy sofa talk with someone special?"
    },
    {
        "id": "rl-037",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you live near your parents or far away?"
    },
    {
        "id": "rl-038",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite weekend plan with family?"
    },
    {
        "id": "rl-039",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how neat are your family members?"
    },
    {
        "id": "rl-040",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you call your grandparents every week? Why?"
    },
    {
        "id": "rl-041",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Long phone call or short sweet text? Why?"
    },
    {
        "id": "rl-042",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What smell reminds you of your childhood home?"
    },
    {
        "id": "rl-043",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you greet your parents in the morning?"
    },
    {
        "id": "rl-044",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "If you had a free Sunday, who would you visit?"
    },
    {
        "id": "rl-045",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do families eat together every night in your country?"
    },
    {
        "id": "rl-046",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Cooking together or ordering takeout together? Which is nicer?"
    },
    {
        "id": "rl-047",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "What is one kind thing someone did for you today?"
    },
    {
        "id": "rl-048",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather walk in the park or watch TV together?"
    },
    {
        "id": "rl-049",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Who gives the warmest hugs in your family?"
    },
    {
        "id": "rl-050",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you share books or clothes with your family?"
    },
    {
        "id": "rl-051",
        "category": "relationships",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how peaceful is Sunday morning at home?"
    },
    {
        "id": "rl-052",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, how do people usually spend a sunny afternoon with family?"
    },
    {
        "id": "rl-053",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer celebrating birthdays at home or in a quiet cafe? Why?"
    },
    {
        "id": "rl-054",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a simple daily habit that makes your home feel warm?"
    },
    {
        "id": "rl-055",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "When you were a kid, what bedtime story did someone read to you?"
    },
    {
        "id": "rl-056",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather write a handwritten letter or buy flowers for a loved one?"
    },
    {
        "id": "rl-057",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What small kindness from a partner or parent makes your whole week better?"
    },
    {
        "id": "rl-058",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "How often do you look through old family photo albums at home?"
    },
    {
        "id": "rl-059",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could invite one relative for tea tonight, who would you pick?"
    },
    {
        "id": "rl-060",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do when someone you love has a long, tired day?"
    },
    {
        "id": "rl-061",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how important is quiet time with your family?"
    },
    {
        "id": "rl-062",
        "category": "relationships",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is sitting together without phones hard or easy in your house? Why?"
    },
    {
        "id": "rl-063",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could spend one slow rainy weekend with your family, what would you do?"
    },
    {
        "id": "rl-064",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "How do families in your country welcome guests who stop by without calling first?"
    },
    {
        "id": "rl-065",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "What quiet moment with a parent or grandparent still brings a smile to your face?"
    },
    {
        "id": "rl-066",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think sharing small chores makes a couple feel closer over time? Why?"
    },
    {
        "id": "rl-067",
        "category": "relationships",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather have a big family house in the country or a small city flat?"
    },
    {
        "id": "rl-068",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Who taught you how to be kind?"
    },
    {
        "id": "rl-069",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a family feel truly happy?"
    },
    {
        "id": "rl-070",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you say thank you to your parents often? Why?"
    },
    {
        "id": "rl-071",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Nice words or helpful actions? Which shows love more?"
    },
    {
        "id": "rl-072",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is trust in love?"
    },
    {
        "id": "rl-073",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "What is your happiest memory with your mom or dad?"
    },
    {
        "id": "rl-074",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Who in your family always listens well when you talk?"
    },
    {
        "id": "rl-075",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Is listening carefully a good way to show care? Why?"
    },
    {
        "id": "rl-076",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "What one good lesson did your grandparents teach you?"
    },
    {
        "id": "rl-077",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather always forgive fast or talk it through?"
    },
    {
        "id": "rl-078",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Who in your life always makes you feel safe?"
    },
    {
        "id": "rl-079",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind promise do you keep every day?"
    },
    {
        "id": "rl-080",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "If you could hug anyone right now, who would it be?"
    },
    {
        "id": "rl-081",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you tell your family when you are proud of them?"
    },
    {
        "id": "rl-082",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "What do you do when someone you love feels sad?"
    },
    {
        "id": "rl-083",
        "category": "relationships",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how well do you keep your promises?"
    },
    {
        "id": "rl-084",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one kind habit your parents taught you that you still use today?"
    },
    {
        "id": "rl-085",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do you think saying sorry can make two people even closer?"
    },
    {
        "id": "rl-086",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, what wedding custom shows love and respect between two families?"
    },
    {
        "id": "rl-087",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "Spending lots of time together or giving space? Which helps a couple more?"
    },
    {
        "id": "rl-088",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could give one gift of time to your parents, what would you do?"
    },
    {
        "id": "rl-089",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you show love to someone without spending any money at all?"
    },
    {
        "id": "rl-090",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is your favorite family memory from a holiday when you were a child?"
    },
    {
        "id": "rl-091",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you find it easy to share happy news with your family first? Why?"
    },
    {
        "id": "rl-092",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how important is patience in a strong, happy relationship?"
    },
    {
        "id": "rl-093",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What do you do when you and a family member have different ideas?"
    },
    {
        "id": "rl-094",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "What makes a house feel like a warm home instead of just a building?"
    },
    {
        "id": "rl-095",
        "category": "relationships",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a partner who always agrees or one who listens honestly?"
    },
    {
        "id": "rl-096",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could thank one person from your childhood face to face, what would you say?"
    },
    {
        "id": "rl-097",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What is the best piece of advice about kindness that a relative ever shared with you?"
    },
    {
        "id": "rl-098",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "How has the way you show care for your parents changed since you grew older?"
    },
    {
        "id": "rl-099",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you believe two people can stay respectful and happy even with very different hobbies? Why?"
    },
    {
        "id": "rl-100",
        "category": "relationships",
        "mood": "deep",
        "level": "advanced",
        "text": "What traditions about family care in your country would you love to keep forever?"
    },
    {
        "id": "fr-001",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Movie night or game night with friends? Why?"
    },
    {
        "id": "fr-002",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who makes you laugh the hardest every time?"
    },
    {
        "id": "fr-003",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you send funny pictures to your friends every day?"
    },
    {
        "id": "fr-004",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather go bowling or sing karaoke with friends?"
    },
    {
        "id": "fr-005",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how funny is your best friend?"
    },
    {
        "id": "fr-006",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "What game did you play with friends after school?"
    },
    {
        "id": "fr-007",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Big group of friends or two close friends?"
    },
    {
        "id": "fr-008",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when your friend arrives super late?"
    },
    {
        "id": "fr-009",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like taking silly selfies with your friends? Why?"
    },
    {
        "id": "fr-010",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "If you and your friends won 100 dollars, what would you buy?"
    },
    {
        "id": "fr-011",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "In your country, where do young friends usually hang out?"
    },
    {
        "id": "fr-012",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather camp with friends or stay in a hotel?"
    },
    {
        "id": "fr-013",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite snack to share with friends?"
    },
    {
        "id": "fr-014",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good are you at keeping secrets?"
    },
    {
        "id": "fr-015",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Who always picks the best cafe in your friend group?"
    },
    {
        "id": "fr-016",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "Beach day or shopping mall with friends? Why?"
    },
    {
        "id": "fr-017",
        "category": "friendship",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when you forget a friend's birthday?"
    },
    {
        "id": "fr-018",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather take a road trip with friends or fly somewhere new together?"
    },
    {
        "id": "fr-019",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you wave at someone who was not a friend?"
    },
    {
        "id": "fr-020",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, how do friends usually celebrate a friend getting a new job?"
    },
    {
        "id": "fr-021",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how fast does your friend group answer messages at night?"
    },
    {
        "id": "fr-022",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you prefer playing sports or board games when friends visit your house? Why?"
    },
    {
        "id": "fr-023",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is a funny adventure you had with your school friends years ago?"
    },
    {
        "id": "fr-024",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you and your best friend opened a small shop, what would you sell?"
    },
    {
        "id": "fr-025",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Who in your group always forgets their wallet or phone at the table?"
    },
    {
        "id": "fr-026",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a friend who cooks well or one who drives everywhere?"
    },
    {
        "id": "fr-027",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever laughed too loudly with friends in a quiet place?"
    },
    {
        "id": "fr-028",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "Early morning hike or late night pizza with friends? Which sounds more fun?"
    },
    {
        "id": "fr-029",
        "category": "friendship",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, who usually pays the bill when friends eat lunch together?"
    },
    {
        "id": "fr-030",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "If your friend group made a movie about last summer, what would the title be?"
    },
    {
        "id": "fr-031",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "What do you and your friends usually do when nobody can agree on dinner?"
    },
    {
        "id": "fr-032",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather get lost in a new city with your best friend or tour alone?"
    },
    {
        "id": "fr-033",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "From 1 to 10, how likely are your friends to actually finish a planned weekend trip?"
    },
    {
        "id": "fr-034",
        "category": "friendship",
        "mood": "fun",
        "level": "advanced",
        "text": "What silly joke from school still makes you and your old friends laugh right away?"
    },
    {
        "id": "fr-035",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "How often do you meet your closest friends?"
    },
    {
        "id": "fr-036",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Tea shop or quiet park bench with a friend?"
    },
    {
        "id": "fr-037",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Where did you meet your very best friend?"
    },
    {
        "id": "fr-038",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you make new friends easily? Why or why not?"
    },
    {
        "id": "fr-039",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how easy is meeting people online?"
    },
    {
        "id": "fr-040",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What do you like talking about with your friends?"
    },
    {
        "id": "fr-041",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Weekend brunch or evening walk with a friend?"
    },
    {
        "id": "fr-042",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "How did you spend lunch breaks with friends at school?"
    },
    {
        "id": "fr-043",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you have friends who live in other countries?"
    },
    {
        "id": "fr-044",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "If a friend visited your town, where would you go?"
    },
    {
        "id": "fr-045",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "In your country, do neighbors often become good friends?"
    },
    {
        "id": "fr-046",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather text friends all day or meet once?"
    },
    {
        "id": "fr-047",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Who was the very first friend you ever made?"
    },
    {
        "id": "fr-048",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like studying with a friend or alone? Why?"
    },
    {
        "id": "fr-049",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how talkative are you with new friends?"
    },
    {
        "id": "fr-050",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a nice place to relax with friends?"
    },
    {
        "id": "fr-051",
        "category": "friendship",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you keep in touch with old classmates?"
    },
    {
        "id": "fr-052",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is an easy way to chat with someone new at work?"
    },
    {
        "id": "fr-053",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer friends with the same hobbies or totally different interests? Why?"
    },
    {
        "id": "fr-054",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, how do adults usually meet new friends outside of work?"
    },
    {
        "id": "fr-055",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do when you meet an old friend after many months apart?"
    },
    {
        "id": "fr-056",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather host a cozy dinner at home or meet friends at a park?"
    },
    {
        "id": "fr-057",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how comfortable are you sitting quietly beside a close friend?"
    },
    {
        "id": "fr-058",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you remember any kind teacher or classmate who made school fun for you?"
    },
    {
        "id": "fr-059",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could learn one new hobby with your friends, what would you pick?"
    },
    {
        "id": "fr-060",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you keep friendships alive when everyone has a very busy week?"
    },
    {
        "id": "fr-061",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "Online friends or neighborhood friends? What do you enjoy about each kind?"
    },
    {
        "id": "fr-062",
        "category": "friendship",
        "mood": "chill",
        "level": "intermediate",
        "text": "What happens when you and a friend borrow each other's clothes?"
    },
    {
        "id": "fr-063",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "What is one simple activity that helps strangers turn into good friends pretty quickly?"
    },
    {
        "id": "fr-064",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could live on the same street as your closest friends, how would weekends change?"
    },
    {
        "id": "fr-065",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "How do people in your country stay close to friends who move to another city?"
    },
    {
        "id": "fr-066",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer having friends from your own age group or different ages? Why?"
    },
    {
        "id": "fr-067",
        "category": "friendship",
        "mood": "chill",
        "level": "advanced",
        "text": "What small thing does a friend do that instantly makes a rainy day feel brighter?"
    },
    {
        "id": "fr-068",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes someone a truly good friend?"
    },
    {
        "id": "fr-069",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Can friends feel like real family too? Why?"
    },
    {
        "id": "fr-070",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you help a friend who feels worried?"
    },
    {
        "id": "fr-071",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is honesty with friends?"
    },
    {
        "id": "fr-072",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "One loyal friend or ten casual friends? Why?"
    },
    {
        "id": "fr-073",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Who is a friend you will never forget?"
    },
    {
        "id": "fr-074",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you tell your friends how much they matter?"
    },
    {
        "id": "fr-075",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "What nice thing did a friend teach you recently?"
    },
    {
        "id": "fr-076",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather give advice or just listen quietly?"
    },
    {
        "id": "fr-077",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "How do friends help each other in your country?"
    },
    {
        "id": "fr-078",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "What is your favorite memory with your best friend?"
    },
    {
        "id": "fr-079",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you forgive friends easily after a small mistake?"
    },
    {
        "id": "fr-080",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "If a friend needed help moving, would you go?"
    },
    {
        "id": "fr-081",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how good a listener are you?"
    },
    {
        "id": "fr-082",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind word cheers up your friend right away?"
    },
    {
        "id": "fr-083",
        "category": "friendship",
        "mood": "deep",
        "level": "beginner",
        "text": "Is trust built slowly or very fast? Why?"
    },
    {
        "id": "fr-084",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "How did a friend help you during a hard or busy time in your life?"
    },
    {
        "id": "fr-085",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What do you do when you notice a new person sitting alone at lunch?"
    },
    {
        "id": "fr-086",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is making good friends easier as a child or as an adult? Why?"
    },
    {
        "id": "fr-087",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, is there a special day or gift just to thank good friends?"
    },
    {
        "id": "fr-088",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could send a thank-you note to one old friend, who would get it?"
    },
    {
        "id": "fr-089",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "Honest feedback or gentle silence? Which do you want from your closest friend?"
    },
    {
        "id": "fr-090",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how much have your friends shaped the person you are today?"
    },
    {
        "id": "fr-091",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a happy childhood memory of sharing something special with a school friend?"
    },
    {
        "id": "fr-092",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do you think some friends stay close even when they live very far apart?"
    },
    {
        "id": "fr-093",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather travel far with a new friend or stay home with old friends?"
    },
    {
        "id": "fr-094",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "Have your friends ever cheered you up when you wanted to give up on something?"
    },
    {
        "id": "fr-095",
        "category": "friendship",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the best gift you ever gave a friend that did not cost much?"
    },
    {
        "id": "fr-096",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What good habit or way of thinking did you pick up from your best friend?"
    },
    {
        "id": "fr-097",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could talk to your old school friend again, what would you say?"
    },
    {
        "id": "fr-098",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you show a quiet friend that they are always welcome in your group?"
    },
    {
        "id": "fr-099",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think having friends from different countries changes how you see the world? Why?"
    },
    {
        "id": "fr-100",
        "category": "friendship",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one kind promise you always try to keep for the friends you care about?"
    },
    {
        "id": "ms-001",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Fast dance songs or slow love songs? Why?"
    },
    {
        "id": "ms-002",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you sing loudly in the shower?"
    },
    {
        "id": "ms-003",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is your favorite singer right now?"
    },
    {
        "id": "ms-004",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather play drums or electric guitar?"
    },
    {
        "id": "ms-005",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good is your singing voice?"
    },
    {
        "id": "ms-006",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "What song always makes you want to dance?"
    },
    {
        "id": "ms-007",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Live concert or listening at home with headphones?"
    },
    {
        "id": "ms-008",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens when you hear a song from your childhood?"
    },
    {
        "id": "ms-009",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you ever dance alone in your bedroom? Why?"
    },
    {
        "id": "ms-010",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "If you started a band, what instrument would you play?"
    },
    {
        "id": "ms-011",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "What is one famous dance song from your country?"
    },
    {
        "id": "ms-012",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather sing on stage or dance on TV?"
    },
    {
        "id": "ms-013",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how much do you enjoy karaoke?"
    },
    {
        "id": "ms-014",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "What cartoon song did you love as a kid?"
    },
    {
        "id": "ms-015",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Pop music or rock music? Which is better?"
    },
    {
        "id": "ms-016",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you sing along when driving or riding a bus?"
    },
    {
        "id": "ms-017",
        "category": "music",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when a shop plays your favorite song?"
    },
    {
        "id": "ms-018",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather only listen to one band or never hear live music again?"
    },
    {
        "id": "ms-019",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when a funny song gets stuck inside your head all day?"
    },
    {
        "id": "ms-020",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, what songs do people always play at big happy weddings?"
    },
    {
        "id": "ms-021",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how fast do you skip songs you do not like?"
    },
    {
        "id": "ms-022",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could sing one song with a famous singer, who would you pick?"
    },
    {
        "id": "ms-023",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you prefer singing songs in English or in your own language? Why?"
    },
    {
        "id": "ms-024",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever sung the wrong lyrics loudly in front of your friends?"
    },
    {
        "id": "ms-025",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Big outdoor music festival or small indoor club show? Which sounds more fun?"
    },
    {
        "id": "ms-026",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "What silly song from primary school can you still sing from start to end?"
    },
    {
        "id": "ms-027",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather wake up to drums every day or trumpet music at night?"
    },
    {
        "id": "ms-028",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you make special playlists for road trips, parties, or workout mornings? Why?"
    },
    {
        "id": "ms-029",
        "category": "music",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever danced at home and seen someone watching you?"
    },
    {
        "id": "ms-030",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "If your life played background music whenever you walked into a room, what would play?"
    },
    {
        "id": "ms-031",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "What happens in your car when your friend picks a song you do not know?"
    },
    {
        "id": "ms-032",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather perform a dance in front of strangers or sing karaoke at work?"
    },
    {
        "id": "ms-033",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "In your country, what old song do both grandparents and teenagers still happily sing together?"
    },
    {
        "id": "ms-034",
        "category": "music",
        "mood": "fun",
        "level": "advanced",
        "text": "From 1 to 10, how confident are you when you pretend to know a song's words?"
    },
    {
        "id": "ms-035",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Music or podcasts when you walk outside? Why?"
    },
    {
        "id": "ms-036",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "What song helps you relax after school or work?"
    },
    {
        "id": "ms-037",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you listen to music before going to sleep?"
    },
    {
        "id": "ms-038",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Big over-ear headphones or tiny wireless earbuds?"
    },
    {
        "id": "ms-039",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you like radio?"
    },
    {
        "id": "ms-040",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Can you play any musical instrument right now?"
    },
    {
        "id": "ms-041",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of music plays in cafes in your country?"
    },
    {
        "id": "ms-042",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Piano music or guitar music? Which feels calmer?"
    },
    {
        "id": "ms-043",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you wear headphones on the bus or train?"
    },
    {
        "id": "ms-044",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "If you could learn one instrument, which one?"
    },
    {
        "id": "ms-045",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite kind of podcast to hear?"
    },
    {
        "id": "ms-046",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you remember the first song you really loved?"
    },
    {
        "id": "ms-047",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Soft rain sounds or calm piano for studying?"
    },
    {
        "id": "ms-048",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "How many hours of music do you hear daily?"
    },
    {
        "id": "ms-049",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you like jazz?"
    },
    {
        "id": "ms-050",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather listen to stories or music on trips?"
    },
    {
        "id": "ms-051",
        "category": "music",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like quiet mornings or morning music? Why?"
    },
    {
        "id": "ms-052",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you usually discover new songs or interesting podcasts to listen to?"
    },
    {
        "id": "ms-053",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer listening to songs with words or music with only instruments? Why?"
    },
    {
        "id": "ms-054",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what traditional instrument has a sound that you really enjoy?"
    },
    {
        "id": "ms-055",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a great song to play during a quiet rainy afternoon indoors?"
    },
    {
        "id": "ms-056",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "When you were younger, did your family play music on car rides or at home?"
    },
    {
        "id": "ms-057",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather listen to one full album or shuffle many random songs?"
    },
    {
        "id": "ms-058",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how much does cafe music help you focus when reading?"
    },
    {
        "id": "ms-059",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do if you leave home and realize you forgot your headphones?"
    },
    {
        "id": "ms-060",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you started your own calm podcast, what everyday topic would you talk about?"
    },
    {
        "id": "ms-061",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "Are music records or CDs still popular in shops near you? Why?"
    },
    {
        "id": "ms-062",
        "category": "music",
        "mood": "chill",
        "level": "intermediate",
        "text": "Morning radio news or calm evening playlists? Which fits your daily schedule best?"
    },
    {
        "id": "ms-063",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do you think listening to podcasts has become so popular during daily walks and trips?"
    },
    {
        "id": "ms-064",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could attend one cozy outdoor concert anywhere this summer, who would you see?"
    },
    {
        "id": "ms-065",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "How has the way people buy and share music changed in your country over time?"
    },
    {
        "id": "ms-066",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you prefer listening to familiar old songs or searching for fresh singers every week? Why?"
    },
    {
        "id": "ms-067",
        "category": "music",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather spend an evening reading quietly or listening to a live guitar player?"
    },
    {
        "id": "ms-068",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "What song always makes you feel happy inside?"
    },
    {
        "id": "ms-069",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Can music help when you have a hard day? Why?"
    },
    {
        "id": "ms-070",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Great beat or meaningful words? Which matters more?"
    },
    {
        "id": "ms-071",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is music to you?"
    },
    {
        "id": "ms-072",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "What song reminds you of a happy family trip?"
    },
    {
        "id": "ms-073",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you share special songs with people you love?"
    },
    {
        "id": "ms-074",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "What movie song makes you smile every single time?"
    },
    {
        "id": "ms-075",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "In your country, do people sing together on holidays?"
    },
    {
        "id": "ms-076",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather hear music forever or read forever?"
    },
    {
        "id": "ms-077",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Can you love a song without knowing the words?"
    },
    {
        "id": "ms-078",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "If you could hear one live concert free, which one?"
    },
    {
        "id": "ms-079",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Does your music taste change with your mood?"
    },
    {
        "id": "ms-080",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "What soft song did your parents sing at bedtime?"
    },
    {
        "id": "ms-081",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how much can songs lift your mood?"
    },
    {
        "id": "ms-082",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you listen to music from other countries? Why?"
    },
    {
        "id": "ms-083",
        "category": "music",
        "mood": "deep",
        "level": "beginner",
        "text": "Old classic songs or brand new songs? Why?"
    },
    {
        "id": "ms-084",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do you think a simple song can bring back a clear childhood memory?"
    },
    {
        "id": "ms-085",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think music helps people from different countries feel like friends faster? Why?"
    },
    {
        "id": "ms-086",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one song you would share with a friend who needs a smile?"
    },
    {
        "id": "ms-087",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, how does traditional music teach young people about history and home?"
    },
    {
        "id": "ms-088",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could write a song for your hometown, what happy things would you mention?"
    },
    {
        "id": "ms-089",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how much did listening to songs help you practice English words?"
    },
    {
        "id": "ms-090",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Have you ever heard a song that made you think of home?"
    },
    {
        "id": "ms-091",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Singing together with a crowd or listening alone quietly? Which touches your heart more?"
    },
    {
        "id": "ms-092",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is there a singer or band whose songs always make you feel hopeful?"
    },
    {
        "id": "ms-093",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "What childhood concert, school show, or family song night do you still smile about?"
    },
    {
        "id": "ms-094",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a great voice or write songs that make millions smile?"
    },
    {
        "id": "ms-095",
        "category": "music",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do you think people keep playing the same songs for twenty or thirty years?"
    },
    {
        "id": "ms-096",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could save three songs for future families, which ones would you pick?"
    },
    {
        "id": "ms-097",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "How does sharing a favorite song with someone feel like sharing a small piece of yourself?"
    },
    {
        "id": "ms-098",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "What traditional song from your country makes you feel proud every time you hear it played?"
    },
    {
        "id": "ms-099",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think learning an instrument as a child teaches patience and teamwork?"
    },
    {
        "id": "ms-100",
        "category": "music",
        "mood": "deep",
        "level": "advanced",
        "text": "Why can we enjoy a song's feeling even in a language we do not know?"
    },
    {
        "id": "fd-001",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Spicy food or mild food? Why?"
    },
    {
        "id": "fd-002",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite midnight snack?"
    },
    {
        "id": "fd-003",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you put ketchup on almost everything?"
    },
    {
        "id": "fd-004",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather give up cheese or chocolate forever?"
    },
    {
        "id": "fd-005",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how spicy do you like noodles?"
    },
    {
        "id": "fd-006",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Rice or bread? Which do you eat more?"
    },
    {
        "id": "fd-007",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the best street food in your town?"
    },
    {
        "id": "fd-008",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like pineapple on pizza? Yes or no?"
    },
    {
        "id": "fd-009",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when you burn your toast?"
    },
    {
        "id": "fd-010",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "If you opened a food truck, what would you sell?"
    },
    {
        "id": "fd-011",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What sweet snack did you love after school?"
    },
    {
        "id": "fd-012",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how good is your cooking?"
    },
    {
        "id": "fd-013",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather eat tacos or sushi every Friday?"
    },
    {
        "id": "fd-014",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "Ice cream in a cup or a crunchy cone?"
    },
    {
        "id": "fd-015",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when your food is way too spicy?"
    },
    {
        "id": "fd-016",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "In your country, what snack do kids buy most?"
    },
    {
        "id": "fd-017",
        "category": "food",
        "mood": "fun",
        "level": "beginner",
        "text": "What is one food you could eat twice daily?"
    },
    {
        "id": "fd-018",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather eat cold pizza for breakfast or warm pancakes for dinner?"
    },
    {
        "id": "fd-019",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when a waiter brings food that looks even better next door?"
    },
    {
        "id": "fd-020",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, what popular street snack should every visitor try at least once?"
    },
    {
        "id": "fd-021",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how fast do you eat your favorite dessert when hungry?"
    },
    {
        "id": "fd-022",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever cooked a new dish and forgotten something important?"
    },
    {
        "id": "fd-023",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "If a chef offered to make any meal for you tonight, what would you ask?"
    },
    {
        "id": "fd-024",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you eat the best bite on your plate first or save it for last?"
    },
    {
        "id": "fd-025",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Chocolate cake or fruit pie? Which dessert wins at a birthday party?"
    },
    {
        "id": "fd-026",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny food rule did you follow when you were a small child?"
    },
    {
        "id": "fd-027",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have free coffee for life or free ice cream every summer?"
    },
    {
        "id": "fd-028",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "What snack do you always hide in the kitchen so nobody else takes it?"
    },
    {
        "id": "fd-029",
        "category": "food",
        "mood": "fun",
        "level": "intermediate",
        "text": "In your country, what sweet drink is super popular on hot sunny afternoons?"
    },
    {
        "id": "fd-030",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "What happens when you try copying a video recipe for the first time?"
    },
    {
        "id": "fd-031",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather judge a fun cake contest or cook in a busy street food stall?"
    },
    {
        "id": "fd-032",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "If every day of the week had to match one dish, what would Sunday taste like?"
    },
    {
        "id": "fd-033",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "From 1 to 10, how brave are you when ordering food you cannot read?"
    },
    {
        "id": "fd-034",
        "category": "food",
        "mood": "fun",
        "level": "advanced",
        "text": "What is one funny combination of foods that you enjoy even though friends laugh at it?"
    },
    {
        "id": "fd-035",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What do you usually eat for breakfast?"
    },
    {
        "id": "fd-036",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Hot soup or cold salad for lunch?"
    },
    {
        "id": "fd-037",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you cook at home every day? Why?"
    },
    {
        "id": "fd-038",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite drink with dinner?"
    },
    {
        "id": "fd-039",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you like tea?"
    },
    {
        "id": "fd-040",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What fresh fruit tastes best in summer?"
    },
    {
        "id": "fd-041",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Home cooking or eating at a restaurant?"
    },
    {
        "id": "fd-042",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What time do families eat dinner in your country?"
    },
    {
        "id": "fd-043",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you drink coffee in the morning?"
    },
    {
        "id": "fd-044",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What meal did your mom cook best?"
    },
    {
        "id": "fd-045",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "If you feel hungry right now, what sounds good?"
    },
    {
        "id": "fd-046",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer eating alone or with others? Why?"
    },
    {
        "id": "fd-047",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather bake bread or make fresh soup?"
    },
    {
        "id": "fd-048",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you enjoy grocery shopping?"
    },
    {
        "id": "fd-049",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "What warm food feels best on rainy days?"
    },
    {
        "id": "fd-050",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you pack lunch or buy it outside?"
    },
    {
        "id": "fd-051",
        "category": "food",
        "mood": "chill",
        "level": "beginner",
        "text": "Big breakfast or just a light snack?"
    },
    {
        "id": "fd-052",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one simple meal you can cook well in under twenty minutes?"
    },
    {
        "id": "fd-053",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, what do people typically eat and drink for a weekend breakfast?"
    },
    {
        "id": "fd-054",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you enjoy trying dishes from other countries when you eat out? Why?"
    },
    {
        "id": "fd-055",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What kitchen smell immediately makes you feel hungry and happy at home?"
    },
    {
        "id": "fd-056",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather shop at a sunny outdoor market or a big quiet supermarket?"
    },
    {
        "id": "fd-057",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how neat do you keep the kitchen while cooking dinner?"
    },
    {
        "id": "fd-058",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer following a recipe step by step or cooking by taste? Why?"
    },
    {
        "id": "fd-059",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you usually make when you open the fridge and see almost nothing inside?"
    },
    {
        "id": "fd-060",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could take a cooking class in one country, where would you go?"
    },
    {
        "id": "fd-061",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "When you were a child, what vegetable did you dislike that you enjoy now?"
    },
    {
        "id": "fd-062",
        "category": "food",
        "mood": "chill",
        "level": "intermediate",
        "text": "Cooking a slow Sunday stew or making fresh sandwiches? Which sounds nicer?"
    },
    {
        "id": "fd-063",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "How does eating a quiet meal with no phone nearby feel different from rushing lunch?"
    },
    {
        "id": "fd-064",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "In your country, how does food change from the summer months to the cold winter months?"
    },
    {
        "id": "fd-065",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could have your own small kitchen garden, what fresh herbs and plants would grow?"
    },
    {
        "id": "fd-066",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you like learning the story behind a dish before you taste it? Why?"
    },
    {
        "id": "fd-067",
        "category": "food",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather have a neighbor who bakes warm bread or grows sweet tomatoes?"
    },
    {
        "id": "fd-068",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What homemade meal tastes like home to you?"
    },
    {
        "id": "fd-069",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Is sharing dinner a way to show love? Why?"
    },
    {
        "id": "fd-070",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Who taught you how to cook your first dish?"
    },
    {
        "id": "fd-071",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Fancy dinner out or mom's home cooking? Why?"
    },
    {
        "id": "fd-072",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how happy does good food make you?"
    },
    {
        "id": "fd-073",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What special dish brings your whole family together?"
    },
    {
        "id": "fd-074",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you remember a happy picnic from your childhood?"
    },
    {
        "id": "fd-075",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What holiday food do people love in your country?"
    },
    {
        "id": "fd-076",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "If you cooked for someone special, what would you make?"
    },
    {
        "id": "fd-077",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like baking sweets for people you care about?"
    },
    {
        "id": "fd-078",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What do you do to cheer up a hungry friend?"
    },
    {
        "id": "fd-079",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather share your last cookie or eat it?"
    },
    {
        "id": "fd-080",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is family dinner time?"
    },
    {
        "id": "fd-081",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What sweet treat reminds you of your grandparents?"
    },
    {
        "id": "fd-082",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "Is cooking together fun or hard for you? Why?"
    },
    {
        "id": "fd-083",
        "category": "food",
        "mood": "deep",
        "level": "beginner",
        "text": "What one dish makes you proud of your country?"
    },
    {
        "id": "fd-084",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do you think food made by family often tastes better than restaurant food?"
    },
    {
        "id": "fd-085",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one old family recipe you want to learn and pass down someday?"
    },
    {
        "id": "fd-086",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, how do people show kindness to neighbors using food or sweets?"
    },
    {
        "id": "fd-087",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you believe sitting around one table helps people talk more openly? Why?"
    },
    {
        "id": "fd-088",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is a happy childhood memory connected to helping someone cook in the kitchen?"
    },
    {
        "id": "fd-089",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could invite three guests from any country for dinner, what would you serve?"
    },
    {
        "id": "fd-090",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "A meal cooked with care or a gift wrapped in ribbon? Which means more?"
    },
    {
        "id": "fd-091",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how strongly does a taste or smell bring back old memories?"
    },
    {
        "id": "fd-092",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What do you say when someone shares their favorite food from home with you?"
    },
    {
        "id": "fd-093",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather eat a simple meal with good company or fancy food alone?"
    },
    {
        "id": "fd-094",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think learning to cook simple healthy meals should start in school? Why?"
    },
    {
        "id": "fd-095",
        "category": "food",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the nicest meal someone ever cooked for you when you felt tired?"
    },
    {
        "id": "fd-096",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could cook one childhood dish for the whole world, what would it be?"
    },
    {
        "id": "fd-097",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "How does eating food from home help people feel close to family far away?"
    },
    {
        "id": "fd-098",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "What lesson about sharing or patience did you learn around your family dining table?"
    },
    {
        "id": "fd-099",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think trying someone's homemade food is a warm way to show respect? Why?"
    },
    {
        "id": "fd-100",
        "category": "food",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could taste one family meal again, which special dish would you choose?"
    },
    {
        "id": "tc-001",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Big phone screen or small phone screen? Why?"
    },
    {
        "id": "tc-002",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather lose your phone or your wallet?"
    },
    {
        "id": "tc-003",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What app do you close first at 2 percent battery?"
    },
    {
        "id": "tc-004",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how messy is your photo album?"
    },
    {
        "id": "tc-005",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Voice message or short text message? Which is better?"
    },
    {
        "id": "tc-006",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a flying car or smart glasses?"
    },
    {
        "id": "tc-007",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest video you watched online recently?"
    },
    {
        "id": "tc-008",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you ever talk to your phone like a person?"
    },
    {
        "id": "tc-009",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how many open tabs do you keep?"
    },
    {
        "id": "tc-010",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather own a talking fridge or singing mirror?"
    },
    {
        "id": "tc-011",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What game on your phone do you enjoy most?"
    },
    {
        "id": "tc-012",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Have you ever sent a text to the wrong chat?"
    },
    {
        "id": "tc-013",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you take lots of photos of your meals?"
    },
    {
        "id": "tc-014",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "Fast laptop or huge TV screen? Which wins?"
    },
    {
        "id": "tc-015",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What was the very first phone you ever owned?"
    },
    {
        "id": "tc-016",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny phone stickers are popular in your country?"
    },
    {
        "id": "tc-017",
        "category": "tech",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when Wi-Fi stops during a video?"
    },
    {
        "id": "tc-018",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather give up music apps or video apps for one week?"
    },
    {
        "id": "tc-019",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever dropped your phone on your face while lying in bed?"
    },
    {
        "id": "tc-020",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you pick a smart watch that jokes or shoes that tie themselves?"
    },
    {
        "id": "tc-021",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how often do you fix tech by restarting it?"
    },
    {
        "id": "tc-022",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What food delivery app do most people in your city like to use?"
    },
    {
        "id": "tc-023",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny typo or wrong text made your friends laugh this year?"
    },
    {
        "id": "tc-024",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather use a 1995 phone or jump ahead fifty years?"
    },
    {
        "id": "tc-025",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What was the coolest video game or electronic toy you wanted as a kid?"
    },
    {
        "id": "tc-026",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could build one silly robot helper at home, what would it do?"
    },
    {
        "id": "tc-027",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which cartoon robot or movie computer would make the best everyday friend?"
    },
    {
        "id": "tc-028",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you check your phone right away every time a sound wakes it up?"
    },
    {
        "id": "tc-029",
        "category": "tech",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens when your headphones stop working right before a long bus trip?"
    },
    {
        "id": "tc-030",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "If every home gets one smart AI robot next year, what chores should it do?"
    },
    {
        "id": "tc-031",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather let AI pick your weekend plans or your clothes every morning?"
    },
    {
        "id": "tc-032",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "How do you explain a simple phone update to a grandparent without getting lost?"
    },
    {
        "id": "tc-033",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "What new app or online trend is making everyone laugh in your country right now?"
    },
    {
        "id": "tc-034",
        "category": "tech",
        "mood": "fun",
        "level": "advanced",
        "text": "Is it more fun to try new gadgets right away or wait for lower prices?"
    },
    {
        "id": "tc-035",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What app do you open first every morning?"
    },
    {
        "id": "tc-036",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "How many hours do you use your phone each day?"
    },
    {
        "id": "tc-037",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Laptop or tablet for watching movies? Why?"
    },
    {
        "id": "tc-038",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you use dark mode on your phone?"
    },
    {
        "id": "tc-039",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Which chat app is most popular where you live?"
    },
    {
        "id": "tc-040",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how clean is your email inbox?"
    },
    {
        "id": "tc-041",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you charge your phone next to your bed?"
    },
    {
        "id": "tc-042",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of short videos do you like to watch?"
    },
    {
        "id": "tc-043",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Headphones or phone speaker when relaxing at home?"
    },
    {
        "id": "tc-044",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like smart home lights? Why or why not?"
    },
    {
        "id": "tc-045",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What computer class activity did you enjoy in school?"
    },
    {
        "id": "tc-046",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "How often do you delete old photos from your phone?"
    },
    {
        "id": "tc-047",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Which music app feels easiest for you to use?"
    },
    {
        "id": "tc-048",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do people pay with their phones often in your country?"
    },
    {
        "id": "tc-049",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how fast can you type on a phone?"
    },
    {
        "id": "tc-050",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you watch cooking or travel videos before sleep?"
    },
    {
        "id": "tc-051",
        "category": "tech",
        "mood": "chill",
        "level": "beginner",
        "text": "What small gadget would make your kitchen easier to use?"
    },
    {
        "id": "tc-052",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you usually keep track of birthdays, plans, and daily shopping lists?"
    },
    {
        "id": "tc-053",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer paying in cash or tapping your phone at small local shops?"
    },
    {
        "id": "tc-054",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do older people in your family usually stay in touch using phones?"
    },
    {
        "id": "tc-055",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you remember the first website or game you loved on a computer?"
    },
    {
        "id": "tc-056",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you turn off app alerts when you want quiet time in the evening?"
    },
    {
        "id": "tc-057",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which helpful phone feature saves you the most time during a normal week?"
    },
    {
        "id": "tc-058",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how tidy are the apps on your home screen?"
    },
    {
        "id": "tc-059",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer learning a recipe from a video or a written page?"
    },
    {
        "id": "tc-060",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple invention would make your morning bus or train ride nicer?"
    },
    {
        "id": "tc-061",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "Are shared bikes or scooters easy to rent in your town using an app?"
    },
    {
        "id": "tc-062",
        "category": "tech",
        "mood": "chill",
        "level": "intermediate",
        "text": "How did your family take photos together before everyone had a phone camera?"
    },
    {
        "id": "tc-063",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "What small habit helps you spend less time scrolling on your phone before bed?"
    },
    {
        "id": "tc-064",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think smart devices help people rest more or actually keep us busier?"
    },
    {
        "id": "tc-065",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "What tiring part of travel would you love future technology to make calm and smooth?"
    },
    {
        "id": "tc-066",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "When choosing a new laptop or phone, do you care more about battery or camera?"
    },
    {
        "id": "tc-067",
        "category": "tech",
        "mood": "chill",
        "level": "advanced",
        "text": "Which older piece of tech from your childhood do you still miss using today?"
    },
    {
        "id": "tc-068",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Can you enjoy one full day without the internet?"
    },
    {
        "id": "tc-069",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "What future invention do you hope doctors make soon?"
    },
    {
        "id": "tc-070",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Who do you call most often on your phone?"
    },
    {
        "id": "tc-071",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Meet a friend in person or video call? Why?"
    },
    {
        "id": "tc-072",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "How has the internet changed shopping in your hometown?"
    },
    {
        "id": "tc-073",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "What old photo on your phone makes you smile?"
    },
    {
        "id": "tc-074",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how much do you trust AI today?"
    },
    {
        "id": "tc-075",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Do video calls help you feel close to faraway family?"
    },
    {
        "id": "tc-076",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "What online video taught you something useful this year?"
    },
    {
        "id": "tc-077",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of robot could help older people at home?"
    },
    {
        "id": "tc-078",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you put your phone away during family dinner?"
    },
    {
        "id": "tc-079",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have fast internet or quiet green streets?"
    },
    {
        "id": "tc-080",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "Do schools in your country use tablets or mostly paper?"
    },
    {
        "id": "tc-081",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you feel when your phone breaks for two days?"
    },
    {
        "id": "tc-082",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "What is the best gift technology gave your family?"
    },
    {
        "id": "tc-083",
        "category": "tech",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how happy are you with online life?"
    },
    {
        "id": "tc-084",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do smartphones bring friends closer together or make meals quieter than before?"
    },
    {
        "id": "tc-085",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "If AI could translate every language right away, where would you travel first?"
    },
    {
        "id": "tc-086",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "What simple safety tip about the internet would you teach a young child?"
    },
    {
        "id": "tc-087",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How did online classes or video calls change life in your country recently?"
    },
    {
        "id": "tc-088",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you check whether a photo or story online is truly real?"
    },
    {
        "id": "tc-089",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you prefer keeping family photos in printed albums or saved safely online?"
    },
    {
        "id": "tc-090",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather learn a skill from a human teacher or smart computer?"
    },
    {
        "id": "tc-091",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "What everyday problem in your city do you wish a smart invention fixed?"
    },
    {
        "id": "tc-092",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how well do you balance screen time and outdoor time?"
    },
    {
        "id": "tc-093",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "If your whole town lost power for one weekend, what would people do together?"
    },
    {
        "id": "tc-094",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the kindest message or comment a stranger ever wrote to you online?"
    },
    {
        "id": "tc-095",
        "category": "tech",
        "mood": "deep",
        "level": "intermediate",
        "text": "How did you learn to use a computer, and who helped you start?"
    },
    {
        "id": "tc-096",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "In twenty years, what simple thing about home life do you hope never disappears?"
    },
    {
        "id": "tc-097",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think people can stay close friends if they only ever meet online?"
    },
    {
        "id": "tc-098",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "What kind of free online learning tool would help most people in your country?"
    },
    {
        "id": "tc-099",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather live in a smart home or control everything by hand yourself?"
    },
    {
        "id": "tc-100",
        "category": "tech",
        "mood": "deep",
        "level": "advanced",
        "text": "When helping someone who struggles with phones, what makes them feel relaxed and safe?"
    },
    {
        "id": "bk-001",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Funny comic books or exciting adventure stories? Why?"
    },
    {
        "id": "bk-002",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather live inside a fairy tale or space story?"
    },
    {
        "id": "bk-003",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how often do you judge a book cover?"
    },
    {
        "id": "bk-004",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you smell new books inside a bookshop?"
    },
    {
        "id": "bk-005",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Who is your favorite cartoon or comic book hero?"
    },
    {
        "id": "bk-006",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather read one huge book or ten tiny ones?"
    },
    {
        "id": "bk-007",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens when you fall asleep holding a book?"
    },
    {
        "id": "bk-008",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Short funny stories or long mystery novels? Why?"
    },
    {
        "id": "bk-009",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you ever buy books and never open them?"
    },
    {
        "id": "bk-010",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how big is your unread book pile?"
    },
    {
        "id": "bk-011",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "What cute thing do you use as a bookmark?"
    },
    {
        "id": "bk-012",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you ever peek at the last page of a story?"
    },
    {
        "id": "bk-013",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny story from childhood do you still love?"
    },
    {
        "id": "bk-014",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Which famous comic book is huge in your country?"
    },
    {
        "id": "bk-015",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather write a funny book or draw a comic?"
    },
    {
        "id": "bk-016",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you fold page corners or use a real bookmark?"
    },
    {
        "id": "bk-017",
        "category": "books",
        "mood": "fun",
        "level": "beginner",
        "text": "What movie made you want to read the book?"
    },
    {
        "id": "bk-018",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather swap lives with a magic wizard or a clever detective?"
    },
    {
        "id": "bk-019",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever laughed out loud while reading a book on a quiet bus?"
    },
    {
        "id": "bk-020",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which animal in a children's story would make the funniest roommate for you?"
    },
    {
        "id": "bk-021",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you forgot your bookmark at home, what strange object would you use instead?"
    },
    {
        "id": "bk-022",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how often do you walk into a bookstore just to look?"
    },
    {
        "id": "bk-023",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you like guessing who did it before the end of a mystery story?"
    },
    {
        "id": "bk-024",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What popular children's book or comic from your country should every visitor read?"
    },
    {
        "id": "bk-025",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather own a bookstore with a cafe or a cozy treehouse library?"
    },
    {
        "id": "bk-026",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "If someone turned your week into a comic strip, what would be the title?"
    },
    {
        "id": "bk-027",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you prefer reading books full of pictures or imagining every face by yourself?"
    },
    {
        "id": "bk-028",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever stayed up way too late because one more chapter turned into ten?"
    },
    {
        "id": "bk-029",
        "category": "books",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest gift book or joke book you ever gave a friend?"
    },
    {
        "id": "bk-030",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could invite one book character over for dinner, who would you pick?"
    },
    {
        "id": "bk-031",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "Have you ever read a book after seeing the movie and been surprised by it?"
    },
    {
        "id": "bk-032",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather meet the writer of your favorite story or visit the town inside it?"
    },
    {
        "id": "bk-033",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "How would you tell your favorite book's whole story in just ten short seconds?"
    },
    {
        "id": "bk-034",
        "category": "books",
        "mood": "fun",
        "level": "advanced",
        "text": "What kind of playful surprise makes a light comic or adventure novel hard to put down?"
    },
    {
        "id": "bk-035",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Paper books or reading on your phone? Why?"
    },
    {
        "id": "bk-036",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Where is your favorite quiet place to read?"
    },
    {
        "id": "bk-037",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like reading before you go to sleep?"
    },
    {
        "id": "bk-038",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What drink tastes best while reading a good book?"
    },
    {
        "id": "bk-039",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Library or cozy bookshop? Which do you like more?"
    },
    {
        "id": "bk-040",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "How many pages do you usually read at once?"
    },
    {
        "id": "bk-041",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy listening to audio books while walking?"
    },
    {
        "id": "bk-042",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you like libraries?"
    },
    {
        "id": "bk-043",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of story helps you relax after school?"
    },
    {
        "id": "bk-044",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Are public libraries easy to find in your city?"
    },
    {
        "id": "bk-045",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you read magazines, newspapers, or books more often?"
    },
    {
        "id": "bk-046",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Morning reading or rainy Sunday afternoon reading? Which one?"
    },
    {
        "id": "bk-047",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What was the last book or story you finished?"
    },
    {
        "id": "bk-048",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like reading on the bus or train?"
    },
    {
        "id": "bk-049",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how fast do you read English?"
    },
    {
        "id": "bk-050",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "What simple English book would you like to try?"
    },
    {
        "id": "bk-051",
        "category": "books",
        "mood": "chill",
        "level": "beginner",
        "text": "Did you have a small library at your school?"
    },
    {
        "id": "bk-052",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer borrowing books from friends or buying your own copy to keep?"
    },
    {
        "id": "bk-053",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What time of day feels easiest for you to sit still and read quietly?"
    },
    {
        "id": "bk-054",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like writing notes or drawing tiny stars under lines in your books?"
    },
    {
        "id": "bk-055",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Is there a famous street or neighborhood full of bookshops in your home country?"
    },
    {
        "id": "bk-056",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What was your favorite book corner or reading spot when you were a child?"
    },
    {
        "id": "bk-057",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like having soft rain sounds or total quiet while you are reading?"
    },
    {
        "id": "bk-058",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how nice is reading outside on sunny park grass?"
    },
    {
        "id": "bk-059",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer fiction stories made up for fun or true books about real people?"
    },
    {
        "id": "bk-060",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you usually pick your next book when you finish a good one?"
    },
    {
        "id": "bk-061",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather read one chapter every night or finish a book on Sunday?"
    },
    {
        "id": "bk-062",
        "category": "books",
        "mood": "chill",
        "level": "intermediate",
        "text": "What kind of cozy dream home bookshelf would you build if you had space?"
    },
    {
        "id": "bk-063",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "How does reading a book in English feel different from reading in your first language?"
    },
    {
        "id": "bk-064",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "When you start a book and stop liking it, do you quit or finish anyway?"
    },
    {
        "id": "bk-065",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think local libraries are still important places for neighbors to meet and rest?"
    },
    {
        "id": "bk-066",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you enjoy joining a small friendly book club that meets once every month?"
    },
    {
        "id": "bk-067",
        "category": "books",
        "mood": "chill",
        "level": "advanced",
        "text": "How do people in your country usually find calm reading time during busy work weeks?"
    },
    {
        "id": "bk-068",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "What book taught you a kind lesson about life?"
    },
    {
        "id": "bk-069",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Who read bedtime stories to you as a child?"
    },
    {
        "id": "bk-070",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like happy endings or surprise endings more?"
    },
    {
        "id": "bk-071",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "What book do you want to read again someday?"
    },
    {
        "id": "bk-072",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Which old folk story is famous in your country?"
    },
    {
        "id": "bk-073",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Can one good book cheer you up on hard days?"
    },
    {
        "id": "bk-074",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "What do you prefer to learn from books today?"
    },
    {
        "id": "bk-075",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how much do books help you?"
    },
    {
        "id": "bk-076",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather write a love story or life story?"
    },
    {
        "id": "bk-077",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "What book would you gift to your best friend?"
    },
    {
        "id": "bk-078",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you share good quotes with friends and family?"
    },
    {
        "id": "bk-079",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "True life story or magical dream world? Why?"
    },
    {
        "id": "bk-080",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "Have you ever cried happy tears from a story?"
    },
    {
        "id": "bk-081",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "What famous writer comes from your country or city?"
    },
    {
        "id": "bk-082",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is reading for kids?"
    },
    {
        "id": "bk-083",
        "category": "books",
        "mood": "deep",
        "level": "beginner",
        "text": "What story from school do you still remember clearly?"
    },
    {
        "id": "bk-084",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "What old tale from your country teaches children to be brave and kind?"
    },
    {
        "id": "bk-085",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you wrote a short book about your life so far, what would it teach?"
    },
    {
        "id": "bk-086",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which book helped you understand a friend, parent, or new country a little better?"
    },
    {
        "id": "bk-087",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think reading stories makes people gentler listeners when talking with others?"
    },
    {
        "id": "bk-088",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "What simple skill from a how-to book helped you in your real daily life?"
    },
    {
        "id": "bk-089",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather remember every fact you read or feel every story deeply?"
    },
    {
        "id": "bk-090",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Who was the first person who gave you a book you truly treasured?"
    },
    {
        "id": "bk-091",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how much do stories shape our dreams for the future?"
    },
    {
        "id": "bk-092",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think reading printed books with children creates warmer memories than using screens?"
    },
    {
        "id": "bk-093",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happens in your mind when you read a really warm and hopeful chapter?"
    },
    {
        "id": "bk-094",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Is there one small sentence from a book that stayed in your heart forever?"
    },
    {
        "id": "bk-095",
        "category": "books",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which book or topic do you dream about reading once you have more free time?"
    },
    {
        "id": "bk-096",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think people from different countries still love the exact same fairy tales?"
    },
    {
        "id": "bk-097",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one book from your home culture you hope the whole world gets to read?"
    },
    {
        "id": "bk-098",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could keep only three books on your shelf forever, what kinds would you choose?"
    },
    {
        "id": "bk-099",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "What do you think young people learn from telling stories aloud that videos cannot give?"
    },
    {
        "id": "bk-100",
        "category": "books",
        "mood": "deep",
        "level": "advanced",
        "text": "When you finish a truly moving book, how do you like to carry its message forward?"
    },
    {
        "id": "wk-001",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather be a baker or an airplane pilot?"
    },
    {
        "id": "wk-002",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What fun job did you want when you were eight?"
    },
    {
        "id": "wk-003",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Morning shift or night shift? Which fits you better?"
    },
    {
        "id": "wk-004",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how neat is your desk today?"
    },
    {
        "id": "wk-005",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What snack keeps you awake while studying English?"
    },
    {
        "id": "wk-006",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you doodle small pictures in your notebook during class?"
    },
    {
        "id": "wk-007",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens when you forget to mute yourself on a call?"
    },
    {
        "id": "wk-008",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Work in pajamas or wear fancy suits? Which one?"
    },
    {
        "id": "wk-009",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather test ice cream or test video games?"
    },
    {
        "id": "wk-010",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What was the funniest rule at your old school?"
    },
    {
        "id": "wk-011",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how sleepy are you on Mondays?"
    },
    {
        "id": "wk-012",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite fun word in English so far?"
    },
    {
        "id": "wk-013",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you ever make funny mistakes when speaking English?"
    },
    {
        "id": "wk-014",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Which holiday break from school do kids love most?"
    },
    {
        "id": "wk-015",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Small cozy cafe or giant bright office building? Why?"
    },
    {
        "id": "wk-016",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do during a boring five-minute meeting?"
    },
    {
        "id": "wk-017",
        "category": "career",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather skip exams forever or skip homework forever?"
    },
    {
        "id": "wk-018",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever waved back at a teacher who was waving behind you?"
    },
    {
        "id": "wk-019",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could open a cute little shop on your street, what would you sell?"
    },
    {
        "id": "wk-020",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather work four long days or five short sunny days every week?"
    },
    {
        "id": "wk-021",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What silly nickname did your classmates give a teacher or subject at school?"
    },
    {
        "id": "wk-022",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how loud is lunchtime at work or school back home?"
    },
    {
        "id": "wk-023",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Have you ever studied the wrong page the night before a big class quiz?"
    },
    {
        "id": "wk-024",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather work with cute dogs all day or travel to new hotels?"
    },
    {
        "id": "wk-025",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens in your mind five minutes before a lunch break finally starts?"
    },
    {
        "id": "wk-026",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which funny English word sounds completely different from how it is spelled?"
    },
    {
        "id": "wk-027",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you take lots of neat colored notes or scribble messily on scrap paper?"
    },
    {
        "id": "wk-028",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "What fun office snack or drink tradition do coworkers share in your country?"
    },
    {
        "id": "wk-029",
        "category": "career",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could swap jobs with a movie star for one day, what comes first?"
    },
    {
        "id": "wk-030",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "If you won enough money to stop working, what fun job would you do anyway?"
    },
    {
        "id": "wk-031",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny rule would you add right away if you became the school principal tomorrow?"
    },
    {
        "id": "wk-032",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather teach a classroom full of tiny kids or playful tired adults?"
    },
    {
        "id": "wk-033",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "What happens during a video work call that secretly makes everyone smile at their desk?"
    },
    {
        "id": "wk-034",
        "category": "career",
        "mood": "fun",
        "level": "advanced",
        "text": "Which cool skill that is not taught in school would make life way more fun?"
    },
    {
        "id": "wk-035",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Work from home or go to an office? Why?"
    },
    {
        "id": "wk-036",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What was your favorite subject when you were in school?"
    },
    {
        "id": "wk-037",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you usually practice speaking English each week?"
    },
    {
        "id": "wk-038",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Study alone in silence or study with good friends?"
    },
    {
        "id": "wk-039",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like drinking coffee or tea while working?"
    },
    {
        "id": "wk-040",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What time do most workplaces open in your country?"
    },
    {
        "id": "wk-041",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how hard is English pronunciation?"
    },
    {
        "id": "wk-042",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer listening to podcasts or watching lessons?"
    },
    {
        "id": "wk-043",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What is one new English word you learned today?"
    },
    {
        "id": "wk-044",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do students wear uniforms in schools in your country?"
    },
    {
        "id": "wk-045",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "How long does it take you to reach work?"
    },
    {
        "id": "wk-046",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What kind of pen or notebook do you love?"
    },
    {
        "id": "wk-047",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like taking short breaks while studying? Why?"
    },
    {
        "id": "wk-048",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how calm is your typical morning?"
    },
    {
        "id": "wk-049",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "What hobby skill would you love to learn next?"
    },
    {
        "id": "wk-050",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Writing with a pen or typing on a keyboard?"
    },
    {
        "id": "wk-051",
        "category": "career",
        "mood": "chill",
        "level": "beginner",
        "text": "Did you enjoy school field trips as a kid?"
    },
    {
        "id": "wk-052",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is your favorite quiet place to sit down and study on a weekend?"
    },
    {
        "id": "wk-053",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer learning by watching videos, reading steps, or trying things by hand?"
    },
    {
        "id": "wk-054",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "How long is a normal lunch break for workers or students in your country?"
    },
    {
        "id": "wk-055",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What small daily study habit helped you improve your English the most so far?"
    },
    {
        "id": "wk-056",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like listening to soft music without words while you read or study?"
    },
    {
        "id": "wk-057",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how helpful are study to-do lists for finishing your daily tasks?"
    },
    {
        "id": "wk-058",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What job did your parents or grandparents do when you were growing up?"
    },
    {
        "id": "wk-059",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a short walk to work or a higher-paying job far away?"
    },
    {
        "id": "wk-060",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What cozy lunch do people usually bring to work or school in your country?"
    },
    {
        "id": "wk-061",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you remember the very first money you ever earned from doing a small job?"
    },
    {
        "id": "wk-062",
        "category": "career",
        "mood": "chill",
        "level": "intermediate",
        "text": "What easy tip would you give a friend who feels shy starting English chats?"
    },
    {
        "id": "wk-063",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you decide what new habit or skill deserves your evening time after work?"
    },
    {
        "id": "wk-064",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "When you work with teammates, what makes a normal day feel relaxed and smooth?"
    },
    {
        "id": "wk-065",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather stay great at one familiar job or try three different careers?"
    },
    {
        "id": "wk-066",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "What simple thing about school days back in your country do you remember most warmly?"
    },
    {
        "id": "wk-067",
        "category": "career",
        "mood": "chill",
        "level": "advanced",
        "text": "How has learning English opened up small everyday joys like movies, music, or new friends?"
    },
    {
        "id": "wk-068",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Who was a kind teacher you will always remember?"
    },
    {
        "id": "wk-069",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one dream job you still hope for?"
    },
    {
        "id": "wk-070",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you feel proud when you speak English well?"
    },
    {
        "id": "wk-071",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What skill do you hope to learn next year?"
    },
    {
        "id": "wk-072",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Kind boss or high pay? Which matters more?"
    },
    {
        "id": "wk-073",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do you want to speak English better?"
    },
    {
        "id": "wk-074",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how excited are you to learn new things?"
    },
    {
        "id": "wk-075",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Which job helps people most in your hometown?"
    },
    {
        "id": "wk-076",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What made you feel happy on your first job?"
    },
    {
        "id": "wk-077",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like helping new friends learn something?"
    },
    {
        "id": "wk-078",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather lead a team or help quietly?"
    },
    {
        "id": "wk-079",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What good advice did your parents give about work?"
    },
    {
        "id": "wk-080",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "Is English an important skill in your country?"
    },
    {
        "id": "wk-081",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how confident are you speaking English?"
    },
    {
        "id": "wk-082",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What happens when you learn from a small mistake?"
    },
    {
        "id": "wk-083",
        "category": "career",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of work makes you feel truly useful?"
    },
    {
        "id": "wk-084",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one kind thing a coworker or classmate did that really helped you?"
    },
    {
        "id": "wk-085",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think students in your country have too much homework or just enough?"
    },
    {
        "id": "wk-086",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What keeps you trying when learning a new language feels slow or tiring?"
    },
    {
        "id": "wk-087",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could teach one useful class to teenagers, what would you choose?"
    },
    {
        "id": "wk-088",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how good is the work-and-rest balance where you live today?"
    },
    {
        "id": "wk-089",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What made you feel proudest about something you finished at school or work?"
    },
    {
        "id": "wk-090",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have lots of free time or build a big business someday?"
    },
    {
        "id": "wk-091",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "Who outside of school taught you a life lesson you still use every day?"
    },
    {
        "id": "wk-092",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What job do you respect the most even if people forget to say thank you?"
    },
    {
        "id": "wk-093",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think making mistakes aloud is actually the fastest way to learn English?"
    },
    {
        "id": "wk-094",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small goal would make you smile warmly at the end of this year?"
    },
    {
        "id": "wk-095",
        "category": "career",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you cheer yourself up when a busy work day does not go right?"
    },
    {
        "id": "wk-096",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What qualities turn a regular teacher into someone students remember kindly for thirty years?"
    },
    {
        "id": "wk-097",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could give one warm piece of advice to your teenage self, what is it?"
    },
    {
        "id": "wk-098",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "How can a workplace make shy new workers feel welcome during their very first week?"
    },
    {
        "id": "wk-099",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "Do you think people can keep learning brand-new skills happily at any age in life?"
    },
    {
        "id": "wk-100",
        "category": "career",
        "mood": "deep",
        "level": "advanced",
        "text": "What kind of everyday work makes you feel like you helped someone else's day?"
    },
    {
        "id": "md-001",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Dance to loud music or sing in the shower?"
    },
    {
        "id": "md-002",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What small thing makes you laugh almost every day?"
    },
    {
        "id": "md-003",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have more energy or more sleep?"
    },
    {
        "id": "md-004",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how happy are you right now?"
    },
    {
        "id": "md-005",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you ever smile at dogs walking on the street?"
    },
    {
        "id": "md-006",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What fun treat cheers you up in five minutes?"
    },
    {
        "id": "md-007",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Sunny beach day or cool rainy movie day? Why?"
    },
    {
        "id": "md-008",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What happens when you wake up ten minutes late?"
    },
    {
        "id": "md-009",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Are you a happy morning person or night owl?"
    },
    {
        "id": "md-010",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What silly song always puts you in a good mood?"
    },
    {
        "id": "md-011",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how easy is it to make you smile?"
    },
    {
        "id": "md-012",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather stay forever curious or always calm?"
    },
    {
        "id": "md-013",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you talk to yourself when looking for your keys?"
    },
    {
        "id": "md-014",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny family saying makes people laugh back home?"
    },
    {
        "id": "md-015",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What simple game made you happiest as a young kid?"
    },
    {
        "id": "md-016",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "How do you celebrate finishing a small daily goal?"
    },
    {
        "id": "md-017",
        "category": "mindset",
        "mood": "fun",
        "level": "beginner",
        "text": "What fun weekend wish do you have for next month?"
    },
    {
        "id": "md-018",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have an extra hour of weekend or always find green lights?"
    },
    {
        "id": "md-019",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens when you try to stay serious while your best friend is laughing?"
    },
    {
        "id": "md-020",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how good are you at saying yes to fun last-minute plans?"
    },
    {
        "id": "md-021",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What small win made you do a little happy dance inside your head lately?"
    },
    {
        "id": "md-022",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you like trying funny new hobbies even if you are terrible at first?"
    },
    {
        "id": "md-023",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could turn one boring chore into a fun party, which chore wins?"
    },
    {
        "id": "md-024",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which playful habit from your childhood do you secretly still love doing today?"
    },
    {
        "id": "md-025",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happy greeting or lucky wish do people say to each other in your country?"
    },
    {
        "id": "md-026",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather be super brave for one day or super lucky for a week?"
    },
    {
        "id": "md-027",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "What tiny thing instantly turns a slow sleepy afternoon into a much better day?"
    },
    {
        "id": "md-028",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "How do you usually reward yourself after finishing a big job you disliked doing?"
    },
    {
        "id": "md-029",
        "category": "mindset",
        "mood": "fun",
        "level": "intermediate",
        "text": "If your mood today were a type of weather, what would the sky look like?"
    },
    {
        "id": "md-030",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could keep one cheerful superpower just for everyday life, what would you pick?"
    },
    {
        "id": "md-031",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "What is one silly mistake you made years ago that you laugh about happily now?"
    },
    {
        "id": "md-032",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather spend one free day trying ten small things or mastering one skill?"
    },
    {
        "id": "md-033",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "What fun way do friends in your country cheer each other up after bad news?"
    },
    {
        "id": "md-034",
        "category": "mindset",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could build a tiny joy box for tired days, what three things go inside?"
    },
    {
        "id": "md-035",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you relax after a very busy day?"
    },
    {
        "id": "md-036",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Quiet walk in nature or warm nap at home?"
    },
    {
        "id": "md-037",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What sound helps you feel calm and peaceful?"
    },
    {
        "id": "md-038",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like slow mornings with coffee or tea?"
    },
    {
        "id": "md-039",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how peaceful is your weekend?"
    },
    {
        "id": "md-040",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What is one simple habit you love every morning?"
    },
    {
        "id": "md-041",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What nice smell reminds you of calm, happy days?"
    },
    {
        "id": "md-042",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you drink enough water during a busy day?"
    },
    {
        "id": "md-043",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Warm bath at night or fresh walk outside?"
    },
    {
        "id": "md-044",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "How do people relax on Sundays in your country?"
    },
    {
        "id": "md-045",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What quiet corner in your home feels most peaceful?"
    },
    {
        "id": "md-046",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you feel better after talking to a friend?"
    },
    {
        "id": "md-047",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What calm memory from last summer makes you smile?"
    },
    {
        "id": "md-048",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how well do you sleep usually?"
    },
    {
        "id": "md-049",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "What small goal do you want to finish tomorrow?"
    },
    {
        "id": "md-050",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Slow walk by water or sitting in a park?"
    },
    {
        "id": "md-051",
        "category": "mindset",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like keeping a short notebook before bed?"
    },
    {
        "id": "md-052",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple thing do you do when you notice your mind feels too busy?"
    },
    {
        "id": "md-053",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Which time of year makes you feel the calmest and happiest where you live?"
    },
    {
        "id": "md-054",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like cleaning your room to clear your head after a long week?"
    },
    {
        "id": "md-055",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you usually spend an easy Sunday afternoon when you have no plans?"
    },
    {
        "id": "md-056",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how easily can you rest without feeling bad about it?"
    },
    {
        "id": "md-057",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What calm evening habit in your country helps families slow down after dinner together?"
    },
    {
        "id": "md-058",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer planning every hour ahead or keeping your weekends open and light?"
    },
    {
        "id": "md-059",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple outdoor place from childhood still makes you feel safe when visiting it?"
    },
    {
        "id": "md-060",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What healthy small habit would you like to add slowly over the next month?"
    },
    {
        "id": "md-061",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a quiet cabin in trees or a sunny balcony near water?"
    },
    {
        "id": "md-062",
        "category": "mindset",
        "mood": "chill",
        "level": "intermediate",
        "text": "What kind of music helps your shoulders relax and your mood feel light again?"
    },
    {
        "id": "md-063",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "What small pause in the middle of a busy afternoon helps you feel calm again?"
    },
    {
        "id": "md-064",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you remind yourself to take small steps instead of rushing through life?"
    },
    {
        "id": "md-065",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather live in a very fast exciting city or a slow friendly town?"
    },
    {
        "id": "md-066",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "When life feels noisy for a few days, what gentle change brings peace back quickly?"
    },
    {
        "id": "md-067",
        "category": "mindset",
        "mood": "chill",
        "level": "advanced",
        "text": "What is one simple everyday moment that people in your home country really slow down for?"
    },
    {
        "id": "md-068",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What are three small things you feel thankful for?"
    },
    {
        "id": "md-069",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "Who makes you feel safe and loved every day?"
    },
    {
        "id": "md-070",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind word made you smile warmly this week?"
    },
    {
        "id": "md-071",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "Being right or being kind? Which matters more?"
    },
    {
        "id": "md-072",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how kind are you to yourself?"
    },
    {
        "id": "md-073",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like giving nice compliments to other people?"
    },
    {
        "id": "md-074",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What small goal makes you feel proud of yourself?"
    },
    {
        "id": "md-075",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you show love to your family members?"
    },
    {
        "id": "md-076",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What nice act did a stranger do for you?"
    },
    {
        "id": "md-077",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have more time or more money?"
    },
    {
        "id": "md-078",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What happy habit do you want to keep forever?"
    },
    {
        "id": "md-079",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "Who taught you the best lesson about being kind?"
    },
    {
        "id": "md-080",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "How do people show respect to elders in your country?"
    },
    {
        "id": "md-081",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how brave do you feel lately?"
    },
    {
        "id": "md-082",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What happens when you forgive someone and move on?"
    },
    {
        "id": "md-083",
        "category": "mindset",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a good friend easy to trust?"
    },
    {
        "id": "md-084",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small kind thing can you do tomorrow to make a friend's day brighter?"
    },
    {
        "id": "md-085",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you help yourself feel brave right before trying something brand new?"
    },
    {
        "id": "md-086",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one way you grew stronger or wiser compared to two years ago?"
    },
    {
        "id": "md-087",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think saying sorry first gets easier or harder as we grow older?"
    },
    {
        "id": "md-088",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What simple family memory from childhood still gives you warm comfort even today?"
    },
    {
        "id": "md-089",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have one very close friend or a big circle of neighbors?"
    },
    {
        "id": "md-090",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how comfortable are you asking others for help when needed?"
    },
    {
        "id": "md-091",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one simple hope you are carrying in your heart for next year?"
    },
    {
        "id": "md-092",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do neighbors in your country look out for each other in daily life?"
    },
    {
        "id": "md-093",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What kind of honest compliment from someone stays with you for a long time?"
    },
    {
        "id": "md-094",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happens when you stop comparing your daily life to other people online?"
    },
    {
        "id": "md-095",
        "category": "mindset",
        "mood": "deep",
        "level": "intermediate",
        "text": "Which daily promise to yourself makes you feel the proudest when you keep it?"
    },
    {
        "id": "md-096",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What does a truly happy and simple life look like to you five years ahead?"
    },
    {
        "id": "md-097",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you stay gentle with yourself when you learn slowly or make honest mistakes?"
    },
    {
        "id": "md-098",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "What warm piece of advice about living happily is often shared in your home country?"
    },
    {
        "id": "md-099",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "When a close friend feels worried or tired, how do you best listen and help?"
    },
    {
        "id": "md-100",
        "category": "mindset",
        "mood": "deep",
        "level": "advanced",
        "text": "If you wrote a short thank-you note to yourself today, what would it say?"
    },
    {
        "id": "nt-001",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Beach or mountains? Which one do you like more?"
    },
    {
        "id": "nt-002",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest animal you have ever seen?"
    },
    {
        "id": "nt-003",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Cats or dogs? Why do you pick that one?"
    },
    {
        "id": "nt-004",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like sunny days or snowy days more?"
    },
    {
        "id": "nt-005",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a pet monkey or a pet panda?"
    },
    {
        "id": "nt-006",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how much do you like spiders?"
    },
    {
        "id": "nt-007",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "What do you do when you step in a big puddle?"
    },
    {
        "id": "nt-008",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather talk to birds or talk to fish?"
    },
    {
        "id": "nt-009",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you run or walk when light rain starts?"
    },
    {
        "id": "nt-010",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite fruit to eat in summer?"
    },
    {
        "id": "nt-011",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Did you ever chase a butterfly as a child?"
    },
    {
        "id": "nt-012",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather ride a camel or ride an elephant?"
    },
    {
        "id": "nt-013",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how fast do you run from bees?"
    },
    {
        "id": "nt-014",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like to jump in dry leaves in autumn?"
    },
    {
        "id": "nt-015",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "What animal makes the silliest sound to you?"
    },
    {
        "id": "nt-016",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "If you were a bird, where would you fly first?"
    },
    {
        "id": "nt-017",
        "category": "nature",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how happy do cute street dogs make you?"
    },
    {
        "id": "nt-018",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when it starts to rain and you have no umbrella?"
    },
    {
        "id": "nt-019",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather swim with playful dolphins or walk with friendly penguins?"
    },
    {
        "id": "nt-020",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny story do you have about a pet or a wild animal?"
    },
    {
        "id": "nt-021",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how brave are you around big bugs in your house?"
    },
    {
        "id": "nt-022",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do people in your country usually do on the first hot sunny day?"
    },
    {
        "id": "nt-023",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you take a lot of photos of clouds, sunsets, or cute street pets?"
    },
    {
        "id": "nt-024",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens in your town when the wind gets strong and blows umbrellas inside out?"
    },
    {
        "id": "nt-025",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which animal in your country do tourists always stop to take pictures of?"
    },
    {
        "id": "nt-026",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather camp in a tiny tent or sleep under the stars outside?"
    },
    {
        "id": "nt-027",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest thing you ever did at a beach or park?"
    },
    {
        "id": "nt-028",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "If animals could send text messages, which animal would text you the most?"
    },
    {
        "id": "nt-029",
        "category": "nature",
        "mood": "fun",
        "level": "intermediate",
        "text": "When you see a dog outside, do you ask to pet it?"
    },
    {
        "id": "nt-030",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could be any wild animal for one sunny weekend, which one would you pick and why?"
    },
    {
        "id": "nt-031",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny rule would you make if you were in charge of the weather in your city?"
    },
    {
        "id": "nt-032",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "How do people in your country complain about the weather, and what jokes do they make?"
    },
    {
        "id": "nt-033",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "When did rain or wind ruin your plans in a funny way?"
    },
    {
        "id": "nt-034",
        "category": "nature",
        "mood": "fun",
        "level": "advanced",
        "text": "If every park had to add one fun free thing for adults, what should it be?"
    },
    {
        "id": "nt-035",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite season of the year?"
    },
    {
        "id": "nt-036",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "How often do you go for a walk outside?"
    },
    {
        "id": "nt-037",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Sunrise or sunset? Which one is prettier to you?"
    },
    {
        "id": "nt-038",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like the sound of rain at night?"
    },
    {
        "id": "nt-039",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite flower or tree?"
    },
    {
        "id": "nt-040",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Is there a nice park near your home?"
    },
    {
        "id": "nt-041",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Forest walk or beach walk? Why do you choose it?"
    },
    {
        "id": "nt-042",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you have any green plants in your room?"
    },
    {
        "id": "nt-043",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What is the weather like in your city today?"
    },
    {
        "id": "nt-044",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you like cold weather?"
    },
    {
        "id": "nt-045",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like looking at the moon and stars?"
    },
    {
        "id": "nt-046",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Morning breeze or warm afternoon sun? Which feels better?"
    },
    {
        "id": "nt-047",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What animal did you love when you were little?"
    },
    {
        "id": "nt-048",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you enjoy sitting on grass in a park?"
    },
    {
        "id": "nt-049",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "What month has the best weather in your country?"
    },
    {
        "id": "nt-050",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live by a lake or by hills?"
    },
    {
        "id": "nt-051",
        "category": "nature",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you love picnics?"
    },
    {
        "id": "nt-052",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What kind of weather makes you feel the most calm and happy at home?"
    },
    {
        "id": "nt-053",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "When you sit in a park, what do you like to drink or do there?"
    },
    {
        "id": "nt-054",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What natural place in your country should every visitor see at least once?"
    },
    {
        "id": "nt-055",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "Did you have a favorite tree, yard, or park where you played as a kid?"
    },
    {
        "id": "nt-056",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you prefer waking up to bird songs or to the sound of ocean waves?"
    },
    {
        "id": "nt-057",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you usually spend a quiet Sunday afternoon when the weather is perfect?"
    },
    {
        "id": "nt-058",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a flower balcony or a yard with one tree?"
    },
    {
        "id": "nt-059",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like walking alone in nature or walking with a close friend?"
    },
    {
        "id": "nt-060",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "What smell from nature do you love most, like fresh rain or warm grass?"
    },
    {
        "id": "nt-061",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could wake up to any mountain or sea view, which one?"
    },
    {
        "id": "nt-062",
        "category": "nature",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how peaceful does a quiet rainy afternoon feel?"
    },
    {
        "id": "nt-063",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "How does each season change the way you eat, dress, and relax during the year?"
    },
    {
        "id": "nt-064",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "Can you describe the calmest outdoor place you have ever visited and what it looked like?"
    },
    {
        "id": "nt-065",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "If you designed a small garden just for resting, what plants and seats would you put there?"
    },
    {
        "id": "nt-066",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "What is one simple outdoor habit you enjoy that costs nothing and makes your day better?"
    },
    {
        "id": "nt-067",
        "category": "nature",
        "mood": "chill",
        "level": "advanced",
        "text": "How do people in your hometown spend warm evenings outside when work and school finish?"
    },
    {
        "id": "nt-068",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Does being outside help you feel calm when you worry?"
    },
    {
        "id": "nt-069",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What outdoor memory with your family makes you smile?"
    },
    {
        "id": "nt-070",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like to share nature trips with people you love?"
    },
    {
        "id": "nt-071",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What animal reminds you of being kind and gentle?"
    },
    {
        "id": "nt-072",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is fresh air to you?"
    },
    {
        "id": "nt-073",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you think kids today play outside enough?"
    },
    {
        "id": "nt-074",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What place in nature makes you feel safe and peaceful?"
    },
    {
        "id": "nt-075",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Did a pet ever teach you how to be caring?"
    },
    {
        "id": "nt-076",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Why do people like to plant trees for the future?"
    },
    {
        "id": "nt-077",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "City life or village life? Which feels healthier to you?"
    },
    {
        "id": "nt-078",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one small thing you do to keep parks clean?"
    },
    {
        "id": "nt-079",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you feel closer to friends after a long walk together?"
    },
    {
        "id": "nt-080",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Which season feels like a fresh new start to you?"
    },
    {
        "id": "nt-081",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "If you could protect one animal forever, which one?"
    },
    {
        "id": "nt-082",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "What beauty in nature do you feel thankful for today?"
    },
    {
        "id": "nt-083",
        "category": "nature",
        "mood": "deep",
        "level": "beginner",
        "text": "Do people in your country care a lot about clean streets?"
    },
    {
        "id": "nt-084",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do you think a short walk outside can fix a bad mood so fast?"
    },
    {
        "id": "nt-085",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happy childhood memory do you have of playing outside with neighbors or cousins?"
    },
    {
        "id": "nt-086",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do pets help people feel less lonely during busy or quiet weeks?"
    },
    {
        "id": "nt-087",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how much do you care about keeping rivers and beaches clean?"
    },
    {
        "id": "nt-088",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What outdoor trip would you love to take with your family or friends?"
    },
    {
        "id": "nt-089",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, how has the weather changed compared to when you were a kid?"
    },
    {
        "id": "nt-090",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "Should every school have a small garden for kids to care for?"
    },
    {
        "id": "nt-091",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "When life feels too fast, what simple thing in nature helps you slow down?"
    },
    {
        "id": "nt-092",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could show a friend from another country one sunset, where would you go?"
    },
    {
        "id": "nt-093",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you like to put your phone away when you go outside for a walk?"
    },
    {
        "id": "nt-094",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "What small habit helps everyone take better care of trees and water?"
    },
    {
        "id": "nt-095",
        "category": "nature",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather raise a family near green mountains or near a quiet seaside town?"
    },
    {
        "id": "nt-096",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What lesson about patience or calm can people learn just from watching plants grow slowly?"
    },
    {
        "id": "nt-097",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think people from big busy cities dream so much about quiet places in nature?"
    },
    {
        "id": "nt-098",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "What is one way cities in your country could add more trees and parks for everyone?"
    },
    {
        "id": "nt-099",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "Can you remember a walk outside that helped you calm down or think clearly?"
    },
    {
        "id": "nt-100",
        "category": "nature",
        "mood": "deep",
        "level": "advanced",
        "text": "How would you teach young children to love and respect animals and the earth around them?"
    },
    {
        "id": "sp-001",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Football or basketball? Which sport is more fun?"
    },
    {
        "id": "sp-002",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the funniest sport to watch on TV?"
    },
    {
        "id": "sp-003",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Can you dance well, or just for fun?"
    },
    {
        "id": "sp-004",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather play ping pong or jump rope?"
    },
    {
        "id": "sp-005",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how fast can you run?"
    },
    {
        "id": "sp-006",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Running or dancing? Which one makes you smile more?"
    },
    {
        "id": "sp-007",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you shout when your favorite team scores a goal?"
    },
    {
        "id": "sp-008",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "What game did you love in school PE class?"
    },
    {
        "id": "sp-009",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather try ice skating or roller skating?"
    },
    {
        "id": "sp-010",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how much do you like exercise?"
    },
    {
        "id": "sp-011",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you ever buy gym clothes and stay on the sofa?"
    },
    {
        "id": "sp-012",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "What is the most popular sport in your country?"
    },
    {
        "id": "sp-013",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Watch a game or play a game? Why?"
    },
    {
        "id": "sp-014",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like bowling or mini golf with friends?"
    },
    {
        "id": "sp-015",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny snack do you eat while watching sports?"
    },
    {
        "id": "sp-016",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather swim fast or jump very high?"
    },
    {
        "id": "sp-017",
        "category": "sports",
        "mood": "fun",
        "level": "beginner",
        "text": "Did you ever fall down while playing a fun game?"
    },
    {
        "id": "sp-018",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when you trip in public while running for the bus?"
    },
    {
        "id": "sp-019",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather join a silly tug-of-war game or a slow bike race?"
    },
    {
        "id": "sp-020",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest memory you have from gym or PE class at school?"
    },
    {
        "id": "sp-021",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you ever do a happy little dance when you finish a good workout?"
    },
    {
        "id": "sp-022",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how badly do you want to win fun games?"
    },
    {
        "id": "sp-023",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What happens in your city when the national team wins a really big match?"
    },
    {
        "id": "sp-024",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Which sport looks super easy on TV until you actually try it yourself?"
    },
    {
        "id": "sp-025",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you made a sports team with friends, what funny name fits best?"
    },
    {
        "id": "sp-026",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when your legs hurt after a gym day?"
    },
    {
        "id": "sp-027",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather watch a big game outside or on a warm sofa?"
    },
    {
        "id": "sp-028",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "What song makes you want to move around, dance, or run faster right away?"
    },
    {
        "id": "sp-029",
        "category": "sports",
        "mood": "fun",
        "level": "intermediate",
        "text": "Is walking around a giant shopping mall a real sport in your opinion?"
    },
    {
        "id": "sp-030",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could invent a brand-new funny sport for the summer games, what would the rules be?"
    },
    {
        "id": "sp-031",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "What is the funniest excuse you or a friend ever used to skip a workout or run?"
    },
    {
        "id": "sp-032",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "How do sports fans in your country show excitement when their favorite team plays a big match?"
    },
    {
        "id": "sp-033",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could try any sport tomorrow with no fear of falling, what would you pick?"
    },
    {
        "id": "sp-034",
        "category": "sports",
        "mood": "fun",
        "level": "advanced",
        "text": "When did you play a game where everyone laughed more than they cared about winning?"
    },
    {
        "id": "sp-035",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "How many steps do you try to walk each day?"
    },
    {
        "id": "sp-036",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Swimming or cycling? Which one feels more relaxing?"
    },
    {
        "id": "sp-037",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite way to move your body?"
    },
    {
        "id": "sp-038",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer morning workouts or evening workouts?"
    },
    {
        "id": "sp-039",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Gym or home workout? Which do you like more?"
    },
    {
        "id": "sp-040",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like stretching before you go to sleep?"
    },
    {
        "id": "sp-041",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "How often do you go swimming in summer?"
    },
    {
        "id": "sp-042",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you listen to music when you walk or run?"
    },
    {
        "id": "sp-043",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you like hiking?"
    },
    {
        "id": "sp-044",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "What shoes do you wear for long walks?"
    },
    {
        "id": "sp-045",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you prefer to exercise alone or with a friend?"
    },
    {
        "id": "sp-046",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Yoga or badminton? Which one sounds nicer today?"
    },
    {
        "id": "sp-047",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Did you ride a bicycle a lot as a kid?"
    },
    {
        "id": "sp-048",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you feel right after a good stretch?"
    },
    {
        "id": "sp-049",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "What outdoor game do kids play in your country?"
    },
    {
        "id": "sp-050",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather walk slowly or ride a scooter?"
    },
    {
        "id": "sp-051",
        "category": "sports",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how active is your week?"
    },
    {
        "id": "sp-052",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is your favorite way to stay active without feeling too tired?"
    },
    {
        "id": "sp-053",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you move your body on days spent sitting at a desk?"
    },
    {
        "id": "sp-054",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What sport or hobby would you love to learn slowly just for fun this year?"
    },
    {
        "id": "sp-055",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you like slow walks while talking with a friend or quiet walks with headphones?"
    },
    {
        "id": "sp-056",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What morning exercise do older people in your country like to do?"
    },
    {
        "id": "sp-057",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather swim in a warm pool or float calmly in the ocean?"
    },
    {
        "id": "sp-058",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you reward yourself after you finish a good week of staying active?"
    },
    {
        "id": "sp-059",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What was your favorite thing to play outside after school when you were young?"
    },
    {
        "id": "sp-060",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you take the stairs or the elevator for just two floors?"
    },
    {
        "id": "sp-061",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "What kind of drink or snack tastes the best right after a long sunny hike?"
    },
    {
        "id": "sp-062",
        "category": "sports",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how easy are early morning walks for you?"
    },
    {
        "id": "sp-063",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "What small daily movement habit has helped your body or sleep feel better over time?"
    },
    {
        "id": "sp-064",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "If your dream neighborhood had a perfect path for walking or biking, what would be along it?"
    },
    {
        "id": "sp-065",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "Why do you think gentle habits like walking and stretching are easier to keep than hard workouts?"
    },
    {
        "id": "sp-066",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "How do people in your country stay active in winter when it is cold or rainy outside?"
    },
    {
        "id": "sp-067",
        "category": "sports",
        "mood": "chill",
        "level": "advanced",
        "text": "Can you remember a peaceful afternoon spent swimming, biking, or walking that still feels good?"
    },
    {
        "id": "sp-068",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Does moving your body help you feel happier inside?"
    },
    {
        "id": "sp-069",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What sport did your parents or friends teach you first?"
    },
    {
        "id": "sp-070",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Do sports help people make good new friends?"
    },
    {
        "id": "sp-071",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Is having fun more important than winning the game?"
    },
    {
        "id": "sp-072",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how good does teamwork feel?"
    },
    {
        "id": "sp-073",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What player or athlete do you look up to?"
    },
    {
        "id": "sp-074",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like to cheer for other people when they try?"
    },
    {
        "id": "sp-075",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Team sports or solo sports? Which helps you grow more?"
    },
    {
        "id": "sp-076",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What sport did your family watch together at home?"
    },
    {
        "id": "sp-077",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "How do you stay kind when you lose a game?"
    },
    {
        "id": "sp-078",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you feel proud when you keep a healthy habit?"
    },
    {
        "id": "sp-079",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "If you could learn one new sport well, which one?"
    },
    {
        "id": "sp-080",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Does a sports game bring your whole town closer?"
    },
    {
        "id": "sp-081",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "What simple fitness goal makes you excited this month?"
    },
    {
        "id": "sp-082",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "Did a coach or teacher ever cheer you up kindly?"
    },
    {
        "id": "sp-083",
        "category": "sports",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how much do you respect fair play?"
    },
    {
        "id": "sp-084",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one good lesson about teamwork that you learned from playing games or sports?"
    },
    {
        "id": "sp-085",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "How does exercise help you handle a stressful day at work or school?"
    },
    {
        "id": "sp-086",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the best moment of kindness or fair play you have seen in sports?"
    },
    {
        "id": "sp-087",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What healthy habit would you teach a young kid for life?"
    },
    {
        "id": "sp-088",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think every town should offer free sports fields and pools for families?"
    },
    {
        "id": "sp-089",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "When did you almost stop an exercise plan but keep going instead?"
    },
    {
        "id": "sp-090",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What sport helps bring strangers together fastest in your country or city?"
    },
    {
        "id": "sp-091",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you encourage a friend who feels shy about trying a gym or class?"
    },
    {
        "id": "sp-092",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how important is moving your body as you get older?"
    },
    {
        "id": "sp-093",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a kind coach or a strict winning coach?"
    },
    {
        "id": "sp-094",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "What happy memory do you have of playing a game with your parents or siblings?"
    },
    {
        "id": "sp-095",
        "category": "sports",
        "mood": "deep",
        "level": "intermediate",
        "text": "Why do people feel so close when their country plays a world match?"
    },
    {
        "id": "sp-096",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What has playing sports or staying fit taught you about being patient with your own progress?"
    },
    {
        "id": "sp-097",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "How can schools make gym class fun and welcoming for kids who are not fast runners?"
    },
    {
        "id": "sp-098",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think a healthy body and a calm mind need each other every single day?"
    },
    {
        "id": "sp-099",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could watch any big sports event in the world with someone you love, which one?"
    },
    {
        "id": "sp-100",
        "category": "sports",
        "mood": "deep",
        "level": "advanced",
        "text": "What helps you try again when you feel slow at a sport you love?"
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
        "text": "Would you rather eat pizza every day or ice cream every day?"
    },
    {
        "id": "wy-003",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have a pet dragon or a pet unicorn?"
    },
    {
        "id": "wy-004",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather sing every sentence or dance when you walk?"
    },
    {
        "id": "wy-005",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather always wear giant shoes or always wear a tiny hat?"
    },
    {
        "id": "wy-006",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather jump on clouds or slide down rainbows?"
    },
    {
        "id": "wy-007",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather be super tiny or be ten feet tall?"
    },
    {
        "id": "wy-008",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather live in a treehouse or live on a boat?"
    },
    {
        "id": "wy-009",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather only eat sweet food or only eat salty food?"
    },
    {
        "id": "wy-010",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather lose your phone or lose your favorite shoes for a day?"
    },
    {
        "id": "wy-011",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather hop like a frog or walk backwards for one hour?"
    },
    {
        "id": "wy-012",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather have blue hair or bright green hair for a week?"
    },
    {
        "id": "wy-013",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather laugh like a duck or sneeze very loudly?"
    },
    {
        "id": "wy-014",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather sleep in a giant pancake or swim in warm soup?"
    },
    {
        "id": "wy-015",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather ride a giant turtle or ride a friendly bear?"
    },
    {
        "id": "wy-016",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather play with ten puppies or ten tiny kittens?"
    },
    {
        "id": "wy-017",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather skip breakfast forever or skip dinner forever?"
    },
    {
        "id": "wy-018",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather only use chopsticks for every meal or only use a tiny spoon?"
    },
    {
        "id": "wy-019",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a rewind button for five minutes or a fast-forward button for one hour?"
    },
    {
        "id": "wy-020",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather wear bright winter socks at the beach or sunglasses inside a dark mall?"
    },
    {
        "id": "wy-021",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather wake up with a brand-new funny accent or forget how to whisper?"
    },
    {
        "id": "wy-022",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather travel everywhere on a tiny bicycle or bounce around on a big ball?"
    },
    {
        "id": "wy-023",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have your pet talk for ten minutes or cook dinner for you once?"
    },
    {
        "id": "wy-024",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather forget to bring a jacket in winter or forget your hat in hot sun?"
    },
    {
        "id": "wy-025",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather swap homes with a friendly movie star or swap jobs with a baker?"
    },
    {
        "id": "wy-026",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather only take selfies with funny faces or never use filters on any photo?"
    },
    {
        "id": "wy-027",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have free coffee for life or free movie tickets for the next ten years?"
    },
    {
        "id": "wy-028",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather eat breakfast foods at midnight or eat spicy noodles at seven in the morning?"
    },
    {
        "id": "wy-029",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather be famous on a cooking show or win a funny dance contest on TV?"
    },
    {
        "id": "wy-030",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather spend one day inside your favorite video game or inside your favorite cartoon movie?"
    },
    {
        "id": "wy-031",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather hear soft music whenever you walk in or see flowers fall when you laugh?"
    },
    {
        "id": "wy-032",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather have a chef cook your favorite meal daily or a robot clean your home?"
    },
    {
        "id": "wy-033",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather go back to try old street food or forward to ride flying cars?"
    },
    {
        "id": "wy-034",
        "category": "wouldyourather",
        "mood": "fun",
        "level": "advanced",
        "text": "Would you rather send zero smiley faces for a year or only funny stickers for a month?"
    },
    {
        "id": "wy-035",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather drink hot tea or drink iced coffee today?"
    },
    {
        "id": "wy-036",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather read a good book or watch a movie?"
    },
    {
        "id": "wy-037",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather take a long nap or take a warm bath?"
    },
    {
        "id": "wy-038",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather stay in bed late or watch the sunrise?"
    },
    {
        "id": "wy-039",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live in a warm town or a cool town?"
    },
    {
        "id": "wy-040",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather hear soft piano music or hear soft rain?"
    },
    {
        "id": "wy-041",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather eat breakfast in bed or dinner on a balcony?"
    },
    {
        "id": "wy-042",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather travel by slow train or travel by car?"
    },
    {
        "id": "wy-043",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather sit by a fireplace or sit under a tree?"
    },
    {
        "id": "wy-044",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather bake cookies at home or visit a bakery?"
    },
    {
        "id": "wy-045",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather draw with pencils or paint with water colors?"
    },
    {
        "id": "wy-046",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather wear soft pajamas all day or cozy sweaters?"
    },
    {
        "id": "wy-047",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather visit a quiet library or a quiet cafe?"
    },
    {
        "id": "wy-048",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have a sunny window or a soft big sofa?"
    },
    {
        "id": "wy-049",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather smell fresh bread or smell fresh flowers?"
    },
    {
        "id": "wy-050",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather stay home on Friday or have a calm dinner out?"
    },
    {
        "id": "wy-051",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather keep a window open or keep a fan on?"
    },
    {
        "id": "wy-052",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather spend a rainy weekend baking warm bread or watching old favorite movies?"
    },
    {
        "id": "wy-053",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have a four-day work week or have longer summer holidays every year?"
    },
    {
        "id": "wy-054",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather live in a sunny flat near shops or a peaceful cabin by a river?"
    },
    {
        "id": "wy-055",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather always find the best window seat on trains or always have green lights?"
    },
    {
        "id": "wy-056",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather spend a calm evening chatting around a campfire or playing simple board games?"
    },
    {
        "id": "wy-057",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather have fresh sheets every single night or a perfect warm cup of tea waiting?"
    },
    {
        "id": "wy-058",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather visit a cozy flower market in the morning or a quiet night market?"
    },
    {
        "id": "wy-059",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather always have ten extra minutes in the morning or fall asleep in two minutes?"
    },
    {
        "id": "wy-060",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather take slow photo walks in a new town or sit at cafes and watch people?"
    },
    {
        "id": "wy-061",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather own a tiny cozy bookstore or own a small sunny cafe near the park?"
    },
    {
        "id": "wy-062",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather listen to one calm song on repeat or listen to new music every week?"
    },
    {
        "id": "wy-063",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather live somewhere where it feels like mild spring all year or enjoy four clear seasons?"
    },
    {
        "id": "wy-064",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather enjoy a quiet weekend with no phone or take a fun trip with friends?"
    },
    {
        "id": "wy-065",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather work in a sunny home room or work in a quiet cafe every day?"
    },
    {
        "id": "wy-066",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather cook one big homemade dinner for a few friends or order tasty takeout and relax?"
    },
    {
        "id": "wy-067",
        "category": "wouldyourather",
        "mood": "chill",
        "level": "advanced",
        "text": "Would you rather rest in a quiet village or visit a bright little town by the sea?"
    },
    {
        "id": "wy-068",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather give a big hug or hear kind words?"
    },
    {
        "id": "wy-069",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have one best friend or five good friends?"
    },
    {
        "id": "wy-070",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather get a handwritten letter or a surprise phone call?"
    },
    {
        "id": "wy-071",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather help a friend move or cook them dinner?"
    },
    {
        "id": "wy-072",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather always tell the truth or always stay polite?"
    },
    {
        "id": "wy-073",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be very smart or be very kind?"
    },
    {
        "id": "wy-074",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather visit your past or meet your future self?"
    },
    {
        "id": "wy-075",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather teach children or help take care of animals?"
    },
    {
        "id": "wy-076",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather share your time or share your favorite things?"
    },
    {
        "id": "wy-077",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather keep a promise or say sorry quickly?"
    },
    {
        "id": "wy-078",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have more free time or have more money?"
    },
    {
        "id": "wy-079",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather live near your family or see the world?"
    },
    {
        "id": "wy-080",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather be a good listener or a good speaker?"
    },
    {
        "id": "wy-081",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather learn from books or learn from people?"
    },
    {
        "id": "wy-082",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather save every photo or remember every happy song?"
    },
    {
        "id": "wy-083",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather make someone laugh or make someone feel calm?"
    },
    {
        "id": "wy-084",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather speak every language in the world or play every musical instrument well?"
    },
    {
        "id": "wy-085",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather always know how to cheer up a friend or always know the right advice?"
    },
    {
        "id": "wy-086",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather spend your birthday with a big party or with just two loved ones?"
    },
    {
        "id": "wy-087",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather give a gift you made by hand or pay for a fun trip together?"
    },
    {
        "id": "wy-088",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a job you love with simple pay or a boring job with high pay?"
    },
    {
        "id": "wy-089",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather meet a wise teacher or talk with your older self for an hour?"
    },
    {
        "id": "wy-090",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather live in one happy town all your life or try living in three different countries?"
    },
    {
        "id": "wy-091",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather forgive quickly to feel peaceful or talk everything out slowly first?"
    },
    {
        "id": "wy-092",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather keep a childhood home forever or build a new family home from zero?"
    },
    {
        "id": "wy-093",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather be remembered for being really funny or for being really helpful and kind?"
    },
    {
        "id": "wy-094",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have ten extra days with old friends or make ten great new friends this year?"
    },
    {
        "id": "wy-095",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather read people's happy thoughts for a day or never feel shy meeting strangers again?"
    },
    {
        "id": "wy-096",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather relive one wonderful childhood summer or skip ahead to see your happiest day next year?"
    },
    {
        "id": "wy-097",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather help a local school for a year or travel to learn new ways of life?"
    },
    {
        "id": "wy-098",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather be very brave when trying new things or very calm when plans suddenly change?"
    },
    {
        "id": "wy-099",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather give kids free books or build a bright safe park for families?"
    },
    {
        "id": "wy-100",
        "category": "wouldyourather",
        "mood": "deep",
        "level": "advanced",
        "text": "Would you rather know what makes loved ones smile or always have extra time with them?"
    },
    {
        "id": "dr-001",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "If you had 1,000 dollars today, what would you buy?"
    },
    {
        "id": "dr-002",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Big city or quiet island for your dream home?"
    },
    {
        "id": "dr-003",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "What superpower do you want to have?"
    },
    {
        "id": "dr-004",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather visit space or visit the deep ocean?"
    },
    {
        "id": "dr-005",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how much do you want a robot helper?"
    },
    {
        "id": "dr-006",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "If you could fly, where would you eat lunch today?"
    },
    {
        "id": "dr-007",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "What country is first on your travel wish list?"
    },
    {
        "id": "dr-008",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you want to learn to cook a famous dish?"
    },
    {
        "id": "dr-009",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "What crazy job did you dream of as a kid?"
    },
    {
        "id": "dr-010",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Pool in the yard or a home movie room?"
    },
    {
        "id": "dr-011",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "If you opened a cute shop, what would you sell?"
    },
    {
        "id": "dr-012",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how badly do you want a magic door?"
    },
    {
        "id": "dr-013",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "What fun skill do you want to learn for parties?"
    },
    {
        "id": "dr-014",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you rather ride in a balloon or drive a fast boat?"
    },
    {
        "id": "dr-015",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "Do people in your country dream of buying a house early?"
    },
    {
        "id": "dr-016",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "What funny pet would live in your dream house?"
    },
    {
        "id": "dr-017",
        "category": "dreams",
        "mood": "fun",
        "level": "beginner",
        "text": "If your dream came true tonight, who would you call first?"
    },
    {
        "id": "dr-018",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you won 1,000 dollars for fun this weekend, what would you do?"
    },
    {
        "id": "dr-019",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny room would you add inside your dream house just for laughs?"
    },
    {
        "id": "dr-020",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you have a small dream you talk about a lot but never start?"
    },
    {
        "id": "dr-021",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather own a funny talking car or a self-packing bag?"
    },
    {
        "id": "dr-022",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What fun adventure do you hope to try on a trip someday?"
    },
    {
        "id": "dr-023",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you could play one musical instrument tomorrow, which would you pick?"
    },
    {
        "id": "dr-024",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What dream trip do you and your friends always joke about taking together one day?"
    },
    {
        "id": "dr-025",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, would you enjoy sleeping in a warm snow cabin?"
    },
    {
        "id": "dr-026",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny superpower would make your daily morning routine ten times easier?"
    },
    {
        "id": "dr-027",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "If you won a big prize, would you tell your friends or stay quiet?"
    },
    {
        "id": "dr-028",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "What famous movie place do you wish you could actually visit for a weekend?"
    },
    {
        "id": "dr-029",
        "category": "dreams",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do young people in your country mostly dream about traveling or starting a small business?"
    },
    {
        "id": "dr-030",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had 10,000 dollars for one day to make friends smile, what would you do?"
    },
    {
        "id": "dr-031",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "What funny dream from when you were ten still makes you laugh today?"
    },
    {
        "id": "dr-032",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you opened a fun cafe with a silly theme, what would it look like?"
    },
    {
        "id": "dr-033",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "What simple everyday superpower like never dropping your phone would you secretly love to have?"
    },
    {
        "id": "dr-034",
        "category": "dreams",
        "mood": "fun",
        "level": "advanced",
        "text": "If you could visit any city for dinner every Friday, where would you go first?"
    },
    {
        "id": "dr-035",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What does your dream bedroom look like?"
    },
    {
        "id": "dr-036",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What quiet place do you want to visit someday?"
    },
    {
        "id": "dr-037",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you write your dreams down in a notebook?"
    },
    {
        "id": "dr-038",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Small cozy house or big modern house? Why?"
    },
    {
        "id": "dr-039",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What new language do you want to speak nicely?"
    },
    {
        "id": "dr-040",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how much do you like daydreaming?"
    },
    {
        "id": "dr-041",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "If you could live in any country, where would you go?"
    },
    {
        "id": "dr-042",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you want a garden at your future home?"
    },
    {
        "id": "dr-043",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What gentle hobby do you want to try soon?"
    },
    {
        "id": "dr-044",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Seaside town or snowy village for a long trip?"
    },
    {
        "id": "dr-045",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather live near friends or near the beach?"
    },
    {
        "id": "dr-046",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "How do you imagine a peaceful morning in five years?"
    },
    {
        "id": "dr-047",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What food from another country do you dream of tasting?"
    },
    {
        "id": "dr-048",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Would you rather have a big kitchen or a sunny porch?"
    },
    {
        "id": "dr-049",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "What simple wish do you have for next weekend?"
    },
    {
        "id": "dr-050",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like to plan trips early or decide later?"
    },
    {
        "id": "dr-051",
        "category": "dreams",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how excited are you for next year?"
    },
    {
        "id": "dr-052",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple skill like baking or painting do you want to learn?"
    },
    {
        "id": "dr-053",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could take one slow month off work, how would you spend your days?"
    },
    {
        "id": "dr-054",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What three small things would definitely be inside your dream living room?"
    },
    {
        "id": "dr-055",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "Where in your own country do you still hope to travel for a quiet holiday?"
    },
    {
        "id": "dr-056",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you think your dreams right now are bigger or simpler than five years ago?"
    },
    {
        "id": "dr-057",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is one calm thing you want to do in life before you turn sixty?"
    },
    {
        "id": "dr-058",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather take a long pretty train ride or sail between islands?"
    },
    {
        "id": "dr-059",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "How do you usually spend quiet time when you imagine your future life?"
    },
    {
        "id": "dr-060",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "What handmade art from your country do you wish you could make?"
    },
    {
        "id": "dr-061",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you had 500 dollars only for learning something relaxing, what class would you pick?"
    },
    {
        "id": "dr-062",
        "category": "dreams",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how close are you to the daily routine you dream about?"
    },
    {
        "id": "dr-063",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "When you picture a happy normal Tuesday ten years from now, what does your day look like?"
    },
    {
        "id": "dr-064",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "What place have you only seen in photos or videos that you keep hoping to walk through someday?"
    },
    {
        "id": "dr-065",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "How do you balance working toward a big future plan while still enjoying your calm life right now?"
    },
    {
        "id": "dr-066",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "If you could live in another country for six months to learn daily life, where?"
    },
    {
        "id": "dr-067",
        "category": "dreams",
        "mood": "chill",
        "level": "advanced",
        "text": "What small comfort at home would make you feel like your dream life had already started?"
    },
    {
        "id": "dr-068",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one kind wish you have for your family?"
    },
    {
        "id": "dr-069",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What dream from your childhood already came true?"
    },
    {
        "id": "dr-070",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you like to tell friends about your big goals?"
    },
    {
        "id": "dr-071",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "Who always believes in you and your dreams?"
    },
    {
        "id": "dr-072",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one thing you really want to do in life?"
    },
    {
        "id": "dr-073",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how hopeful are you about tomorrow?"
    },
    {
        "id": "dr-074",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "If you could help one group of people, who?"
    },
    {
        "id": "dr-075",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather have a simple happy life or a rich life?"
    },
    {
        "id": "dr-076",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "Where do you want to take your parents someday?"
    },
    {
        "id": "dr-077",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What good wish do you have for your hometown?"
    },
    {
        "id": "dr-078",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you think it is ever too late to learn?"
    },
    {
        "id": "dr-079",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What kind of person do you hope to become?"
    },
    {
        "id": "dr-080",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one small step toward your dream today?"
    },
    {
        "id": "dr-081",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "Did a teacher ever give you a big dream?"
    },
    {
        "id": "dr-082",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you rather build a school or plant a forest?"
    },
    {
        "id": "dr-083",
        "category": "dreams",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how proud are you of your growth?"
    },
    {
        "id": "dr-084",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What dream do you want to reach to thank your family?"
    },
    {
        "id": "dr-085",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you stay hopeful when a big plan takes a long time?"
    },
    {
        "id": "dr-086",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you could build one free place for your town, what would it be?"
    },
    {
        "id": "dr-087",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What goal are you quietly proud of reaching in the last two or three years?"
    },
    {
        "id": "dr-088",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think parents in your country let kids follow their own dreams more now?"
    },
    {
        "id": "dr-089",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What do you want to do in life that feels a bit scary?"
    },
    {
        "id": "dr-090",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "If you won lots of money, how would you help people near you?"
    },
    {
        "id": "dr-091",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "Who is someone in your life whose kind words helped you believe in yourself more?"
    },
    {
        "id": "dr-092",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how brave do you feel when trying something totally new?"
    },
    {
        "id": "dr-093",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What advice would you give to your sixteen-year-old self about dreams and patience?"
    },
    {
        "id": "dr-094",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "What meaningful skill do you hope to pass on to younger people someday?"
    },
    {
        "id": "dr-095",
        "category": "dreams",
        "mood": "deep",
        "level": "intermediate",
        "text": "When you imagine your older self smiling, what made that life good?"
    },
    {
        "id": "dr-096",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "How have the things you want to do in life changed since you finished school?"
    },
    {
        "id": "dr-097",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could send one warm promise to yourself five years from now, what would it say?"
    },
    {
        "id": "dr-098",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do you think sharing your dreams with kind friends makes them feel closer and easier to reach?"
    },
    {
        "id": "dr-099",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What kind thing do you hope to do for your town when you have time?"
    },
    {
        "id": "dr-100",
        "category": "dreams",
        "mood": "deep",
        "level": "advanced",
        "text": "What makes a dream worth working for, even if it takes many small steps?"
    },
    {
        "id": "cp-001",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Pizza night or fancy dinner for a date?"
    },
    {
        "id": "cp-002",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Movie date or walk in the park date?"
    },
    {
        "id": "cp-003",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Who should text first after a fun date?"
    },
    {
        "id": "cp-004",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Cute nickname or real name for a partner?"
    },
    {
        "id": "cp-005",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Matching shirts as a couple, yes or no?"
    },
    {
        "id": "cp-006",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you like holding hands in public?"
    },
    {
        "id": "cp-007",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Sweet text messages or funny voice notes?"
    },
    {
        "id": "cp-008",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Flowers or chocolates as a cute gift?"
    },
    {
        "id": "cp-009",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Morning coffee date or late ice cream date?"
    },
    {
        "id": "cp-010",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how romantic are you?"
    },
    {
        "id": "cp-011",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "From 1 to 10, how fast do you reply?"
    },
    {
        "id": "cp-012",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Do you remember small dates like first meeting?"
    },
    {
        "id": "cp-013",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Funny partner or super quiet partner? Why?"
    },
    {
        "id": "cp-014",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "What is your favorite cute date idea?"
    },
    {
        "id": "cp-015",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Long phone call or quick video call?"
    },
    {
        "id": "cp-016",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Would you sing a love song for your partner?"
    },
    {
        "id": "cp-017",
        "category": "couples",
        "mood": "fun",
        "level": "beginner",
        "text": "Ice cream cone or sharing one big dessert?"
    },
    {
        "id": "cp-018",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather have a surprise picnic or a surprise movie night?"
    },
    {
        "id": "cp-019",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather cook dinner together or try a new street food place?"
    },
    {
        "id": "cp-020",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do when your partner takes too long to get ready?"
    },
    {
        "id": "cp-021",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What do you do if you forget your partner's birthday or special day?"
    },
    {
        "id": "cp-022",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather wear matching pajamas at home or matching hats outside?"
    },
    {
        "id": "cp-023",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What is the funniest gift a boyfriend or girlfriend could ever give you?"
    },
    {
        "id": "cp-024",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "How do couples usually celebrate Valentine's Day in your country?"
    },
    {
        "id": "cp-025",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What would you cook to impress a new boyfriend or girlfriend?"
    },
    {
        "id": "cp-026",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "From 1 to 10, how good are you at taking couple photos?"
    },
    {
        "id": "cp-027",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Do you think couples should share food from the same plate? Why?"
    },
    {
        "id": "cp-028",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "Would you rather go dancing on a date or play video games together?"
    },
    {
        "id": "cp-029",
        "category": "couples",
        "mood": "fun",
        "level": "intermediate",
        "text": "What funny rule would you make for your next date night?"
    },
    {
        "id": "cp-030",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "If you had 50 dollars for a fun surprise date, what would you plan?"
    },
    {
        "id": "cp-031",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "What is a silly habit couples do that always makes other people smile?"
    },
    {
        "id": "cp-032",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "If you and a partner starred in a funny movie, what would happen?"
    },
    {
        "id": "cp-033",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "Why do small jokes between a boyfriend and girlfriend make love feel stronger?"
    },
    {
        "id": "cp-034",
        "category": "couples",
        "mood": "fun",
        "level": "advanced",
        "text": "If your partner picked your clothes for one whole day, would you wear them?"
    },
    {
        "id": "cp-035",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Beach trip or mountain trip with a partner?"
    },
    {
        "id": "cp-036",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Stay home together or go out on weekends?"
    },
    {
        "id": "cp-037",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Good morning text or good night text?"
    },
    {
        "id": "cp-038",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like slow walks at sunset?"
    },
    {
        "id": "cp-039",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Cooking together or ordering food at home?"
    },
    {
        "id": "cp-040",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Long hugs or sweet words? Which feels better?"
    },
    {
        "id": "cp-041",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "What is a nice song for a couple?"
    },
    {
        "id": "cp-042",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like quiet rainy days together?"
    },
    {
        "id": "cp-043",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "From 1 to 10, how important is texting every day?"
    },
    {
        "id": "cp-044",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Written love letter or phone message? Why?"
    },
    {
        "id": "cp-045",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like sharing headphones with a partner?"
    },
    {
        "id": "cp-046",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "What is your favorite place for a calm date?"
    },
    {
        "id": "cp-047",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Early bird partner or night owl partner?"
    },
    {
        "id": "cp-048",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you like watching the stars with someone?"
    },
    {
        "id": "cp-049",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Coffee shop date or bookstore date? Why?"
    },
    {
        "id": "cp-050",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "Do you keep old photos with people you love?"
    },
    {
        "id": "cp-051",
        "category": "couples",
        "mood": "chill",
        "level": "beginner",
        "text": "What color flowers do you like most?"
    },
    {
        "id": "cp-052",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather take a long train ride or a quiet road trip together?"
    },
    {
        "id": "cp-053",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What simple weekend morning with a partner sounds peaceful and happy to you?"
    },
    {
        "id": "cp-054",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "In your country, where do young couples usually like to hang out?"
    },
    {
        "id": "cp-055",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "How much time each week do you like spending with a partner?"
    },
    {
        "id": "cp-056",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What is a sweet small thing someone did that made your day better?"
    },
    {
        "id": "cp-057",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Do you think opposites attract, or is being similar easier for couples?"
    },
    {
        "id": "cp-058",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "If you could visit any romantic city tomorrow, which city would you pick?"
    },
    {
        "id": "cp-059",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What do you do when you and your partner cannot pick a movie?"
    },
    {
        "id": "cp-060",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "From 1 to 10, how comfortable are you meeting a partner's parents?"
    },
    {
        "id": "cp-061",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "Would you rather get a handwritten card or a warm home-cooked meal?"
    },
    {
        "id": "cp-062",
        "category": "couples",
        "mood": "chill",
        "level": "intermediate",
        "text": "What everyday chore becomes more fun when you do it with a partner?"
    },
    {
        "id": "cp-063",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "If you had one free Sunday with someone you love, how would you spend it?"
    },
    {
        "id": "cp-064",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "What small daily habit helps a boyfriend and girlfriend stay close and happy?"
    },
    {
        "id": "cp-065",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "How do couples in your country usually introduce a partner to their family?"
    },
    {
        "id": "cp-066",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "Do you think couples should have separate hobbies and friends too? Why?"
    },
    {
        "id": "cp-067",
        "category": "couples",
        "mood": "chill",
        "level": "advanced",
        "text": "What makes a simple first date feel relaxed and easy to enjoy?"
    },
    {
        "id": "cp-068",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Trust or humor? Which matters more in love?"
    },
    {
        "id": "cp-069",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Is being kind the best thing in a partner?"
    },
    {
        "id": "cp-070",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Should partners say sorry first after a fight?"
    },
    {
        "id": "cp-071",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you believe in love at first sight?"
    },
    {
        "id": "cp-072",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how important is honesty?"
    },
    {
        "id": "cp-073",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "From 1 to 10, how patient are you?"
    },
    {
        "id": "cp-074",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes you feel loved the most?"
    },
    {
        "id": "cp-075",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Should couples be best friends first? Why?"
    },
    {
        "id": "cp-076",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Is long distance love hard for you?"
    },
    {
        "id": "cp-077",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What is one kind thing every partner should do?"
    },
    {
        "id": "cp-078",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Talking it out or taking quiet time first?"
    },
    {
        "id": "cp-079",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Does a good partner listen more than talk?"
    },
    {
        "id": "cp-080",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Are small gifts or time together more meaningful?"
    },
    {
        "id": "cp-081",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "What makes a couple look truly happy?"
    },
    {
        "id": "cp-082",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Would you tell your partner when you feel sad?"
    },
    {
        "id": "cp-083",
        "category": "couples",
        "mood": "deep",
        "level": "beginner",
        "text": "Do you think everyone shows love in a different way?"
    },
    {
        "id": "cp-084",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is the most important promise a boyfriend and girlfriend should keep?"
    },
    {
        "id": "cp-085",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "How do you show someone you care without saying the words I love you?"
    },
    {
        "id": "cp-086",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Would you rather have a partner who always listens or always makes you laugh?"
    },
    {
        "id": "cp-087",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What lesson about love did you learn from your parents or grandparents?"
    },
    {
        "id": "cp-088",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "When a couple disagrees, what is the calmest way to solve it together?"
    },
    {
        "id": "cp-089",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think sharing the same future goals matters a lot in love?"
    },
    {
        "id": "cp-090",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one small sign that shows someone will be a kind partner?"
    },
    {
        "id": "cp-091",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "If your partner moved to another city for work, would you move too?"
    },
    {
        "id": "cp-092",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "In your country, what advice do older people give to young couples?"
    },
    {
        "id": "cp-093",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "From 1 to 10, how easy is it for you to say how you feel?"
    },
    {
        "id": "cp-094",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "What is one happy memory with someone special that you will always keep?"
    },
    {
        "id": "cp-095",
        "category": "couples",
        "mood": "deep",
        "level": "intermediate",
        "text": "Do you think couples grow closer by traveling together or living quietly?"
    },
    {
        "id": "cp-096",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "What small daily effort makes a boyfriend and girlfriend feel safe and respected?"
    },
    {
        "id": "cp-097",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "If you could give one piece of love advice to your younger self, what is it?"
    },
    {
        "id": "cp-098",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "How do you know when someone truly cares about your dreams and feelings?"
    },
    {
        "id": "cp-099",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "Why do honest talks about small problems help couples avoid big fights later?"
    },
    {
        "id": "cp-100",
        "category": "couples",
        "mood": "deep",
        "level": "advanced",
        "text": "What kind of life do you hope to build someday with someone you love?"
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
