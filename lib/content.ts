import type { PhotoName } from './photos';

export const credentials = [
  { big: '6,200+', small: 'Private and group lessons taught' },
  { big: '8 years', small: 'Coaching experience' },
  { big: 'Division I', small: 'Captain, Elon University' },
  { big: '2008', small: "Women's Ohio State Amateur Champion" },
];

// Frederique's own list, in her words and her order: coaching first, playing career after
export const highlights = [
  { title: '8 Years of Coaching Experience', body: 'Over 6,200 private and group lessons taught to golfers of all ages and abilities, from beginners to competitive players.' },
  { title: 'Personalized Player Development', body: 'Individualized coaching programs incorporating video analysis, sensory feedback, swing mechanics, purposeful practice, and on-course strategy.' },
  { title: 'Operation 36 Program', body: 'Assisted with instruction at Rockledge Country Club, emphasizing progressive skill development, scoring, and on-course confidence.' },
  { title: 'Women’s Golf & Ladies Clinics', body: 'Lead instructor for Back Nine Ladies Clinics throughout Brevard County and the Ladies Only Intro to Golf Series, with a passion for empowering women through golf.' },
  { title: 'Corporate Golf Instruction', body: 'Led the Mitsubishi Power Intro to Golf Lesson Series, introducing corporate professionals to golf fundamentals, rules, etiquette, and on-course confidence.' },
  { title: '8 Years of Professional Golf', body: 'Firsthand competitive experience in tournament preparation, course management, and performance under pressure.' },
  { title: 'Division I Collegiate Golf', body: 'Former captain of the Elon University women’s golf team.' },
  { title: '2008 Women’s Ohio State Amateur Champion', body: 'Winner of one of Ohio’s premier women’s amateur golf championships.' },
];

// Her text for the home page and the About page
export const homeIntro = 'With eight years of coaching experience and over 6,200 lessons taught, Frederique brings a personalized approach to helping golfers of all abilities reach their full potential. A former Division I college golfer and Ohio State Amateur Champion, she also brings eight years of professional playing experience to her instruction.';
export const about = {
  intro: 'With eight years of coaching experience and over 6,200 lessons taught, Frederique Bruell helps golfers of all abilities develop confidence, consistency, and a deeper understanding of their game. Her personalized approach is built around how you move, how you learn, and your goals.',
  story: [
    'A former Division I college, Ohio State Amateur Champion, and professional golfer, Frederique brings championship-level experience to an approachable, student-centered coaching philosophy.',
    'Frederique’s teaching philosophy centers on sound fundamentals, efficient and repeatable movement patterns, and instruction tailored to each golfer’s individual needs. She draws on her extensive competitive background, including eight years of professional golf, to help students develop lasting consistency, confidence, and the ability to transfer their skills from practice to the golf course.',
  ],
  approach: {
    lead: 'Every golfer moves, feels, and learns differently.',
    body: 'Through sensory and visual feedback, Frederique creates a personalized blueprint tailored to your body, learning style, and goals to build efficient and repeatable movement patterns that last.',
  },
};

export const principles = [
  { title: 'Individualized', body: 'Cues, drills, and explanations adapted to how you move and learn.' },
  { title: 'Repeatable', body: 'Mechanics that hold up on the course, not only in the lesson.' },
  { title: 'Sustainable', body: 'Efficient movement that respects your body for years of golf.' },
  { title: 'Confident', body: 'Self-belief that grows alongside technique.' },
];

// The name of the event choice, shared by the home page, its links and the contact form
export const EVENTS = 'Group / Corporate Events';

// `tone` is the jewel color behind each program's name; `type` is the matching choice on the contact form
export const programs: { id: string; photo: PhotoName; position?: string; tone: string; name: string; type: string; italic?: boolean; blurb: string; who: string }[] = [
  { id: 'private', photo: 'armConnection', position: '50% 28%', tone: 'var(--ruby)', name: 'Private Instruction', type: 'Private Instruction', blurb: 'One-on-one, built around your goals', who: 'Golfers of any age or level who want one-on-one attention.' },
  { id: 'beginner', photo: 'gripHelp', position: '50% 25%', tone: 'var(--sapphire)', name: 'Beginner Development', type: 'Beginner Development', blurb: 'Strong foundations, no intimidation', who: 'Children, teens, and adults new to golf.' },
  { id: 'juniors', photo: 'extensionDrill', position: '50% 20%', tone: 'var(--amethyst)', name: 'Juniors', type: 'Juniors', blurb: 'From first swings to school teams', who: 'Young golfers, from first swings to school teams.' },
  { id: 'women', photo: 'armDrill', position: '30% 30%', tone: 'var(--teal)', name: "Women's Golf", type: "Women's Clinics", italic: true, blurb: 'Clinics for every skill level', who: 'Women of every age and skill level.' },
  { id: 'group', photo: 'setupHelp', position: '50% 40%', tone: 'var(--emerald)', name: 'Group Instruction', type: EVENTS, blurb: 'Friends, families, teams, and corporate', who: 'Friends, families, teams, and corporate.' },
];

// SAMPLE events — replace with Frederique's schedule
export const clinics = [
  { d: '06', m: 'DEC', title: 'Short Game Social', time: 'Sat · 9:00 AM', level: 'All levels', spots: '4 spots left' },
  { d: '10', m: 'JAN', title: 'Nine & Network', time: 'Sat · 4:00 PM', level: 'Beginner', spots: '8 spots left' },
  { d: '24', m: 'JAN', title: 'First Swings for Women', time: 'Sat · 9:00 AM', level: 'Beginner', spots: '6 spots left' },
  { d: '07', m: 'FEB', title: 'Putting Lab & Coffee', time: 'Sat · 9:00 AM', level: 'All levels', spots: 'Waitlist' },
];

export const stories = [
  { cat: 'Competitive', title: "Zooey earns a spot on Viera High's top team", status: 'Draft · pending approval', body: [
    "Zooey came to Frederique as a junior with real potential and a clear goal: make the top team at Viera High School.",
    "Their work together focused on repeatable mechanics, preparation for tryout conditions, and the confidence to trust her swing under pressure.",
    "Zooey earned her place on Viera High's top golf team. Full story, quotes, and details to be confirmed with Zooey and her family.",
  ] },
  { cat: 'Adapted instruction', title: 'Golf after an MS diagnosis', status: 'Draft · pending approval', body: [
    "Living with multiple sclerosis, this golfer struggled with conventional cues. Some movements other coaches described simply could not be felt.",
    "Frederique kept exploring alternatives: different words, different drills, different ways to sense the same move, until one fit.",
    "The result was a swing built around their body, renewed confidence, and a golfer who kept playing. First-person version to come, with permission.",
  ] },
  { cat: "Women's clinics", title: 'Clinic friendships story', status: 'Placeholder', body: ["A story about women who met at a clinic and now play together. Coming once a participant approves it."] },
  { cat: 'Technical', title: 'Tighter dispersion, documented', status: 'Placeholder', body: ["A before-and-after look at shot dispersion, with real numbers from lessons. Coming once data and permission are confirmed."] },
  { cat: 'Competitive', title: 'Adult tournament player story', status: 'Placeholder', body: ["An adult competitor's path to more reliable mechanics in tournament play. Coming soon."] },
  { cat: 'Technical', title: 'More consistent contact', status: 'Placeholder', body: ["How a change in sequencing led to more consistent contact. Coming soon."] },
];

// SAMPLE topics
export const insights = [
  { cat: 'Swing', title: 'Sequencing: let the body lead the club', meta: 'VIDEO · 4 MIN' },
  { cat: 'Short game', title: 'One setup change for crisper chips', meta: 'VIDEO · 3 MIN' },
  { cat: 'Practice', title: 'A clubface awareness drill for home', meta: 'DRILL · 2 MIN' },
  { cat: 'Course mgmt', title: 'Playing to your miss, not away from it', meta: 'ARTICLE · 5 MIN' },
  { cat: 'Competition', title: 'Preparing for your first high school tournament', meta: 'ARTICLE · 6 MIN' },
  { cat: "Women's golf", title: 'Your first corporate golf outing', meta: 'ARTICLE · 4 MIN' },
];

export const msQuote = "With MS, I couldn't feel the moves other coaches described. I nearly quit. Frederique found another way in.";
export const lessonTypes = ['Private Instruction', 'Beginner Development', 'Juniors', "Women's Clinics", EVENTS];

// The launch site
export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// Everything else stays reachable from one menu so Frederique can look around.
// Set to false on launch day: the menu disappears, the pages stay in the project.
export const SHOW_FUTURE_PAGES = true;
// The Insights page (/insights) is saved for a later version and is not linked from anywhere yet.
export const futurePages = [
  { heading: 'Home page designs', links: [
    { label: 'Design A', note: 'Light and classic', href: '/home-a' },
    { label: 'Design B', note: 'Dark and bold', href: '/home-b' },
    { label: 'Design C', note: 'Garnet and elegant', href: '/home-c' },
  ] },
  { heading: 'Pages to add later', links: [
    { label: "Women's Clinics", note: 'Clinic dates and sign-up', href: '/womens-clinics' },
    { label: 'Students', note: 'Success stories', href: '/students' },
  ] },
];

// Frederique's teaching philosophy, word for word (her December 23 version). Lead and body together are the full text
export const philosophy = {
  lead: 'I tailor each player’s blueprint to the individual golfer’s physical strengths, limitations, goals, and available practice time.',
  body: 'My focus is on developing efficient, repeatable movement patterns that empower golfers to identify and correct their own tendencies. I emphasize quality over quantity, helping players achieve lasting consistency without spending countless hours on the practice range.',
};
