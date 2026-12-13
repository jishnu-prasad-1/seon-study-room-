// ==========================================================================
// Adaptive Student Life Assistant - Main Application Logic
// Playful Neo-Pop / Soft Neubrutalism UI/UX Engine
// ==========================================================================

// Guard against SSR / Serverless function execution environments (Vercel Node.js runner)
if (typeof window === 'undefined') {
  globalThis.window = {
    location: {
      hash: '',
      href: 'http://localhost:3000/',
      origin: 'http://localhost:3000',
      protocol: 'http:',
      host: 'localhost:3000',
      hostname: 'localhost',
      search: ''
    },
    scrollTo: () => {}
  };
}
if (typeof document === 'undefined') {
  globalThis.document = {
    addEventListener: () => {},
    getElementById: () => null,
    querySelectorAll: () => [],
    createElement: () => ({ classList: { add: () => {}, remove: () => {} }, style: {}, setAttribute: () => {} })
  };
}
if (typeof SoundSystem === 'undefined') {
  globalThis.SoundSystem = {
    init: () => {},
    ensureReadyAsync: async () => null,
    playPop: () => {},
    playSuccessChime: () => {},
    playGentleBell: () => {},
    playFanfare: () => {},
    startAmbient: async () => false,
    stopAmbient: () => {},
    toggleMute: () => false,
    setMuted: () => false,
    setVolume: () => 0.7,
    getVolume: () => 0.7,
    isMuted: () => false,
    isAmbientPlaying: () => false,
    getCurrentAmbient: () => null
  };
}

// Global Application State Store

// ==========================================================================
// 50 Digital Reward Stickers: RDR2, Arcane & Marvel Cartoon Characters
// ==========================================================================
const ALL_50_STICKERS = [
  // --- RED DEAD REDEMPTION 2 (4) ---
  {
    id: 'stk-1',
    name: 'Arthur Morgan',
    universe: 'RDR2',
    phrase: 'STAND UNSHAKEN!',
    quote: "Just do the work, son. Ain't no secret to it—just grit, patience, and honest sweat.",
    desc: 'True frontier grit, unwavering loyalty, and raw perseverance through tough study sessions.',
    tier: 'Legendary Swag',
    image: 'assets/stickers/arthur-2.png',
    unlocked: false
  },
  {
    id: 'stk-2',
    name: 'Arthur Morgan (Campfire)',
    universe: 'RDR2',
    phrase: 'CAMPFIRE CALM!',
    quote: "Take a deep breath by the fire. We've ridden through worse storms than this chapter.",
    desc: 'Quiet contemplation and steady calm to conquer late-night assignments.',
    tier: 'Grit Swag',
    image: 'assets/stickers/arthur.jpg',
    unlocked: false
  },
  {
    id: 'stk-3',
    name: 'John Marston',
    universe: 'RDR2',
    phrase: 'NEVER BACK DOWN!',
    quote: "I ain't stopping until this task is done. You don't give up on what matters.",
    desc: 'Relentless frontier determination that pushes through every obstacle.',
    tier: 'Heroic Swag',
    image: 'assets/stickers/john.jpg',
    unlocked: false
  },
  {
    id: 'stk-4',
    name: 'John Marston (Dead Eye)',
    universe: 'RDR2',
    phrase: 'DEAD EYE FOCUS!',
    quote: "Line up your targets one by one. Slow time down and execute with precision.",
    desc: 'Laser-sharp focus locking onto complex problems with unmatched accuracy.',
    tier: 'Precision Swag',
    image: 'assets/stickers/john.png',
    unlocked: false
  },

  // --- ARCANE (3) ---
  {
    id: 'stk-5',
    name: 'Jinx (Spark)',
    universe: 'Arcane',
    phrase: 'SUPERB CHAOS!',
    quote: "BOOM! Blow that textbook problem right open! Who said studying has to be quiet?!",
    desc: 'Electric creative fireworks turning tedious coursework into an exhilarating rush.',
    tier: 'Chaos Swag',
    image: 'assets/stickers/jinx.jpg',
    unlocked: false
  },
  {
    id: 'stk-6',
    name: 'Jinx (Fishbones)',
    universe: 'Arcane',
    phrase: 'FISHBONES APPROVED!',
    quote: "Fishbones says: 'Finish your homework or I launch a rocket!' Haha, let's blast it!",
    desc: 'Heavy artillery brainpower demolishing big projects with loud laughter.',
    tier: 'Explosive Swag',
    image: 'assets/stickers/jinx-2.png',
    unlocked: false
  },
  {
    id: 'stk-7',
    name: 'Jinx (Graffiti)',
    universe: 'Arcane',
    phrase: 'NEON MASTERPIECE!',
    quote: "Paint your own mark on the world! Notes should be wild, colorful, and brilliant!",
    desc: 'Vibrant neon self-expression turning ordinary study notes into visual art.',
    tier: 'Artistic Swag',
    image: 'assets/stickers/jinx-3.png',
    unlocked: false
  },

  // --- GAMING & HEROES (7) ---
  {
    id: 'stk-8',
    name: 'Max Caulfield',
    universe: 'Gaming',
    phrase: 'REWIND & CONQUER!',
    quote: "This moment is yours. Rewind any doubt, focus your lens, and capture top marks.",
    desc: 'Mindful presence, photographic memory, and peaceful reflection under deadlines.',
    tier: 'Chrono Swag',
    image: 'assets/stickers/max.jpg',
    unlocked: false
  },
  {
    id: 'stk-9',
    name: 'Connor RK800',
    universe: 'Gaming',
    phrase: 'ANALYSIS COMPLETE!',
    quote: "Probability of acing this test: 99.8%. Calibrating optimal study parameters now.",
    desc: 'Advanced cybernetic calculation and flawless systematic problem solving.',
    tier: 'Android Swag',
    image: 'assets/stickers/connor.png',
    unlocked: false
  },
  {
    id: 'stk-10',
    name: 'Ghost Rider',
    universe: 'Marvel',
    phrase: 'SPIRIT OF VENGEANCE!',
    quote: "Hellfire burns away every distraction. Ride straight through the syllabus until it's done.",
    desc: 'Blazing focus, unstoppable willpower, and relentless night-study momentum.',
    tier: 'Hellfire Swag',
    image: 'assets/stickers/ghost.jpg',
    unlocked: false
  },
  {
    id: 'stk-11',
    name: 'Franklin Clinton',
    universe: 'Gaming',
    phrase: 'HUSTLE & LEVEL UP!',
    quote: "Started from the bottom of the syllabus, now we at the top of the Dean's list!",
    desc: 'Ambitious street-smart hustle turning daily grinds into long-term wealth of knowledge.',
    tier: 'Hustle Swag',
    image: 'assets/stickers/franklin.png',
    unlocked: false
  },
  {
    id: 'stk-12',
    name: 'Michael De Santa',
    universe: 'Gaming',
    phrase: 'EXECUTE THE HEIST!',
    quote: "Every exam is just a score. You scout the test, build the plan, and walk out clean.",
    desc: 'Veteran tactical strategy and calculated execution for high-stakes exams.',
    tier: 'Mastermind Swag',
    image: 'assets/stickers/michael.png',
    unlocked: false
  },
  {
    id: 'stk-13',
    name: 'Trevor Philips',
    universe: 'Gaming',
    phrase: 'UNHINGED ENERGY!',
    quote: "Sleep?! Who needs sleep when there is a whole backlog of assignments to crush?!",
    desc: 'Wild manic adrenaline pushing through final-hour study marathons.',
    tier: 'Rampage Swag',
    image: 'assets/stickers/trevor.png',
    unlocked: false
  },
  {
    id: 'stk-14',
    name: 'Batman',
    universe: 'DC',
    phrase: 'I AM PREPARED!',
    quote: "It's not who I am underneath, but what I study that defines me. Preparation is victory.",
    desc: 'Peerless midnight preparation and world-class detective problem analysis.',
    tier: 'Dark Knight Swag',
    image: 'assets/stickers/batman.jpg',
    unlocked: false
  },

  // --- STRANGER THINGS (9) ---
  {
    id: 'stk-15',
    name: 'Eleven',
    universe: 'Stranger Things',
    phrase: "FRIENDS DON'T LIE!",
    quote: "I can do this. The answers are in my mind. No problem can break my concentration.",
    desc: 'Pure telepathic focus breaking through mental barriers with fierce courage.',
    tier: 'Telekinesis Swag',
    image: 'assets/stickers/11.jpg',
    unlocked: false
  },
  {
    id: 'stk-16',
    name: 'Dustin Henderson',
    universe: 'Stranger Things',
    phrase: 'PURE CURIOSITY!',
    quote: "Never-ending story! Science and genuine curiosity will unlock every mystery!",
    desc: 'Infectious geek enthusiasm, radio tech ingenuity, and cheerful optimism.',
    tier: 'Scholar Swag',
    image: 'assets/stickers/dustin.jpg',
    unlocked: false
  },
  {
    id: 'stk-17',
    name: 'Lucas Sinclair',
    universe: 'Stranger Things',
    phrase: 'BULLSEYE SHOT!',
    quote: "Keep your wrist-rocket steady. Eyes on the board, strike with perfect timing!",
    desc: 'Grounded common sense, athletic endurance, and dependable team spirit.',
    tier: 'Precision Swag',
    image: 'assets/stickers/lucas.jpg',
    unlocked: false
  },
  {
    id: 'stk-18',
    name: 'Mike Wheeler',
    universe: 'Stranger Things',
    phrase: 'DUNGEON MASTER!',
    quote: "We stick together! Roll for initiative on this study campaign, natural twenty incoming!",
    desc: 'Strategic leadership and campaign-master planning for semester roadmaps.',
    tier: 'Leader Swag',
    image: 'assets/stickers/mike.jpg',
    unlocked: false
  },
  {
    id: 'stk-19',
    name: 'Max Mayfield',
    universe: 'Stranger Things',
    phrase: 'RUNNING UP THAT HILL!',
    quote: "Turn up the tape, put on the headphones, and outrun every distraction with style.",
    desc: 'Fierce independence and resilient flow state powered by favorite music.',
    tier: 'Resilience Swag',
    image: 'assets/stickers/maxine.jpg',
    unlocked: false
  },
  {
    id: 'stk-20',
    name: 'Jim Hopper',
    universe: 'Stranger Things',
    phrase: 'COFFEE & WORK!',
    quote: "Mornings are for coffee and contemplation. Once that is done, we get straight to work.",
    desc: 'Grounded mentor strength, no-nonsense discipline, and steady persistence.',
    tier: 'Grit Swag',
    image: 'assets/stickers/hopper.jpg',
    unlocked: false
  },
  {
    id: 'stk-21',
    name: 'Steve Harrington',
    universe: 'Stranger Things',
    phrase: 'BABYSITTER OF THE YEAR!',
    quote: "Hair looks fabulous, brain is locked in, bat ready for any curveball the professor throws!",
    desc: 'Big brother loyalty and fearless dedication to keeping the team on schedule.',
    tier: 'Charisma Swag',
    image: 'assets/stickers/steve.jpg',
    unlocked: false
  },
  {
    id: 'stk-22',
    name: 'Nancy Wheeler',
    universe: 'Stranger Things',
    phrase: 'INVESTIGATIVE PRO!',
    quote: "Track down the evidence, write the flawless report, and never settle for second best.",
    desc: 'Meticulous investigative journalism and brilliant academic writing skills.',
    tier: 'Editor Swag',
    image: 'assets/stickers/nancy.jpg',
    unlocked: false
  },
  {
    id: 'stk-23',
    name: 'Vecna / Henry Creel',
    universe: 'Stranger Things',
    phrase: 'TIME TICKS DOWN!',
    quote: "The grandfather clock tolls... finish the assignment before the final chime strikes.",
    desc: 'Chilling urgency that puts an end to procrastination once and for all.',
    tier: 'Chronos Swag',
    image: 'assets/stickers/vecna.jpg',
    unlocked: false
  },

  // --- WIZARDING WORLD (4) ---
  {
    id: 'stk-24',
    name: 'Harry Potter',
    universe: 'Wizarding World',
    phrase: 'EXPECTO PATRONUM!',
    quote: "Happiness can be found in the darkest study sessions, if one only turns on the lamp.",
    desc: 'Bravery facing formidable exams and casting away doubts with pure optimism.',
    tier: 'Chosen Swag',
    image: 'assets/stickers/harry-potter.jpg',
    unlocked: false
  },
  {
    id: 'stk-25',
    name: 'Hermione Granger',
    universe: 'Wizarding World',
    phrase: "IT'S LEVI-O-SA!",
    quote: "When in doubt, go to the library! Knowledge is the greatest magic in the world.",
    desc: 'Legendary academic supremacy, time-turner schedules, and immaculate notes.',
    tier: 'Top Scholar Swag',
    image: 'assets/stickers/hermoine.jpg',
    unlocked: false
  },
  {
    id: 'stk-26',
    name: 'Ron Weasley',
    universe: 'Wizarding World',
    phrase: 'BLOODY BRILLIANT!',
    quote: "Bloody brilliant move! Knight to E5, checkmate on this physics assignment!",
    desc: 'Intuitive wizard-chess instinct and heartwarming friendship backing you up.',
    tier: 'Chessmaster Swag',
    image: 'assets/stickers/ron.jpg',
    unlocked: false
  },
  {
    id: 'stk-27',
    name: 'Lord Voldemort',
    universe: 'Wizarding World',
    phrase: 'UNMATCHED POWER!',
    quote: "Greatness demands total dedication. Master every subject until none can rival you.",
    desc: 'Relentless drive pushing academic ambition to supreme historical heights.',
    tier: 'Supreme Swag',
    image: 'assets/stickers/lord.jpg',
    unlocked: false
  },

  // --- MARVEL HEROES & VILLAINS (23) ---
  {
    id: 'stk-28',
    name: 'Captain America',
    universe: 'Marvel',
    phrase: 'I CAN DO THIS ALL DAY!',
    quote: "Tired after hours of studying? I can do this all day. Stand tall, soldier.",
    desc: 'Unbreakable discipline, daily consistency, and inspiring self-control.',
    tier: 'Avenger Prime Swag',
    image: 'assets/stickers/captain-america.jpg',
    unlocked: false
  },
  {
    id: 'stk-29',
    name: 'Iron Man',
    universe: 'Marvel',
    phrase: 'GENIUS & VISIONARY!',
    quote: "I am Iron Man. Jarvis, route 100% processing power to my cortex. Let's invent.",
    desc: 'Futuristic engineering mindset and brilliant technological problem solving.',
    tier: 'Tech Genius Swag',
    image: 'assets/stickers/iron-man.jpg',
    unlocked: false
  },
  {
    id: 'stk-30',
    name: 'Thor (Mjolnir)',
    universe: 'Marvel',
    phrase: 'WORTHY OF AN A+!',
    quote: "Whosoever holds this pen, if they be worthy, shall possess the power of Thor!",
    desc: 'Asgardian valor and monumental strength lifting heavy course loads with ease.',
    tier: 'Asgardian Swag',
    image: 'assets/stickers/thor.jpg',
    unlocked: false
  },
  {
    id: 'stk-31',
    name: 'Thor (God of Thunder)',
    universe: 'Marvel',
    phrase: 'BRING ME THE HOMEWORK!',
    quote: "BRING ME THE FINAL EXAM! Thunder courses through my veins, victory is assured!",
    desc: 'Blazing storm energy electrifying your study zone and vaporizing obstacles.',
    tier: 'Thunder Swag',
    image: 'assets/stickers/thor-2.jpg',
    unlocked: false
  },
  {
    id: 'stk-32',
    name: 'Black Widow',
    universe: 'Marvel',
    phrase: 'ZERO RED IN LEDGER!',
    quote: "Discipline is forged in quiet repetition. Zero unfinished tasks left on my board.",
    desc: 'Surgical focus, tactical stealth, and flawless time management under pressure.',
    tier: 'Espionage Swag',
    image: 'assets/stickers/black-widow.jpg',
    unlocked: false
  },
  {
    id: 'stk-33',
    name: 'Black Panther',
    universe: 'Marvel',
    phrase: 'WAKANDA FOREVER!',
    quote: "In times of trial, the wise build bridges. Study with deep honor and regal purpose.",
    desc: 'Vibranium-grade resolve, dignified focus, and wise visionary intellect.',
    tier: 'Royal Swag',
    image: 'assets/stickers/black-panther.jpg',
    unlocked: false
  },
  {
    id: 'stk-34',
    name: 'Spider-Man (Classic)',
    universe: 'Marvel',
    phrase: 'WITH GREAT POWER...!',
    quote: "With great intellect comes great responsibility! Time to web up this study sprint!",
    desc: 'Everyday campus heroism balancing busy schedules with good humor and big heart.',
    tier: 'Friendly Neighborhood Swag',
    image: 'assets/stickers/spidey.png',
    unlocked: false
  },
  {
    id: 'stk-35',
    name: 'Spider-Man (Web-Slinger)',
    universe: 'Marvel',
    phrase: 'SPIDEY-SENSE TINGLING!',
    quote: "My Spidey-Sense detected an upcoming pop quiz! Good thing I started preparing early!",
    desc: 'Lightning reflexes, intuitive problem cracking, and agile academic leaps.',
    tier: 'Acrobatic Swag',
    image: 'assets/stickers/spidey-2.jpg',
    unlocked: false
  },
  {
    id: 'stk-36',
    name: 'Spider-Man (City Hero)',
    universe: 'Marvel',
    phrase: 'THWIP & DELIVER!',
    quote: "Swinging between lectures like a champ! Never drop your backpack, never drop the ball!",
    desc: 'Effortless multitasking and soaring through long project milestones.',
    tier: 'Heroic Swag',
    image: 'assets/stickers/spidey-3.jpg',
    unlocked: false
  },
  {
    id: 'stk-37',
    name: 'Iron Spider',
    universe: 'Marvel',
    phrase: 'NANOTECH OVERDRIVE!',
    quote: "Peter Parker intellect augmented with Stark nanotech. All equations solved in seconds!",
    desc: 'Next-generation technological augmentation bringing superhuman efficiency.',
    tier: 'Nanotech Swag',
    image: 'assets/stickers/spidey-4.png',
    unlocked: false
  },
  {
    id: 'stk-38',
    name: 'Miles Morales',
    universe: 'Marvel',
    phrase: 'LEAP OF FAITH!',
    quote: "It's just a leap of faith. Put on your headphones, find your rhythm, and own your story.",
    desc: 'Bio-electric swagger, authentic creativity, and fearless confidence.',
    tier: 'Spider-Verse Swag',
    image: 'assets/stickers/miles.jpg',
    unlocked: false
  },
  {
    id: 'stk-39',
    name: 'Spider-Gwen',
    universe: 'Marvel',
    phrase: 'DRUMMING TO MY BEAT!',
    quote: "Keep the rhythm tight! In music practice and organic chemistry, tempo is everything.",
    desc: 'Rockstar tempo, effortless balance, and graceful acrobatic precision.',
    tier: 'Rhythm Swag',
    image: 'assets/stickers/gwen.jpg',
    unlocked: false
  },
  {
    id: 'stk-40',
    name: 'Deadpool',
    universe: 'Marvel',
    phrase: 'MAXIMUM EFFORT!',
    quote: "Hey you behind the screen! Yeah you! Stop doomscrolling and finish that essay! Maximum effort!",
    desc: 'Hilarious fourth-wall breaking motivation and unstoppable healing-factor stamina.',
    tier: 'Merc Swag',
    image: 'assets/stickers/daedpool.jpg',
    unlocked: false
  },
  {
    id: 'stk-41',
    name: 'Doctor Strange',
    universe: 'Marvel',
    phrase: '14 MILLION FUTURES!',
    quote: "I've surveyed all fourteen million timelines... and you score 100% in this one.",
    desc: 'Multidimensional intellect bending time loops into perfect study schedules.',
    tier: 'Mystic Swag',
    image: 'assets/stickers/strange.jpg',
    unlocked: false
  },
  {
    id: 'stk-42',
    name: 'Wanda Maximoff',
    universe: 'Marvel',
    phrase: 'REALITY WARPING!',
    quote: "I don't need to hope for good grades when I can manifest them through pure focus.",
    desc: 'Boundless internal willpower shaping reality through deep concentration.',
    tier: 'Scarlet Witch Swag',
    image: 'assets/stickers/wanda.jpg',
    unlocked: false
  },
  {
    id: 'stk-43',
    name: 'Loki',
    universe: 'Marvel',
    phrase: 'GLORIOUS PURPOSE!',
    quote: "I am burdened with glorious purpose! No difficult exam in the nine realms can stop me!",
    desc: 'Mischievous tactical wit and grand ambition turned toward academic victory.',
    tier: 'God of Mischief Swag',
    image: 'assets/stickers/loki.jpg',
    unlocked: false
  },
  {
    id: 'stk-44',
    name: 'Doctor Doom',
    universe: 'Marvel',
    phrase: 'DOOM DEMANDS EXCELLENCE!',
    quote: "Doom kneels to no one! Your intellect shall reign supreme over this entire syllabus!",
    desc: 'Absolute self-sovereignty, sovereign intellect, and unwavering standard of excellence.',
    tier: 'Monarch Swag',
    image: 'assets/stickers/dr-doom.jpg',
    unlocked: false
  },
  {
    id: 'stk-45',
    name: 'Thanos',
    universe: 'Marvel',
    phrase: 'INEVITABLE SUCCESS!',
    quote: "I am inevitable. With one snap of laser focus, half of your backlog vanishes.",
    desc: 'Cosmic resolve that brings perfect balance and completion to busy calendars.',
    tier: 'Titan Swag',
    image: 'assets/stickers/thanos.jpg',
    unlocked: false
  },
  {
    id: 'stk-46',
    name: 'Venom',
    universe: 'Marvel',
    phrase: 'WE ARE PRODUCTIVE!',
    quote: "WE ARE VENOM! We will feast on these physics formulas and devour the extra credit!",
    desc: 'Symbiotic adrenaline turning study exhaustion into overwhelming momentum.',
    tier: 'Symbiote Swag',
    image: 'assets/stickers/venom.jpg',
    unlocked: false
  },
  {
    id: 'stk-47',
    name: 'Baby Groot',
    universe: 'Marvel',
    phrase: 'I AM GROOT!',
    quote: "I AM GROOT! (Translation: You are doing awesome, keep smiling and take a mindful breather!)",
    desc: 'Gentle positive warmth and cheerful encouragement for rejuvenating study breaks.',
    tier: 'Guardian Swag',
    image: 'assets/stickers/groot.jpg',
    unlocked: false
  },
  {
    id: 'stk-48',
    name: 'Zombie Doctor Strange',
    universe: 'Marvel',
    phrase: 'DARKHOLD HUNGER!',
    quote: "Hungry for knowledge from the dark dimensions! Even the undead never skip their reading!",
    desc: 'Eerie supernatural persistence that searches across the multiverse for answers.',
    tier: 'What If Swag',
    image: 'assets/stickers/zombie-doctor-strange.jpg',
    unlocked: false
  },
  {
    id: 'stk-49',
    name: 'Zombie Iron Man',
    universe: 'Marvel',
    phrase: 'RELENTLESS ALLOY!',
    quote: "Repulsors sputtering, but my neural processor still demands completion! Nothing halts this suit!",
    desc: 'Indestructible titanium drive that refuses to shut down during exam crunch time.',
    tier: 'What If Swag',
    image: 'assets/stickers/zombie-iron-man.jpg',
    unlocked: false
  },
  {
    id: 'stk-50',
    name: 'Zombie Thor',
    universe: 'Marvel',
    phrase: 'UNDEAD THUNDER!',
    quote: "The lightning still answers my call! Strike through the night and claim your victory!",
    desc: 'Primordial thunderous endurance that keeps fighting long after others fatigue.',
    tier: 'What If Swag',
    image: 'assets/stickers/zombie-thor.jpg',
    unlocked: false
  }
];

// Character Fame Pricing & Tier Metadata for the Coin Sticker Shop
const STICKER_FAME_PRICING = {
  'stk-34': { price: 3200, fameTier: 'Legendary Icon' }, // Spider-Man (Classic)
  'stk-29': { price: 3200, fameTier: 'Legendary Icon' }, // Iron Man
  'stk-14': { price: 3000, fameTier: 'Legendary Icon' }, // Batman
  'stk-24': { price: 2800, fameTier: 'Legendary Icon' }, // Harry Potter
  'stk-28': { price: 2600, fameTier: 'Legendary Icon' }, // Captain America
  'stk-40': { price: 2600, fameTier: 'Legendary Icon' }, // Deadpool
  'stk-1':  { price: 2500, fameTier: 'Legendary Icon' }, // Arthur Morgan
  'stk-45': { price: 2500, fameTier: 'Legendary Icon' }, // Thanos

  'stk-31': { price: 2100, fameTier: 'Superstar' },      // Thor (God of Thunder)
  'stk-30': { price: 1900, fameTier: 'Superstar' },      // Thor (Mjolnir)
  'stk-41': { price: 1900, fameTier: 'Superstar' },      // Doctor Strange
  'stk-38': { price: 1900, fameTier: 'Superstar' },      // Miles Morales
  'stk-15': { price: 1800, fameTier: 'Superstar' },      // Eleven
  'stk-25': { price: 1800, fameTier: 'Superstar' },      // Hermione Granger
  'stk-43': { price: 1800, fameTier: 'Superstar' },      // Loki
  'stk-46': { price: 1700, fameTier: 'Superstar' },      // Venom
  'stk-5':  { price: 1600, fameTier: 'Fan Favorite' },   // Jinx (Spark)
  'stk-33': { price: 1600, fameTier: 'Fan Favorite' },   // Black Panther
  'stk-42': { price: 1600, fameTier: 'Fan Favorite' },   // Wanda Maximoff
  'stk-47': { price: 1500, fameTier: 'Fan Favorite' },   // Baby Groot
  'stk-3':  { price: 1500, fameTier: 'Fan Favorite' },   // John Marston
  'stk-37': { price: 1500, fameTier: 'Fan Favorite' },   // Iron Spider
  'stk-35': { price: 1400, fameTier: 'Fan Favorite' },   // Spider-Man (Web-Slinger)
  'stk-36': { price: 1400, fameTier: 'Fan Favorite' },   // Spider-Man (City Hero)
  'stk-32': { price: 1300, fameTier: 'Fan Favorite' },   // Black Widow
  'stk-21': { price: 1300, fameTier: 'Fan Favorite' },   // Steve Harrington
  'stk-39': { price: 1200, fameTier: 'Fan Favorite' },   // Spider-Gwen
  'stk-44': { price: 1200, fameTier: 'Fan Favorite' },   // Doctor Doom

  'stk-16': { price: 1000, fameTier: 'Popular Hero' },   // Dustin Henderson
  'stk-20': { price: 950,  fameTier: 'Popular Hero' },   // Jim Hopper
  'stk-6':  { price: 950,  fameTier: 'Popular Hero' },   // Jinx (Fishbones)
  'stk-7':  { price: 900,  fameTier: 'Popular Hero' },   // Jinx (Graffiti)
  'stk-26': { price: 900,  fameTier: 'Popular Hero' },   // Ron Weasley
  'stk-27': { price: 900,  fameTier: 'Popular Hero' },   // Lord Voldemort
  'stk-19': { price: 850,  fameTier: 'Popular Hero' },   // Max Mayfield
  'stk-23': { price: 850,  fameTier: 'Popular Hero' },   // Vecna
  'stk-4':  { price: 850,  fameTier: 'Popular Hero' },   // John Marston (Dead Eye)
  'stk-49': { price: 850,  fameTier: 'Collector Variant' }, // Zombie Iron Man
  'stk-2':  { price: 800,  fameTier: 'Popular Hero' },   // Arthur Morgan (Campfire)
  'stk-13': { price: 800,  fameTier: 'Popular Hero' },   // Trevor Philips
  'stk-12': { price: 750,  fameTier: 'Rising Star' },    // Michael De Santa
  'stk-11': { price: 750,  fameTier: 'Rising Star' },    // Franklin Clinton
  'stk-50': { price: 750,  fameTier: 'Collector Variant' }, // Zombie Thor
  'stk-8':  { price: 700,  fameTier: 'Rising Star' },    // Max Caulfield
  'stk-48': { price: 700,  fameTier: 'Collector Variant' }, // Zombie Doctor Strange
  'stk-9':  { price: 650,  fameTier: 'Rising Star' },    // Connor RK800
  'stk-10': { price: 650,  fameTier: 'Rising Star' },    // Ghost Rider
  'stk-18': { price: 650,  fameTier: 'Rising Star' },    // Mike Wheeler
  'stk-22': { price: 600,  fameTier: 'Rising Star' },    // Nancy Wheeler
  'stk-17': { price: 600,  fameTier: 'Rising Star' }     // Lucas Sinclair
};

ALL_50_STICKERS.forEach(stk => {
  const meta = STICKER_FAME_PRICING[stk.id] || { price: 750, fameTier: 'Rising Star' };
  stk.price = meta.price;
  stk.fameTier = meta.fameTier;
});

function getStickerPrice(stk) {
  if (!stk) return 750;
  return Number(stk.price || STICKER_FAME_PRICING[stk.id]?.price || 750);
}

function getStickerFameTier(stk) {
  if (!stk) return 'Rising Star';
  return stk.fameTier || STICKER_FAME_PRICING[stk.id]?.fameTier || 'Rising Star';
}

function getMotivationalLine(preferPool = 'any') {
  const bank = (typeof MOTIVATIONAL_QUOTES_500 !== 'undefined' && Array.isArray(MOTIVATIONAL_QUOTES_500) && MOTIVATIONAL_QUOTES_500.length > 0)
    ? MOTIVATIONAL_QUOTES_500
    : ["Small, steady steps today create monumental victories tomorrow."];

  if (preferPool === 'companion') {
    const pet = getActiveCompanion();
    const petQuotes = pet?.dialogues?.welcome || [];
    if (petQuotes.length > 0 && Math.random() < 0.35) {
      return petQuotes[Math.floor(Math.random() * petQuotes.length)];
    }
  }
  return bank[Math.floor(Math.random() * bank.length)];
}

// Mascot Pet Companions Data (Jinx from Arcane & Max from Life is Strange)
const PETS_DATA = {
  jinx: {
    id: 'jinx',
    name: 'Jinx',
    title: 'Jinx from Arcane',
    img: 'assets/jinx.jpg',
    speechTitle: "Jinx's Spark",
    dialogues: {
      welcome: [
        "BOOM! Ready to blow through these assignments?! Let's cause some chaos!",
        "Rules? Who needs rules when we have pure momentum?! Let's go!",
        "Boredom is the real enemy, chuck! Let's blast through this task!"
      ],
      running: [
        "Haha, look at you fly! Keep your eyes on the target, don't blink!",
        "Electrifying focus! Blow that equation into smithereens!",
        "You're in the zone! Nobody can stop this spark!"
      ],
      paused: [
        "Pfft, tactical reload? Fine, catch your breath before we detonate the rest!",
        "Taking a breather? Don't fall asleep, we've got stuff to finish!"
      ],
      finished: [
        "KABOOM! That homework never stood a chance! Celebrate, champ!",
        "Spectacular explosion of brainpower! Study Coins unlocked!"
      ]
    }
  },
  max: {
    id: 'max',
    name: 'Max',
    title: 'Max Caulfield',
    img: 'assets/max.jpg',
    speechTitle: "Max's Polaroid Note",
    dialogues: {
      welcome: [
        "Every choice creates a whole new reality. Let's capture a great one today.",
        "Rewind, take a deep breath, and snapshot this moment. Ready when you are.",
        "Ready for the study pit, shaka brah! Let's make every second count."
      ],
      running: [
        "Time flows differently when you're deeply focused. Stay in this frame.",
        "Like framing a perfect photograph—patient, deliberate, authentic.",
        "You're in control of your timeline right now. Keep it going."
      ],
      paused: [
        "Paused the timeline. Take a snapshot of where you are and reset.",
        "Rewinding tension. Shake your hands out and refocus."
      ],
      finished: [
        "A picture-perfect study session captured forever! Awesome work.",
        "Time well spent. That's a memory to be proud of!"
      ]
    }
  }
};

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

const AppState = {
  // Current Solo Student Profile (100% Local)
  user: {
    id: 'local-student',
    name: 'Scholar',
    major: 'General Studies',
    year: '1st Year',
    companion: 'jinx', // 'jinx', 'max'
    streakDays: 0,
    coins: 0
  },

  // Campus Bag Interactive Checklist
  bagChecklist: [
    { id: 'bag-1', text: 'Laptop charger & USB cable', checked: false },
    { id: 'bag-2', text: 'Math graphing notebook', checked: false },
    { id: 'bag-4', text: 'Noise cancelling headphones', checked: false }
  ],

  // Reminder Preferences
  weeklyTracking: {
    dailyStudySeconds: {},
    dailyFocusSessions: {},
    dailyTasksCompleted: {},
    marathonAwardedDates: {},
    weeklyStreakAwarded: null,
    weeklyHomeworkCount: 0,
    weeklySessionCount: 0
  },
  sentNotificationKeys: {},

  // Multi-device Wi-Fi Sync & Deletion Tracking
  deletedEventIds: [],
  deletedAssignmentIds: [],
  deletedBagIds: [],
  deletedHabitIds: [],
  deletedChallengeIds: [],
  resetEpoch: 1730965000000,
  lastSyncTimestamp: null,

  // Daily Schedule Timeline (Starts clean for user to fill)
  schedule: [],

  // Build Yourself: Timed Habits, Wake/Sleep Logs, Day Mode Overrides & Sunday Weekly Reports
  dayLogs: {},
  weeklyReports: [],
  selectedBuildDate: '',
  buildDayModeOverrides: {},
  habitRemindersEnabled: true,
  habitMigrationV2Done: false,
  personalPlanSeedV1Done: false,
  equippedStickerId: null,
  stickerSortOrder: 'default',

  // Focus Room Ambient Audio Preferences
  ambientSettings: {
    sound: 'off',
    volume: 70,
    muted: false,
    syncWithTimer: true
  },

  // Current Selected Homework for Large View
  selectedAssignmentId: null,
  pendingFocusAssignmentId: null,

  // Assignments & Homework (Starts clean for user to fill)
  assignments: [],

  // Focus Timer Session State
  timer: {
    activeAssignmentId: null,
    activeStepIndex: 0,
    durationMinutes: 25,
    secondsRemaining: 25 * 60,
    isRunning: false,
    intervalId: null,
    totalSeconds: 25 * 60,
    sessionSecondsElapsed: 0,
    lastMilestoneAwarded: 0,
    notifiedMilestones: { '25': false, '50': false, '90': false, '100': false }
  },

  // Focus Room Productivity Analytics Ledger
  analytics: {
    activeTab: 'fully', // 'fully', 'subject', 'day', 'weekly', 'monthly'
    totalSecondsLogged: 0,
    totalSessionsCompleted: 0,
    totalMilestoneSwagsEarned: 0,
    currentStreakDays: 0,
    subjects: [
      { id: 'cs', name: 'Computer Science', seconds: 0, color: '#B71326' },
      { id: 'math', name: 'Discrete Mathematics', seconds: 0, color: '#316255' },
      { id: 'phys', name: 'Physics Lab', seconds: 0, color: '#D97706' },
      { id: 'des', name: 'Interaction Design', seconds: 0, color: '#4F46E5' },
      { id: 'gen', name: 'General Studies', seconds: 0, color: '#64748B' }
    ],
    dayWise: [
      { day: 'Mon', seconds: 0, label: 'Monday' },
      { day: 'Tue', seconds: 0, label: 'Tuesday' },
      { day: 'Wed', seconds: 0, label: 'Wednesday' },
      { day: 'Thu', seconds: 0, label: 'Thursday' },
      { day: 'Fri', seconds: 0, label: 'Friday' },
      { day: 'Sat', seconds: 0, label: 'Saturday' },
      { day: 'Sun', seconds: 0, label: 'Sunday' }
    ],
    weekly: [
      { week: 'Week 1', hours: 0 },
      { week: 'Week 2', hours: 0 },
      { week: 'Week 3', hours: 0 },
      { week: 'This Week', hours: 0 }
    ],
    monthly: [
      { month: 'June', hours: 0 },
      { month: 'July', hours: 0 },
      { month: 'August', hours: 0 },
      { month: 'September', hours: 0 }
    ]
  },

  // Interactive Class Timetable Matrix
  timetable: {
    remindersEnabled: true,
    daysCount: 5, // e.g. 5 days (Mon-Fri)
    periodsCount: 5, // e.g. 5 periods
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    periods: [
      { id: 'p1', name: 'Period 1', time: '09:00 - 10:00' },
      { id: 'p2', name: 'Period 2', time: '10:15 - 11:15' },
      { id: 'p3', name: 'Period 3', time: '11:30 - 12:30' },
      { id: 'p4', name: 'Period 4', time: '13:30 - 14:30' },
      { id: 'p5', name: 'Period 5', time: '14:45 - 15:45' },
      { id: 'p6', name: 'Period 6', time: '16:00 - 17:00' },
      { id: 'p7', name: 'Period 7', time: '17:15 - 18:15' },
      { id: 'p8', name: 'Period 8', time: '18:30 - 19:30' }
    ],
    cells: {}
  },

  // Digital Sticker Swags (Earned via Focus Sessions & Milestones)
  stickers: ALL_50_STICKERS.map(s => Object.assign({}, s)),

  // Personal To-Do List (Build Yourself tab - Persistent tasks with optional target date)
  buildTodos: [],
  deletedTodoIds: [],
  deletedMovieIds: [],
  deletedGameIds: [],
  buildTodoFilter: 'all',

  // Timed Daily Habits List (Working Days, Weekends/Holidays, 2nd Sat, Every Sun, 2nd Sun)
  dailyHabits: getPersonalPlanHabits(),

  // Rule Challenges with Mini & Big Calendar Consistency Trackers
  challenges: [
    {
      id: 'chal-1',
      name: 'Daily Exercise',
      details: 'At least 30 minutes of physical activity or workout',
      reminderTime: '08:00',
      reminderEnabled: true,
      history: {}
    },
    {
      id: 'chal-2',
      name: 'Read Book',
      details: 'Read at least 15-20 pages of current book',
      reminderTime: '21:00',
      reminderEnabled: true,
      history: {}
    }
  ],
  activeChallengeId: null,
  challengeCalendarMonth: new Date().getMonth(),
  challengeCalendarYear: new Date().getFullYear(),

  // Spin The Wheel & Movie Sanctuary
  wheelState: {
    activeWheelType: 'movies', // 'movies', 'games', 'dinner', 'break'
    categoryFilter: 'all', // 'all', 'horror', 'heartfelt', 'adventure', 'comedy', 'romance', 'feelgood'
    searchQuery: '',
    durationFilter: 'all', // 'all', 'short', 'feature', 'custom'
    hideWatched: true,
    eliminationMode: false,
    eliminatedMovieIds: [],
    movies: [],
    games: [],
    gameCategoryFilter: 'all',
    gameSelectedCategories: [],
    gameDurationFilter: 'all',
    gameCustomMaxDuration: 25,
    gameHideWatched: true,
    gameEliminationMode: false,
    eliminatedGameIds: [],
    gameSearchQuery: '',
    dinnerItems: [
      { id: 'din-1', text: '🍕 Hot Pizza', color: '#ef4444' },
      { id: 'din-2', text: '🍔 Gourmet Burger', color: '#f59e0b' },
      { id: 'din-3', text: '🍣 Fresh Sushi', color: '#10b981' },
      { id: 'din-4', text: '🌮 Street Tacos', color: '#8b5cf6' },
      { id: 'din-5', text: '🍜 Steaming Ramen', color: '#ec4899' },
      { id: 'din-6', text: '🍛 Indian Curry', color: '#f97316' },
      { id: 'din-7', text: '🍝 Creamy Pasta', color: '#06b6d4' },
      { id: 'din-8', text: '🥗 Fresh Green Bowl', color: '#84cc16' }
    ],
    breakItems: [
      { id: 'brk-1', text: '🚶 15m Fresh Air Walk', color: '#10b981' },
      { id: 'brk-2', text: '☕ Coffee or Herbal Tea', color: '#f59e0b' },
      { id: 'brk-3', text: '🧘 10m Gentle Stretch', color: '#06b6d4' },
      { id: 'brk-4', text: '🎵 3 Favorite Songs', color: '#8b5cf6' },
      { id: 'brk-5', text: '😴 20m Power Nap', color: '#6366f1' },
      { id: 'brk-6', text: '🎮 Quick Round of Chess', color: '#ec4899' }
    ]
  }
};

// Mascot Dialogue Banks (Jinx from Arcane & Max from Life is Strange)
const MascotDialogues = {
  welcome: [
    "BOOM! Ready to blow through these assignments?! Let's cause some chaos!",
    "Every choice creates a whole new reality. Let's capture a great one today.",
    "Boredom is the real enemy, chuck! Let's blast through this task!"
  ],
  running: [
    "Haha, look at you fly! Keep your eyes on the target, don't blink!",
    "Time flows differently when you're deeply focused. Stay in this frame.",
    "Electrifying focus! Blow that equation into smithereens!"
  ],
  paused: [
    "Pfft, tactical reload? Fine, catch your breath before we detonate the rest!",
    "Paused the timeline. Take a snapshot of where you are and reset."
  ],
  finished: [
    "KABOOM! That homework never stood a chance! Celebrate, champ!",
    "A picture-perfect study session captured forever! Awesome work."
  ]
};

// Helper: Local Storage Sync & Full State Persistence
// Coin Economy Helpers
function addCoins(amount, reason = '') {
  if (!amount || amount <= 0) return;
  AppState.user.coins = (AppState.user.coins || 0) + amount;
  showCoinToast(`+${amount} Coins`, true);
  updateCoinsUI();
  persistState();
}

function deductCoins(amount, reason = '') {
  if (!amount || amount <= 0) return;
  AppState.user.coins = Math.max(0, (AppState.user.coins || 0) - amount);
  showCoinToast(`-${amount} Coins`, false);
  updateCoinsUI();
  persistState();
}

function updateCoinsUI() {
  const el = document.getElementById('header-coins-count');
  if (el) el.textContent = `${AppState.user.coins || 0} Coins`;
}

function showCoinToast(text, isGain) {
  if (typeof document === 'undefined' || !document.body) return;
  const toast = document.createElement('div');
  toast.className = 'coin-popup-toast';
  toast.innerHTML = `<span class="material-symbols-outlined text-[16px] mr-1">${isGain ? 'monetization_on' : 'money_off'}</span>${text}`;
  document.body.appendChild(toast);
  setTimeout(() => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, 1800);
}

// Greeting Helper (Morning, Afternoon, Evening, Night) + Dynamic Workload Vibe Check
function updateGreeting() {
  const phraseEl = document.getElementById('greeting-time-phrase');
  const nameEl = document.getElementById('greeting-student-name');
  if (nameEl) nameEl.textContent = AppState.user?.name || 'Scholar';
  if (phraseEl) {
    const currentHour = new Date().getHours();
    let phrase = 'Good Morning';
    if (currentHour >= 5 && currentHour < 12) {
      phrase = 'Good Morning';
    } else if (currentHour >= 12 && currentHour < 17) {
      phrase = 'Good Afternoon';
    } else if (currentHour >= 17 && currentHour < 22) {
      phrase = 'Good Evening';
    } else {
      phrase = 'Good Night';
    }
    phraseEl.textContent = phrase;
  }
  updateMyDayWorkloadBadge();
}

function updateMyDayWorkloadBadge() {
  const rhythmPill = document.getElementById('myday-rhythm-pill-text');
  const rhythmIcon = document.getElementById('myday-rhythm-icon');
  const vibeTitle = document.getElementById('myday-vibe-title');
  const vibeSub = document.getElementById('myday-vibe-sub');
  const vibeIcon = document.getElementById('myday-vibe-icon');
  const vibeWrap = document.getElementById('myday-vibe-icon-wrap');

  const todayStr = (typeof getTodayDateString === 'function') ? getTodayDateString() : new Date().toISOString().split('T')[0];
  const now = new Date();
  const dateLabel = now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const isHol = (typeof isHolidayTimetableForDate === 'function') ? isHolidayTimetableForDate(todayStr) : (now.getDay() === 0 || now.getDay() === 6);
  const modeLabel = isHol ? 'Holiday / Weekend Timetable' : 'Working Day Timetable';

  if (rhythmPill) rhythmPill.textContent = `${dateLabel} • ${modeLabel}`;
  if (rhythmIcon) rhythmIcon.textContent = isHol ? 'wb_sunny' : 'work_outline';

  const nowMs = Date.now();
  const soonCutoff = nowMs + (48 * 3600 * 1000);
  const pendingHws = (AppState.assignments || []).filter(a => a.status !== 'completed');
  const urgentHws = pendingHws.filter(a => !a.dueTimestamp || a.dueTimestamp <= soonCutoff);
  const pendingEvents = (AppState.schedule || []).filter(s => !s.completed && (!s.date || s.date === todayStr));
  const todayHabits = (typeof getTimedHabitsForDate === 'function') ? getTimedHabitsForDate(todayStr) : [];
  const pendingHabits = todayHabits.filter(h => !h.completed);

  // Also count active scheduled classes today when Working Day
  let classCount = 0;
  if (!isHol && AppState.timetable && AppState.timetable.cells) {
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayName = dayNames[now.getDay()];
    const dIdx = (AppState.timetable.days || []).findIndex(d => d.toLowerCase() === todayName.toLowerCase());
    if (dIdx !== -1) {
      for (let p = 0; p < (AppState.timetable.periodsCount || 0); p++) {
        const cell = AppState.timetable.cells[`${dIdx}-${p}`];
        if (cell && (cell.title || cell.code)) classCount++;
      }
    }
  }

  const score = (urgentHws.length * 2) + (pendingHws.length - urgentHws.length) + pendingEvents.length + classCount + Math.ceil(pendingHabits.length / 2);
  const totalOpen = pendingHws.length + pendingEvents.length + pendingHabits.length + classCount;

  let label = 'Light Day';
  let icon = 'energy_savings_leaf';
  let wrapClass = 'w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center';
  if (score >= 12) {
    label = 'Crunch Day';
    icon = 'local_fire_department';
    wrapClass = 'w-12 h-12 rounded-full bg-red-100 text-red-700 flex items-center justify-center';
  } else if (score >= 7) {
    label = 'Busy Focus';
    icon = 'bolt';
    wrapClass = 'w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center';
  } else if (score >= 3) {
    label = 'Steady Day';
    icon = 'trending_up';
    wrapClass = 'w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center';
  }

  if (vibeTitle) vibeTitle.textContent = label;
  if (vibeIcon) vibeIcon.textContent = icon;
  if (vibeWrap) vibeWrap.className = wrapClass;
  if (vibeSub) {
    const parts = [];
    if (pendingHws.length > 0) parts.push(`${pendingHws.length} HW`);
    if (classCount > 0) parts.push(`${classCount} classes`);
    if (pendingHabits.length > 0) parts.push(`${pendingHabits.length} habits`);
    if (pendingEvents.length > 0) parts.push(`${pendingEvents.length} events`);
    vibeSub.textContent = parts.length > 0 ? parts.join(' • ') : (totalOpen === 0 ? 'All caught up!' : `${totalOpen} items left`);
  }
}

// Companion Mascot Helpers (Jinx & Max)
function getActiveCompanion() {
  const choice = AppState.user?.companion || AppState.companion || 'jinx';
  if (choice === 'max') return PETS_DATA.max;
  return PETS_DATA.jinx;
}

function updateCompanionUI() {
  const pet = getActiveCompanion();

  // My Day hero
  const myDayImg = document.getElementById('myday-mascot-img');
  const myDayLabel = document.getElementById('myday-mascot-label');
  const myDaySpeech = document.getElementById('greeting-companion-speech');

  if (myDayImg) myDayImg.src = pet.img;
  if (myDayLabel) myDayLabel.textContent = pet.name;
  if (myDaySpeech) {
    myDaySpeech.textContent = `"${getMotivationalLine('companion')}"`;
  }

  // Focus room hero
  const focusImg = document.getElementById('focus-mascot-img');
  const focusLabel = document.getElementById('focus-mascot-label');
  const focusTitle = document.getElementById('focus-mascot-title');
  const mascotSpeech = document.getElementById('mascot-speech-text');

  if (focusImg) focusImg.src = pet.img;
  if (focusLabel) focusLabel.textContent = pet.name;
  if (focusTitle) focusTitle.textContent = `${pet.name}'s Encouragement`;
  if (mascotSpeech && !AppState.timer.isRunning) {
    mascotSpeech.textContent = `"${getMotivationalLine('companion')}"`;
  }
}

function cycleActiveCompanion() {
  const current = (AppState.user?.companion === 'max' || AppState.companion === 'max') ? 'max' : 'jinx';
  const next = current === 'jinx' ? 'max' : 'jinx';
  AppState.user.companion = next;
  AppState.companion = next;
  persistState();
  updateCompanionUI();
  SoundSystem.playPop(520);
  const pet = getActiveCompanion();
  showToast(`Switched active companion to ${pet.name}!`, 'pets');
}

// Campus Bag Checklist Handlers
function renderBagChecklist() {
  const container = document.getElementById('bag-checklist-container');
  const countBadge = document.getElementById('bag-count');
  if (!container) return;

  if (!AppState.bagChecklist || !Array.isArray(AppState.bagChecklist)) {
    AppState.bagChecklist = [
      { id: 'bag-1', text: 'Laptop charger & USB cable', checked: true },
      { id: 'bag-2', text: 'Math graphing notebook', checked: true },
      { id: 'bag-4', text: 'Noise cancelling headphones', checked: false }
    ];
  }

  const items = AppState.bagChecklist;
  const checkedCount = items.filter(i => i.checked).length;
  if (countBadge) {
    countBadge.textContent = `${checkedCount} of ${items.length} Ready`;
  }

  if (items.length === 0) {
    container.innerHTML = `
      <div class="p-3 text-center text-xs text-on-surface-variant bg-surface-container-lowest rounded-xl border border-dashed border-hairline-border">
        Your campus bag checklist is empty. Add your essential gear below!
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="bag-item-row ${item.checked ? 'checked' : ''}" id="bag-row-${item.id}">
      <label class="flex items-center gap-2.5 flex-1 cursor-pointer select-none">
        <input type="checkbox" ${item.checked ? 'checked' : ''} class="w-4 h-4 rounded accent-primary cursor-pointer" onchange="toggleBagItem('${item.id}')"/>
        <span class="bag-item-text font-body-sm text-on-surface" id="bag-text-${item.id}">${escapeHtml(item.text)}</span>
      </label>
      <div class="flex items-center gap-1 shrink-0 ml-2">
        <button type="button" class="bag-action-btn" onclick="editBagItem('${item.id}')" title="Edit item text">
          <span class="material-symbols-outlined text-[16px]">edit</span>
        </button>
        <button type="button" class="bag-action-btn delete" onclick="deleteBagItem('${item.id}')" title="Delete from checklist">
          <span class="material-symbols-outlined text-[16px]">delete</span>
        </button>
      </div>
    </div>
  `).join('');
}

function toggleBagItem(id) {
  const item = (AppState.bagChecklist || []).find(i => i.id === id);
  if (!item) return;
  item.checked = !item.checked;
  if (item.checked) {
    SoundSystem.playPop(520);
    addCoins(1, 'Bag item packed');
    showToast(`Packed "${item.text}"! +1 Coin earned.`, 'check_circle');
  } else {
    SoundSystem.playPop(340);
    deductCoins(1, 'Bag item unpacked');
    showToast(`Unpacked "${item.text}". -1 Coin adjusted.`, 'undo');
  }
  persistState();
  renderBagChecklist();
}

function addBagItem(text) {
  const clean = (text || '').trim();
  if (!clean) return;
  if (!AppState.bagChecklist) AppState.bagChecklist = [];
  AppState.bagChecklist.push({
    id: 'bag-' + Date.now(),
    text: clean,
    checked: false
  });
  persistState();
  renderBagChecklist();
  SoundSystem.playPop(480);
  showToast(`Added "${clean}" to bag checklist.`, 'backpack');
}

function handleAddBagItemSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const input = document.getElementById('new-bag-item-input');
  if (input && input.value.trim()) {
    addBagItem(input.value.trim());
    input.value = '';
  }
}

function editBagItem(id) {
  const item = (AppState.bagChecklist || []).find(i => i.id === id);
  if (!item) return;
  const newText = prompt('Edit Campus Bag Item:', item.text);
  if (newText !== null && newText.trim()) {
    item.text = newText.trim();
    persistState();
    renderBagChecklist();
    SoundSystem.playPop(400);
    showToast('Checklist item updated!', 'edit');
  }
}

function deleteBagItem(id) {
  if (!AppState.bagChecklist) return;
  const idx = AppState.bagChecklist.findIndex(i => i.id === id);
  if (idx !== -1) {
    const deleted = AppState.bagChecklist.splice(idx, 1)[0];
    if (!AppState.deletedBagIds) AppState.deletedBagIds = [];
    if (!AppState.deletedBagIds.includes(id)) AppState.deletedBagIds.push(id);
    persistState();
    renderBagChecklist();
    SoundSystem.playPop(300);
    showToast(`Removed "${deleted.text}" from checklist.`, 'delete');
  }
}

// ============================================================================
// BUILD YOURSELF: TIMED DAILY HABITS (3 MODES), WAKE/SLEEP & SUNDAY ANALYTICS
// ============================================================================

function getTodayDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getDateOffsetStr(daysOffset = 0, baseDateStr = null) {
  const base = baseDateStr ? new Date(baseDateStr + 'T00:00:00') : new Date();
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getSelectedBuildDate() {
  if (!AppState.selectedBuildDate) {
    AppState.selectedBuildDate = getTodayDateString();
  }
  return AppState.selectedBuildDate;
}

function getCurrentTimeHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function timeStrToMins(hhmm) {
  if (!hhmm || typeof hhmm !== 'string' || !hhmm.includes(':')) return null;
  const [h, m] = hhmm.split(':').map(n => parseInt(n, 10));
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

// Logical wake-to-sleep minutes: 00:00-04:59 counts as end of waking night (+24h)
function toLogicalDayMins(mins) {
  if (mins === null || mins === undefined || Number.isNaN(mins)) return null;
  return mins < 300 ? mins + 1440 : mins;
}

function getPersonalPlanHabits() {
  return [
    {
      id: 'plan-wk-treadmill',
      text: '15m Treadmill Session',
      mode: 'universal',
      dayScope: 'working',
      workingStart: '06:30',
      workingEnd: '06:45',
      holidayStart: '06:30',
      holidayEnd: '06:45',
      sameHolidayTime: true,
      category: 'personal',
      notes: 'Wake up at 6:30 AM for a 15-minute treadmill session.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-wk-prep',
      text: 'Bath, Brush, Dress & Breakfast (Catch College Bus)',
      mode: 'universal',
      dayScope: 'working',
      workingStart: '06:45',
      workingEnd: '07:30',
      holidayStart: '06:45',
      holidayEnd: '07:30',
      sameHolidayTime: true,
      category: 'task',
      notes: 'Bath, brush teeth, get dressed & eat breakfast before catching the college bus.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-wk-break',
      text: 'Return Home Break',
      mode: 'universal',
      dayScope: 'working',
      workingStart: '18:00',
      workingEnd: '18:30',
      holidayStart: '18:00',
      holidayEnd: '18:30',
      sameHolidayTime: true,
      category: 'rest',
      notes: 'Reach home at 6:00 PM and take a breather until 6:30 PM.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-wk-study',
      text: 'Evening Study Block',
      mode: 'universal',
      dayScope: 'working',
      workingStart: '18:30',
      workingEnd: '20:35',
      holidayStart: '18:30',
      holidayEnd: '20:35',
      sameHolidayTime: true,
      category: 'study',
      notes: 'Deep evening study from 6:30 PM to 8:35 PM (2h 5m).',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-wk-gaming',
      text: 'Gaming Session (1.5 hrs)',
      mode: 'universal',
      dayScope: 'working',
      workingStart: '20:35',
      workingEnd: '22:05',
      holidayStart: '20:35',
      holidayEnd: '22:05',
      sameHolidayTime: true,
      category: 'rest',
      notes: '1.5 hours of gaming from 8:35 PM to 10:05 PM.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-wk-call',
      text: 'Call with Girlfriend (1 hr)',
      mode: 'universal',
      dayScope: 'working',
      workingStart: '22:05',
      workingEnd: '23:05',
      holidayStart: '22:05',
      holidayEnd: '23:05',
      sameHolidayTime: true,
      category: 'personal',
      notes: '1-hour evening catch-up call (10:05 PM – 11:05 PM on working days; unfixed on holidays).',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-hol-morning',
      text: 'Wake Up, Exercise & Breakfast',
      mode: 'universal',
      dayScope: 'holiday',
      workingStart: '08:00',
      workingEnd: '08:50',
      holidayStart: '08:00',
      holidayEnd: '08:50',
      sameHolidayTime: true,
      category: 'personal',
      notes: 'Holiday start: wake at 8:00 AM, exercise & finish breakfast by 8:50 AM. Midday stays open for productive tasks.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-winddown',
      text: '25m Writing & Meditation (Wind-Down before Sleep)',
      mode: 'universal',
      dayScope: 'all',
      workingStart: '23:05',
      workingEnd: '23:30',
      holidayStart: '00:35',
      holidayEnd: '01:00',
      sameHolidayTime: false,
      category: 'study',
      notes: '11:05 PM → 11:30 PM sleep on working days; 12:35 AM → 1:00 AM sleep on weekends & holidays.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-2sat-wash',
      text: 'Vehicle Washing (2nd Saturday)',
      mode: 'repeat_day',
      repeatDays: [6],
      repeatOccurrence: '2nd',
      startTime: '17:00',
      endTime: '18:00',
      category: 'task',
      notes: 'Every 2nd Saturday evening vehicle wash.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-sun-clean',
      text: 'Room Cleaning (Every Sunday)',
      mode: 'repeat_day',
      repeatDays: [0],
      repeatOccurrence: 'every',
      startTime: '09:30',
      endTime: '10:30',
      category: 'task',
      notes: 'Every Sunday weekly room reset & tidy up.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-2sun-nails',
      text: 'Nail Care (2nd Sunday)',
      mode: 'repeat_day',
      repeatDays: [0],
      repeatOccurrence: '2nd',
      startTime: '11:00',
      endTime: '11:30',
      category: 'personal',
      notes: 'Every 2nd Sunday nail care & grooming.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    },
    {
      id: 'plan-sun-drive',
      text: 'Driving Bike / Car (Every Sunday)',
      mode: 'repeat_day',
      repeatDays: [0],
      repeatOccurrence: 'every',
      startTime: '16:30',
      endTime: '17:30',
      category: 'personal',
      notes: 'Every Sunday bike/car driving session.',
      reminderEnabled: true,
      completedDates: {},
      lastCompletedDate: null
    }
  ];
}

function formatDurationMinutes(mins) {
  if (!mins || mins <= 0) return '0m';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h 0m`;
  return `${m}m`;
}

function getBuildDayTypeForDate(dateStr) {
  const target = dateStr || getTodayDateString();
  const log = AppState.dayLogs?.[target];
  if (log && (log.dayType === 'working' || log.dayType === 'weekend' || log.dayType === 'holiday')) {
    return log.dayType;
  }
  const ov = AppState.buildDayModeOverrides?.[target];
  if (ov === 'working' || ov === 'weekend' || ov === 'holiday') {
    return ov;
  }
  const parts = String(target).split('-').map(n => parseInt(n, 10));
  if (parts.length === 3 && !parts.some(Number.isNaN)) {
    const dow = new Date(parts[0], parts[1] - 1, parts[2]).getDay();
    if (dow === 0 || dow === 6) return 'weekend';
  }
  return 'working';
}

function isHolidayTimetableForDate(dateStr) {
  const dt = getBuildDayTypeForDate(dateStr);
  return dt === 'weekend' || dt === 'holiday';
}

function normalizeHabitRecord(habit) {
  if (!habit || typeof habit !== 'object') return null;
  const copy = Object.assign({}, habit);
  if (!copy.mode) copy.mode = 'universal';
  if (!copy.dayScope) copy.dayScope = 'all';
  if (!copy.completedDates || typeof copy.completedDates !== 'object') copy.completedDates = {};
  if (copy.lastCompletedDate && !copy.completedDates[copy.lastCompletedDate]) {
    copy.completedDates[copy.lastCompletedDate] = true;
  }
  if (!Array.isArray(copy.excludedDates)) copy.excludedDates = [];
  if (!Array.isArray(copy.repeatDays)) copy.repeatDays = [0];
  if (!copy.repeatOccurrence) copy.repeatOccurrence = 'every';
  if (copy.reminderEnabled === undefined) copy.reminderEnabled = true;
  if (!copy.category) copy.category = 'personal';
  return copy;
}

function doesHabitMatchDate(habit, dateStr) {
  if (!habit || !dateStr) return false;
  if (Array.isArray(habit.excludedDates) && habit.excludedDates.includes(dateStr)) return false;

  const mode = habit.mode || 'universal';
  if (mode === 'universal') {
    const scope = habit.dayScope || 'all';
    if (scope === 'working') return !isHolidayTimetableForDate(dateStr);
    if (scope === 'holiday') return isHolidayTimetableForDate(dateStr);
    return true;
  }
  if (mode === 'specific_date') {
    return habit.specificDate === dateStr;
  }
  if (mode === 'repeat_day') {
    const parts = String(dateStr).split('-').map(n => parseInt(n, 10));
    if (parts.length < 3 || parts.some(Number.isNaN)) return false;
    const [y, m, d] = parts;
    const dt = new Date(y, m - 1, d);
    const dow = dt.getDay(); // 0=Sun..6=Sat
    const days = Array.isArray(habit.repeatDays) && habit.repeatDays.length > 0 ? habit.repeatDays.map(Number) : [0];
    if (!days.includes(dow)) return false;

    const occ = habit.repeatOccurrence || 'every';
    if (occ === 'every') return true;
    const nth = Math.floor((d - 1) / 7) + 1; // 1..5
    if (occ === '1st') return nth === 1;
    if (occ === '2nd') return nth === 2;
    if (occ === '3rd') return nth === 3;
    if (occ === '4th') return nth === 4;
    if (occ === 'last') {
      const daysInMonth = new Date(y, m, 0).getDate();
      return d + 7 > daysInMonth;
    }
    return false;
  }
  return true;
}

function getHabitTimesForDate(habit, dateStr) {
  const mode = habit.mode || 'universal';
  if (mode === 'universal') {
    const isHol = isHolidayTimetableForDate(dateStr);
    if (isHol && !habit.sameHolidayTime) {
      const startTime = habit.holidayStart || habit.workingStart || habit.startTime || '';
      const endTime = habit.holidayEnd || habit.workingEnd || habit.endTime || '';
      return { startTime, endTime };
    }
    const startTime = habit.workingStart || habit.startTime || '';
    const endTime = habit.workingEnd || habit.endTime || '';
    return { startTime, endTime };
  }
  return {
    startTime: habit.startTime || '',
    endTime: habit.endTime || ''
  };
}

function getTimedHabitsForDate(dateStr) {
  const target = dateStr || getTodayDateString();
  if (!Array.isArray(AppState.dailyHabits)) return [];

  return AppState.dailyHabits
    .map(normalizeHabitRecord)
    .filter(h => h && doesHabitMatchDate(h, target))
    .map(h => {
      const times = getHabitTimesForDate(h, target);
      const completed = Boolean((h.completedDates && h.completedDates[target]) || h.lastCompletedDate === target);
      return Object.assign({}, h, {
        activeStartTime: times.startTime || '',
        activeEndTime: times.endTime || '',
        startTime: times.startTime || '',
        endTime: times.endTime || '',
        completed
      });
    })
    .sort((a, b) => {
      const aM = toLogicalDayMins(timeStrToMins(a.activeStartTime));
      const bM = toLogicalDayMins(timeStrToMins(b.activeStartTime));
      if (aM === null && bM === null) return 0;
      if (aM === null) return 1;
      if (bM === null) return -1;
      return aM - bM;
    });
}

function formatRepeatHabitBadge(habit) {
  const mode = habit.mode || 'universal';
  if (mode === 'universal') {
    if (habit.dayScope === 'working') return '💼 Working Days';
    if (habit.dayScope === 'holiday') return '☀️ Holidays & Weekends';
    const hasSplit = !habit.sameHolidayTime && habit.workingStart && habit.holidayStart && (habit.workingStart !== habit.holidayStart || habit.workingEnd !== habit.holidayEnd);
    return hasSplit ? '🔁 Universal (Split Times)' : '🔁 Universal (Daily)';
  }
  if (mode === 'specific_date') {
    if (!habit.specificDate) return '📌 Specific Date';
    const d = new Date(habit.specificDate + 'T00:00:00');
    const lbl = isNaN(d.getTime()) ? habit.specificDate : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    return `📌 ${lbl}`;
  }
  if (mode === 'repeat_day') {
    const dowNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const days = (Array.isArray(habit.repeatDays) ? habit.repeatDays : [0]).map(n => dowNames[Number(n)] || 'Sun');
    const occMap = { every: 'Every', '1st': '1st', '2nd': '2nd', '3rd': '3rd', '4th': '4th', last: 'Last' };
    const occ = occMap[habit.repeatOccurrence || 'every'] || 'Every';
    return `📆 ${occ} ${days.join('/')}`;
  }
  return '🔁 Habit';
}

function formatBuildDateHeading(dateStr) {
  const today = getTodayDateString();
  const tomorrow = getDateOffsetStr(1, today);
  const parts = String(dateStr).split('-').map(n => parseInt(n, 10));
  const d = parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2]) : new Date(dateStr);
  const readable = isNaN(d.getTime())
    ? dateStr
    : d.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
  if (dateStr === today) return `Today • ${readable}`;
  if (dateStr === tomorrow) return `Tomorrow • ${readable}`;
  return readable;
}

function setBuildPresetDate(preset) {
  if (preset === 'today') AppState.selectedBuildDate = getDateOffsetStr(0);
  else if (preset === 'tomorrow') AppState.selectedBuildDate = getDateOffsetStr(1);
  else if (preset === 'dayafter') AppState.selectedBuildDate = getDateOffsetStr(2);
  renderBuildSection();
  SoundSystem.playPop();
}

function setBuildSelectedDate(dateStr) {
  if (!dateStr) return;
  AppState.selectedBuildDate = dateStr;
  renderBuildSection();
  SoundSystem.playPop();
}

function shiftBuildDate(deltaDays) {
  const cur = getSelectedBuildDate();
  AppState.selectedBuildDate = getDateOffsetStr(deltaDays, cur);
  renderBuildSection();
  SoundSystem.playPop();
}

function toggleSelectedBuildDayMode() {
  const selDate = getSelectedBuildDate();
  const curHol = isHolidayTimetableForDate(selDate);
  const nextType = curHol ? 'working' : 'holiday';

  if (!AppState.buildDayModeOverrides) AppState.buildDayModeOverrides = {};
  AppState.buildDayModeOverrides[selDate] = nextType;

  if (AppState.dayLogs?.[selDate]) {
    AppState.dayLogs[selDate].dayType = nextType;
  }

  persistState();
  renderBuildSection();
  updateMyDayWorkloadBadge();
  SoundSystem.playPop(520);
  showToast(
    nextType === 'holiday'
      ? '☀️ Switched to Holiday Timetable (class alerts paused for today)'
      : '💼 Switched to Working Day Timetable',
    nextType === 'holiday' ? 'wb_sunny' : 'work'
  );
}

function renderBuildDayStatusHeader() {
  const selDate = getSelectedBuildDate();
  const todayStr = getTodayDateString();
  const tomorrowStr = getDateOffsetStr(1, todayStr);
  const dayAfterStr = getDateOffsetStr(2, todayStr);

  const dateLabelEl = document.getElementById('build-today-date-label');
  const modeBadgeEl = document.getElementById('build-day-mode-badge');
  const modeIconEl = document.getElementById('build-day-mode-icon');
  const modeTextEl = document.getElementById('build-day-mode-text');
  const holidayPausePill = document.getElementById('build-holiday-class-pause-pill');
  const summaryEl = document.getElementById('build-wake-sleep-summary');
  const actionsEl = document.getElementById('build-wake-sleep-actions');
  const picker = document.getElementById('build-date-picker');
  const miniQuoteEl = document.getElementById('build-quote-mini');
  const secTitleEl = document.getElementById('habits-section-title');
  const secSubEl = document.getElementById('habits-section-subtitle');

  if (dateLabelEl) dateLabelEl.textContent = formatBuildDateHeading(selDate);
  if (picker) picker.value = selDate;

  const chipToday = document.getElementById('build-chip-today');
  const chipTom = document.getElementById('build-chip-tomorrow');
  const chipDayAfter = document.getElementById('build-chip-dayafter');
  if (chipToday) chipToday.classList.toggle('active', selDate === todayStr);
  if (chipTom) chipTom.classList.toggle('active', selDate === tomorrowStr);
  if (chipDayAfter) chipDayAfter.classList.toggle('active', selDate === dayAfterStr);

  const dayType = getBuildDayTypeForDate(selDate);
  const isHol = dayType === 'weekend' || dayType === 'holiday';

  if (modeBadgeEl) {
    modeBadgeEl.className = isHol
      ? 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 font-label-md font-bold border border-amber-300/30 hover:bg-amber-400/30 transition-colors cursor-pointer'
      : 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-200 font-label-md font-bold border border-emerald-300/30 hover:bg-emerald-400/30 transition-colors cursor-pointer';
  }
  if (modeIconEl) modeIconEl.textContent = isHol ? 'wb_sunny' : 'work';
  if (modeTextEl) {
    if (dayType === 'holiday') modeTextEl.textContent = 'Holiday Timetable';
    else if (dayType === 'weekend') modeTextEl.textContent = 'Weekend / Holiday Timetable';
    else modeTextEl.textContent = 'Working Day Timetable';
  }

  // Show Smart Holiday Class-Alert Pause pill if a weekday (Mon-Fri) is marked Holiday
  const selParts = selDate.split('-').map(Number);
  const selDow = selParts.length === 3 ? new Date(selParts[0], selParts[1] - 1, selParts[2]).getDay() : 1;
  const isWeekday = selDow >= 1 && selDow <= 5;
  if (holidayPausePill) {
    holidayPausePill.classList.toggle('hidden', !(isHol && isWeekday));
  }

  if (secTitleEl) {
    secTitleEl.textContent = selDate === todayStr ? "TODAY'S TIMED ROUTINE HABITS" : `ROUTINE FOR ${selDate}`;
  }
  if (secSubEl) {
    secSubEl.textContent = `${isHol ? '☀️ Holiday / Weekend times active' : '💼 Working Day times active'} • +1 Coin per check`;
  }

  if (miniQuoteEl) {
    miniQuoteEl.textContent = `"${getMotivationalLine('any')}"`;
  }

  // Wake Up / Going to Sleep controls (always reflects Today's check-in)
  const todayLog = AppState.dayLogs?.[todayStr] || null;
  const todayDow = new Date().getDay();
  const isSundayToday = todayDow === 0;

  if (summaryEl) {
    if (todayLog && todayLog.wokeUpTime && todayLog.goingToSleepTime) {
      summaryEl.innerHTML = `☀️ Woke up at <strong>${escapeHtml(todayLog.wokeUpTime)}</strong> (${escapeHtml(todayLog.dayType === 'working' ? 'Working Day' : todayLog.dayType === 'holiday' ? 'Holiday' : 'Weekend')}) • 🌙 Bedtime logged at <strong>${escapeHtml(todayLog.goingToSleepTime)}</strong>.${todayLog.sleepDurationMinutes ? ` Last night's sleep: <strong>${formatDurationMinutes(todayLog.sleepDurationMinutes)}</strong>.` : ''}`;
    } else if (todayLog && todayLog.wokeUpTime) {
      const sleepTxt = todayLog.sleepDurationMinutes ? ` • Last night's sleep: <strong>${formatDurationMinutes(todayLog.sleepDurationMinutes)}</strong>` : '';
      summaryEl.innerHTML = `☀️ Woke up at <strong>${escapeHtml(todayLog.wokeUpTime)}</strong> (${escapeHtml(todayLog.dayType === 'working' ? 'Working Day' : todayLog.dayType === 'holiday' ? 'Holiday' : 'Weekend')})${sleepTxt}. Press <strong>Going to Sleep</strong> tonight${isSundayToday ? ' to unlock your Sunday Weekly Analytics!' : ' to log bedtime.'}`;
    } else {
      summaryEl.textContent = "Press Woke Up when you start your morning to log wake time, choose Working Day / Weekend / Holiday, and activate today's habit timings.";
    }
  }

  if (actionsEl) {
    if (!todayLog || !todayLog.wokeUpTime) {
      actionsEl.innerHTML = `
        <button type="button" onclick="openWokeUpModal()" class="px-4 py-2 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow-lg cursor-pointer transition-all">
          <span>☀️</span>
          <span>Woke Up</span>
        </button>
        <button type="button" onclick="openGoingSleepEntry()" class="px-3.5 py-2 rounded-full bg-indigo-500/40 hover:bg-indigo-500/60 text-white border border-indigo-300/40 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all">
          <span>🌙</span>
          <span>${isSundayToday ? 'Going to Sleep (Weekly Review)' : 'Going to Sleep'}</span>
        </button>
      `;
    } else if (!todayLog.goingToSleepTime) {
      actionsEl.innerHTML = `
        <button type="button" onclick="openWokeUpModal()" class="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs font-bold flex items-center gap-1 cursor-pointer" title="Edit today's wake-up time or day type">
          <span>☀️ Woke ${escapeHtml(todayLog.wokeUpTime)}</span>
          <span class="material-symbols-outlined text-[14px]">edit</span>
        </button>
        <button type="button" onclick="openGoingSleepEntry()" class="px-4 py-2 rounded-full bg-indigo-400 hover:bg-indigo-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow-lg cursor-pointer transition-all">
          <span>🌙</span>
          <span>${isSundayToday ? 'Going to Sleep & Weekly Analytics' : 'Going to Sleep'}</span>
        </button>
      `;
    } else {
      actionsEl.innerHTML = `
        <button type="button" onclick="openWokeUpModal()" class="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs font-bold flex items-center gap-1 cursor-pointer">
          <span>☀️ Woke ${escapeHtml(todayLog.wokeUpTime)}</span>
        </button>
        <button type="button" onclick="openGoingSleepEntry()" class="px-3.5 py-1.5 rounded-full bg-indigo-500/50 hover:bg-indigo-500/70 text-white border border-indigo-300/40 text-xs font-bold flex items-center gap-1.5 cursor-pointer">
          <span>🌙 Sleep ${escapeHtml(todayLog.goingToSleepTime)}</span>
          <span class="material-symbols-outlined text-[14px]">${isSundayToday ? 'insights' : 'edit'}</span>
        </button>
      `;
    }
  }
}

function renderBuildLiveStatusStrip() {
  const stripEl = document.getElementById('build-live-status-strip');
  if (!stripEl) return;

  const selDate = getSelectedBuildDate();
  const todayStr = getTodayDateString();
  if (selDate !== todayStr) {
    stripEl.classList.add('hidden');
    return;
  }

  const habits = getTimedHabitsForDate(todayStr).filter(h => h.activeStartTime);
  if (habits.length === 0) {
    stripEl.classList.add('hidden');
    return;
  }

  const now = new Date();
  const nowLogical = toLogicalDayMins(now.getHours() * 60 + now.getMinutes());

  let currentHabit = null;
  let nextHabit = null;
  let nextDiff = Infinity;

  habits.forEach(h => {
    const startM = toLogicalDayMins(timeStrToMins(h.activeStartTime));
    if (startM === null) return;
    let endM = toLogicalDayMins(timeStrToMins(h.activeEndTime));
    if (endM === null || endM <= startM) endM = startM + 15;
    if (!h.completed && nowLogical >= startM && nowLogical < endM && !currentHabit) {
      currentHabit = { habit: h, startM, endM, minsLeft: endM - nowLogical };
    } else if (!h.completed && startM > nowLogical && (startM - nowLogical) < nextDiff) {
      nextDiff = startM - nowLogical;
      nextHabit = { habit: h, startM, endM, minsUntil: nextDiff };
    }
  });

  if (!currentHabit && !nextHabit) {
    const allDone = habits.every(h => h.completed);
    if (allDone) {
      stripEl.className = 'mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3';
      stripEl.innerHTML = `
        <div class="flex items-center gap-3">
          <span class="text-2xl">🎉</span>
          <div>
            <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-800">All Timed Habits Completed!</div>
            <div class="text-xs text-emerald-700 font-semibold">Great discipline today. Press Going to Sleep tonight when you wrap up!</div>
          </div>
        </div>
      `;
      stripEl.classList.remove('hidden');
    } else {
      stripEl.classList.add('hidden');
    }
    return;
  }

  stripEl.className = 'mb-6 grid grid-cols-1 md:grid-cols-2 gap-3';
  let html = '';

  if (currentHabit) {
    const h = currentHabit.habit;
    html += `
      <div class="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 flex items-center justify-between gap-3 shadow-xs">
        <div class="min-w-0">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 mb-0.5">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block"></span>
            <span>Happening Now • ${currentHabit.minsLeft}m left</span>
          </div>
          <div class="font-headline-sm font-extrabold text-slate-900 truncate">${escapeHtml(h.text)}</div>
          <div class="text-xs text-emerald-800 font-semibold">🕒 ${escapeHtml(h.activeStartTime)}${h.activeEndTime ? ' – ' + escapeHtml(h.activeEndTime) : ''}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${isStudyOrFocusHabit(h) ? `<button type="button" onclick="launchFocusFromHabit('${h.id}')" class="btn-pill btn-primary text-xs font-bold py-1.5 px-3">▶ Focus</button>` : ''}
          <button type="button" onclick="toggleDailyHabit('${h.id}')" class="btn-pill btn-soft text-xs font-bold py-1.5 px-3">✓ Done</button>
        </div>
      </div>
    `;
  }

  if (nextHabit) {
    const h = nextHabit.habit;
    html += `
      <div class="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-center justify-between gap-3 shadow-xs ${!currentHabit ? 'md:col-span-2' : ''}">
        <div class="min-w-0">
          <div class="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-700 mb-0.5">
            <span class="material-symbols-outlined text-[14px]">schedule</span>
            <span>Up Next in ${formatDurationMinutes(nextHabit.minsUntil)}</span>
          </div>
          <div class="font-headline-sm font-extrabold text-slate-900 truncate">${escapeHtml(h.text)}</div>
          <div class="text-xs text-amber-900 font-semibold">🕒 ${escapeHtml(h.activeStartTime)}${h.activeEndTime ? ' – ' + escapeHtml(h.activeEndTime) : ''}</div>
        </div>
        ${isStudyOrFocusHabit(h) ? `<button type="button" onclick="launchFocusFromHabit('${h.id}')" class="btn-pill btn-outline text-xs font-bold py-1.5 px-3 shrink-0">▶ Focus</button>` : ''}
      </div>
    `;
  }

  stripEl.innerHTML = html;
  stripEl.classList.remove('hidden');
}

function isStudyOrFocusHabit(habit) {
  if (!habit) return false;
  if (habit.category === 'study') return true;
  return /\b(study|meditation|writing|write|read|reading|revise|revision|notes|homework|coding|practice|focus)\b/i.test(habit.text || '');
}

function getHabitFocusDurationMinutes(habit) {
  const s = timeStrToMins(habit.activeStartTime || habit.startTime);
  const e = timeStrToMins(habit.activeEndTime || habit.endTime);
  if (s !== null && e !== null && e > s) {
    return Math.max(5, Math.min(180, e - s));
  }
  const match = (habit.text || '').match(/(\d+)\s*(?:m|min|mins|minute|minutes)\b/i);
  if (match) {
    return Math.max(5, Math.min(180, parseInt(match[1], 10)));
  }
  return 25;
}

function launchFocusFromHabit(habitId) {
  const selDate = getSelectedBuildDate();
  const list = getTimedHabitsForDate(selDate);
  const habit = list.find(h => h.id === habitId) || (AppState.dailyHabits || []).find(h => h.id === habitId);
  if (!habit) return;

  const mins = getHabitFocusDurationMinutes(habit);
  AppState.timer.activeAssignmentId = null;
  setTimerDuration(mins);
  const badge = document.getElementById('timer-sprint-badge');
  if (badge) badge.textContent = `Habit Focus: ${habit.text}`;
  const mydayTaskName = document.getElementById('myday-focus-task-name');
  if (mydayTaskName) mydayTaskName.textContent = habit.text;

  switchView('timer');
  showToast(`⏱️ Loaded ${mins}m Focus Sprint for "${habit.text}"!`, 'timer');
}

function renderBuildSection() {
  renderBuildDayStatusHeader();
  renderDailyHabits();
  renderBuildLiveStatusStrip();
  updateDailyTimetableReminderUI();
}

// Daily Habits Handlers (Timed & 3-Mode)
function renderDailyHabits() {
  const container = document.getElementById('daily-habits-container');
  const badge = document.getElementById('habits-count-badge');
  const progressBar = document.getElementById('habits-progress-bar');
  if (!container) return;

  if (!AppState.dailyHabits || !Array.isArray(AppState.dailyHabits)) {
    AppState.dailyHabits = [];
  }

  const selDate = getSelectedBuildDate();
  const todayStr = getTodayDateString();
  const habitsForDate = getTimedHabitsForDate(selDate);
  const total = habitsForDate.length;
  const completedCount = habitsForDate.filter(h => h.completed).length;

  if (badge) badge.textContent = `${completedCount} / ${total} Done`;
  if (progressBar) {
    const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }

  if (habitsForDate.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-secondary border border-dashed border-hairline-border rounded-xl">
        <span class="material-symbols-outlined text-3xl mb-1 text-slate-400">schedule</span>
        <p class="text-sm font-semibold">No timed habits scheduled for ${escapeHtml(selDate)}.</p>
        <p class="text-xs text-slate-400 mt-1">Click "+ New Habit" to add a Universal habit, Specific Date reminder, or Every ___ Day rule!</p>
      </div>
    `;
    renderBuildLiveStatusStrip();
    return;
  }

  const now = new Date();
  const nowLogical = toLogicalDayMins(now.getHours() * 60 + now.getMinutes());
  const isViewingToday = selDate === todayStr;

  // Find next upcoming habit ID if viewing today
  let nextHabitId = null;
  let minNextDiff = Infinity;
  if (isViewingToday) {
    habitsForDate.forEach(h => {
      if (h.completed || !h.activeStartTime) return;
      const sm = toLogicalDayMins(timeStrToMins(h.activeStartTime));
      if (sm !== null && sm > nowLogical && (sm - nowLogical) < minNextDiff) {
        minNextDiff = sm - nowLogical;
        nextHabitId = h.id;
      }
    });
  }

  container.innerHTML = habitsForDate.map(habit => {
    const isDone = !!habit.completed;
    const startM = toLogicalDayMins(timeStrToMins(habit.activeStartTime));
    let endM = toLogicalDayMins(timeStrToMins(habit.activeEndTime));
    if (startM !== null && (endM === null || endM <= startM)) endM = startM + 15;
    const isNow = isViewingToday && !isDone && startM !== null && nowLogical >= startM && nowLogical < endM;
    const isNext = isViewingToday && !isDone && !isNow && habit.id === nextHabitId;

    const timeLabel = habit.activeStartTime
      ? (habit.activeEndTime ? `${habit.activeStartTime} – ${habit.activeEndTime}` : habit.activeStartTime)
      : 'Anytime';
    const modeBadge = formatRepeatHabitBadge(habit);
    const showFocusBtn = isStudyOrFocusHabit(habit);

    return `
      <div class="habit-item-row ${isDone ? 'is-done' : ''} ${isNow ? 'is-now' : isNext ? 'is-next' : ''}" id="habit-row-${habit.id}">
        <input
          type="checkbox"
          class="habit-checkbox shrink-0"
          ${isDone ? 'checked' : ''}
          onchange="toggleDailyHabit('${habit.id}')"
          title="${isDone ? 'Completed! Uncheck to reverse (-1 Coin)' : 'Click to complete for +1 Coin'}"
        />
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-1.5 mb-0.5">
            <span class="pill-badge pill-badge-gray text-[10px] font-bold">🕒 ${escapeHtml(timeLabel)}</span>
            <span class="pill-badge pill-badge-blue text-[10px] font-bold">${escapeHtml(modeBadge)}</span>
            ${isNow ? `<span class="pill-badge pill-badge-coral text-[10px] font-extrabold animate-pulse">🟢 NOW</span>` : ''}
            ${isNext ? `<span class="pill-badge pill-badge-yellow text-[10px] font-extrabold">⏳ NEXT</span>` : ''}
          </div>
          <div class="habit-text font-bold truncate">${escapeHtml(habit.text)}</div>
          ${habit.notes ? `<div class="text-[11px] text-secondary truncate">${escapeHtml(habit.notes)}</div>` : ''}
        </div>
        <div class="flex items-center gap-1 shrink-0">
          ${showFocusBtn ? `
            <button type="button" onclick="launchFocusFromHabit('${habit.id}')" class="px-2 py-1 rounded-lg bg-primary-fixed text-primary hover:bg-primary hover:text-white text-[11px] font-extrabold transition-colors" title="Launch Focus Room timer for this habit">
              ▶ Focus
            </button>
          ` : ''}
          <button type="button" class="p-1.5 rounded-lg text-secondary hover:text-primary hover:bg-surface-container transition-colors" onclick="openHabitEditorModal('${habit.id}')" title="Edit habit">
            <span class="material-symbols-outlined text-[17px]">edit</span>
          </button>
          <button type="button" class="habit-delete-btn" onclick="deleteDailyHabit('${habit.id}')" title="Delete habit">
            <span class="material-symbols-outlined text-[17px]">delete</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  renderBuildLiveStatusStrip();
}

function toggleDailyHabit(habitId) {
  if (!AppState.dailyHabits) return;
  const idx = AppState.dailyHabits.findIndex(h => h.id === habitId);
  if (idx === -1) return;

  const habit = normalizeHabitRecord(AppState.dailyHabits[idx]);
  AppState.dailyHabits[idx] = habit;

  const targetDate = getSelectedBuildDate();
  const wasDone = Boolean((habit.completedDates && habit.completedDates[targetDate]) || habit.lastCompletedDate === targetDate);

  if (wasDone) {
    if (habit.completedDates) delete habit.completedDates[targetDate];
    if (habit.lastCompletedDate === targetDate) habit.lastCompletedDate = null;
    deductCoins(1, 'Daily habit unchecked');
    SoundSystem.playPop(340);
  } else {
    if (!habit.completedDates) habit.completedDates = {};
    habit.completedDates[targetDate] = true;
    if (targetDate === getTodayDateString()) {
      habit.lastCompletedDate = targetDate;
    }
    addCoins(1, 'Daily habit completed');
    SoundSystem.playSuccessChime();
    triggerConfetti();
  }

  persistState();
  renderDailyHabits();
  updateMyDayWorkloadBadge();
}

function deleteDailyHabit(habitId) {
  if (!AppState.dailyHabits) return;
  const habit = AppState.dailyHabits.find(h => h.id === habitId);
  const habitName = habit ? habit.text : 'Habit';
  AppState.dailyHabits = AppState.dailyHabits.filter(h => h.id !== habitId);
  if (!AppState.deletedHabitIds) AppState.deletedHabitIds = [];
  if (!AppState.deletedHabitIds.includes(habitId)) AppState.deletedHabitIds.push(habitId);
  persistState();
  renderDailyHabits();
  updateMyDayWorkloadBadge();
  SoundSystem.playPop(280);
  showToast(`Deleted habit: "${habitName}"`, 'delete');
}

// --- Habit Editor Modal (3 Ways: Universal / Specific Date / Repeat on ___ Day) ---
let habitEditorRepeatDays = [0];

function setHabitEditorMode(mode) {
  document.getElementById('habit-edit-mode').value = mode;
  ['universal', 'specific_date', 'repeat_day'].forEach(m => {
    const btn = document.getElementById(`habit-mode-btn-${m}`);
    const panel = document.getElementById(`habit-fields-${m}`);
    if (btn) btn.classList.toggle('active', m === mode);
    if (panel) {
      panel.classList.toggle('hidden', m !== mode);
      panel.classList.toggle('flex', m === mode);
    }
  });
  if (mode === 'repeat_day') updateHabitRepeatPreview();
}

function updateHabitDayScopeUI() {
  const scope = document.getElementById('habit-edit-day-scope')?.value || 'all';
  const wkWrap = document.getElementById('habit-working-time-wrap');
  const holWrap = document.getElementById('habit-holiday-time-wrap');
  const sameLbl = document.getElementById('habit-same-holiday-label');
  if (wkWrap) wkWrap.classList.toggle('hidden', scope === 'holiday');
  if (holWrap) holWrap.classList.toggle('hidden', scope === 'working');
  if (sameLbl) sameLbl.classList.toggle('hidden', scope !== 'all');
}

function toggleHabitSameHolidayTime(isSame) {
  const wrap = document.getElementById('habit-holiday-time-wrap');
  if (wrap) wrap.classList.toggle('opacity-50', isSame);
  if (isSame) syncHabitHolidayIfSame();
}

function syncHabitHolidayIfSame() {
  const sameChk = document.getElementById('habit-edit-same-holiday');
  if (!sameChk || !sameChk.checked) return;
  const wkS = document.getElementById('habit-edit-wk-start')?.value || '';
  const wkE = document.getElementById('habit-edit-wk-end')?.value || '';
  const holS = document.getElementById('habit-edit-hol-start');
  const holE = document.getElementById('habit-edit-hol-end');
  if (holS) holS.value = wkS;
  if (holE) holE.value = wkE;
}

function renderHabitRepeatWeekdays() {
  document.querySelectorAll('#habit-repeat-weekdays-grid .habit-dow-btn').forEach(btn => {
    const dow = parseInt(btn.dataset.dow, 10);
    btn.classList.toggle('active', habitEditorRepeatDays.includes(dow));
  });
  updateHabitRepeatPreview();
}

function toggleHabitRepeatDow(dow) {
  const idx = habitEditorRepeatDays.indexOf(dow);
  if (idx !== -1) {
    if (habitEditorRepeatDays.length > 1) {
      habitEditorRepeatDays.splice(idx, 1);
    }
  } else {
    habitEditorRepeatDays.push(dow);
  }
  renderHabitRepeatWeekdays();
  SoundSystem.playPop();
}

function updateHabitRepeatPreview() {
  const preview = document.getElementById('habit-repeat-preview-text');
  if (!preview) return;
  const occ = document.getElementById('habit-edit-repeat-occ')?.value || 'every';
  const start = document.getElementById('habit-edit-rep-start')?.value || '10:00';
  const end = document.getElementById('habit-edit-rep-end')?.value || '';
  const dowFull = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const occLabels = { every: 'Every', '1st': 'Every 1st', '2nd': 'Every 2nd', '3rd': 'Every 3rd', '4th': 'Every 4th', last: 'Every Last' };
  const dayList = habitEditorRepeatDays.map(d => dowFull[d]).join(', ');
  const timeTxt = end ? `${start} – ${end}` : start;
  preview.textContent = `Repeats: ${occLabels[occ] || 'Every'} ${dayList} at ${timeTxt}`;
}

function openHabitEditorModal(habitId = null) {
  const modal = document.getElementById('habit-editor-modal');
  if (!modal) return;

  const existingRaw = habitId ? (AppState.dailyHabits || []).find(h => h.id === habitId) : null;
  const existing = existingRaw ? normalizeHabitRecord(existingRaw) : null;

  document.getElementById('habit-editor-modal-title').textContent = existing ? 'Edit Timed Habit' : 'Add Timed Daily Habit';
  document.getElementById('habit-edit-id').value = existing ? existing.id : '';
  document.getElementById('habit-edit-title').value = existing ? existing.text : '';
  document.getElementById('habit-edit-category').value = existing ? (existing.category || 'personal') : 'personal';
  document.getElementById('habit-edit-notes').value = existing ? (existing.notes || '') : '';
  document.getElementById('habit-edit-reminder').checked = existing ? (existing.reminderEnabled !== false) : true;

  // Mode 1 values
  const scopeSel = document.getElementById('habit-edit-day-scope');
  if (scopeSel) {
    scopeSel.value = existing?.dayScope || 'all';
    updateHabitDayScopeUI();
  }
  document.getElementById('habit-edit-wk-start').value = existing?.workingStart || existing?.startTime || '07:00';
  document.getElementById('habit-edit-wk-end').value = existing?.workingEnd || existing?.endTime || '07:15';
  document.getElementById('habit-edit-hol-start').value = existing?.holidayStart || existing?.workingStart || existing?.startTime || '08:00';
  document.getElementById('habit-edit-hol-end').value = existing?.holidayEnd || existing?.workingEnd || existing?.endTime || '08:15';
  const sameChk = document.getElementById('habit-edit-same-holiday');
  if (sameChk) {
    sameChk.checked = Boolean(existing?.sameHolidayTime);
    toggleHabitSameHolidayTime(sameChk.checked);
  }

  // Mode 2 values
  document.getElementById('habit-edit-specific-date').value = existing?.specificDate || getSelectedBuildDate();
  document.getElementById('habit-edit-spec-start').value = existing?.startTime || '10:00';
  document.getElementById('habit-edit-spec-end').value = existing?.endTime || '10:30';

  // Mode 3 values
  document.getElementById('habit-edit-repeat-occ').value = existing?.repeatOccurrence || 'every';
  document.getElementById('habit-edit-rep-start').value = existing?.startTime || '10:00';
  document.getElementById('habit-edit-rep-end').value = existing?.endTime || '10:30';
  habitEditorRepeatDays = (existing && Array.isArray(existing.repeatDays) && existing.repeatDays.length > 0)
    ? existing.repeatDays.map(Number)
    : [0];
  renderHabitRepeatWeekdays();

  setHabitEditorMode(existing?.mode || 'universal');
  modal.classList.add('open');
  SoundSystem.playPop();
}

function closeHabitEditorModal() {
  const modal = document.getElementById('habit-editor-modal');
  if (modal) modal.classList.remove('open');
}

function handleSaveHabitEditor(e) {
  if (e && e.preventDefault) e.preventDefault();
  const editId = document.getElementById('habit-edit-id')?.value || '';
  const mode = document.getElementById('habit-edit-mode')?.value || 'universal';
  const text = document.getElementById('habit-edit-title')?.value?.trim();
  if (!text) return;

  const category = document.getElementById('habit-edit-category')?.value || 'personal';
  const notes = document.getElementById('habit-edit-notes')?.value?.trim() || '';
  const reminderEnabled = Boolean(document.getElementById('habit-edit-reminder')?.checked);

  if (!Array.isArray(AppState.dailyHabits)) AppState.dailyHabits = [];
  const existingIdx = editId ? AppState.dailyHabits.findIndex(h => h.id === editId) : -1;
  const prev = existingIdx !== -1 ? normalizeHabitRecord(AppState.dailyHabits[existingIdx]) : null;

  const record = {
    id: prev ? prev.id : ('dh-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5)),
    text,
    mode,
    category,
    notes,
    reminderEnabled,
    completedDates: prev?.completedDates || {},
    lastCompletedDate: prev?.lastCompletedDate || null,
    excludedDates: prev?.excludedDates || []
  };

  if (mode === 'universal') {
    const scope = document.getElementById('habit-edit-day-scope')?.value || 'all';
    const sameHol = Boolean(document.getElementById('habit-edit-same-holiday')?.checked);
    record.dayScope = scope;
    if (scope === 'holiday') {
      record.holidayStart = document.getElementById('habit-edit-hol-start')?.value || '08:00';
      record.holidayEnd = document.getElementById('habit-edit-hol-end')?.value || '';
      record.workingStart = record.holidayStart;
      record.workingEnd = record.holidayEnd;
      record.sameHolidayTime = true;
    } else if (scope === 'working') {
      record.workingStart = document.getElementById('habit-edit-wk-start')?.value || '07:00';
      record.workingEnd = document.getElementById('habit-edit-wk-end')?.value || '';
      record.holidayStart = record.workingStart;
      record.holidayEnd = record.workingEnd;
      record.sameHolidayTime = true;
    } else {
      record.workingStart = document.getElementById('habit-edit-wk-start')?.value || '07:00';
      record.workingEnd = document.getElementById('habit-edit-wk-end')?.value || '';
      record.sameHolidayTime = sameHol;
      record.holidayStart = sameHol ? record.workingStart : (document.getElementById('habit-edit-hol-start')?.value || record.workingStart);
      record.holidayEnd = sameHol ? record.workingEnd : (document.getElementById('habit-edit-hol-end')?.value || record.workingEnd);
    }
  } else if (mode === 'specific_date') {
    const specDate = document.getElementById('habit-edit-specific-date')?.value || getSelectedBuildDate();
    record.specificDate = specDate;
    record.startTime = document.getElementById('habit-edit-spec-start')?.value || '10:00';
    record.endTime = document.getElementById('habit-edit-spec-end')?.value || '';
    AppState.selectedBuildDate = specDate;
  } else if (mode === 'repeat_day') {
    record.repeatOccurrence = document.getElementById('habit-edit-repeat-occ')?.value || 'every';
    record.repeatDays = habitEditorRepeatDays.slice();
    record.startTime = document.getElementById('habit-edit-rep-start')?.value || '10:00';
    record.endTime = document.getElementById('habit-edit-rep-end')?.value || '';
  }

  if (existingIdx !== -1) {
    AppState.dailyHabits[existingIdx] = record;
    showToast(`Updated habit: "${text}"`, 'edit_calendar');
  } else {
    AppState.dailyHabits.push(record);
    showToast(`Added habit: "${text}"`, 'checklist_rtl');
  }

  closeHabitEditorModal();
  persistState();
  renderBuildSection();
  updateMyDayWorkloadBadge();
  SoundSystem.playSuccessChime();
}

// --- Woke Up & Going to Sleep + Sunday Weekly Analytics Engine ---
function computeSleepDurationBetween(prevDateStr, prevSleepHHMM, currDateStr, currWakeHHMM) {
  if (!prevSleepHHMM || !currWakeHHMM) return null;
  const sMins = timeStrToMins(prevSleepHHMM);
  const wMins = timeStrToMins(currWakeHHMM);
  if (sMins === null || wMins === null) return null;

  // Construct timestamps: if bedtime was logged between 00:00-05:59, it belongs to early morning of currDateStr; else prevDateStr
  const prevDt = new Date(prevDateStr + 'T00:00:00');
  const currDt = new Date(currDateStr + 'T00:00:00');
  if (isNaN(prevDt.getTime()) || isNaN(currDt.getTime())) return null;

  let sleepMs;
  if (sMins < 6 * 60) {
    // Late night after midnight (belongs to next calendar morning)
    const afterMidnight = new Date(prevDt.getTime() + 24 * 3600 * 1000);
    afterMidnight.setHours(Math.floor(sMins / 60), sMins % 60, 0, 0);
    sleepMs = afterMidnight.getTime();
  } else {
    prevDt.setHours(Math.floor(sMins / 60), sMins % 60, 0, 0);
    sleepMs = prevDt.getTime();
  }

  currDt.setHours(Math.floor(wMins / 60), wMins % 60, 0, 0);
  const wakeMs = currDt.getTime();

  const diffMins = Math.round((wakeMs - sleepMs) / 60000);
  if (diffMins >= 60 && diffMins <= 18 * 60) {
    return diffMins;
  }
  return null;
}

function openWokeUpModal() {
  const modal = document.getElementById('woke-up-modal');
  if (!modal) return;
  const todayStr = getTodayDateString();
  const existing = AppState.dayLogs?.[todayStr];
  const timeInput = document.getElementById('woke-up-time-input');
  const subEl = document.getElementById('woke-up-date-subtitle');
  const sleepPreview = document.getElementById('woke-up-sleep-preview');

  if (timeInput) timeInput.value = existing?.wokeUpTime || getCurrentTimeHHMM();
  if (subEl) subEl.textContent = formatBuildDateHeading(todayStr);

  const defaultDayType = existing?.dayType || getBuildDayTypeForDate(todayStr);
  document.querySelectorAll('input[name="woke-day-type"]').forEach(r => {
    r.checked = r.value === defaultDayType;
  });

  // Preview sleep if yesterday had a bedtime logged
  const yesterdayStr = getDateOffsetStr(-1, todayStr);
  const yLog = AppState.dayLogs?.[yesterdayStr];
  if (sleepPreview) {
    if (yLog && yLog.goingToSleepTime && timeInput) {
      const mins = computeSleepDurationBetween(yesterdayStr, yLog.goingToSleepTime, todayStr, timeInput.value);
      if (mins) {
        sleepPreview.textContent = `🌙 Bedtime last night: ${yLog.goingToSleepTime} → Estimated sleep: ${formatDurationMinutes(mins)}`;
        sleepPreview.classList.remove('hidden');
      } else {
        sleepPreview.classList.add('hidden');
      }
    } else {
      sleepPreview.classList.add('hidden');
    }
  }

  modal.classList.add('open');
  SoundSystem.playPop();
}

function closeWokeUpModal() {
  const modal = document.getElementById('woke-up-modal');
  if (modal) modal.classList.remove('open');
}

function handleWokeUpSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const todayStr = getTodayDateString();
  const wakeTime = document.getElementById('woke-up-time-input')?.value || getCurrentTimeHHMM();
  let dayType = 'working';
  document.querySelectorAll('input[name="woke-day-type"]').forEach(r => {
    if (r.checked) dayType = r.value;
  });

  if (!AppState.dayLogs) AppState.dayLogs = {};
  const yesterdayStr = getDateOffsetStr(-1, todayStr);
  const yLog = AppState.dayLogs[yesterdayStr];
  const sleepMins = yLog?.goingToSleepTime
    ? computeSleepDurationBetween(yesterdayStr, yLog.goingToSleepTime, todayStr, wakeTime)
    : (AppState.dayLogs[todayStr]?.sleepDurationMinutes || null);

  AppState.dayLogs[todayStr] = Object.assign({}, AppState.dayLogs[todayStr] || {}, {
    date: todayStr,
    wokeUpTime: wakeTime,
    dayType: dayType,
    sleepDurationMinutes: sleepMins
  });

  if (!AppState.buildDayModeOverrides) AppState.buildDayModeOverrides = {};
  AppState.buildDayModeOverrides[todayStr] = dayType;
  AppState.selectedBuildDate = todayStr;

  closeWokeUpModal();
  persistState();
  renderBuildSection();
  updateMyDayWorkloadBadge();
  SoundSystem.playSuccessChime();

  const label = dayType === 'working' ? 'Working Day' : dayType === 'holiday' ? 'Holiday (Class alerts paused!)' : 'Weekend';
  showToast(`☀️ Good morning! Woke at ${wakeTime} • ${label}`, 'wb_sunny');
}

function openGoingSleepEntry() {
  const todayStr = getTodayDateString();
  const dow = new Date().getDay();
  if (dow === 0) {
    openSundayAnalyticsModal();
  } else {
    openGoingSleepModal(todayStr);
  }
}

function openGoingSleepModal(dateStr = null) {
  const modal = document.getElementById('going-sleep-modal');
  if (!modal) return;
  const target = dateStr || getTodayDateString();
  const existing = AppState.dayLogs?.[target];
  const timeInput = document.getElementById('going-sleep-time-input');
  const subEl = document.getElementById('going-sleep-date-subtitle');
  const summaryEl = document.getElementById('going-sleep-day-summary');

  if (timeInput) timeInput.value = existing?.goingToSleepTime || getCurrentTimeHHMM();
  if (subEl) subEl.textContent = formatBuildDateHeading(target);

  const habits = getTimedHabitsForDate(target);
  const doneHabits = habits.filter(h => h.completed).length;
  const studySecs = AppState.weeklyTracking?.dailyStudySeconds?.[target] || 0;
  const tasksDone = AppState.weeklyTracking?.dailyTasksCompleted?.[target] || 0;

  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="flex justify-between"><span>☀️ Wake Time:</span><strong>${escapeHtml(existing?.wokeUpTime || 'Not logged')}</strong></div>
      <div class="flex justify-between"><span>📅 Timetable Mode:</span><strong>${isHolidayTimetableForDate(target) ? 'Holiday / Weekend' : 'Working Day'}</strong></div>
      <div class="flex justify-between"><span>✅ Habits Followed:</span><strong>${doneHabits} / ${habits.length}</strong></div>
      <div class="flex justify-between"><span>⏱️ Focus Study:</span><strong>${formatSecondsToPretty(studySecs)}</strong></div>
      <div class="flex justify-between"><span>📚 Tasks / HWs Done:</span><strong>${tasksDone}</strong></div>
    `;
  }

  modal.classList.add('open');
  SoundSystem.playPop();
}

function closeGoingSleepModal() {
  const modal = document.getElementById('going-sleep-modal');
  if (modal) modal.classList.remove('open');
}

function recordDaySleepSnapshot(dateStr, sleepTimeHHMM) {
  if (!AppState.dayLogs) AppState.dayLogs = {};
  const habits = getTimedHabitsForDate(dateStr);
  const doneHabits = habits.filter(h => h.completed).length;
  const studySecs = AppState.weeklyTracking?.dailyStudySeconds?.[dateStr] || 0;
  const tasksDone = AppState.weeklyTracking?.dailyTasksCompleted?.[dateStr] || 0;
  const prev = AppState.dayLogs[dateStr] || {};
  const dayType = prev.dayType || getBuildDayTypeForDate(dateStr);

  AppState.dayLogs[dateStr] = Object.assign({}, prev, {
    date: dateStr,
    dayType: dayType,
    goingToSleepTime: sleepTimeHHMM,
    habitsCompleted: doneHabits,
    habitsScheduled: habits.length,
    studySeconds: studySecs,
    tasksDone: tasksDone,
    wrappedUpAt: Date.now()
  });
}

function handleGoingSleepSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const todayStr = getTodayDateString();
  const sleepTime = document.getElementById('going-sleep-time-input')?.value || getCurrentTimeHHMM();
  recordDaySleepSnapshot(todayStr, sleepTime);

  closeGoingSleepModal();
  persistState();
  renderBuildSection();
  SoundSystem.playSuccessChime();
  showToast(`🌙 Sleep logged at ${sleepTime}. Rest well!`, 'bedtime');
}

function getMondayOfWeekDateStr(refDateStr = null) {
  const target = refDateStr || getTodayDateString();
  const parts = target.split('-').map(Number);
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const dow = d.getDay(); // 0=Sun..6=Sat
  const diffToMon = dow === 0 ? -6 : (1 - dow);
  return getDateOffsetStr(diffToMon, target);
}

function buildWeeklyReportSnapshot(refDateStr = null) {
  const anchor = refDateStr || getTodayDateString();
  const weekStart = getMondayOfWeekDateStr(anchor);
  const weekEnd = getDateOffsetStr(6, weekStart);

  const days = [];
  let totalSleepMinutes = 0;
  let sleepDaysLogged = 0;
  let totalStudySeconds = 0;
  let focusSessionsCount = 0;
  let tasksDoneTotal = 0;
  let habitsCompleted = 0;
  let habitsScheduled = 0;
  let workingDaysCount = 0;
  let holidayDaysCount = 0;

  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  for (let i = 0; i < 7; i++) {
    const dStr = getDateOffsetStr(i, weekStart);
    const log = AppState.dayLogs?.[dStr] || {};
    const dayHabits = getTimedHabitsForDate(dStr);
    const hDone = dayHabits.filter(h => h.completed).length;
    const hTotal = dayHabits.length;
    const studySecs = AppState.weeklyTracking?.dailyStudySeconds?.[dStr] ?? log.studySeconds ?? 0;
    const sessions = AppState.weeklyTracking?.dailyFocusSessions?.[dStr] || 0;
    const tasksDone = AppState.weeklyTracking?.dailyTasksCompleted?.[dStr] ?? log.tasksDone ?? 0;
    const dayType = log.dayType || getBuildDayTypeForDate(dStr);
    const sleepMins = typeof log.sleepDurationMinutes === 'number' ? log.sleepDurationMinutes : null;

    if (sleepMins !== null && sleepMins > 0) {
      totalSleepMinutes += sleepMins;
      sleepDaysLogged++;
    }
    totalStudySeconds += studySecs;
    focusSessionsCount += sessions;
    tasksDoneTotal += tasksDone;
    habitsCompleted += hDone;
    habitsScheduled += hTotal;
    if (dayType === 'working') workingDaysCount++;
    else holidayDaysCount++;

    days.push({
      date: dStr,
      dayName: dayNames[i],
      dayType,
      wokeUpTime: log.wokeUpTime || null,
      goingToSleepTime: log.goingToSleepTime || null,
      sleepDurationMinutes: sleepMins,
      studySeconds: studySecs,
      focusSessions: sessions,
      tasksDone,
      habitsCompleted: hDone,
      habitsScheduled: hTotal
    });
  }

  const startD = new Date(weekStart + 'T00:00:00');
  const endD = new Date(weekEnd + 'T00:00:00');
  const label = `${startD.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} – ${endD.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}`;

  return {
    id: `week-${weekStart}`,
    weekStart,
    weekEnd,
    label,
    createdAt: Date.now(),
    avgSleepMinutes: sleepDaysLogged > 0 ? Math.round(totalSleepMinutes / sleepDaysLogged) : 0,
    totalSleepMinutes,
    sleepDaysLogged,
    totalStudySeconds,
    focusSessionsCount,
    tasksDoneTotal,
    habitsCompleted,
    habitsScheduled,
    habitCompletionRate: habitsScheduled > 0 ? Math.round((habitsCompleted / habitsScheduled) * 100) : 0,
    workingDaysCount,
    holidayDaysCount,
    days
  };
}

function renderWeeklyReportHTML(report) {
  const avgSleepStr = report.sleepDaysLogged > 0 ? formatDurationMinutes(report.avgSleepMinutes) : 'No sleep pairs yet';
  const totalSleepStr = report.sleepDaysLogged > 0 ? formatDurationMinutes(report.totalSleepMinutes) : '0m';
  const studyStr = formatSecondsToPretty(report.totalStudySeconds || 0);

  return `
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div class="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200">
        <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">😴 Sleep Got</div>
        <div class="font-headline-md text-indigo-950 font-black mt-0.5">${avgSleepStr} <span class="text-xs font-bold">/ night</span></div>
        <div class="text-[11px] text-indigo-800 mt-0.5">${totalSleepStr} total (${report.sleepDaysLogged} nights logged)</div>
      </div>

      <div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200">
        <div class="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">📚 Work Done</div>
        <div class="font-headline-md text-rose-950 font-black mt-0.5">${studyStr}</div>
        <div class="text-[11px] text-rose-800 mt-0.5">${report.focusSessionsCount} focus blocks • ${report.tasksDoneTotal} tasks/HWs</div>
      </div>

      <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
        <div class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">✅ Habits Followed</div>
        <div class="font-headline-md text-emerald-950 font-black mt-0.5">${report.habitCompletionRate}%</div>
        <div class="text-[11px] text-emerald-800 mt-0.5">${report.habitsCompleted} / ${report.habitsScheduled} checked (${report.workingDaysCount}W / ${report.holidayDaysCount}H)</div>
      </div>
    </div>

    <div class="rounded-2xl border border-hairline-border overflow-hidden">
      <div class="bg-surface-container-low px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider text-secondary border-b border-hairline-border">
        Mon – Sun Daily Breakdown
      </div>
      <div class="divide-y divide-hairline-border">
        ${(report.days || []).map(day => {
          const hPct = day.habitsScheduled > 0 ? Math.round((day.habitsCompleted / day.habitsScheduled) * 100) : 0;
          const sleepTxt = day.sleepDurationMinutes ? formatDurationMinutes(day.sleepDurationMinutes) : '—';
          const typeEmoji = day.dayType === 'working' ? '💼' : (day.dayType === 'holiday' ? '🎉' : '☀️');
          return `
            <div class="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs bg-surface-container-lowest">
              <div class="flex items-center gap-2 min-w-[130px]">
                <span class="font-extrabold text-on-surface w-8">${day.dayName}</span>
                <span title="${day.dayType}">${typeEmoji}</span>
                <span class="text-[11px] text-secondary">${day.wokeUpTime ? `☀️${day.wokeUpTime}` : '—'} ${day.goingToSleepTime ? `→ 🌙${day.goingToSleepTime}` : ''}</span>
              </div>
              <div class="flex items-center gap-3 text-[11px] font-bold">
                <span class="text-indigo-700">😴 ${sleepTxt}</span>
                <span class="text-rose-700">⏱️ ${formatSecondsToPretty(day.studySeconds || 0)}</span>
                <span class="text-emerald-700">✅ ${day.habitsCompleted}/${day.habitsScheduled} (${hPct}%)</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function openSundayAnalyticsModal() {
  const modal = document.getElementById('sunday-analytics-modal');
  if (!modal) return;

  const todayStr = getTodayDateString();
  const sleepInput = document.getElementById('sunday-sleep-time-input');
  if (sleepInput) {
    sleepInput.value = AppState.dayLogs?.[todayStr]?.goingToSleepTime || getCurrentTimeHHMM();
  }

  const report = buildWeeklyReportSnapshot(todayStr);
  const rangeEl = document.getElementById('sunday-analytics-range-label');
  const bodyEl = document.getElementById('sunday-analytics-body');
  if (rangeEl) rangeEl.textContent = `${report.label} • Saved to Rewards Analytics`;
  if (bodyEl) bodyEl.innerHTML = renderWeeklyReportHTML(report);

  modal.classList.add('open');
  SoundSystem.playPop();
}

function closeSundayAnalyticsModal() {
  const modal = document.getElementById('sunday-analytics-modal');
  if (modal) modal.classList.remove('open');
}

function confirmSundayGoingToSleep() {
  const todayStr = getTodayDateString();
  const sleepTime = document.getElementById('sunday-sleep-time-input')?.value || getCurrentTimeHHMM();

  recordDaySleepSnapshot(todayStr, sleepTime);

  const report = buildWeeklyReportSnapshot(todayStr);
  if (!Array.isArray(AppState.weeklyReports)) AppState.weeklyReports = [];
  const existingIdx = AppState.weeklyReports.findIndex(r => r.id === report.id);
  if (existingIdx !== -1) {
    AppState.weeklyReports[existingIdx] = report;
  } else {
    AppState.weeklyReports.unshift(report);
  }
  AppState.selectedWeeklyReportId = report.id;

  closeSundayAnalyticsModal();
  persistState();
  renderBuildSection();
  if (typeof renderFocusAnalytics === 'function') {
    renderFocusAnalytics(AppState.analytics?.activeTab || 'weekly');
  }
  SoundSystem.playFanfare();
  triggerConfetti();
  showToast(`🌙 Good night! Bedtime (${sleepTime}) & Weekly Report saved to Rewards Analytics!`, 'insights');
}

function toggleDailyTimetableReminders() {
  AppState.habitRemindersEnabled = AppState.habitRemindersEnabled === false;
  updateDailyTimetableReminderUI();
  persistState();
  SoundSystem.playPop();
  showToast(
    AppState.habitRemindersEnabled ? '🔔 Timed Habit alerts ON' : '🔕 Timed Habit alerts OFF',
    AppState.habitRemindersEnabled ? 'notifications_active' : 'notifications_off'
  );
}

function updateDailyTimetableReminderUI() {
  const enabled = AppState.habitRemindersEnabled !== false;
  const btn = document.getElementById('daily-tt-reminder-toggle-btn');
  const icon = document.getElementById('daily-tt-reminder-icon');
  const txt = document.getElementById('daily-tt-reminder-text');
  if (btn) {
    btn.className = enabled
      ? 'px-3 py-1.5 rounded-full bg-emerald-400/20 hover:bg-emerald-400/30 text-emerald-100 border border-emerald-300/30 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer'
      : 'px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer';
  }
  if (icon) icon.textContent = enabled ? 'notifications_active' : 'notifications_off';
  if (txt) txt.textContent = enabled ? 'Habit Alerts: ON' : 'Habit Alerts: OFF';
}

function handleAddHabitSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  openHabitEditorModal();
}

// =======================================================================
// MODULE: BUILD YOURSELF TO-DO LIST (DATE OPTIONAL)
// =======================================================================

function formatTodoDueDateBadge(dueDate, isDone) {
  if (!dueDate) {
    return '<span class="todo-date-badge todo-date-undated" title="No due date"><span class="material-symbols-outlined text-[13px]">all_inclusive</span> Optional / Anytime</span>';
  }
  const today = getTodayDateString();
  if (dueDate === today) {
    return '<span class="todo-date-badge todo-date-today" title="Due today!"><span class="material-symbols-outlined text-[13px]">today</span> Today</span>';
  }

  const todayDate = new Date(today + 'T00:00:00');
  const targetDate = new Date(dueDate + 'T00:00:00');
  const diffTime = targetDate.getTime() - todayDate.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return '<span class="todo-date-badge todo-date-tomorrow" title="Due tomorrow"><span class="material-symbols-outlined text-[13px]">event</span> Tomorrow</span>';
  } else if (diffDays < 0) {
    if (isDone) {
      return '<span class="todo-date-badge todo-date-future" title="Completed past task"><span class="material-symbols-outlined text-[13px]">event_busy</span> ' + escapeHtml(dueDate) + '</span>';
    }
    return '<span class="todo-date-badge todo-date-overdue" title="Overdue task!"><span class="material-symbols-outlined text-[13px]">warning</span> Overdue (' + escapeHtml(dueDate) + ')</span>';
  } else {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const formatted = monthNames[targetDate.getMonth()] + ' ' + targetDate.getDate();
    return '<span class="todo-date-badge todo-date-future" title="Due on ' + escapeHtml(dueDate) + '"><span class="material-symbols-outlined text-[13px]">event</span> ' + formatted + '</span>';
  }
}

function renderBuildTodos() {
  const container = document.getElementById('build-todos-container');
  const badge = document.getElementById('build-todos-count-badge');
  const progressBar = document.getElementById('build-todos-progress-bar');
  const countAll = document.getElementById('todo-count-all');
  const countPending = document.getElementById('todo-count-pending');
  const countCompleted = document.getElementById('todo-count-completed');
  const clearCompletedBtn = document.getElementById('todo-clear-completed-btn');

  if (!container) return;

  if (!AppState.buildTodos || !Array.isArray(AppState.buildTodos)) {
    AppState.buildTodos = [];
  }

  const total = AppState.buildTodos.length;
  const completedCount = AppState.buildTodos.filter(t => t.completed).length;
  const pendingCount = total - completedCount;

  if (badge) badge.textContent = completedCount + ' / ' + total + ' Done';
  if (countAll) countAll.textContent = total;
  if (countPending) countPending.textContent = pendingCount;
  if (countCompleted) countCompleted.textContent = completedCount;

  if (clearCompletedBtn) {
    if (completedCount > 0) {
      clearCompletedBtn.classList.remove('hidden');
    } else {
      clearCompletedBtn.classList.add('hidden');
    }
  }

  if (progressBar) {
    const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;
    progressBar.style.width = pct + '%';
  }

  // Active filter tab highlight
  const currentFilter = AppState.buildTodoFilter || 'all';
  ['all', 'pending', 'completed'].forEach(f => {
    const btn = document.getElementById('todo-filter-' + f);
    if (btn) {
      if (f === currentFilter) btn.classList.add('active');
      else btn.classList.remove('active');
    }
  });

  // Filter list
  let displayList = AppState.buildTodos.slice();
  if (currentFilter === 'pending') {
    displayList = displayList.filter(t => !t.completed);
  } else if (currentFilter === 'completed') {
    displayList = displayList.filter(t => t.completed);
  }

  if (displayList.length === 0) {
    if (total === 0) {
      container.innerHTML = '<div class="p-6 text-center text-secondary border border-dashed border-hairline-border rounded-xl">' +
        '<span class="material-symbols-outlined text-3xl mb-1 text-slate-400">task</span>' +
        '<p class="text-sm font-semibold">No to-do tasks yet.</p>' +
        '<p class="text-xs text-slate-400 mt-1">Add tasks above with or without a target due date!</p>' +
      '</div>';
    } else {
      container.innerHTML = '<div class="p-6 text-center text-secondary border border-dashed border-hairline-border rounded-xl">' +
        '<span class="material-symbols-outlined text-3xl mb-1 text-slate-400">filter_alt_off</span>' +
        '<p class="text-sm font-semibold">No tasks match "' + escapeHtml(currentFilter) + '".</p>' +
        '<button type="button" onclick="setBuildTodoFilter(\'all\')" class="btn-pill btn-soft text-xs font-bold mt-2">' +
          'Show All Tasks' +
        '</button>' +
      '</div>';
    }
    return;
  }

  // Sort: Pending first, completed last.
  // Within pending: dated tasks (earliest first), then undated tasks.
  displayList.sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    if (!a.completed && !b.completed) {
      if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      if (a.dueDate && !b.dueDate) return -1;
      if (!a.dueDate && b.dueDate) return 1;
    }
    return (b.createdAt || 0) - (a.createdAt || 0);
  });

  container.innerHTML = displayList.map(todo => {
    const isDone = !!todo.completed;
    const dateBadge = formatTodoDueDateBadge(todo.dueDate, isDone);
    return '<div class="todo-item-row ' + (isDone ? 'is-done' : '') + '" id="todo-row-' + todo.id + '">' +
      '<input type="checkbox" class="todo-checkbox" ' + (isDone ? 'checked' : '') +
      ' onchange="toggleBuildTodo(\'' + todo.id + '\')" title="' + (isDone ? 'Mark as incomplete' : 'Mark as completed (+1 Coin)') + '" />' +
      '<div class="todo-text-wrap">' +
        '<span class="todo-title">' + escapeHtml(todo.text) + '</span>' +
        '<div>' + dateBadge + '</div>' +
      '</div>' +
      '<div class="flex items-center gap-1 shrink-0">' +
        '<button type="button" class="todo-action-btn" onclick="openEditBuildTodoModal(\'' + todo.id + '\')" title="Edit task & date">' +
          '<span class="material-symbols-outlined text-[18px]">edit</span>' +
        '</button>' +
        '<button type="button" class="todo-action-btn delete" onclick="deleteBuildTodo(\'' + todo.id + '\')" title="Delete task">' +
          '<span class="material-symbols-outlined text-[18px]">delete</span>' +
        '</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

function setBuildTodoFilter(filter) {
  AppState.buildTodoFilter = filter;
  renderBuildTodos();
}

function toggleBuildTodo(todoId) {
  if (!AppState.buildTodos) return;
  const todo = AppState.buildTodos.find(t => t.id === todoId);
  if (!todo) return;

  todo.completed = !todo.completed;
  todo.completedAt = todo.completed ? Date.now() : null;

  const todayStr = getTodayDateString();
  if (!AppState.weeklyTracking) AppState.weeklyTracking = {};
  if (!AppState.weeklyTracking.dailyTasksCompleted) AppState.weeklyTracking.dailyTasksCompleted = {};

  if (todo.completed) {
    addCoins(1, 'To-Do completed');
    AppState.weeklyTracking.dailyTasksCompleted[todayStr] = (AppState.weeklyTracking.dailyTasksCompleted[todayStr] || 0) + 1;
    SoundSystem.playSuccessChime();
    triggerConfetti();
    showToast('Completed: "' + todo.text + '" (+1 Coin) 🎉', 'task_alt');
  } else {
    deductCoins(1, 'To-Do unchecked');
    AppState.weeklyTracking.dailyTasksCompleted[todayStr] = Math.max(0, (AppState.weeklyTracking.dailyTasksCompleted[todayStr] || 0) - 1);
    SoundSystem.playPop(340);
  }

  persistState();
  renderBuildTodos();
}

function handleAddBuildTodoSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const textInput = document.getElementById('new-build-todo-input');
  const dateInput = document.getElementById('new-build-todo-date');
  if (!textInput) return;

  const text = textInput.value.trim();
  if (!text) return;

  const dueDate = dateInput && dateInput.value ? dateInput.value.trim() : null;

  if (!AppState.buildTodos) AppState.buildTodos = [];
  AppState.buildTodos.unshift({
    id: 'todo-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
    text: text,
    dueDate: dueDate || null,
    completed: false,
    completedAt: null,
    createdAt: Date.now()
  });

  textInput.value = '';
  if (dateInput) dateInput.value = '';

  persistState();
  renderBuildTodos();
  SoundSystem.playPop(520);
  showToast('Added task: "' + text + '"' + (dueDate ? ' (Due: ' + dueDate + ')' : ''), 'add_task');
}

function clearNewTodoDateInput() {
  const dateInput = document.getElementById('new-build-todo-date');
  if (dateInput) dateInput.value = '';
}

function setQuickNewTodoDate(type) {
  const dateInput = document.getElementById('new-build-todo-date');
  if (!dateInput) return;

  const today = new Date();
  if (type === 'today') {
    dateInput.value = getTodayDateString();
  } else if (type === 'tomorrow') {
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
    dateInput.value = tomorrow.toISOString().split('T')[0];
  } else if (type === 'nextweek') {
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    dateInput.value = nextWeek.toISOString().split('T')[0];
  }
}

let currentEditingTodoId = null;

function openEditBuildTodoModal(todoId) {
  if (!AppState.buildTodos) return;
  const todo = AppState.buildTodos.find(t => t.id === todoId);
  if (!todo) return;

  currentEditingTodoId = todoId;
  const modal = document.getElementById('modal-edit-todo');
  const idInput = document.getElementById('edit-todo-id');
  const textInput = document.getElementById('edit-todo-text');
  const dateInput = document.getElementById('edit-todo-date');

  if (idInput) idInput.value = todo.id;
  if (textInput) textInput.value = todo.text;
  if (dateInput) dateInput.value = todo.dueDate || '';

  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('open');
  }
}

function closeEditBuildTodoModal() {
  const modal = document.getElementById('modal-edit-todo');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open');
  }
  currentEditingTodoId = null;
}

function handleSaveEditBuildTodo(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (!currentEditingTodoId || !AppState.buildTodos) return;

  const todo = AppState.buildTodos.find(t => t.id === currentEditingTodoId);
  if (!todo) return;

  const textInput = document.getElementById('edit-todo-text');
  const dateInput = document.getElementById('edit-todo-date');

  const text = textInput ? textInput.value.trim() : '';
  if (!text) return;

  todo.text = text;
  todo.dueDate = dateInput && dateInput.value ? dateInput.value.trim() : null;

  persistState();
  closeEditBuildTodoModal();
  renderBuildTodos();
  SoundSystem.playPop(420);
  showToast('To-Do task updated!', 'edit');
}

function deleteBuildTodo(todoId) {
  if (!AppState.buildTodos) return;
  const todo = AppState.buildTodos.find(t => t.id === todoId);
  const todoName = todo ? todo.text : 'Task';

  AppState.buildTodos = AppState.buildTodos.filter(t => t.id !== todoId);
  if (!AppState.deletedTodoIds) AppState.deletedTodoIds = [];
  if (!AppState.deletedTodoIds.includes(todoId)) AppState.deletedTodoIds.push(todoId);

  persistState();
  renderBuildTodos();
  SoundSystem.playPop(280);
  showToast('Deleted task: "' + todoName + '"', 'delete');
}

function clearCompletedBuildTodos() {
  if (!AppState.buildTodos) return;
  const completed = AppState.buildTodos.filter(t => t.completed);
  if (completed.length === 0) return;

  if (typeof confirm === 'function' && !confirm('Clear all ' + completed.length + ' completed to-do tasks?')) return;

  if (!AppState.deletedTodoIds) AppState.deletedTodoIds = [];
  completed.forEach(t => {
    if (!AppState.deletedTodoIds.includes(t.id)) {
      AppState.deletedTodoIds.push(t.id);
    }
  });

  AppState.buildTodos = AppState.buildTodos.filter(t => !t.completed);
  persistState();
  renderBuildTodos();
  SoundSystem.playPop(300);
  showToast('Cleared ' + completed.length + ' completed tasks!', 'delete_sweep');
}


// Rule Challenge Consistency Trackers
function calculateChallengeStreak(challenge) {
  if (!challenge || !challenge.history) return 0;
  const todayStr = getTodayDateString();
  const trackedDates = Object.keys(challenge.history)
    .filter(d => (challenge.history[d] === 'tick' || challenge.history[d] === 'cross') && d <= todayStr)
    .sort();

  if (trackedDates.length === 0) return 0;

  let lastCrossDate = null;
  for (let i = trackedDates.length - 1; i >= 0; i--) {
    if (challenge.history[trackedDates[i]] === 'cross') {
      lastCrossDate = trackedDates[i];
      break;
    }
  }

  let streak = 0;
  for (let d of trackedDates) {
    if (lastCrossDate === null || d > lastCrossDate) {
      if (challenge.history[d] === 'tick') {
        streak++;
      }
    }
  }
  return streak;
}

function renderChallenges() {
  const container = document.getElementById('challenges-grid-container');
  if (!container) return;

  if (!AppState.challenges || !Array.isArray(AppState.challenges)) {
    AppState.challenges = [
      {
        id: 'chal-1',
        name: 'Daily Exercise',
        details: 'At least 30 minutes of physical activity or workout',
        reminderTime: '08:00',
        reminderEnabled: true,
        history: {}
      },
      {
        id: 'chal-2',
        name: 'Read Book',
        details: 'Read at least 15-20 pages of current book',
        reminderTime: '21:00',
        reminderEnabled: true,
        history: {}
      }
    ];
  }

  if (AppState.challenges.length === 0) {
    container.innerHTML = `
      <div class="col-span-full p-8 text-center text-secondary border border-dashed border-hairline-border rounded-2xl">
        <span class="material-symbols-outlined text-4xl mb-2 text-amber-500">event_repeat</span>
        <p class="font-bold text-on-surface">No rule challenges active yet.</p>
        <p class="text-xs text-secondary mt-1">Tap "+ New Challenge" to track habits like Exercise, Reading, or Coding!</p>
      </div>
    `;
    return;
  }

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const monthName = now.toLocaleString('default', { month: 'long' });
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const todayStr = getTodayDateString();

  let firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
  firstDayIndex = (firstDayIndex === 0) ? 6 : firstDayIndex - 1;

  container.innerHTML = AppState.challenges.map(chal => {
    const streak = calculateChallengeStreak(chal);

    let miniCellsHtml = '';
    for (let i = 0; i < firstDayIndex; i++) {
      miniCellsHtml += `<div class="mini-cal-cell empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const status = chal.history ? (chal.history[dateStr] || 'none') : 'none';
      const isToday = (dateStr === todayStr);
      miniCellsHtml += `
        <div class="mini-cal-cell ${status} ${isToday ? 'today' : ''}" title="${dateStr}: ${status}">
          ${day}
        </div>
      `;
    }

    return `
      <div class="challenge-card" onclick="openChallengeCalendarModal('${chal.id}')" title="Click to open big calendar view">
        <div class="challenge-card-header">
          <div>
            <h4 class="font-headline-sm text-on-surface font-extrabold line-clamp-1">${escapeHtml(chal.name)}</h4>
            ${chal.details ? `<p class="text-xs text-secondary line-clamp-1 mt-0.5">${escapeHtml(chal.details)}</p>` : ''}
          </div>
          <div class="challenge-streak-pill">
            <span class="material-symbols-outlined text-[14px]">local_fire_department</span>
            <span>${streak}d Streak</span>
          </div>
        </div>

        <div class="flex items-center justify-between text-xs font-bold text-secondary mb-2">
          <span>${monthName} ${currentYear}</span>
          ${chal.reminderEnabled && chal.reminderTime ? `
            <span class="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 flex items-center gap-1">
              <span class="material-symbols-outlined text-[13px] text-amber-600">notifications</span>
              ${chal.reminderTime}
            </span>
          ` : ''}
        </div>

        <!-- 7-column weekday headers -->
        <div class="cal-grid-7 mb-1 text-center text-[10px] font-bold text-secondary">
          <div class="mini-cal-header-day">M</div>
          <div class="mini-cal-header-day">T</div>
          <div class="mini-cal-header-day">W</div>
          <div class="mini-cal-header-day">T</div>
          <div class="mini-cal-header-day">F</div>
          <div class="mini-cal-header-day">S</div>
          <div class="mini-cal-header-day">S</div>
        </div>

        <!-- Mini Calendar Grid -->
        <div class="cal-grid-7">
          ${miniCellsHtml}
        </div>
      </div>
    `;
  }).join('');
}

// Challenge Big Calendar Modal Handlers
function openChallengeCalendarModal(challengeId) {
  AppState.activeChallengeId = challengeId;
  const now = new Date();
  AppState.challengeCalendarMonth = now.getMonth();
  AppState.challengeCalendarYear = now.getFullYear();

  const modal = document.getElementById('challenge-calendar-modal');
  if (!modal) return;

  renderChallengeCalendarModalGrid();
  modal.classList.add('open');
  SoundSystem.playPop();
}

function closeChallengeCalendarModal() {
  const modal = document.getElementById('challenge-calendar-modal');
  if (modal) modal.classList.remove('open');
  AppState.activeChallengeId = null;
}

function renderChallengeCalendarModalGrid() {
  const chal = (AppState.challenges || []).find(c => c.id === AppState.activeChallengeId);
  if (!chal) return;

  const titleEl = document.getElementById('big-cal-title');
  const subtitleEl = document.getElementById('big-cal-subtitle');
  const streakCountEl = document.getElementById('big-cal-streak-count');
  const monthTitleEl = document.getElementById('big-cal-month-title');
  const gridContainer = document.getElementById('big-cal-grid-container');

  const editName = document.getElementById('edit-chal-name');
  const editDetails = document.getElementById('edit-chal-details');
  const editReminderTime = document.getElementById('edit-chal-reminder-time');
  const editReminderLabel = document.getElementById('edit-chal-reminder-label');
  const editReminderBtn = document.getElementById('edit-chal-reminder-btn');

  const streak = calculateChallengeStreak(chal);

  if (titleEl) titleEl.textContent = chal.name;
  if (subtitleEl) subtitleEl.textContent = chal.details || 'Daily discipline rule';
  if (streakCountEl) streakCountEl.textContent = `${streak} Days Consistent`;

  if (editName) editName.value = chal.name;
  if (editDetails) editDetails.value = chal.details || '';
  if (editReminderTime) editReminderTime.value = chal.reminderTime || '08:00';
  if (editReminderLabel) editReminderLabel.textContent = chal.reminderEnabled !== false ? 'On' : 'Off';
  if (editReminderBtn) {
    if (chal.reminderEnabled !== false) {
      editReminderBtn.className = 'btn-pill btn-soft text-xs font-bold flex items-center gap-1 py-2 px-3 shrink-0 text-primary border-primary/30';
      editReminderBtn.innerHTML = `<span class="material-symbols-outlined text-[16px] text-primary">notifications_active</span><span id="edit-chal-reminder-label">On</span>`;
    } else {
      editReminderBtn.className = 'btn-pill btn-soft text-xs font-bold flex items-center gap-1 py-2 px-3 shrink-0 text-secondary opacity-70';
      editReminderBtn.innerHTML = `<span class="material-symbols-outlined text-[16px]">notifications_off</span><span id="edit-chal-reminder-label">Off</span>`;
    }
  }

  const y = AppState.challengeCalendarYear;
  const m = AppState.challengeCalendarMonth;
  const dateObj = new Date(y, m, 1);
  const monthName = dateObj.toLocaleString('default', { month: 'long' });

  if (monthTitleEl) monthTitleEl.textContent = `${monthName} ${y}`;
  if (!gridContainer) return;

  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const todayStr = getTodayDateString();

  let firstDayIndex = dateObj.getDay();
  firstDayIndex = (firstDayIndex === 0) ? 6 : firstDayIndex - 1;

  let cellsHtml = '';
  for (let i = 0; i < firstDayIndex; i++) {
    cellsHtml += `<div class="big-cal-cell none opacity-20 pointer-events-none"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const status = chal.history ? (chal.history[dateStr] || 'none') : 'none';
    const isToday = (dateStr === todayStr);

    let iconHtml = '<span class="cal-cell-icon opacity-0">-</span>';
    if (status === 'tick') {
      iconHtml = '<span class="material-symbols-outlined cal-cell-icon">check</span>';
    } else if (status === 'cross') {
      iconHtml = '<span class="material-symbols-outlined cal-cell-icon">close</span>';
    }

    cellsHtml += `
      <div 
        class="big-cal-cell ${status} ${isToday ? 'today' : ''}" 
        onclick="toggleChallengeDay('${chal.id}', '${dateStr}')" 
        title="${dateStr}: click to cycle tick/cross/none"
      >
        <span>${day}</span>
        ${iconHtml}
      </div>
    `;
  }

  gridContainer.innerHTML = cellsHtml;
}

function toggleChallengeDay(challengeId, dateStr) {
  const chal = (AppState.challenges || []).find(c => c.id === challengeId);
  if (!chal) return;
  if (!chal.history) chal.history = {};

  const current = chal.history[dateStr] || 'none';
  let next = 'tick';

  if (current === 'none') {
    next = 'tick';
    SoundSystem.playSuccessChime();
  } else if (current === 'tick') {
    next = 'cross';
    SoundSystem.playPop(300);
  } else {
    next = 'none';
    SoundSystem.playPop(420);
  }

  if (next === 'none') {
    delete chal.history[dateStr];
  } else {
    chal.history[dateStr] = next;
  }

  persistState();
  renderChallengeCalendarModalGrid();
  renderChallenges();
}

function navigateChallengeCalendarMonth(delta) {
  let m = AppState.challengeCalendarMonth + delta;
  let y = AppState.challengeCalendarYear;
  if (m < 0) {
    m = 11;
    y--;
  } else if (m > 11) {
    m = 0;
    y++;
  }
  AppState.challengeCalendarMonth = m;
  AppState.challengeCalendarYear = y;
  renderChallengeCalendarModalGrid();
  SoundSystem.playPop(480);
}

function saveCurrentChallengeSettings() {
  const chal = (AppState.challenges || []).find(c => c.id === AppState.activeChallengeId);
  if (!chal) return;

  const nameInput = document.getElementById('edit-chal-name');
  const detailsInput = document.getElementById('edit-chal-details');
  const reminderInput = document.getElementById('edit-chal-reminder-time');

  if (nameInput && nameInput.value.trim()) {
    chal.name = nameInput.value.trim();
  }
  if (detailsInput) {
    chal.details = detailsInput.value.trim();
  }
  if (reminderInput && reminderInput.value) {
    chal.reminderTime = reminderInput.value;
  }

  persistState();
  renderChallengeCalendarModalGrid();
  renderChallenges();
  SoundSystem.playSuccessChime();
  showToast('Challenge settings saved!', 'check');
}

function toggleCurrentChallengeReminder() {
  const chal = (AppState.challenges || []).find(c => c.id === AppState.activeChallengeId);
  if (!chal) return;
  chal.reminderEnabled = (chal.reminderEnabled === false) ? true : false;
  persistState();
  renderChallengeCalendarModalGrid();
  renderChallenges();
  SoundSystem.playPop(520);
  showToast(chal.reminderEnabled ? 'Daily reminder turned ON' : 'Daily reminder turned OFF', 'notifications');
}

function deleteCurrentChallenge() {
  const chal = (AppState.challenges || []).find(c => c.id === AppState.activeChallengeId);
  if (!chal) return;
  if (confirm(`Are you sure you want to delete the challenge "${chal.name}"?`)) {
    AppState.challenges = AppState.challenges.filter(c => c.id !== chal.id);
    if (!AppState.deletedChallengeIds) AppState.deletedChallengeIds = [];
    if (!AppState.deletedChallengeIds.includes(chal.id)) AppState.deletedChallengeIds.push(chal.id);
    persistState();
    closeChallengeCalendarModal();
    renderChallenges();
    SoundSystem.playPop(260);
    showToast('Challenge deleted', 'delete');
  }
}

function openAddChallengeModal() {
  const modal = document.getElementById('add-challenge-modal');
  if (modal) modal.classList.add('open');
  SoundSystem.playPop();
}

function closeAddChallengeModal() {
  const modal = document.getElementById('add-challenge-modal');
  if (modal) modal.classList.remove('open');
}

function handleAddChallengeSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const nameInput = document.getElementById('new-chal-name');
  const detailsInput = document.getElementById('new-chal-details');
  const reminderInput = document.getElementById('new-chal-reminder-time');

  if (!nameInput || !nameInput.value.trim()) return;

  const newChallenge = {
    id: 'chal-' + Date.now(),
    name: nameInput.value.trim(),
    details: detailsInput ? detailsInput.value.trim() : '',
    reminderTime: reminderInput && reminderInput.value ? reminderInput.value : '08:00',
    reminderEnabled: true,
    history: {}
  };

  if (!AppState.challenges) AppState.challenges = [];
  AppState.challenges.push(newChallenge);

  nameInput.value = '';
  if (detailsInput) detailsInput.value = '';

  persistState();
  closeAddChallengeModal();
  renderChallenges();
  SoundSystem.playSuccessChime();
  triggerConfetti();
  showToast(`Created new rule challenge: "${newChallenge.name}"!`, 'event_repeat');
}

// Authoritative Reset Epoch: ensures stale pre-reset data is never resurrected
const CURRENT_RESET_EPOCH = 1730965000000;

let hasLoadedPersistedState = false;

// Helper: Local Storage Sync & Full State Persistence
function applyStateData(parsed) {
  if (!parsed) return;
  if (parsed.resetEpoch && Number(parsed.resetEpoch) < CURRENT_RESET_EPOCH) {
    // Ignore stale pre-reset state from older client versions or backups
    return;
  }
  hasLoadedPersistedState = true;
  AppState.resetEpoch = Math.max(AppState.resetEpoch || CURRENT_RESET_EPOCH, Number(parsed.resetEpoch) || CURRENT_RESET_EPOCH);

  if (parsed.user) {
    AppState.user = Object.assign(AppState.user, parsed.user);
    if (!AppState.user.name) AppState.user.name = 'Scholar';
    if (AppState.user.coins === undefined) AppState.user.coins = 0;
    if (AppState.user.streakDays === undefined) AppState.user.streakDays = 0;
    if (AppState.user.companion !== 'max') {
      AppState.user.companion = 'jinx';
    }
    AppState.companion = AppState.user.companion;
  }

  if (parsed.bagChecklist && Array.isArray(parsed.bagChecklist)) {
    AppState.bagChecklist = parsed.bagChecklist.filter(
      item => !(item && item.id === 'bag-3' && item.text === 'Stainless steel water bottle')
    );
  }
  if (parsed.dailyHabits && Array.isArray(parsed.dailyHabits)) {
    AppState.dailyHabits = parsed.dailyHabits
      .filter(item => !(item && item.id === 'dh-3' && item.text === 'Drink a glass of water after waking up'))
      .map(normalizeHabitRecord)
      .filter(Boolean);
  }
  if (parsed.dayLogs && typeof parsed.dayLogs === 'object' && !Array.isArray(parsed.dayLogs)) {
    AppState.dayLogs = parsed.dayLogs;
  }
  if (Array.isArray(parsed.weeklyReports)) {
    AppState.weeklyReports = parsed.weeklyReports;
  }
  if (parsed.buildDayModeOverrides && typeof parsed.buildDayModeOverrides === 'object') {
    AppState.buildDayModeOverrides = parsed.buildDayModeOverrides;
  }
  if (parsed.habitRemindersEnabled !== undefined) {
    AppState.habitRemindersEnabled = parsed.habitRemindersEnabled !== false;
  } else if (parsed.dailyTimetableRemindersEnabled !== undefined) {
    AppState.habitRemindersEnabled = parsed.dailyTimetableRemindersEnabled !== false;
  }
  if (parsed.equippedStickerId !== undefined) {
    AppState.equippedStickerId = parsed.equippedStickerId;
  }
  if (parsed.stickerSortOrder) {
    AppState.stickerSortOrder = parsed.stickerSortOrder;
  }
  if (parsed.habitMigrationV2Done !== undefined) {
    AppState.habitMigrationV2Done = !!parsed.habitMigrationV2Done;
  }
  if (parsed.personalPlanSeedV1Done !== undefined) {
    AppState.personalPlanSeedV1Done = !!parsed.personalPlanSeedV1Done;
  }
  // Smooth one-time migration for any custom non-preset dailyTimetable / dailyRoutineRules into timed dailyHabits
  if (!AppState.habitMigrationV2Done) {
    const existingIds = new Set((AppState.dailyHabits || []).map(h => h.id));
    if (Array.isArray(parsed.dailyRoutineRules)) {
      parsed.dailyRoutineRules.forEach(rule => {
        if (!rule || !rule.title) return;
        const rid = String(rule.id || '');
        if (rid.startsWith('rule-wkday-') || rid.startsWith('rule-hol-') || rid.startsWith('rule-sun-') || rid.startsWith('rule-2')) return;
        if (existingIds.has(rid)) return;
        const rec = {
          id: rid || ('dh-mig-' + Date.now()),
          text: rule.title,
          mode: rule.recurrence === 'daily' ? 'universal' : 'repeat_day',
          workingStart: rule.startTime || '09:00',
          workingEnd: rule.endTime || '',
          holidayStart: rule.startTime || '09:00',
          holidayEnd: rule.endTime || '',
          sameHolidayTime: true,
          startTime: rule.startTime || '09:00',
          endTime: rule.endTime || '',
          repeatOccurrence: rule.recurrence === 'second_saturday' || rule.recurrence === 'second_sunday' ? '2nd' : 'every',
          repeatDays: rule.recurrence === 'weekdays' ? [1,2,3,4,5] : rule.recurrence === 'weekends' ? [0,6] : rule.recurrence === 'second_saturday' ? [6] : [0],
          category: rule.category || 'task',
          notes: rule.notes || '',
          reminderEnabled: rule.reminderEnabled !== false,
          completedDates: rule.completedDates || {},
          excludedDates: rule.excludedDates || []
        };
        AppState.dailyHabits.push(normalizeHabitRecord(rec));
        existingIds.add(rec.id);
      });
    }
    if (parsed.dailyTimetable && typeof parsed.dailyTimetable === 'object') {
      Object.entries(parsed.dailyTimetable).forEach(([dStr, list]) => {
        if (!Array.isArray(list)) return;
        list.forEach(t => {
          if (!t || !t.title) return;
          const tid = String(t.id || ('dh-date-' + dStr + '-' + t.title));
          if (existingIds.has(tid)) return;
          const comp = {};
          if (t.completed) comp[dStr] = true;
          AppState.dailyHabits.push(normalizeHabitRecord({
            id: tid,
            text: t.title,
            mode: 'specific_date',
            specificDate: dStr,
            startTime: t.startTime || '09:00',
            endTime: t.endTime || '',
            category: t.category || 'task',
            notes: t.notes || '',
            reminderEnabled: t.reminderEnabled !== false,
            completedDates: comp
          }));
          existingIds.add(tid);
        });
      });
    }
    AppState.habitMigrationV2Done = true;
  }
  // One-time injection of user's Working Days + Weekends/Holidays personal plan into Build Yourself timed habits
  if (!AppState.personalPlanSeedV1Done) {
    const oldGenericIds = new Set(['dh-1', 'dh-2', 'dh-4', 'dh-5']);
    const existingList = Array.isArray(AppState.dailyHabits) ? AppState.dailyHabits : [];
    const oldWinddown = existingList.find(h => h && h.id === 'dh-5');
    const customOnly = existingList.filter(h => h && !oldGenericIds.has(h.id));
    const customIds = new Set(customOnly.map(h => h.id));
    const planItems = getPersonalPlanHabits().filter(p => !customIds.has(p.id)).map(p => {
      if (p.id === 'plan-winddown' && oldWinddown) {
        p.completedDates = Object.assign({}, oldWinddown.completedDates || {});
        p.lastCompletedDate = oldWinddown.lastCompletedDate || null;
      }
      return p;
    });
    AppState.dailyHabits = planItems.concat(customOnly);
    AppState.personalPlanSeedV1Done = true;
  }
  if (parsed.buildTodos && Array.isArray(parsed.buildTodos)) {
    AppState.buildTodos = parsed.buildTodos;
  }
  if (parsed.challenges && Array.isArray(parsed.challenges)) {
    AppState.challenges = parsed.challenges;
  }
  if (parsed.weeklyTracking) {
    AppState.weeklyTracking = Object.assign({
      dailyStudySeconds: {},
      dailyFocusSessions: {},
      dailyTasksCompleted: {}
    }, AppState.weeklyTracking, parsed.weeklyTracking);
  }
  if (parsed.sentNotificationKeys) {
    AppState.sentNotificationKeys = Object.assign({}, parsed.sentNotificationKeys);
  }

  if (parsed.schedule && Array.isArray(parsed.schedule)) {
    AppState.schedule = parsed.schedule;
  }
  if (parsed.ambientSettings && typeof parsed.ambientSettings === 'object') {
    AppState.ambientSettings = Object.assign({
      sound: 'off',
      volume: 70,
      muted: false,
      syncWithTimer: true
    }, parsed.ambientSettings);
    currentAmbientSound = AppState.ambientSettings.sound || 'off';
  }
  if (parsed.assignments && Array.isArray(parsed.assignments)) {
    AppState.assignments = parsed.assignments.map((asg, idx) => {
      if (!asg.dueTimestamp) {
        asg.dueTimestamp = Date.now() + (idx + 1) * 8 * 3600 * 1000;
      }
      return asg;
    });
  }
  if (parsed.timetable) {
    AppState.timetable = parsed.timetable;
    if (AppState.timetable.remindersEnabled === undefined) {
      AppState.timetable.remindersEnabled = true;
    }
  }

  // Only update stickers when the payload explicitly carries a stickers array (so Wheel-only imports never wipe stickers!)
  if (parsed.stickers && Array.isArray(parsed.stickers)) {
    const savedUnlockedMap = new Map();
    parsed.stickers.forEach(s => {
      if (s.unlocked) savedUnlockedMap.set(s.id, true);
    });
    AppState.stickers = ALL_50_STICKERS.map(stk => {
      const copy = Object.assign({}, stk);
      if (savedUnlockedMap.has(copy.id)) copy.unlocked = true;
      return copy;
    });
  }

  if (parsed.analytics) {
    AppState.analytics = Object.assign(AppState.analytics, parsed.analytics);
  }
  if (parsed.selectedAssignmentId !== undefined) {
    AppState.selectedAssignmentId = parsed.selectedAssignmentId;
  } else if (Array.isArray(parsed.assignments)) {
    AppState.selectedAssignmentId = AppState.assignments[0]?.id || null;
  }

  // Sync deletion tracking lists
  if (parsed.deletedEventIds && Array.isArray(parsed.deletedEventIds)) {
    AppState.deletedEventIds = Array.from(new Set([...(AppState.deletedEventIds || []), ...parsed.deletedEventIds]));
  }
  if (parsed.deletedAssignmentIds && Array.isArray(parsed.deletedAssignmentIds)) {
    AppState.deletedAssignmentIds = Array.from(new Set([...(AppState.deletedAssignmentIds || []), ...parsed.deletedAssignmentIds]));
  }
  if (parsed.deletedBagIds && Array.isArray(parsed.deletedBagIds)) {
    AppState.deletedBagIds = Array.from(new Set([...(AppState.deletedBagIds || []), ...parsed.deletedBagIds]));
  }
  if (parsed.deletedHabitIds && Array.isArray(parsed.deletedHabitIds)) {
    AppState.deletedHabitIds = Array.from(new Set([...(AppState.deletedHabitIds || []), ...parsed.deletedHabitIds]));
  }
  if (parsed.deletedChallengeIds && Array.isArray(parsed.deletedChallengeIds)) {
    AppState.deletedChallengeIds = Array.from(new Set([...(AppState.deletedChallengeIds || []), ...parsed.deletedChallengeIds]));
  }
  if (parsed.deletedTodoIds && Array.isArray(parsed.deletedTodoIds)) {
    AppState.deletedTodoIds = Array.from(new Set([...(AppState.deletedTodoIds || []), ...parsed.deletedTodoIds]));
  }
  if (parsed.deletedMovieIds && Array.isArray(parsed.deletedMovieIds)) {
    AppState.deletedMovieIds = Array.from(new Set([...(AppState.deletedMovieIds || []), ...parsed.deletedMovieIds]));
  }
  if (parsed.deletedGameIds && Array.isArray(parsed.deletedGameIds)) {
    AppState.deletedGameIds = Array.from(new Set([...(AppState.deletedGameIds || []), ...parsed.deletedGameIds]));
  }
  if (parsed.lastSyncTimestamp) {
    AppState.lastSyncTimestamp = parsed.lastSyncTimestamp;
  }

  // Spin The Wheel & Movie Collection State
  if (parsed.wheelState) {
    const delMovies = new Set(AppState.deletedMovieIds || []);
    const delGames = new Set(AppState.deletedGameIds || []);
    AppState.wheelState = Object.assign({}, AppState.wheelState, parsed.wheelState);
    if (parsed.wheelState.movies && Array.isArray(parsed.wheelState.movies)) {
      applyVerifiedRuntimesToMovies(parsed.wheelState.movies);
      AppState.wheelState.movies = parsed.wheelState.movies.filter(m => !delMovies.has(m.id));
    }
    if (Array.isArray(AppState.wheelState.games)) {
      AppState.wheelState.games = AppState.wheelState.games.filter(g => !delGames.has(g.id));
    } else {
      AppState.wheelState.games = [];
    }
    // Sanitize mojibake in default dinnerItems/breakItems if corrupted by legacy double-encoding
    const DEFAULT_DINNER_TEXTS = {
      'din-1': '🍕 Hot Pizza', 'din-2': '🍔 Gourmet Burger', 'din-3': '🍣 Fresh Sushi', 'din-4': '🌮 Street Tacos',
      'din-5': '🍜 Steaming Ramen', 'din-6': '🍛 Indian Curry', 'din-7': '🍝 Creamy Pasta', 'din-8': '🥗 Fresh Green Bowl'
    };
    const DEFAULT_BREAK_TEXTS = {
      'brk-1': '🚶 15m Fresh Air Walk', 'brk-2': '☕ Coffee or Herbal Tea', 'brk-3': '🧘 10m Gentle Stretch',
      'brk-4': '🎵 3 Favorite Songs', 'brk-5': '😴 20m Power Nap', 'brk-6': '♟️ Quick Round of Chess'
    };
    if (Array.isArray(AppState.wheelState.dinnerItems)) {
      AppState.wheelState.dinnerItems.forEach(it => {
        if (DEFAULT_DINNER_TEXTS[it.id] && /[ÃÂ]/.test(it.text || '')) it.text = DEFAULT_DINNER_TEXTS[it.id];
      });
    }
    if (Array.isArray(AppState.wheelState.breakItems)) {
      AppState.wheelState.breakItems.forEach(it => {
        if (DEFAULT_BREAK_TEXTS[it.id] && /[ÃÂ]/.test(it.text || '')) it.text = DEFAULT_BREAK_TEXTS[it.id];
      });
    }
    // Clear ephemeral search queries on fresh load so stale search never hides items
    AppState.wheelState.searchQuery = '';
    AppState.wheelState.gameSearchQuery = '';
  }
}

function loadSavedState() {
  try {
    let saved = null;
    if (typeof localStorage !== 'undefined') {
      saved = localStorage.getItem('adaptive_student_assistant_state');
    }
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && (!parsed.resetEpoch || Number(parsed.resetEpoch) >= CURRENT_RESET_EPOCH)) {
          applyStateData(parsed);
        }
      } catch (e) {
        console.warn('Could not parse local state:', e);
      }
    }
    // Self-healing: ensure verified movie runtimes are applied in memory and persisted to localStorage immediately
    if (hasLoadedPersistedState && AppState.wheelState && Array.isArray(AppState.wheelState.movies)) {
      applyVerifiedRuntimesToMovies(AppState.wheelState.movies);
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem('adaptive_student_assistant_state', JSON.stringify(AppState));
        } catch(e) {}
      }
    }
    // Only poll local desktop disk file when running on local dev server (avoid 404s on cloud hosting)
    const isLocalHost = typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location?.hostname);
    if (typeof fetch === 'function' && isLocalHost) {
      const fetchWithRetry = (retriesLeft = 2) => {
        fetch('/api/load-state')
          .then(res => res.ok ? res.json() : null)
          .then(data => {
            if (data && !data.empty && (!data.resetEpoch || Number(data.resetEpoch) >= CURRENT_RESET_EPOCH)) {
              applyStateData(data);
              renderApp();
              if (typeof localStorage !== 'undefined') {
                try {
                  localStorage.setItem('adaptive_student_assistant_state', JSON.stringify(AppState));
                } catch(e) {}
              }
            }
          })
          .catch(() => {
            if (retriesLeft > 0) {
              setTimeout(() => fetchWithRetry(retriesLeft - 1), 1000);
            }
          });
      };
      fetchWithRetry();
    }
  } catch (e) {
    console.warn('Could not load local state:', e);
  }
}

function buildPersistPayload() {
  return {
    resetEpoch: AppState.resetEpoch || CURRENT_RESET_EPOCH,
    user: AppState.user,
    schedule: AppState.schedule,
    dayLogs: AppState.dayLogs || {},
    weeklyReports: Array.isArray(AppState.weeklyReports) ? AppState.weeklyReports : [],
    buildDayModeOverrides: AppState.buildDayModeOverrides || {},
    habitRemindersEnabled: AppState.habitRemindersEnabled !== false,
    habitMigrationV2Done: !!AppState.habitMigrationV2Done,
    personalPlanSeedV1Done: !!AppState.personalPlanSeedV1Done,
    equippedStickerId: AppState.equippedStickerId || null,
    stickerSortOrder: AppState.stickerSortOrder || 'default',
    ambientSettings: AppState.ambientSettings || { sound: 'off', volume: 70, muted: false, syncWithTimer: true },
    assignments: AppState.assignments,
    timetable: AppState.timetable,
    stickers: AppState.stickers,
    analytics: AppState.analytics,
    selectedAssignmentId: AppState.selectedAssignmentId,
    bagChecklist: AppState.bagChecklist,
    dailyHabits: AppState.dailyHabits,
    buildTodos: AppState.buildTodos || [],
    deletedTodoIds: AppState.deletedTodoIds || [],
    challenges: AppState.challenges,
    weeklyTracking: AppState.weeklyTracking,
    sentNotificationKeys: AppState.sentNotificationKeys,
    deletedEventIds: AppState.deletedEventIds || [],
    deletedAssignmentIds: AppState.deletedAssignmentIds || [],
    deletedBagIds: AppState.deletedBagIds || [],
    deletedHabitIds: AppState.deletedHabitIds || [],
    deletedChallengeIds: AppState.deletedChallengeIds || [],
    deletedMovieIds: AppState.deletedMovieIds || [],
    deletedGameIds: AppState.deletedGameIds || [],
    wheelState: AppState.wheelState,
    lastSyncTimestamp: AppState.lastSyncTimestamp || Date.now()
  };
}

function persistState() {
  try {
    // Safety check: if state is currently blank template (default Scholar, 0 coins, 0 movies, 0 schedule),
    // and we haven't loaded saved state yet, NEVER wipe persistent storage!
    const hasDayLogs = AppState.dayLogs && Object.keys(AppState.dayLogs).length > 0;
    const isDefaultBlank = (!AppState.user || AppState.user.name === 'Scholar') &&
                           (!AppState.user || (AppState.user.coins || 0) === 0) &&
                           (!AppState.wheelState?.movies || AppState.wheelState.movies.length === 0) &&
                           (!AppState.schedule || AppState.schedule.length === 0) &&
                           !hasDayLogs;

    if (!hasLoadedPersistedState && isDefaultBlank) {
      return;
    }

    const dataToSave = buildPersistPayload();

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('adaptive_student_assistant_state', JSON.stringify(dataToSave));
    }

    // Cloud Firestore Sync across devices when signed in
    if (typeof FirebaseSync !== 'undefined' && FirebaseSync.scheduleSave && !isDefaultBlank) {
      FirebaseSync.scheduleSave(dataToSave);
    }

    // Update Android Home Screen Widget & Schedule Native Background Alarms
    syncAndroidWidgetFromState();
    scheduleNativeAlarmsDebounced();

    // Optional local desktop disk backup only when running on localhost dev server
    const isLocalHost = typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location?.hostname);
    if (typeof fetch === 'function' && isLocalHost && !isDefaultBlank) {
      fetch('/api/save-state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSave)
      }).catch(() => {});
    }
  } catch (e) {
    console.warn('Could not persist local state:', e);
  }
}

// ============================================================================
// ANDROID HOME SCREEN WIDGET & OFFLINE SCHEDULED ALARMS BRIDGE (Phase 2)
// ============================================================================
function syncAndroidWidgetFromState() {
  if (typeof window === 'undefined' || !window.Capacitor?.Plugins?.StudyWidgetBridge) return;
  try {
    const todayStr = getTodayDateString();
    const todayTasks = getTimedHabitsForDate(todayStr);

    const doneCount = todayTasks.filter(t => t.completed).length;
    const summaryLines = todayTasks.slice(0, 4).map(t => {
      const icon = t.completed ? '✓' : '○';
      return `${icon} ${t.startTime || '--:--'} ${t.text}`;
    });

    const pendingHws = (AppState.assignments || [])
      .filter(a => a.status !== 'completed')
      .sort((a, b) => (a.dueTimestamp || 0) - (b.dueTimestamp || 0));

    window.Capacitor.Plugins.StudyWidgetBridge.updateWidgetData({
      userName: AppState.user?.name || 'Scholar',
      coins: Number(AppState.user?.coins || 0),
      streakDays: Number(AppState.user?.streakDays || 0),
      tasksCount: todayTasks.length,
      doneCount: doneCount,
      tasksSummary: summaryLines.length > 0 ? summaryLines.join('\n') : 'No timed habits today.\nTap to plan your day!',
      hwPendingCount: pendingHws.length,
      nextPendingHw: pendingHws[0]?.title || '',
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }).catch(() => {});
  } catch (e) {}
}

let nativeAlarmsTimer = null;
function scheduleNativeAlarmsDebounced() {
  if (typeof window === 'undefined' || !window.Capacitor?.Plugins?.LocalNotifications) return;
  if (nativeAlarmsTimer) clearTimeout(nativeAlarmsTimer);
  nativeAlarmsTimer = setTimeout(() => {
    syncNativeAndroidScheduledAlarms();
  }, 800);
}

async function syncNativeAndroidScheduledAlarms() {
  const localNotifs = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.LocalNotifications : null;
  if (!localNotifs) return;

  try {
    const perm = await localNotifs.checkPermissions();
    if (perm?.display !== 'granted') return;

    // Cancel previously scheduled future alarms (IDs >= 100000) before rescheduling current state
    const pendingRes = await localNotifs.getPending();
    const toCancel = (pendingRes?.notifications || []).filter(n => n.id >= 100000);
    if (toCancel.length > 0) {
      await localNotifs.cancel({ notifications: toCancel.map(n => ({ id: n.id })) });
    }

    const nowMs = Date.now();
    const scheduled = [];
    let nextId = 100001;

    // 1. Build Yourself Timed Daily Habits (today & next 2 days)
    if (AppState.habitRemindersEnabled !== false) {
      [0, 1, 2].forEach(offset => {
        const dStr = getDateOffsetStr(offset);
        const list = getTimedHabitsForDate(dStr);
        list.forEach(t => {
          if (t.completed || t.reminderEnabled === false || !t.startTime) return;
          const [hh, mm] = String(t.startTime).split(':').map(n => parseInt(n, 10));
          if (Number.isNaN(hh) || Number.isNaN(mm)) return;
          const dt = new Date(dStr + 'T00:00:00');
          if (hh < 5) dt.setDate(dt.getDate() + 1);
          dt.setHours(hh, mm, 0, 0);
          const atMs = dt.getTime();
          if (atMs - 10 * 60000 > nowMs) {
            scheduled.push({
              id: nextId++,
              title: `⏰ In 10m: ${t.text}`,
              body: `Daily Habit at ${t.startTime}`,
              schedule: { at: new Date(atMs - 10 * 60000), allowWhileIdle: true }
            });
          }
          if (atMs > nowMs) {
            scheduled.push({
              id: nextId++,
              title: `🚀 Starting Now: ${t.text}`,
              body: `Daily Habit (${t.startTime}${t.endTime ? ' - ' + t.endTime : ''})`,
              schedule: { at: new Date(atMs), allowWhileIdle: true }
            });
          }
        });
      });
    }

    // 2. Pending Homeworks (1 hour before due)
    (AppState.assignments || []).forEach(asg => {
      if (asg.status === 'completed' || asg.remindersEnabled === false || !asg.dueTimestamp) return;
      const oneHourBefore = asg.dueTimestamp - 60 * 60000;
      if (oneHourBefore > nowMs && oneHourBefore - nowMs < 7 * 24 * 3600000) {
        scheduled.push({
          id: nextId++,
          title: `📚 Homework Due in 1h: ${asg.title}`,
          body: 'Open Seon Study Room to wrap up your focus sprint!',
          schedule: { at: new Date(oneHourBefore), allowWhileIdle: true }
        });
      }
    });

    // 3. Today's Rule Challenges
    const todayStr = getTodayDateString();
    (AppState.challenges || []).forEach(chal => {
      if (chal.reminderEnabled === false || !chal.reminderTime) return;
      if (chal.history && chal.history[todayStr] === 'tick') return;
      const [hh, mm] = String(chal.reminderTime).split(':').map(n => parseInt(n, 10));
      if (Number.isNaN(hh) || Number.isNaN(mm)) return;
      const dt = new Date();
      dt.setHours(hh, mm, 0, 0);
      if (dt.getTime() > nowMs) {
        scheduled.push({
          id: nextId++,
          title: `🎯 Challenge Check-in: ${chal.name}`,
          body: 'Keep your unbroken streak alive today!',
          schedule: { at: dt, allowWhileIdle: true }
        });
      }
    });

    if (scheduled.length > 0) {
      await localNotifs.schedule({ notifications: scheduled.slice(0, 40) });
    }
  } catch (e) {
    console.warn('Could not schedule background Android alarms:', e);
  }
}

// System-Level OS Notification Engine (Service Worker + Mobile + Windows + In-App Fallback)
const NotificationSystem = {
  swReg: null,
  isSupported() {
    return typeof window !== 'undefined' && 'Notification' in window;
  },
  getPermission() {
    if (!this.isSupported()) return 'unsupported';
    return Notification.permission;
  },
  async ensureServiceWorker() {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return null;
    if (typeof window !== 'undefined' && !window.location?.protocol?.startsWith('http')) return null;
    try {
      if (!this.swReg) {
        this.swReg = await navigator.serviceWorker.register('sw.js');
      }
      const readyReg = await navigator.serviceWorker.ready;
      this.swReg = readyReg || this.swReg;
      return this.swReg;
    } catch (e) {
      return null;
    }
  },
  async requestPermission() {
    if (typeof window !== 'undefined' && window.Capacitor?.Plugins?.LocalNotifications) {
      try {
        const res = await window.Capacitor.Plugins.LocalNotifications.requestPermissions();
        if (res.display === 'granted') {
          SoundSystem.playSuccessChime();
          showToast('🔔 Android notifications active! You will receive gentle reminders.', 'notifications_active');
          this.updateUI();
          return true;
        }
      } catch (e) {}
    }
    if (!this.isSupported()) {
      showToast('OS notifications are not supported in this browser; in-app alerts remain active.', 'warning');
      return false;
    }
    try {
      await this.ensureServiceWorker();
      const perm = await Notification.requestPermission();
      this.updateUI();
      if (perm === 'granted') {
        SoundSystem.playSuccessChime();
        showToast('🔔 OS Notifications active for Windows & Mobile!', 'notifications_active');
        this.send('🔔 Seon Study Room Alerts Active', 'You will now receive native reminders for tasks, classes & focus milestones!', 'assets/jinx.jpg', { tag: 'seon-perm-test', view: 'schedule' });
        return true;
      } else {
        showToast('OS notifications were blocked — falling back to in-app alert banners.', 'notifications_off');
        return false;
      }
    } catch (e) {
      console.warn('Could not request notification permission:', e);
      return false;
    }
  },
  async send(title, body, icon = 'assets/jinx.jpg', options = {}) {
    // 1. Native Android Capacitor notifications (when wrapped in APK)
    if (typeof window !== 'undefined' && window.Capacitor?.Plugins?.LocalNotifications) {
      try {
        await window.Capacitor.Plugins.LocalNotifications.schedule({
          notifications: [
            {
              title: title,
              body: body,
              id: Math.floor(Math.random() * 1000000) + 1,
              schedule: { at: new Date(Date.now() + 100) }
            }
          ]
        });
        return true;
      } catch (e) {
        console.warn('Could not display Android native notification:', e);
      }
    }

    if (!this.isSupported() || Notification.permission !== 'granted') return false;

    const notifOptions = {
      body: body,
      icon: icon || 'assets/jinx.jpg',
      badge: 'assets/jinx.jpg',
      tag: options.tag || `seon-alert-${Date.now()}`,
      renotify: true,
      vibrate: [150, 75, 150],
      data: { view: options.view || 'schedule' }
    };

    // 2. Service Worker showNotification (Works on both Android Chrome/PWA and Windows Desktop!)
    try {
      const reg = await this.ensureServiceWorker();
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, notifOptions);
        return true;
      }
    } catch (e) {
      console.warn('Service Worker showNotification failed, falling back:', e);
    }

    // 3. Direct Desktop Web Notification fallback
    try {
      const notif = new Notification(title, notifOptions);
      notif.onclick = () => {
        window.focus();
        notif.close();
      };
      return true;
    } catch (e) {
      // Mobile browsers block direct window Notification() without SW; UI banner fallback still shows
      return false;
    }
  },
  async sendTestNotification() {
    const perm = this.getPermission();
    if (perm !== 'granted') {
      await this.requestPermission();
      return;
    }
    const sent = await this.send(
      '🧪 Test Notification — Seon Study Room',
      'Native OS alerts are working cleanly on this device!',
      'assets/jinx.jpg',
      { tag: 'seon-test-alert', view: 'daily-timetable' }
    );
    showToast(sent ? '✅ OS test notification sent!' : 'Notification permission not available; using in-app alert.', sent ? 'notifications_active' : 'info');
  },
  updateUI() {
    const perm = this.getPermission();
    document.querySelectorAll('.notification-status-badge').forEach(el => {
      if (perm === 'granted') {
        el.className = 'notification-status-badge pill-badge pill-badge-blue text-xs font-bold cursor-pointer';
        el.innerHTML = '<span class="material-symbols-outlined text-[14px]">notifications_active</span> Alarms Active';
      } else if (perm === 'denied') {
        el.className = 'notification-status-badge pill-badge pill-badge-coral text-xs font-bold cursor-pointer';
        el.innerHTML = '<span class="material-symbols-outlined text-[14px]">notifications_off</span> Alarms Blocked';
      } else {
        el.className = 'notification-status-badge pill-badge pill-badge-yellow text-xs font-bold cursor-pointer';
        el.innerHTML = '<span class="material-symbols-outlined text-[14px]">notifications</span> Enable Alarms';
      }
    });
  }
};

// Smart Queued Reminder & Notification Dispatcher (Prevents messy simultaneous notification popups)
const NotificationQueueManager = {
  queue: [],
  isDisplaying: false,
  lastSoundTime: 0,
  dismissTimer: null,

  enqueue(item) {
    if (!item || !item.title) return;

    // Deduplicate: ignore if an item with identical title is already queued
    if (this.queue.some(q => q.title === item.title)) return;

    this.queue.push(item);

    // If 3 or more reminders arrive within the same short burst, consolidate into a clean digest!
    if (this.queue.length >= 3) {
      this.consolidateQueue();
    }

    if (!this.isDisplaying) {
      this.processNext();
    }
  },

  consolidateQueue() {
    const items = this.queue.splice(0, this.queue.length);
    const count = items.length;
    const bullets = items.slice(0, 3).map(it => `• ${it.title.replace(/^[^\w\s]+/, '').trim()}`).join('\n');
    const extra = count > 3 ? `\n• ...and ${count - 3} more updates` : '';

    this.queue = [{
      title: `🔔 You have ${count} Study Reminders`,
      body: `${bullets}${extra}`,
      type: 'info',
      icon: 'assets/jinx.jpg',
      isDigest: true
    }];
  },

  processNext() {
    if (this.queue.length === 0) {
      this.isDisplaying = false;
      return;
    }

    this.isDisplaying = true;
    const notif = this.queue.shift();

    // Rate-limited audio chime: at most once every 12 seconds
    const now = Date.now();
    if (now - this.lastSoundTime > 12000) {
      this.lastSoundTime = now;
      SoundSystem.playGentleBell();
    }

    // System / OS Notification (Service Worker for Mobile & Windows; banner stays visible as fallback/companion)
    NotificationSystem.send(notif.title, notif.body, notif.icon, { view: notif.view || 'schedule', tag: notif.tag });

    // In-app visual banner
    this.renderBanner(notif);
  },

  renderBanner(notif) {
    const container = document.getElementById('reminder-banner-container');
    if (!container) {
      this.processNext();
      return;
    }

    // Clear previous banner
    container.innerHTML = '';

    const banner = document.createElement('div');
    banner.className = `reminder-banner-toast ${notif.type || 'info'} ${notif.isDigest ? 'digest' : ''}`;
    const isAssetImg = notif.icon && (notif.icon.includes('/') || notif.icon.includes('.'));

    banner.innerHTML = `
      <div class="reminder-banner-icon shrink-0">
        ${isAssetImg ? `<img src="${notif.icon}" class="w-10 h-10 rounded-full object-cover shadow-sm"/>` : `<span class="material-symbols-outlined text-[24px]">${notif.icon || 'notifications'}</span>`}
      </div>
      <div class="reminder-banner-content flex-1 min-w-0">
        <div class="reminder-banner-title font-bold text-xs text-on-surface">${escapeHtml(notif.title)}</div>
        <div class="reminder-banner-body text-[11px] text-secondary mt-0.5 whitespace-pre-line leading-relaxed">${escapeHtml(notif.body)}</div>
        ${this.queue.length > 0 ? `<div class="text-[10px] text-primary font-bold mt-1.5">+${this.queue.length} more reminder waiting...</div>` : ''}
      </div>
      <button class="reminder-banner-close p-1 rounded-lg hover:bg-surface-container text-secondary hover:text-on-surface shrink-0" type="button" title="Dismiss">
        <span class="material-symbols-outlined text-[18px]">close</span>
      </button>
    `;

    const dismiss = () => {
      clearTimeout(this.dismissTimer);
      banner.style.opacity = '0';
      banner.style.transform = 'translateY(-10px) scale(0.95)';
      banner.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
      setTimeout(() => {
        if (banner.parentNode) banner.parentNode.removeChild(banner);
        setTimeout(() => this.processNext(), 400);
      }, 300);
    };

    const closeBtn = banner.querySelector('.reminder-banner-close');
    if (closeBtn) {
      closeBtn.onclick = (e) => {
        e.stopPropagation();
        dismiss();
      };
    }

    container.appendChild(banner);

    // Auto-dismiss after 8 seconds (or 10s for digest)
    this.dismissTimer = setTimeout(dismiss, notif.isDigest ? 10000 : 8000);
  }
};

function showReminderBanner(title, body, type = 'info', icon = 'assets/jinx.jpg') {
  NotificationQueueManager.enqueue({ title, body, type, icon });
}

// Complete Unified Reminders & Notifications Engine
const ReminderEngine = {
  intervalId: null,
  isChecking: false,

  start() {
    if (this.intervalId) return;
    this.checkAll();
    this.intervalId = setInterval(() => {
      this.checkAll();
    }, 15000);
  },

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  },

  sendNotification(title, body, type = 'info', customIcon = null) {
    const companion = getActiveCompanion();
    const icon = customIcon || companion.img || 'assets/jinx.jpg';
    NotificationQueueManager.enqueue({ title, body, type, icon });
  },

  checkAll() {
    if (this.isChecking) return;
    this.isChecking = true;
    try {
      this.cleanupOldNotificationKeys();
      this.checkEventReminders();
      this.checkHomeworkReminders();
      this.checkTimetableReminders();
      this.checkDailyTimetableReminders();
      this.checkChallengeReminders();
      this.checkWeeklyAchievements();
    } catch (err) {
      console.warn('ReminderEngine check error:', err);
    } finally {
      this.isChecking = false;
    }
  },

  checkChallengeReminders() {
    const now = new Date();
    const todayStr = getTodayDateString();
    const curHour = String(now.getHours()).padStart(2, '0');
    const curMin = String(now.getMinutes()).padStart(2, '0');
    const curTimeStr = `${curHour}:${curMin}`;

    (AppState.challenges || []).forEach(chal => {
      if (chal.reminderEnabled === false || !chal.reminderTime) return;
      if (chal.history && chal.history[todayStr] === 'tick') return;

      if (chal.reminderTime === curTimeStr) {
        const notifKey = `chal_remind_${chal.id}_${todayStr}_${curTimeStr}`;
        if (!AppState.sentNotificationKeys[notifKey]) {
          AppState.sentNotificationKeys[notifKey] = Date.now();
          persistState();
          this.sendNotification(
            `🎯 Rule Challenge: ${chal.name}`,
            `Consistency check-in! Time to complete and tick off "${chal.name}" today!`,
            'challenge',
            'assets/jinx.jpg'
          );
        }
      }
    });
  },

  checkEventReminders() {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    (AppState.schedule || []).forEach(item => {
      if (item.completed || item.remindersEnabled === false) return;

      const eventDateStr = item.date || todayStr;
      const parts = eventDateStr.split('-');
      if (parts.length < 3) return;
      const eventYear = parseInt(parts[0]);
      const eventMonth = parseInt(parts[1]) - 1;
      const eventDay = parseInt(parts[2]);
      const eventMidnight = new Date(eventYear, eventMonth, eventDay).getTime();
      const diffDays = Math.round((eventMidnight - todayMidnight) / (24 * 3600 * 1000));

      const startMins = parseTimeToMinutes(item.timeRange);
      const eventStartTimeMs = eventMidnight + (startMins * 60 * 1000);
      const diffMinutes = (eventStartTimeMs - now.getTime()) / 60000;

      // 1. Everyday before the event date on 8:00 PM (diffDays > 1)
      if (diffDays > 1) {
        if (currentHour === 20 && currentMinute < 2) {
          const key = `evt-${item.id}-daily8pm-${todayStr}`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `📅 Event in ${diffDays} Days: ${item.title}`,
              `Upcoming on ${eventDateStr} at ${item.timeRange} (${item.location}). Daily 8:00 PM prep reminder!`,
              'event'
            );
          }
        }
      }

      // 2. On the day before: 3 reminders (10:00 AM, 3:00 PM, 8:00 PM) (diffDays === 1)
      if (diffDays === 1) {
        if (currentHour === 10 && currentMinute < 2) {
          const key = `evt-${item.id}-daybefore-10am-${todayStr}`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `📅 Tomorrow Morning Reminder: ${item.title}`,
              `Scheduled tomorrow at ${item.timeRange} (${item.location}). Gentle morning reminder.`,
              'event'
            );
          }
        }
        if (currentHour === 15 && currentMinute < 2) {
          const key = `evt-${item.id}-daybefore-3pm-${todayStr}`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `📅 Tomorrow Afternoon Reminder: ${item.title}`,
              `Scheduled tomorrow at ${item.timeRange} (${item.location}). Keep it on your radar!`,
              'event'
            );
          }
        }
        if (currentHour === 20 && currentMinute < 2) {
          const key = `evt-${item.id}-daybefore-8pm-${todayStr}`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `📅 Tomorrow Night Reminder: ${item.title}`,
              `Scheduled tomorrow at ${item.timeRange} (${item.location}). Final evening prep!`,
              'event'
            );
          }
        }
      }

      // 3. On the day of event: 2 hours before, 1 hour before, 5 minutes before (diffDays === 0)
      if (diffDays === 0) {
        if (diffMinutes >= 118 && diffMinutes <= 122) {
          const key = `evt-${item.id}-dayof-2h`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `⏰ Event in 2 Hours: ${item.title}`,
              `Starts at ${item.timeRange} (${item.location}). Prepare your materials and notes!`,
              'event'
            );
          }
        }
        if (diffMinutes >= 58 && diffMinutes <= 62) {
          const key = `evt-${item.id}-dayof-1h`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `⏰ Event in 1 Hour: ${item.title}`,
              `Starts in 1 hour at ${item.timeRange} (${item.location}). Wrap up current tasks.`,
              'event'
            );
          }
        }
        if (diffMinutes >= 4 && diffMinutes <= 6) {
          const key = `evt-${item.id}-dayof-5m`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `🚨 Event Starting in 5 Minutes: ${item.title}`,
              `Starting right now at ${item.timeRange} (${item.location})!`,
              'event'
            );
          }
        }
      }
    });
  },

  checkHomeworkReminders() {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    (AppState.assignments || []).forEach(asg => {
      if (asg.status === 'completed' || asg.remindersEnabled === false) return;

      let dueDateObj = null;
      if (asg.dueTimestamp) {
        dueDateObj = new Date(asg.dueTimestamp);
      } else if (asg.dueDate) {
        dueDateObj = new Date(asg.dueDate);
      }
      if (!dueDateObj || isNaN(dueDateObj.getTime())) return;

      const dueMidnight = new Date(dueDateObj.getFullYear(), dueDateObj.getMonth(), dueDateObj.getDate()).getTime();
      const diffDays = Math.round((dueMidnight - todayMidnight) / (24 * 3600 * 1000));
      const diffMinutes = (dueDateObj.getTime() - now.getTime()) / 60000;

      // 1. Everyday before due date at 8:00 PM (diffDays > 1)
      if (diffDays > 1) {
        if (currentHour === 20 && currentMinute < 2) {
          const key = `hw-${asg.id}-daily8pm-${todayStr}`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `📚 Homework Due in ${diffDays} Days: ${asg.title}`,
              `Due on ${dueDateObj.toLocaleDateString()}. Take a gentle sprint to keep ahead!`,
              'homework'
            );
          }
        }
      }

      // 2. Day before due date: 10:00 AM, 3:00 PM, 8:00 PM (diffDays === 1)
      if (diffDays === 1) {
        if (currentHour === 10 && currentMinute < 2) {
          const key = `hw-${asg.id}-daybefore-10am-${todayStr}`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `📚 Tomorrow Due: ${asg.title} (Morning)`,
              `Due tomorrow! Plan your focus session today in Focus Room.`,
              'homework'
            );
          }
        }
        if (currentHour === 15 && currentMinute < 2) {
          const key = `hw-${asg.id}-daybefore-3pm-${todayStr}`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `📚 Tomorrow Due: ${asg.title} (Afternoon)`,
              `Afternoon check: ${asg.title} is due tomorrow. Complete a sprint now!`,
              'homework'
            );
          }
        }
        if (currentHour === 20 && currentMinute < 2) {
          const key = `hw-${asg.id}-daybefore-8pm-${todayStr}`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `📚 Tomorrow Due: ${asg.title} (Evening)`,
              `Evening check: Ensure your homework "${asg.title}" is ready for tomorrow!`,
              'homework'
            );
          }
        }
      }

      // 3. Day of due date: 2h before, 1h before, 5m before (diffDays === 0)
      if (diffDays === 0) {
        if (diffMinutes >= 118 && diffMinutes <= 122) {
          const key = `hw-${asg.id}-dayof-2h`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `⏰ Homework Due in 2 Hours: ${asg.title}`,
              `Submission deadline approaching in 2 hours!`,
              'homework'
            );
          }
        }
        if (diffMinutes >= 58 && diffMinutes <= 62) {
          const key = `hw-${asg.id}-dayof-1h`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `⏰ Homework Due in 1 Hour: ${asg.title}`,
              `Final hour to review and submit "${asg.title}".`,
              'homework'
            );
          }
        }
        if (diffMinutes >= 4 && diffMinutes <= 6) {
          const key = `hw-${asg.id}-dayof-5m`;
          if (!AppState.sentNotificationKeys[key]) {
            AppState.sentNotificationKeys[key] = Date.now();
            persistState();
            this.sendNotification(
              `🚨 Homework Due in 5 Minutes: ${asg.title}`,
              `Deadline in 5 minutes! Hand in "${asg.title}" now!`,
              'homework'
            );
          }
        }
      }
    });
  },

  checkTimetableReminders() {
    if (AppState.timetable?.remindersEnabled === false) return;
    const todayStr = getTodayDateString();
    // Smart Holiday Class-Alert Pause: if today is marked Holiday or Weekend, pause Weekly Class Timetable alerts
    if (typeof isHolidayTimetableForDate === 'function' && isHolidayTimetableForDate(todayStr)) {
      return;
    }
    const now = new Date();
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayName = dayNames[now.getDay()];

    const tt = AppState.timetable;
    if (!tt || !tt.days || !tt.periods || !tt.cells) return;

    const d = tt.days.findIndex(day => day.toLowerCase() === todayName.toLowerCase());
    if (d === -1) return;

    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    for (let p = 0; p < tt.periodsCount; p++) {
      const cellKey = `${d}-${p}`;
      const cell = tt.cells[cellKey];
      if (!cell || (!cell.title && !cell.code)) continue;

      const period = tt.periods[p];
      if (!period || !period.time) continue;

      const startMins = parseTimeToMinutes(period.time);
      const periodStartTimeMs = todayMidnight + (startMins * 60 * 1000);
      const diffMinutes = (periodStartTimeMs - now.getTime()) / 60000;

      if (diffMinutes >= 9.0 && diffMinutes <= 10.5) {
        const key = `tt-${todayStr}-p${p}-${cellKey}`;
        if (!AppState.sentNotificationKeys[key]) {
          AppState.sentNotificationKeys[key] = Date.now();
          persistState();
          const className = cell.code ? `${cell.code}: ${cell.title || ''}` : cell.title;
          const details = [cell.room ? `Room ${cell.room}` : null, cell.instructor ? `with ${cell.instructor}` : null, period.time].filter(Boolean).join(' • ');
          this.sendNotification(
            `🔔 Next Class in 10 Minutes: ${className}`,
            `Upcoming: ${details}. Grab your notebook and head over!`,
            'class'
          );
        }
      }
    }
  },

  checkDailyTimetableReminders() {
    if (AppState.habitRemindersEnabled === false) return;
    const now = new Date();
    const todayStr = getTodayDateString();
    const habits = getTimedHabitsForDate(todayStr);
    if (habits.length === 0) return;

    const nowMins = now.getHours() * 60 + now.getMinutes();
    habits.forEach(habit => {
      if (habit.completed || habit.reminderEnabled === false || !habit.startTime) return;
      const parts = String(habit.startTime).split(':');
      if (parts.length < 2) return;
      const startMins = (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
      const diff = startMins - nowMins;

      if (diff >= 9 && diff <= 11) {
        const key10 = `dtt-10m-${todayStr}-${habit.id}`;
        if (!AppState.sentNotificationKeys[key10]) {
          AppState.sentNotificationKeys[key10] = Date.now();
          persistState();
          NotificationQueueManager.enqueue({
            title: `⏰ In 10m: ${habit.text}`,
            body: `Daily Habit starts at ${habit.startTime}${habit.endTime ? ' - ' + habit.endTime : ''}.`,
            type: 'info',
            view: 'build',
            tag: key10
          });
        }
      } else if (diff >= 0 && diff <= 1) {
        const keyNow = `dtt-now-${todayStr}-${habit.id}`;
        if (!AppState.sentNotificationKeys[keyNow]) {
          AppState.sentNotificationKeys[keyNow] = Date.now();
          persistState();
          NotificationQueueManager.enqueue({
            title: `🚀 Starting Now: ${habit.text}`,
            body: `Scheduled in Build Yourself (${habit.startTime}${habit.endTime ? ' - ' + habit.endTime : ''}).`,
            type: 'info',
            view: 'build',
            tag: keyNow
          });
        }
      }
    });
  },

  cleanupOldNotificationKeys() {
    if (!AppState.sentNotificationKeys) return;
    const cutoff = Date.now() - (48 * 3600 * 1000); // 48 hours
    let cleaned = false;
    for (const [k, ts] of Object.entries(AppState.sentNotificationKeys)) {
      if (typeof ts === 'number' && ts < cutoff) {
        delete AppState.sentNotificationKeys[k];
        cleaned = true;
      }
    }
    if (cleaned) persistState();
  },

  checkWeeklyAchievements() {
    if (typeof updateHardToGetSwagUI === 'function') {
      updateHardToGetSwagUI();
    }
  }
};

function toggleTimetableReminders() {
  if (!AppState.timetable) AppState.timetable = {};
  AppState.timetable.remindersEnabled = (AppState.timetable.remindersEnabled === false) ? true : false;
  persistState();
  updateTimetableReminderUI();
  SoundSystem.playPop();
  showToast(
    AppState.timetable.remindersEnabled ? '🔔 Timetable reminders enabled (10m before class)!' : '🔕 Timetable reminders muted',
    AppState.timetable.remindersEnabled ? 'notifications_active' : 'notifications_off'
  );
}

function updateTimetableReminderUI() {
  const active = AppState.timetable?.remindersEnabled !== false;
  const btn = document.getElementById('tt-reminder-toggle-btn');
  if (btn) {
    btn.className = `reminder-bell-btn ${active ? 'active' : 'muted'}`;
    btn.title = active ? 'Class Reminders Active (10m before)' : 'Class Reminders Muted';
    btn.innerHTML = `<span class="material-symbols-outlined text-[18px]">${active ? 'notifications_active' : 'notifications_off'}</span><span id="tt-reminder-text">Class Reminders: ${active ? 'ON' : 'OFF'}</span>`;
  }
  const pageBtn = document.getElementById('tt-reminder-page-btn');
  if (pageBtn) {
    pageBtn.className = `reminder-bell-btn ${active ? 'active' : 'muted'}`;
    pageBtn.title = active ? 'Class Reminders Active (10m before)' : 'Class Reminders Muted';
    pageBtn.innerHTML = `<span class="material-symbols-outlined text-[18px]">${active ? 'notifications_active' : 'notifications_off'}</span><span id="tt-reminder-page-text">Class Reminders: ${active ? 'ON' : 'OFF'}</span>`;
  }
}

function toggleEventReminder(id) {
  const item = AppState.schedule.find(i => i.id === id);
  if (item) {
    item.remindersEnabled = (item.remindersEnabled === false) ? true : false;
    persistState();
    renderSchedule();
    SoundSystem.playPop();
    showToast(
      item.remindersEnabled ? `🔔 Reminders on for "${item.title}"` : `🔕 Reminders off for "${item.title}"`,
      item.remindersEnabled ? 'notifications_active' : 'notifications_off'
    );
  }
}

function toggleHomeworkReminder(id) {
  const asg = AppState.assignments.find(a => a.id === id);
  if (asg) {
    asg.remindersEnabled = (asg.remindersEnabled === false) ? true : false;
    persistState();
    renderAssignments();
    SoundSystem.playPop();
    showToast(
      asg.remindersEnabled ? `🔔 Reminders on for "${asg.title}"` : `🔕 Reminders off for "${asg.title}"`,
      asg.remindersEnabled ? 'notifications_active' : 'notifications_off'
    );
  }
}

// Data Sanctuary: Export, Import, and Reset Tools
function exportUserData() {
  try {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(AppState, null, 2));
    const a = document.createElement('a');
    a.setAttribute('href', dataStr);
    a.setAttribute('download', `seon_study_room_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
    SoundSystem.playSuccessChime();
    showToast('📁 Study data exported as JSON backup!', 'file_download');
  } catch (e) {
    showToast('Failed to export study data.', 'error');
  }
}

function importUserData(inputElement) {
  if (!inputElement || !inputElement.files || !inputElement.files[0]) return;
  const file = inputElement.files[0];
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const imported = JSON.parse(e.target.result);
      applyStateData(imported);
      persistState();
      if (typeof FirebaseSync !== 'undefined' && FirebaseSync.getCurrentUser && FirebaseSync.getCurrentUser()) {
        FirebaseSync.pushLocalToCloudNow();
      }
      renderApp();
      triggerConfetti();
      SoundSystem.playFanfare();
      showToast(
        imported?.wheelOnlyExport
          ? '🎡 Spin The Wheel details restored (all other data untouched)!'
          : '🎉 Study Sanctuary state successfully restored!',
        'cloud_done'
      );
    } catch (err) {
      showToast('Could not parse imported backup file.', 'error');
    } finally {
      if (inputElement) inputElement.value = '';
    }
  };
  reader.readAsText(file);
}

function importWheelOnlyData(inputElement) {
  if (!inputElement || !inputElement.files || !inputElement.files[0]) return;
  const file = inputElement.files[0];
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const imported = JSON.parse(e.target.result);
      const wheelPayload = imported?.wheelState
        ? {
            wheelOnlyExport: true,
            wheelState: imported.wheelState,
            deletedMovieIds: imported.deletedMovieIds || [],
            deletedGameIds: imported.deletedGameIds || []
          }
        : null;
      if (!wheelPayload) {
        showToast('No Spin The Wheel data found in this file.', 'warning');
        return;
      }
      applyStateData(wheelPayload);
      persistState();
      if (typeof FirebaseSync !== 'undefined' && FirebaseSync.getCurrentUser && FirebaseSync.getCurrentUser()) {
        FirebaseSync.pushLocalToCloudNow();
      }
      renderWheelUI();
      triggerConfetti();
      SoundSystem.playFanfare();
      const movCount = (AppState.wheelState?.movies || []).length;
      const gamCount = (AppState.wheelState?.games || []).length;
      showToast(`🎡 Restored Spin The Wheel (${movCount} movies, ${gamCount} games & reviews) — all study data untouched!`, 'casino');
    } catch (err) {
      showToast('Could not parse backup JSON file.', 'error');
    } finally {
      if (inputElement) inputElement.value = '';
    }
  };
  reader.readAsText(file);
}

function resetToDefaultState() {
  if (confirm('Are you sure you want to reset Seon Study Room to demo defaults? All your custom homework, schedule, and study minutes will be refreshed.')) {
    try {
      localStorage.removeItem('adaptive_student_assistant_state');
    } catch (e) {}
    location.reload();
  }
}

// Toast System
function showToast(message, icon = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast-message';
  toast.innerHTML = `<span class="material-symbols-outlined text-[20px]">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  SoundSystem.playPop(520);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => {
      if (typeof toast.remove === 'function') toast.remove();
      else if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3500);
}

// Confetti Particle Burst for Milestones
function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';

  const particles = [];
  const colors = ['#b71326', '#005da9', '#fef3c7', '#ffdad8', '#10b981', '#31302d'];

  for (let i = 0; i < 75; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() * 200 - 100),
      y: canvas.height / 3 + (Math.random() * 100 - 50),
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.7) * 16,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      dr: (Math.random() - 0.5) * 10,
      gravity: 0.45,
      opacity: 1
    });
  }

  let animationFrame;
  function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.dr;
      p.opacity -= 0.012;
      if (p.opacity > 0) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
        ctx.restore();
      }
    });

    if (alive) {
      animationFrame = requestAnimationFrame(updateConfetti);
    } else {
      cancelAnimationFrame(animationFrame);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.display = 'none';
    }
  }
  updateConfetti();
}

// Router & View Switcher (My Day, Focus Room with Homework Hub, Build Yourself, Rewards, Timetable, Spin The Wheel)
function switchView(viewName) {
  const views = ['schedule', 'timer', 'build', 'rewards', 'timetable', 'wheel'];
  let scrollToHomeworks = false;
  if (viewName === 'assignments') {
    viewName = 'timer';
    scrollToHomeworks = true;
  }
  if (viewName === 'daily-timetable') {
    viewName = 'build';
  }
  if (viewName === 'myday') {
    viewName = 'schedule';
  }
  if (!views.includes(viewName)) viewName = 'schedule';

  views.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) {
      if (v === viewName) {
        el.style.display = 'block';
        el.classList.remove('hidden');
      } else {
        el.style.display = 'none';
        el.classList.add('hidden');
      }
    }
  });

  if (viewName === 'timetable') {
    renderTimetable();
    updateTimetableReminderUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (viewName === 'wheel') {
    renderWheelUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Highlight header tab buttons
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    const target = btn.dataset.view;
    if (target === viewName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Highlight mobile bottom nav
  document.querySelectorAll('.mobile-nav-item').forEach(btn => {
    const target = btn.dataset.view;
    if (target === viewName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  if (typeof history !== 'undefined' && history.pushState) {
    history.pushState(null, null, `#${viewName}`);
  }

  if (viewName === 'timer') {
    syncFocusTimerChecklist();
    renderAssignments();
    if (scrollToHomeworks) {
      setTimeout(() => {
        const hubEl = document.getElementById('focus-homework-hub-section');
        if (hubEl) hubEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } else if (viewName === 'build') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderBuildSection();
    renderBuildTodos();
    renderChallenges();
  } else if (viewName === 'rewards') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderStickers();
    renderRewardsStats();
    updateHardToGetSwagUI();
    renderFocusAnalytics(AppState.analytics.activeTab);
  } else if (viewName === 'schedule') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateGreeting();
    renderSchedule();
    renderMyDayPendingHomeworks();
    renderBagChecklist();
  }

  SoundSystem.playPop(480);
}

// Solo User Session & Authentication Helpers (100% Local - No login or database required)
function isUserLoggedIn() {
  return true;
}

function requireAuth(actionName = 'perform this action') {
  return true;
}

// Schedule Time Parsing for Chronological Sorting
function parseTimeToMinutes(timeStr) {
  if (!timeStr) return 9999;
  const match = timeStr.match(/(\d{1,2}):(\d{2})/);
  if (match) {
    let hrs = parseInt(match[1]);
    const mins = parseInt(match[2]);
    if (timeStr.toLowerCase().includes('pm') && hrs < 12) {
      hrs += 12;
    } else if (timeStr.toLowerCase().includes('am') && hrs === 12) {
      hrs = 0;
    }
    return hrs * 60 + mins;
  }
  if (timeStr.toLowerCase().includes('tomorrow')) return 2400;
  return 1800;
}

// Schedule Rendering & Actions with Toggle Bell & Coin System (+10 / -10)
function renderSchedule(filterCategory = 'all') {
  const timelineContainer = document.getElementById('timeline-container');
  if (!timelineContainer) return;

  const filtered = AppState.schedule
    .filter(item => {
      if (filterCategory === 'all') return true;
      return item.category === filterCategory;
    })
    .sort((a, b) => parseTimeToMinutes(a.timeRange) - parseTimeToMinutes(b.timeRange));

  timelineContainer.innerHTML = '';

  if (filtered.length === 0) {
    timelineContainer.innerHTML = `
      <div class="neo-card bg-surface-container-low p-8 text-center my-4 flex flex-col items-center justify-center border border-dashed border-hairline-border">
        <div class="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-3 text-primary">
          <span class="material-symbols-outlined text-[32px]">calendar_today</span>
        </div>
        <h4 class="font-headline-md text-on-surface mb-1">No Schedule Events Yet</h4>
        <p class="font-body-md text-on-surface-variant max-w-md mb-5">Your schedule is a calm, clean slate! Add your lectures, study blocks, breaks, or chill downtime to build your gentle routine.</p>
        <button class="btn-pill btn-primary btn-md flex items-center gap-2" onclick="openAddEventModal()">
          <span class="material-symbols-outlined text-[18px]">add_circle</span>
          <span>Add Your First Event</span>
        </button>
      </div>
    `;
    return;
  }

  filtered.forEach(item => {
    let nodeBg = 'bg-surface-container-high text-on-surface-variant';
    let cardBg = 'bg-surface-container-lowest';
    let badgeClass = 'pill-badge-gray';

    if (item.category === 'class') {
      nodeBg = 'bg-tertiary text-on-tertiary';
      badgeClass = 'pill-badge-blue';
    } else if (item.category === 'focus') {
      nodeBg = 'bg-primary text-on-primary';
      cardBg = 'bg-surface-container-lowest border-l-4 border-l-primary';
      badgeClass = 'pill-badge-coral';
    } else if (item.category === 'downtime') {
      nodeBg = 'bg-surface-container-highest text-on-surface';
      cardBg = 'bg-surface-container-low';
      badgeClass = 'pill-badge-gray';
    }

    const isRemindersOn = item.remindersEnabled !== false;
    const dateFormatted = item.date ? `${item.date} • ` : '';

    const itemEl = document.createElement('div');
    itemEl.className = 'timeline-item';
    itemEl.innerHTML = `
      <div class="timeline-node ${nodeBg} shadow-sm">
        <span class="material-symbols-outlined text-[18px]">${item.icon || 'calendar_today'}</span>
      </div>
      <div class="neo-card ${cardBg} flex-1 p-space-md sm:p-space-lg transition-transform hover:translate-x-1">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="pill-badge ${badgeClass}">
            ${dateFormatted}${item.timeRange} • ${(item.category || 'event').toUpperCase()}
          </span>
          <div class="flex items-center gap-2">
            <!-- Event Reminder Toggle Bell Button -->
            <button class="reminder-bell-btn ${isRemindersOn ? 'active' : 'muted'}" onclick="toggleEventReminder('${item.id}')" title="${isRemindersOn ? 'Reminders Active (8pm everyday, 10am/3pm/8pm day before, 2h/1h/5m day of)' : 'Reminders Muted'}">
              <span class="material-symbols-outlined text-[16px]">${isRemindersOn ? 'notifications_active' : 'notifications_off'}</span>
            </button>
            <span class="font-label-sm text-on-surface-variant flex items-center gap-1">
              <span class="material-symbols-outlined text-[14px]">location_on</span>
              ${item.location || 'Campus'}
            </span>
          </div>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 class="font-headline-md text-on-surface ${item.completed ? 'line-through opacity-70' : ''}">${escapeHtml(item.title)}</h4>
            <p class="font-body-md text-on-surface-variant mt-1">${escapeHtml(item.description || '')}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button class="btn-pill ${item.completed ? 'btn-soft' : 'btn-outline'} btn-sm flex items-center gap-1" onclick="toggleScheduleItem('${item.id}')" title="Mark complete (+10 coins)">
              <span class="material-symbols-outlined text-[16px]">${item.completed ? 'check_circle' : 'radio_button_unchecked'}</span>
              <span>${item.completed ? 'Completed (+10🪙)' : 'Check Off (+10🪙)'}</span>
            </button>
            <button class="btn-pill btn-soft btn-sm text-red-600 hover:bg-red-50 flex items-center gap-1" onclick="deleteScheduleItem('${item.id}')" title="Delete event from schedule">
              <span class="material-symbols-outlined text-[16px]">delete</span>
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    `;
    timelineContainer.appendChild(itemEl);
  });
}

function deleteScheduleItem(id) {
  const idx = AppState.schedule.findIndex(i => i.id === id);
  if (idx !== -1) {
    const deleted = AppState.schedule.splice(idx, 1)[0];
    if (!AppState.deletedEventIds) AppState.deletedEventIds = [];
    if (!AppState.deletedEventIds.includes(id)) AppState.deletedEventIds.push(id);
    persistState();
    renderSchedule();
    SoundSystem.playPop(300);
    showToast(`Deleted "${deleted.title}" from your rhythm.`, 'delete');
  }
}

function toggleScheduleItem(id) {
  const item = AppState.schedule.find(i => i.id === id);
  if (item) {
    item.completed = !item.completed;
    if (item.completed) {
      addCoins(10, 'Event checked off');
      SoundSystem.playSuccessChime();
      showToast(`Great job! Marked "${item.title}" complete. +10 Coins!`, 'check_circle');
    } else {
      deductCoins(10, 'Event uncompleted');
      SoundSystem.playPop();
      showToast(`Unchecked "${item.title}". (-10 Coins)`, 'undo');
    }
    persistState();
    renderSchedule();
  }
}

// Clean up push study tomorrow
function pushStudyTomorrow() {
  // Gracefully replaced per user specifications
}

function getHomeworkDueStatus(asg) {
  const now = Date.now();
  let ts = asg.dueTimestamp;
  if (!ts) {
    ts = now + 24 * 3600 * 1000;
  }
  const dueDate = new Date(ts);
  const dueFormatted = dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + 
    ' • ' + dueDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  const diffMs = ts - now;

  if (asg.status === 'completed') {
    return {
      dueFormatted: dueFormatted,
      timeLeftText: 'Completed ✨',
      isMissed: false,
      isCompleted: true,
      badgeClass: 'pill-badge-gray font-bold'
    };
  }

  if (diffMs <= 0) {
    return {
      dueFormatted: dueFormatted,
      timeLeftText: 'Missed it!',
      isMissed: true,
      isCompleted: false,
      badgeClass: 'pill-badge-coral font-bold text-red-600 bg-red-100 border border-red-300'
    };
  }

  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  let timeLeft = '';
  let badgeClass = 'pill-badge-yellow';

  if (diffDays > 0) {
    const remHours = diffHours % 24;
    timeLeft = `${diffDays}d ${remHours > 0 ? remHours + 'h ' : ''}left`;
    badgeClass = 'pill-badge-blue font-bold';
  } else if (diffHours > 0) {
    const remMins = diffMins % 60;
    timeLeft = `${diffHours}h ${remMins > 0 ? remMins + 'm ' : ''}left`;
    badgeClass = diffHours <= 3 ? 'pill-badge-coral font-bold animate-pulse' : 'pill-badge-yellow font-bold';
  } else {
    timeLeft = `${Math.max(diffMins, 1)}m left`;
    badgeClass = 'pill-badge-coral font-bold animate-pulse';
  }

  return {
    dueFormatted: dueFormatted,
    timeLeftText: timeLeft,
    isMissed: false,
    isCompleted: false,
    badgeClass: badgeClass
  };
}

function renderMyDayPendingHomeworks() {
  const container = document.getElementById('myday-pending-homeworks-list');
  const badge = document.getElementById('myday-hw-pending-badge');
  if (!container) return;

  // Filter only pending homeworks (not completed) & sort by due date ascending
  const pending = AppState.assignments
    .filter(a => a.status !== 'completed')
    .sort((a, b) => (a.dueTimestamp || 0) - (b.dueTimestamp || 0));

  if (badge) {
    badge.textContent = `${pending.length} Pending`;
  }

  if (pending.length === 0) {
    container.innerHTML = `
      <li class="p-3 text-center rounded-xl bg-surface-container-low text-xs text-on-surface-variant border border-dashed border-hairline-border">
        🎉 All caught up! Zero pending homeworks.
      </li>
    `;
    return;
  }

  container.innerHTML = pending.map(asg => {
    const status = getHomeworkDueStatus(asg);
    const duration = asg.durationMinutes || 25;
    return `
      <li class="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all cursor-pointer border border-hairline-border flex flex-col gap-1.5" onclick="selectHomeworkAndGoToHub('${asg.id}')" title="Click to view details in Homework Hub">
        <div class="flex items-center justify-between gap-1">
          <span class="font-headline-sm text-xs font-bold text-on-surface line-clamp-1 flex-1 uppercase">${asg.title}</span>
          <span class="pill-badge ${status.badgeClass} text-[10px] shrink-0">
            ${status.isMissed ? '⚠️ Missed it!' : status.timeLeftText}
          </span>
        </div>
        <div class="flex items-center justify-between text-[11px] text-on-surface-variant font-label-sm">
          <span class="flex items-center gap-1">
            <span class="material-symbols-outlined text-[13px] text-tertiary">schedule</span>
            <span>${status.dueFormatted}</span>
          </span>
          <span class="text-secondary font-semibold">⏱️ ${duration}m</span>
        </div>
      </li>
    `;
  }).join('');
}

function renderMyDayUpcomingEvent() {
  const container = document.getElementById('myday-upcoming-event-content');
  const badge = document.getElementById('myday-upcoming-event-badge');
  if (!container) return;

  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];

  // 1. Look for uncompleted events from AppState.schedule (matching today or earliest upcoming)
  const upcomingEvents = (AppState.schedule || [])
    .filter(ev => !ev.completed && (!ev.date || ev.date >= todayStr))
    .sort((a, b) => {
      if (a.date !== b.date) return (a.date || '').localeCompare(b.date || '');
      return (a.timeRange || '').localeCompare(b.timeRange || '');
    });

  if (upcomingEvents.length > 0) {
    const nextEv = upcomingEvents[0];
    const isToday = nextEv.date === todayStr;
    if (badge) {
      badge.textContent = isToday ? 'Today' : (nextEv.date || 'Upcoming');
    }

    const categoryIcon = nextEv.category === 'class' ? 'school' : nextEv.category === 'focus' ? 'bolt' : 'local_cafe';
    const categoryColor = nextEv.category === 'class' ? 'text-primary' : nextEv.category === 'focus' ? 'text-amber-500' : 'text-emerald-500';

    container.innerHTML = `
      <div class="p-3 rounded-xl bg-surface-container-low border border-hairline-border flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[20px] ${categoryColor}">${categoryIcon}</span>
            <span class="font-headline-sm text-sm font-bold text-on-surface line-clamp-1">${nextEv.title}</span>
          </div>
          <span class="pill-badge pill-badge-blue text-[10px] shrink-0 uppercase">${nextEv.category || 'Event'}</span>
        </div>
        <div class="flex items-center justify-between text-xs text-on-surface-variant font-label-sm">
          <span class="flex items-center gap-1 font-semibold text-on-surface">
            <span class="material-symbols-outlined text-[14px] text-tertiary">schedule</span>
            <span>${nextEv.timeRange}</span>
          </span>
          <span class="flex items-center gap-1">
            <span class="material-symbols-outlined text-[14px]">location_on</span>
            <span>${nextEv.location || 'Campus'}</span>
          </span>
        </div>
        ${nextEv.description ? `<p class="text-[11px] text-on-surface-variant line-clamp-1 italic">${nextEv.description}</p>` : ''}
      </div>
    `;
    return;
  }

  // 2. Check today's timetable classes as a fallback
  const currentDayIndex = (now.getDay() + 6) % 7; // Monday = 0
  const timetableCells = AppState.timetable?.cells || {};
  const todayClasses = [];
  for (let p = 0; p < (AppState.timetable?.periodsCount || 0); p++) {
    const cellKey = `${currentDayIndex}-${p}`;
    const cell = timetableCells[cellKey];
    if (cell && cell.title) {
      const periodTime = AppState.timetable?.periods?.[p]?.time || 'Today';
      todayClasses.push({ title: cell.title, room: cell.room, time: periodTime, code: cell.code });
    }
  }

  if (todayClasses.length > 0) {
    const nextClass = todayClasses[0];
    if (badge) badge.textContent = 'Today (Class)';
    container.innerHTML = `
      <div class="p-3 rounded-xl bg-surface-container-low border border-hairline-border flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[20px] text-primary">school</span>
            <span class="font-headline-sm text-sm font-bold text-on-surface line-clamp-1">${nextClass.title}</span>
          </div>
          <span class="pill-badge pill-badge-blue text-[10px] shrink-0 uppercase">${nextClass.code || 'CLASS'}</span>
        </div>
        <div class="flex items-center justify-between text-xs text-on-surface-variant font-label-sm">
          <span class="flex items-center gap-1 font-semibold text-on-surface">
            <span class="material-symbols-outlined text-[14px] text-tertiary">schedule</span>
            <span>${nextClass.time}</span>
          </span>
          <span class="flex items-center gap-1">
            <span class="material-symbols-outlined text-[14px]">location_on</span>
            <span>${nextClass.room || 'Room'}</span>
          </span>
        </div>
      </div>
    `;
    return;
  }

  // 3. No events or classes found
  if (badge) badge.textContent = 'None Today';
  container.innerHTML = `
    <div class="p-3 text-center rounded-xl bg-surface-container-low text-xs text-on-surface-variant border border-dashed border-hairline-border flex flex-col items-center gap-2">
      <span>✨ No upcoming events scheduled for today.</span>
      <button class="btn-pill btn-outline btn-sm text-xs font-bold" onclick="openAddEventModal()" type="button">
        + Add Event
      </button>
    </div>
  `;
}

function selectHomeworkAndGoToHub(assignmentId) {
  selectHomework(assignmentId);
  switchView('timer');
  setTimeout(() => {
    const hub = document.getElementById('focus-homework-hub-section');
    if (hub) hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function selectHomework(assignmentId) {
  AppState.selectedAssignmentId = assignmentId;
  persistState();
  renderAssignments();
  SoundSystem.playPop();
}

function renderAssignments(filterStatus = 'all') {
  const container = document.getElementById('all-homeworks-right-list');
  const largeView = document.getElementById('selected-homework-large-view');
  if (!largeView || !container) return;

  // Always arrange homeworks by due timestamp (earliest due first)
  AppState.assignments.sort((a, b) => (a.dueTimestamp || 0) - (b.dueTimestamp || 0));

  let selectedAsg = AppState.assignments.find(a => a.id === AppState.selectedAssignmentId);
  if (!selectedAsg && AppState.assignments.length > 0) {
    selectedAsg = AppState.assignments[0];
    AppState.selectedAssignmentId = selectedAsg.id;
  }

  // 1. Render Left Side: Large Selected Homework View (in Focus Room)
  if (!selectedAsg) {
    largeView.innerHTML = `
      <div class="text-center py-12 flex flex-col items-center">
        <span class="material-symbols-outlined text-[48px] text-secondary opacity-50 mb-2">menu_book</span>
        <h3 class="font-headline-md text-on-surface">No Homework Added Yet</h3>
        <p class="font-body-md text-on-surface-variant max-w-sm mt-1 mb-4">Click below to add your first homework with custom steps and focus duration.</p>
        <button class="btn-pill btn-primary" onclick="openAddHomeworkModal()">+ Add New Homework</button>
      </div>
    `;
  } else {
    const totalSteps = selectedAsg.steps ? selectedAsg.steps.length : 0;
    const completedSteps = selectedAsg.steps ? selectedAsg.steps.filter(s => s.done).length : 0;
    const percentDone = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
    const duration = selectedAsg.durationMinutes || 25;
    const dueInfo = getHomeworkDueStatus(selectedAsg);
    const isRemindersOn = selectedAsg.remindersEnabled !== false;

    largeView.innerHTML = `
      <!-- Header Badges -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
        <div class="flex flex-wrap items-center gap-2">
          <span class="pill-badge pill-badge-coral font-bold">Selected Task</span>
          ${selectedAsg.course ? `<span class="pill-badge pill-badge-blue font-bold">${escapeHtml(selectedAsg.course)}</span>` : ''}
          <span class="pill-badge pill-badge-yellow flex items-center gap-1 font-bold">
            <span class="material-symbols-outlined text-[14px]">timer</span>
            <span>⏱️ ${duration}m Focus Sprint</span>
          </span>
          <!-- Reminder Toggle Bell Button -->
          <button class="reminder-bell-btn ${isRemindersOn ? 'active' : 'muted'}" onclick="toggleHomeworkReminder('${selectedAsg.id}')" title="${isRemindersOn ? 'Homework Reminders Active (8pm daily, 10am/3pm/8pm day before, 2h/1h/5m day of)' : 'Homework Reminders Muted'}">
            <span class="material-symbols-outlined text-[15px]">${isRemindersOn ? 'notifications_active' : 'notifications_off'}</span>
          </button>
        </div>
        <!-- Due Date / Time & Time Left Display -->
        <div class="flex items-center gap-1 font-label-md font-bold ${dueInfo.isMissed ? 'text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-200' : 'text-primary'}">
          <span class="material-symbols-outlined text-[18px]">${dueInfo.isMissed ? 'warning' : 'schedule'}</span>
          <span>Due: ${dueInfo.dueFormatted} • <span class="${dueInfo.isMissed ? 'underline font-extrabold' : ''}">${dueInfo.timeLeftText}</span></span>
        </div>
      </div>

      <!-- Title & Subject Info -->
      <div>
        <h2 class="font-headline-lg text-on-surface leading-tight uppercase">${escapeHtml(selectedAsg.title)}</h2>
        <p class="font-body-md text-on-surface-variant mt-1">${escapeHtml(selectedAsg.description || (selectedAsg.course ? selectedAsg.course + ' study block.' : 'Focused academic task.'))}</p>
      </div>

      <!-- Progress Meter (if steps exist) -->
      ${totalSteps > 0 ? `
        <div class="neo-card-subtle p-space-md rounded-2xl">
          <div class="flex items-center justify-between font-label-md mb-2">
            <span class="text-on-surface font-bold">Goal Checklist Progress</span>
            <span class="text-primary font-bold">${completedSteps} of ${totalSteps} Steps Complete (${percentDone}%)</span>
          </div>
          <div class="chunky-bar">
            <div class="chunky-bar-fill" style="width: ${percentDone}%;"></div>
          </div>
        </div>
      ` : ''}

      <!-- Steps To-Do List (Interactive Checklist) -->
      <div class="space-y-space-sm">
        <div class="flex items-center justify-between">
          <span class="font-label-sm text-on-surface-variant uppercase tracking-wider font-bold">
            ${totalSteps > 0 ? `Steps to Achieve Goal (${completedSteps}/${totalSteps}):` : 'Goal Steps (Optional):'}
          </span>
          <span class="text-xs text-secondary">Click step to mark done</span>
        </div>

        <div class="space-y-2 mt-2" id="selected-hw-steps-container">
          ${totalSteps > 0 ? selectedAsg.steps.map((step, idx) => `
            <div class="hw-step-row ${step.done ? 'is-done' : ''} cursor-pointer" onclick="toggleAssignmentStep('${selectedAsg.id}', '${step.id}')">
              <input type="checkbox" class="hw-step-checkbox" ${step.done ? 'checked' : ''} onclick="event.stopPropagation(); toggleAssignmentStep('${selectedAsg.id}', '${step.id}')">
              <span class="font-body-md flex-1 ${step.done ? 'line-through text-on-surface-variant' : 'text-on-surface font-semibold'}">
                ${escapeHtml(step.text)}
              </span>
              <span class="pill-badge ${step.done ? 'pill-badge-gray' : 'pill-badge-coral'} text-xs">
                ${step.done ? 'Done! ✨' : `Step ${idx + 1}`}
              </span>
            </div>
          `).join('') : `
            <div class="p-4 rounded-xl bg-surface-container-low text-center border border-dashed border-hairline-border">
              <span class="material-symbols-outlined text-secondary text-[24px]">task_alt</span>
              <p class="font-body-sm text-on-surface-variant mt-1">No steps specified for this homework — ready for pure deep focus in this room!</p>
            </div>
          `}
        </div>

        <!-- Quick Inline Add Step Form -->
        <div class="flex items-center gap-2 pt-1">
          <input type="text" id="inline-step-input" class="form-input py-1.5 px-3 text-sm flex-1" placeholder="+ Add a step to achieve this goal..." onkeydown="if(event.key==='Enter'){event.preventDefault(); addInlineStepToSelected();}"/>
          <button class="btn-pill btn-soft btn-sm text-xs font-bold" type="button" onclick="addInlineStepToSelected()">+ Add Step</button>
        </div>
      </div>

      <!-- Prominent Action Buttons (Starts timer right inside Focus Room!) -->
      <div class="pt-space-sm flex flex-col sm:flex-row items-center gap-space-sm flex-wrap">
        <button class="btn-pill btn-primary btn-lg flex-1 min-w-[200px] w-full flex items-center justify-center gap-2 text-base font-bold shadow-md hover:scale-[1.01] transition-transform" onclick="triggerStartHomeworkFocus('${selectedAsg.id}')" type="button">
          <span class="material-symbols-outlined text-[24px]">play_circle</span>
          <span>Start ${duration}m Focus Sprint</span>
        </button>
        <button class="btn-pill ${selectedAsg.status === 'completed' ? 'btn-soft' : 'btn-outline text-emerald-700 hover:bg-emerald-50'} w-full sm:w-auto flex items-center justify-center gap-1 font-bold" onclick="toggleAssignmentCompleted('${selectedAsg.id}')" type="button">
          <span class="material-symbols-outlined text-[18px]">${selectedAsg.status === 'completed' ? 'restart_alt' : 'check_circle'}</span>
          <span>${selectedAsg.status === 'completed' ? 'Mark In Progress (-50🪙)' : 'Mark Complete (+50🪙)'}</span>
        </button>
        <button class="btn-pill btn-soft w-full sm:w-auto flex items-center justify-center gap-1" onclick="postponeAssignment('${selectedAsg.id}')" type="button">
          <span class="material-symbols-outlined text-[18px]">bedtime</span>
          <span>Postpone (+24h)</span>
        </button>
        <button class="btn-pill btn-outline text-red-600 hover:bg-red-50 w-full sm:w-auto flex items-center justify-center gap-1" onclick="deleteAssignment('${selectedAsg.id}')" type="button" title="Delete this homework">
          <span class="material-symbols-outlined text-[18px]">delete</span>
          <span>Delete</span>
        </button>
      </div>
    `;
  }

  // 2. Render Right Side: All Homeworks List (arranged by due date)
  container.innerHTML = '';
  const filteredList = AppState.assignments.filter(asg => {
    if (filterStatus === 'all') return true;
    return asg.status === filterStatus;
  });

  if (filteredList.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center neo-card text-on-surface-variant">
        <p class="font-body-sm font-bold">No homeworks in this status filter.</p>
      </div>
    `;
  } else {
    filteredList.forEach(asg => {
      const isSelected = asg.id === AppState.selectedAssignmentId;
      const totalSteps = asg.steps ? asg.steps.length : 0;
      const doneSteps = asg.steps ? asg.steps.filter(s => s.done).length : 0;
      const duration = asg.durationMinutes || 25;
      const dueInfo = getHomeworkDueStatus(asg);
      const isRemindersOn = asg.remindersEnabled !== false;

      const card = document.createElement('div');
      card.className = `hw-card flex flex-col gap-2.5 ${isSelected ? 'is-selected' : ''}`;
      card.onclick = () => selectHomework(asg.id);

      card.innerHTML = `
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-1.5 flex-wrap">
            ${asg.course ? `<span class="pill-badge pill-badge-blue text-[11px] font-bold">${escapeHtml(asg.course)}</span>` : ''}
            <span class="pill-badge pill-badge-yellow text-[11px] font-bold">⏱️ ${duration}m</span>
            ${isSelected ? `<span class="pill-badge pill-badge-coral text-[11px] font-bold">Viewing</span>` : ''}
          </div>
          <div class="flex items-center gap-1">
            <button class="reminder-bell-btn ${isRemindersOn ? 'active' : 'muted'}" onclick="event.stopPropagation(); toggleHomeworkReminder('${asg.id}')" title="${isRemindersOn ? 'Reminders On' : 'Reminders Muted'}">
              <span class="material-symbols-outlined text-[14px]">${isRemindersOn ? 'notifications_active' : 'notifications_off'}</span>
            </button>
            <span class="pill-badge ${dueInfo.badgeClass} text-[11px]">
              ${dueInfo.isMissed ? '⚠️ Missed it!' : dueInfo.timeLeftText}
            </span>
          </div>
        </div>

        <div>
          <h3 class="font-headline-sm text-on-surface font-bold leading-snug">${escapeHtml(asg.title)}</h3>
          <div class="flex items-center gap-1 text-xs text-secondary mt-1">
            <span class="material-symbols-outlined text-[13px]">schedule</span>
            <span>Due: ${dueInfo.dueFormatted}</span>
          </div>
          ${asg.description ? `<p class="font-body-sm text-on-surface-variant line-clamp-1 mt-1">${escapeHtml(asg.description)}</p>` : ''}
        </div>

        <div class="flex items-center justify-between pt-1 border-t border-hairline-border">
          <div class="flex items-center gap-1 text-xs text-on-surface-variant font-bold">
            <span class="material-symbols-outlined text-[15px] ${doneSteps > 0 && doneSteps === totalSteps ? 'text-primary' : 'text-secondary'}">checklist</span>
            <span>${totalSteps > 0 ? `${doneSteps}/${totalSteps} Steps Done` : (asg.status === 'completed' ? 'Completed (+50🪙)' : 'Ready')}</span>
          </div>

          <div class="flex items-center gap-1">
            <button class="btn-pill ${isSelected ? 'btn-primary' : 'btn-soft'} btn-sm text-xs flex items-center gap-1" onclick="event.stopPropagation(); triggerStartHomeworkFocus('${asg.id}')" type="button">
              <span class="material-symbols-outlined text-[15px]">play_arrow</span>
              <span>Focus (${duration}m)</span>
            </button>
            <button class="p-1 rounded-full text-secondary hover:text-red-600 hover:bg-red-50 transition-colors" onclick="event.stopPropagation(); deleteAssignment('${asg.id}')" type="button" title="Delete homework">
              <span class="material-symbols-outlined text-[16px]">delete</span>
            </button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // Update tabs counters
  const todoCount = AppState.assignments.filter(a => a.status === 'todo').length;
  const workingCount = AppState.assignments.filter(a => a.status === 'working').length;
  const doneCount = AppState.assignments.filter(a => a.status === 'completed').length;
  
  const todoTab = document.getElementById('tab-count-todo');
  const workingTab = document.getElementById('tab-count-working');
  const completedTab = document.getElementById('tab-count-completed');
  const allBadge = document.getElementById('all-hw-count-badge');

  if (todoTab) todoTab.textContent = todoCount;
  if (workingTab) workingTab.textContent = workingCount;
  if (completedTab) completedTab.textContent = doneCount;
  if (allBadge) allBadge.textContent = AppState.assignments.length;
}

function addInlineStepToSelected() {
  const input = document.getElementById('inline-step-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  const asg = AppState.assignments.find(a => a.id === AppState.selectedAssignmentId);
  if (!asg) return;
  if (!asg.steps) asg.steps = [];

  asg.steps.push({
    id: 's-' + Date.now(),
    text: text,
    done: false
  });

  input.value = '';
  persistState();
  renderAssignments();
  renderMyDayPendingHomeworks();
  syncFocusTimerChecklist();
  SoundSystem.playPop();
  showToast(`Added step to "${asg.title}"!`, 'task_alt');
}

function toggleAssignmentStep(assignmentId, stepId) {
  if (!requireAuth('update homework steps')) return;
  const asg = AppState.assignments.find(a => a.id === assignmentId);
  if (!asg || !asg.steps) return;
  const step = asg.steps.find(s => s.id === stepId);
  if (!step) return;

  step.done = !step.done;
  if (step.done) {
    SoundSystem.playSuccessChime();
    showToast('Step completed!', 'task_alt');
    if (asg.steps.every(s => s.done) && asg.status !== 'completed') {
      toggleAssignmentCompleted(asg.id);
    }
  } else {
    if (asg.status === 'completed') {
      // Unchecking a step of a completed homework cleanly reverts completion & deducts awarded coins
      const rewardToDeduct = Number(asg.coinsAwarded) > 0 ? Number(asg.coinsAwarded) : 50;
      asg.status = 'todo';
      asg.coinsAwarded = 0;
      deductCoins(rewardToDeduct, 'Homework step unchecked');
      if (AppState.weeklyTracking?.weeklyHomeworksCompleted > 0) {
        AppState.weeklyTracking.weeklyHomeworksCompleted--;
      }
      showToast(`"${asg.title}" marked incomplete (-${rewardToDeduct} Coins)`, 'undo');
    }
    SoundSystem.playPop();
  }
  persistState();
  renderAssignments();
  renderMyDayPendingHomeworks();
  syncFocusTimerChecklist();
}

// Guaranteed 50 Coins for Completing Homework (+50 when checked, exact deduction when unchecked)
function toggleAssignmentCompleted(assignmentId) {
  if (!requireAuth('complete homework')) return;
  const asg = AppState.assignments.find(a => a.id === assignmentId);
  if (!asg) return;

  if (asg.status === 'completed') {
    const rewardToDeduct = Number(asg.coinsAwarded) > 0 ? Number(asg.coinsAwarded) : 50;
    asg.status = 'todo';
    asg.coinsAwarded = 0;
    if (asg.steps) asg.steps.forEach(s => s.done = false);
    deductCoins(rewardToDeduct, 'Homework uncompleted');
    if (AppState.weeklyTracking?.weeklyHomeworksCompleted > 0) {
      AppState.weeklyTracking.weeklyHomeworksCompleted--;
    }
    const todayStr = getTodayDateString();
    if (AppState.weeklyTracking?.dailyTasksCompleted?.[todayStr] > 0) {
      AppState.weeklyTracking.dailyTasksCompleted[todayStr]--;
    }
    SoundSystem.playPop();
    showToast(`Marked "${asg.title}" as to-do (-${rewardToDeduct} Coins)`, 'undo');
  } else {
    const reward = Number(asg.rewardCoins) > 0 ? Number(asg.rewardCoins) : 50;
    asg.status = 'completed';
    asg.coinsAwarded = reward;
    if (asg.steps) asg.steps.forEach(s => s.done = true);
    addCoins(reward, 'Homework completed');
    if (!AppState.weeklyTracking) AppState.weeklyTracking = {};
    AppState.weeklyTracking.weeklyHomeworksCompleted = (AppState.weeklyTracking.weeklyHomeworksCompleted || 0) + 1;
    const todayStr = getTodayDateString();
    if (!AppState.weeklyTracking.dailyTasksCompleted) AppState.weeklyTracking.dailyTasksCompleted = {};
    AppState.weeklyTracking.dailyTasksCompleted[todayStr] = (AppState.weeklyTracking.dailyTasksCompleted[todayStr] || 0) + 1;
    triggerConfetti();
    SoundSystem.playSuccessChime();
    showToast(`🎉 "${asg.title}" completed! Guaranteed +${reward} Coins earned!`, 'check_circle');
  }
  persistState();
  renderAssignments();
  renderMyDayPendingHomeworks();
  updateMyDayWorkloadBadge();
  syncFocusTimerChecklist();
  updateHardToGetSwagUI();
}

function deleteAssignment(assignmentId) {
  const idx = AppState.assignments.findIndex(a => a.id === assignmentId);
  if (idx !== -1) {
    const deleted = AppState.assignments.splice(idx, 1)[0];
    if (AppState.selectedAssignmentId === assignmentId) {
      AppState.selectedAssignmentId = AppState.assignments.length > 0 ? AppState.assignments[0].id : null;
    }
    if (!AppState.deletedAssignmentIds) AppState.deletedAssignmentIds = [];
    if (!AppState.deletedAssignmentIds.includes(assignmentId)) AppState.deletedAssignmentIds.push(assignmentId);
    persistState();
    renderAssignments();
    renderMyDayPendingHomeworks();
    SoundSystem.playPop(300);
    showToast(`Deleted "${deleted.title}"`, 'delete');
  }
}

function postponeAssignment(id) {
  const asg = AppState.assignments.find(a => a.id === id);
  if (asg) {
    asg.dueTimestamp = Date.now() + 24 * 3600 * 1000;
    asg.dueText = 'Postponed +24h';
    persistState();
    renderAssignments();
    renderMyDayPendingHomeworks();
    SoundSystem.playGentleBell();
    showToast(`Gracefully postponed "${asg.title}" by 24h. No academic stress!`, 'night_shelter');
  }
}

// ==========================================================================
// Add Homework Modal Dynamic Helpers
// ==========================================================================

function openAddHomeworkModal() {
  if (!requireAuth('add homework tasks')) return;
  const modal = document.getElementById('add-homework-modal');
  if (modal) modal.classList.add('open');
  SoundSystem.playPop();
}

function closeAddHomeworkModal() {
  const modal = document.getElementById('add-homework-modal');
  if (modal) modal.classList.remove('open');
}

function addModalStepField() {
  const container = document.getElementById('modal-steps-container');
  if (!container) return;
  const nextNum = container.children.length + 1;
  const row = document.createElement('div');
  row.className = 'modal-step-input-row flex items-center gap-2 mb-2';
  row.innerHTML = `
    <span class="text-xs font-bold text-on-surface-variant w-5 text-center">${nextNum}.</span>
    <input type="text" class="form-input flex-1 py-1.5 text-sm modal-step-item" placeholder="Step ${nextNum}: Type goal action item (Optional)">
    <button type="button" class="modal-step-remove-btn text-secondary hover:text-red-500 p-1" onclick="removeModalStepField(this)" title="Remove step">
      <span class="material-symbols-outlined text-[16px]">close</span>
    </button>
  `;
  container.appendChild(row);
  SoundSystem.playPop(520);
}

function removeModalStepField(btn) {
  const row = btn.closest('.modal-step-input-row');
  if (row) {
    row.remove();
    const container = document.getElementById('modal-steps-container');
    if (container) {
      Array.from(container.children).forEach((child, idx) => {
        const label = child.querySelector('span');
        if (label) label.textContent = `${idx + 1}.`;
      });
    }
  }
}

function selectModalDuration(minutes) {
  const hiddenInput = document.getElementById('new-hw-selected-duration');
  const customInput = document.getElementById('new-hw-custom-minutes');
  if (hiddenInput) hiddenInput.value = minutes;
  if (customInput) customInput.value = '';

  document.querySelectorAll('#hw-timer-preset-group .timer-pill-btn').forEach(btn => {
    if (parseInt(btn.dataset.minutes) === minutes) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  SoundSystem.playPop();
}

function handleCustomModalDuration(val) {
  const mins = parseInt(val);
  const hiddenInput = document.getElementById('new-hw-selected-duration');
  if (!isNaN(mins) && mins > 0) {
    if (hiddenInput) hiddenInput.value = mins;
    document.querySelectorAll('#hw-timer-preset-group .timer-pill-btn').forEach(btn => {
      btn.classList.remove('active');
    });
  }
}

function setQuickDueDateTime(hoursAhead) {
  const d = new Date(Date.now() + hoursAhead * 3600 * 1000);
  const pad = n => String(n).padStart(2, '0');
  const formatted = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const input = document.getElementById('new-hw-due-datetime');
  if (input) input.value = formatted;
  SoundSystem.playPop();
}

function handleAddHomeworkSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const titleInput = document.getElementById('new-hw-title');
  const courseInput = document.getElementById('new-hw-course');
  const dueDateTimeInput = document.getElementById('new-hw-due-datetime');
  const durationInput = document.getElementById('new-hw-selected-duration');

  const title = titleInput ? titleInput.value.trim() : '';
  const course = courseInput ? courseInput.value.trim() : '';
  const dueDateTimeVal = dueDateTimeInput ? dueDateTimeInput.value : '';
  const durationMinutes = durationInput ? (parseInt(durationInput.value) || 25) : 25;

  if (!title) return;

  let dueTimestamp = Date.now() + 24 * 3600 * 1000;
  if (dueDateTimeVal) {
    const parsed = new Date(dueDateTimeVal).getTime();
    if (!isNaN(parsed)) {
      dueTimestamp = parsed;
    }
  }

  // Collect steps (optional)
  const stepsList = [];
  document.querySelectorAll('.modal-step-item').forEach((input, idx) => {
    const val = input.value.trim();
    if (val) {
      stepsList.push({
        id: 's-' + Date.now() + '-' + (idx + 1),
        text: val,
        done: false
      });
    }
  });

  const newAssignment = {
    id: 'asg-' + Date.now(),
    title: title.toUpperCase(),
    course: course || '',
    courseShort: course ? course.split(' ')[0] : 'ACADEMIC',
    description: course ? `${course} focus assignment.` : 'Focused academic study session.',
    dueTimestamp: dueTimestamp,
    dueText: 'Due ' + new Date(dueTimestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    status: 'todo',
    effort: durationMinutes >= 60 ? 'high' : durationMinutes >= 35 ? 'medium' : 'low',
    durationMinutes: durationMinutes,
    estimatedTime: `${durationMinutes} min`,
    steps: stepsList
  };

  AppState.assignments.push(newAssignment);
  AppState.selectedAssignmentId = newAssignment.id;
  persistState();
  renderAssignments();
  renderMyDayPendingHomeworks();
  closeAddHomeworkModal();
  const form = document.getElementById('add-hw-form') || document.getElementById('newHomeworkForm');
  if (form) form.reset();

  SoundSystem.playSuccessChime();
  showToast(`Added "${title}" with due date and ${durationMinutes}m focus timer!`, 'task_alt');
}

function triggerStartHomeworkFocus(assignmentId) {
  if (!requireAuth('start focus blocks')) return;
  const asg = AppState.assignments.find(a => a.id === assignmentId);
  if (!asg) return;

  if (AppState.timer.isRunning) {
    const currentRunningAsg = AppState.assignments.find(a => a.id === AppState.timer.activeAssignmentId);
    const mins = Math.floor(AppState.timer.secondsRemaining / 60);
    const secs = AppState.timer.secondsRemaining % 60;
    const timeFormatted = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

    const runningNameEl = document.getElementById('conflict-running-name');
    const timeLeftEl = document.getElementById('conflict-time-left');
    const newNameEl = document.getElementById('conflict-new-name');
    const newDurationEl = document.getElementById('conflict-new-duration');

    if (runningNameEl) runningNameEl.textContent = currentRunningAsg ? currentRunningAsg.title : 'Active Session';
    if (timeLeftEl) timeLeftEl.textContent = timeFormatted;
    if (newNameEl) newNameEl.textContent = asg.title;
    if (newDurationEl) newDurationEl.textContent = `${asg.durationMinutes || 25} minutes`;

    AppState.pendingFocusAssignmentId = assignmentId;

    const modal = document.getElementById('timer-conflict-modal');
    if (modal) modal.classList.add('open');
    SoundSystem.playPop(340);
    return;
  }

  applyHomeworkToFocusTimer(assignmentId);
}

function confirmCancelOlderTimer() {
  clearInterval(AppState.timer.intervalId);
  AppState.timer.isRunning = false;
  closeTimerConflictModal();

  if (AppState.pendingFocusAssignmentId) {
    applyHomeworkToFocusTimer(AppState.pendingFocusAssignmentId);
    showToast('Ready to focus on new task in Focus Room!', 'timer');
  }
}

function keepCurrentRunningTimer() {
  closeTimerConflictModal();
  switchView('timer');
  showToast('Resuming active focus session in Focus Room.', 'timer');
}

function closeTimerConflictModal() {
  const modal = document.getElementById('timer-conflict-modal');
  if (modal) modal.classList.remove('open');
  AppState.pendingFocusAssignmentId = null;
}

// Place homework hub in focus room: pressing timer stays right in Focus Room!
function applyHomeworkToFocusTimer(assignmentId) {
  const asg = AppState.assignments.find(a => a.id === assignmentId);
  if (!asg) return;

  AppState.timer.activeAssignmentId = assignmentId;
  const duration = asg.durationMinutes || 25;

  setTimerDuration(duration);
  AppState.timer.sessionSecondsElapsed = 0;
  AppState.timer.notifiedMilestones = { '25': false, '50': false, '90': false, '100': false };

  switchView('timer');
  syncFocusTimerChecklist();
  renderAssignments();
  
  // Smoothly scroll to top of Focus Room so timer is front and center
  const timerTop = document.getElementById('view-timer');
  if (timerTop) timerTop.scrollIntoView({ behavior: 'smooth', block: 'start' });

  showToast(`Focus Room ready: ${duration}m sprint for ${asg.title}!`, 'timer');
}

function syncFocusTimerChecklist() {
  const badgeEl = document.getElementById('timer-sprint-badge');
  const checklistEl = document.getElementById('sprint-checklist-container');
  const counterEl = document.getElementById('timer-task-counter');
  
  const currentAsg = AppState.assignments.find(a => a.id === AppState.timer.activeAssignmentId) || AppState.assignments[0];
  if (!currentAsg || !checklistEl) {
    if (badgeEl) badgeEl.textContent = 'Free Study Session';
    if (counterEl) counterEl.textContent = 'Free Flow';
    if (checklistEl) {
      checklistEl.innerHTML = `
        <div class="p-3 bg-surface-container-low rounded-xl text-center border border-dashed border-hairline-border">
          <p class="font-body-sm text-on-surface-variant">Free focus mode active. Add homework tasks in Homework Hub anytime!</p>
        </div>
      `;
    }
    return;
  }

  if (badgeEl) {
    badgeEl.textContent = `Focus Target: ${currentAsg.title}`;
  }

  const steps = currentAsg.steps || [];
  const doneCount = steps.filter(s => s.done).length;
  if (counterEl) {
    counterEl.textContent = `${doneCount} of ${steps.length} Done`;
  }

  if (steps.length === 0) {
    checklistEl.innerHTML = `
      <div class="p-3 bg-surface-container-low rounded-xl text-center border border-dashed border-hairline-border">
        <p class="font-body-sm text-on-surface-variant">No sub-steps required for this task. Focus freely!</p>
      </div>
    `;
    return;
  }

  checklistEl.innerHTML = steps.map((step, idx) => `
    <label class="group flex items-center gap-space-md p-space-md rounded-xl cursor-pointer transition-colors ${
      step.done ? 'bg-surface-container-low text-on-surface-variant' : 'bg-surface-container-lowest hover:bg-surface-container-low shadow-sm'
    }">
      <input type="checkbox" class="w-6 h-6 rounded-lg accent-primary cursor-pointer" ${step.done ? 'checked' : ''} onchange="toggleAssignmentStep('${currentAsg.id}', '${step.id}')">
      <span class="font-body-lg flex-1 select-none ${step.done ? 'line-through text-on-surface-variant' : 'text-on-surface font-semibold'}">
        ${step.text}
      </span>
      <span class="material-symbols-outlined ${step.done ? 'text-primary' : 'text-secondary opacity-40'} text-[20px]">
        ${step.done ? 'check_circle' : 'radio_button_unchecked'}
      </span>
    </label>
  `).join('');
}

// Focus Inspiration Text & Final Stretch Super Encouragement Banks
function getRandomFocusInspiration() {
  return getMotivationalLine('any');
}

const FinalStretchQuotes = [
  "⚡ ALMOST DONE! Stand unshaken—you're in the final stretch! — Arthur Morgan",
  "🔥 90% CONQUERED! Maximum effort right through the finish line! — Deadpool",
  "🌟 SO CLOSE TO VICTORY! I can do this all day! — Captain America",
  "🚀 FINAL STRETCH POWER! Boredom is the real enemy, chuck—finish strong! — Jinx",
  "🎬 It's just a leap of faith—bring this block home! — Miles Morales"
];

function setTimerDuration(minutes) {
  clearInterval(AppState.timer.intervalId);
  AppState.timer.isRunning = false;
  AppState.timer.durationMinutes = minutes;
  AppState.timer.totalSeconds = minutes * 60;
  AppState.timer.secondsRemaining = minutes * 60;
  updateTimerDisplay();
  
  // Set fresh inspirational quote above timer from the 500-quote bank
  const inspirationEl = document.getElementById('timer-inspiration-text');
  const inspirationBox = document.getElementById('timer-inspiration-container');
  if (inspirationEl) {
    inspirationEl.textContent = `"${getRandomFocusInspiration()}"`;
  }
  if (inspirationBox) {
    inspirationBox.className = 'inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-low border border-hairline-border text-center shadow-xs transition-all duration-300';
  }

  // Highlight active preset duration button pill
  const presetMins = [15, 25, 45, 60];
  document.querySelectorAll('.duration-pill').forEach(btn => {
    const minVal = parseInt(btn.dataset.min);
    if (minVal && minVal === minutes) {
      btn.className = 'duration-pill px-space-md py-space-xs rounded-full font-label-sm bg-primary text-on-primary font-bold shadow-sm';
    } else if (btn.id !== 'timer-custom-btn') {
      btn.className = 'duration-pill px-space-md py-space-xs rounded-full font-label-sm bg-surface-container-lowest hover:bg-surface-container text-on-surface border border-hairline-border transition-all';
    }
  });

  // Handle custom button label and highlight
  const customBtn = document.getElementById('timer-custom-btn');
  const customLabel = document.getElementById('timer-custom-btn-label');
  if (customBtn && customLabel) {
    if (!presetMins.includes(minutes)) {
      customBtn.className = 'duration-pill px-space-md py-space-xs rounded-full font-label-sm bg-primary text-on-primary font-bold shadow-sm flex items-center gap-1';
      customLabel.textContent = `Custom (${minutes}m)`;
    } else {
      customBtn.className = 'duration-pill px-space-md py-space-xs rounded-full font-label-sm bg-surface-container-lowest hover:bg-surface-container text-on-surface border border-hairline-border flex items-center gap-1';
      customLabel.textContent = 'Custom';
    }
  }

  const pauseBtn = document.getElementById('timer-pause-btn');
  if (pauseBtn) {
    pauseBtn.innerHTML = `<span class="material-symbols-outlined text-[20px]">play_arrow</span><span>Start Studying</span>`;
    pauseBtn.classList.remove('btn-charcoal');
    pauseBtn.classList.add('btn-primary');
  }

  SoundSystem.playPop();
}

function toggleTimer() {
  if (!requireAuth('start focus sessions')) return;
  const pauseBtn = document.getElementById('timer-pause-btn');
  const speechText = document.getElementById('mascot-speech-text');

  // Ensure Web Audio unlocks cleanly inside user click gesture
  if (SoundSystem.init) SoundSystem.init();

  if (AppState.timer.isRunning) {
    // Pause
    clearInterval(AppState.timer.intervalId);
    AppState.timer.isRunning = false;
    pauseAmbientWithTimer();
    if (pauseBtn) {
      pauseBtn.innerHTML = `<span class="material-symbols-outlined text-[20px]">play_arrow</span><span>Resume Studying</span>`;
      pauseBtn.classList.remove('btn-primary');
      pauseBtn.classList.add('btn-charcoal');
    }
    if (speechText) {
      speechText.textContent = MascotDialogues.paused[Math.floor(Math.random() * MascotDialogues.paused.length)];
    }
    updateTimerDisplay();
    SoundSystem.playPop(380);
  } else {
    // Start / Resume
    if (!AppState.timer.notifiedMilestones) {
      AppState.timer.notifiedMilestones = { '25': false, '50': false, '90': false, '100': false };
    }
    AppState.timer.isRunning = true;
    AppState.timer.intervalId = setInterval(timerTick, 1000);
    resumeAmbientWithTimer();
    if (pauseBtn) {
      pauseBtn.innerHTML = `<span class="material-symbols-outlined text-[20px]">pause</span><span>Pause (Catch Breath)</span>`;
      pauseBtn.classList.remove('btn-charcoal');
      pauseBtn.classList.add('btn-primary');
    }
    updateTimerDisplay();
    if (speechText) {
      speechText.textContent = `"${getMotivationalLine('companion')}"`;
    }
    SoundSystem.playPop(580);
  }
}

// Focus Timer Tick: Progress Notifications at 25%, 50%, 90%, 100%
// Coins awarded: durationMinutes x 10 coins (e.g. 25m = 250 coins) -> spend in Sticker Coin Shop!
function timerTick() {
  if (AppState.timer.secondsRemaining > 0) {
    AppState.timer.secondsRemaining--;
    AppState.timer.sessionSecondsElapsed++;

    // Track per-day live study seconds locally for Sunday Weekly Analytics
    const todayStr = getTodayDateString();
    if (!AppState.weeklyTracking) AppState.weeklyTracking = {};
    if (!AppState.weeklyTracking.dailyStudySeconds) AppState.weeklyTracking.dailyStudySeconds = {};
    AppState.weeklyTracking.dailyStudySeconds[todayStr] = (AppState.weeklyTracking.dailyStudySeconds[todayStr] || 0) + 1;

    // Refresh inspiration quote every 5 minutes of active focus
    if (AppState.timer.sessionSecondsElapsed > 0 && AppState.timer.sessionSecondsElapsed % 300 === 0) {
      const inspirationEl = document.getElementById('timer-inspiration-text');
      if (inspirationEl) inspirationEl.textContent = `"${getRandomFocusInspiration()}"`;
    }
    
    // Log focus time live to analytics
    logFocusTimeToAnalytics(1);
    updateTimerDisplay();

    const totalSecs = AppState.timer.totalSeconds || 1500;
    const elapsedSecs = totalSecs - AppState.timer.secondsRemaining;
    const percentDone = Math.round((elapsedSecs / totalSecs) * 100);

    if (!AppState.timer.notifiedMilestones) {
      AppState.timer.notifiedMilestones = { '25': false, '50': false, '90': false, '100': false };
    }

    const currentAsg = AppState.assignments.find(a => a.id === AppState.timer.activeAssignmentId);
    const hwTitle = currentAsg ? currentAsg.title : 'Study Session';

    // 25% Notification
    if (percentDone >= 25 && !AppState.timer.notifiedMilestones['25']) {
      AppState.timer.notifiedMilestones['25'] = true;
      ReminderEngine.sendNotification(
        '🎯 25% Focus Milestone Reached!',
        `Great start on "${hwTitle}"! First quarter finished with calm focus.`,
        'homework'
      );
    }

    // 50% Notification
    if (percentDone >= 50 && !AppState.timer.notifiedMilestones['50']) {
      AppState.timer.notifiedMilestones['50'] = true;
      const speechText = document.getElementById('mascot-speech-text');
      if (speechText) speechText.textContent = `"Halfway there! ${getMotivationalLine('any')}"`;
      ReminderEngine.sendNotification(
        '⚡ Halfway There (50%)!',
        `Outstanding focus! You are 50% through "${hwTitle}".`,
        'homework'
      );
    }

    // 90% Notification
    if (percentDone >= 90 && !AppState.timer.notifiedMilestones['90']) {
      AppState.timer.notifiedMilestones['90'] = true;
      const inspirationEl = document.getElementById('timer-inspiration-text');
      if (inspirationEl) {
        inspirationEl.textContent = '🔥 Final stretch! Almost across the finish line!';
      }
      ReminderEngine.sendNotification(
        '🔥 90% Completed - Final Stretch!',
        `Almost there! Just the last few moments to conquer "${hwTitle}"!`,
        'homework'
      );
    }

    // Super encouraging comments near the end of timer
    const isFinalStretch = AppState.timer.secondsRemaining <= Math.ceil(totalSecs * 0.10);
    const inspirationBox = document.getElementById('timer-inspiration-container');
    const speechText = document.getElementById('mascot-speech-text');

    if (isFinalStretch) {
      const quoteIdx = Math.floor(AppState.timer.secondsRemaining / 4) % FinalStretchQuotes.length;
      const superComment = FinalStretchQuotes[quoteIdx];
      if (speechText && AppState.timer.secondsRemaining % 4 === 0) {
        speechText.textContent = superComment;
      }
      if (inspirationBox) {
        inspirationBox.className = 'inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-400 text-amber-900 font-bold text-center shadow-md scale-105 transition-all duration-300 animate-pulse';
      }
    }

  } else {
    // 100% Completed Focus Block!
    clearInterval(AppState.timer.intervalId);
    AppState.timer.isRunning = false;
    pauseAmbientWithTimer();

    if (!AppState.timer.notifiedMilestones) {
      AppState.timer.notifiedMilestones = { '25': false, '50': false, '90': false, '100': false };
    }
    AppState.timer.notifiedMilestones['100'] = true;

    // Coins Awarded: minute x 10 (e.g., 25min = 25x10 = 250 coins)
    const durationMinutes = AppState.timer.durationMinutes || Math.round(AppState.timer.totalSeconds / 60) || 25;
    const earnedCoins = durationMinutes * 10;
    addCoins(earnedCoins, `${durationMinutes}m Focus Timer Complete`);

    AppState.analytics.totalSessionsCompleted++;

    if (!AppState.weeklyTracking) AppState.weeklyTracking = {};
    AppState.weeklyTracking.weeklySessionsCompleted = (AppState.weeklyTracking.weeklySessionsCompleted || 0) + 1;

    const todayStr = getTodayDateString();
    if (!AppState.weeklyTracking.dailyFocusSessions) AppState.weeklyTracking.dailyFocusSessions = {};
    AppState.weeklyTracking.dailyFocusSessions[todayStr] = (AppState.weeklyTracking.dailyFocusSessions[todayStr] || 0) + 1;

    persistState();
    SoundSystem.playFanfare();
    triggerConfetti();

    const currentAsg = AppState.assignments.find(a => a.id === AppState.timer.activeAssignmentId);
    const hwTitle = currentAsg ? currentAsg.title : 'Study Goal';
    const speechEl = document.getElementById('mascot-speech-text');
    if (speechEl) {
      speechEl.textContent = `VICTORY! You conquered the full ${durationMinutes}m focus block for "${hwTitle}"! +${earnedCoins} Coins earned for the Sticker Shop!`;
    }
    showToast(`🏆 100% Complete! +${earnedCoins} Study Coins earned! (${durationMinutes}m x 10)`, 'celebration');

    // 100% Desktop & In-App Notification
    ReminderEngine.sendNotification(
      `🏆 Focus Session 100% Complete!`,
      `Brilliant work! You completed your ${durationMinutes}m focus sprint for "${hwTitle}" and earned +${earnedCoins} coins!`,
      'homework'
    );

    const pauseBtn = document.getElementById('timer-pause-btn');
    if (pauseBtn) {
      pauseBtn.innerHTML = `<span class="material-symbols-outlined text-[20px]">play_arrow</span><span>Start Studying</span>`;
      pauseBtn.classList.remove('btn-charcoal');
      pauseBtn.classList.add('btn-primary');
    }

    updateHardToGetSwagUI();
  }
}

function updateTimerDisplay() {
  const countdownEl = document.getElementById('timer-countdown-text');
  const progressRing = document.getElementById('timer-progress-ring');

  const mins = Math.floor(AppState.timer.secondsRemaining / 60);
  const secs = AppState.timer.secondsRemaining % 60;
  const timeFormatted = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;

  if (countdownEl) {
    countdownEl.textContent = timeFormatted;
  }

  if (progressRing) {
    const maxOffset = 263.89; // Circumference for r=42
    const fraction = AppState.timer.secondsRemaining / AppState.timer.totalSeconds;
    const newOffset = maxOffset * (1 - fraction);
    progressRing.style.strokeDashoffset = newOffset;
  }

  // Synchronize Home Screen Focus Room Timer Card
  const mydayClock = document.getElementById('myday-focus-clock');
  if (mydayClock) {
    mydayClock.textContent = timeFormatted;
  }

  const mydayTaskName = document.getElementById('myday-focus-task-name');
  if (mydayTaskName) {
    const currentAsg = AppState.assignments.find(a => a.id === AppState.timer.activeAssignmentId);
    mydayTaskName.textContent = currentAsg ? currentAsg.title : `${AppState.timer.durationMinutes}m Focus Sprint`;
  }

  const mydayToggleBtn = document.getElementById('myday-timer-toggle-btn');
  if (mydayToggleBtn) {
    if (AppState.timer.isRunning) {
      mydayToggleBtn.innerHTML = `<span class="material-symbols-outlined text-[18px]">pause</span><span>Pause Studying</span>`;
      mydayToggleBtn.className = 'btn-pill btn-charcoal btn-md flex items-center justify-center gap-1.5 w-full font-bold shadow-sm';
    } else {
      const isPaused = AppState.timer.secondsRemaining < AppState.timer.totalSeconds;
      mydayToggleBtn.innerHTML = `<span class="material-symbols-outlined text-[18px]">play_arrow</span><span>${isPaused ? 'Resume Studying' : 'Start Studying'}</span>`;
      mydayToggleBtn.className = 'btn-pill btn-primary btn-md flex items-center justify-center gap-1.5 w-full font-bold shadow-sm';
    }
  }

  const mydayBadge = document.getElementById('myday-timer-status-badge');
  if (mydayBadge) {
    if (AppState.timer.isRunning) {
      mydayBadge.className = 'pill-badge pill-badge-coral font-bold text-xs flex items-center gap-1 animate-pulse';
      mydayBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-red-500"></span> Focusing Now`;
    } else if (AppState.timer.secondsRemaining < AppState.timer.totalSeconds) {
      mydayBadge.className = 'pill-badge pill-badge-yellow font-bold text-xs flex items-center gap-1';
      mydayBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-500"></span> Paused`;
    } else {
      mydayBadge.className = 'pill-badge pill-badge-blue font-bold text-xs flex items-center gap-1';
      mydayBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-blue-500"></span> Ready`;
    }
  }
}

// Timer Reset with Confirmation Pop-Up
function resetTimer() {
  if (!requireAuth('use the focus timer')) return;
  // If timer hasn't started and is at full duration, reset directly
  if (AppState.timer.secondsRemaining === AppState.timer.totalSeconds && !AppState.timer.isRunning) {
    applyTimerResetDirect();
    return;
  }
  openTimerResetConfirmModal();
}

function openTimerResetConfirmModal() {
  const modal = document.getElementById('timer-reset-confirm-modal');
  if (modal) {
    modal.style.display = 'flex';
    SoundSystem.playPop();
  }
}

function closeTimerResetConfirmModal() {
  const modal = document.getElementById('timer-reset-confirm-modal');
  if (modal) modal.style.display = 'none';
}

function confirmTimerReset() {
  closeTimerResetConfirmModal();
  applyTimerResetDirect();
}

function applyTimerResetDirect() {
  clearInterval(AppState.timer.intervalId);
  AppState.timer.isRunning = false;
  pauseAmbientWithTimer();
  AppState.timer.secondsRemaining = AppState.timer.totalSeconds;
  AppState.timer.sessionSecondsElapsed = 0;
  AppState.timer.lastMilestoneAwarded = 0;
  updateTimerDisplay();

  const inspirationEl = document.getElementById('timer-inspiration-text');
  const inspirationBox = document.getElementById('timer-inspiration-container');
  if (inspirationEl) {
    inspirationEl.textContent = `"${getRandomFocusInspiration()}"`;
  }
  if (inspirationBox) {
    inspirationBox.className = 'inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-low border border-hairline-border text-center shadow-xs transition-all duration-300';
  }

  const pauseBtn = document.getElementById('timer-pause-btn');
  if (pauseBtn) {
    pauseBtn.innerHTML = `<span class="material-symbols-outlined text-[20px]">play_arrow</span><span>Start Studying</span>`;
    pauseBtn.classList.remove('btn-charcoal');
    pauseBtn.classList.add('btn-primary');
  }
  SoundSystem.playPop();
  showToast('Timer reset to starting duration.', 'restart_alt');
}

// Custom Focus Timer Duration Option Modal
function openCustomTimerModal() {
  const modal = document.getElementById('custom-timer-modal');
  const input = document.getElementById('custom-timer-minutes-input');
  if (modal) {
    if (input) {
      input.value = AppState.timer.durationMinutes || 30;
    }
    modal.style.display = 'flex';
    SoundSystem.playPop();
  }
}

function closeCustomTimerModal() {
  const modal = document.getElementById('custom-timer-modal');
  if (modal) modal.style.display = 'none';
}

function adjustCustomTimerMinutes(delta) {
  const input = document.getElementById('custom-timer-minutes-input');
  if (!input) return;
  let val = (parseInt(input.value) || 25) + delta;
  if (val < 1) val = 1;
  if (val > 180) val = 180;
  input.value = val;
  SoundSystem.playPop();
}

function setCustomTimerInput(mins) {
  const input = document.getElementById('custom-timer-minutes-input');
  if (input) {
    input.value = mins;
    SoundSystem.playPop();
  }
}

function applyCustomTimerMinutes() {
  const input = document.getElementById('custom-timer-minutes-input');
  const mins = parseInt(input?.value) || 25;
  if (mins < 1 || mins > 180) {
    showToast('Please enter a duration between 1 and 180 minutes.', 'warning');
    return;
  }

  setTimerDuration(mins);
  closeCustomTimerModal();
  showToast(`⏱️ Custom focus sprint set to ${mins} minutes!`, 'timer');
}

// ==========================================================================
// Digital Sticker Swags Awarding (15-Min Milestones & Victory Swags)
// ==========================================================================

function awardFocusSticker(rewardType = 'victory', milestoneMinutes = 15) {
  return awardRandomSticker('Focus Achievement');
}

function switchAnalyticsTab(tab) {
  AppState.analytics.activeTab = tab;
  document.querySelectorAll('.analytics-tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeBtn = document.getElementById(`tab-btn-${tab}`);
  if (activeBtn) activeBtn.classList.add('active');
  renderFocusAnalytics(tab);
  SoundSystem.playPop();
}

function formatSecondsToPretty(totalSecs) {
  const hrs = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  if (hrs > 0) {
    return `${hrs}h ${mins}m`;
  }
  return `${mins}m`;
}

function logFocusTimeToAnalytics(seconds) {
  AppState.analytics.totalSecondsLogged += seconds;

  // Credit active subject
  const currentAsg = AppState.assignments.find(a => a.id === AppState.timer.activeAssignmentId);
  const subjectName = currentAsg && currentAsg.course ? currentAsg.course : 'General Studies';
  
  let subjObj = AppState.analytics.subjects.find(s => subjectName.toLowerCase().includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(subjectName.toLowerCase()));
  if (!subjObj) {
    subjObj = AppState.analytics.subjects[0]; // fallback to CS
  }
  if (subjObj) {
    subjObj.seconds += seconds;
  }

  // Credit today
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const todayDay = days[new Date().getDay()];
  const dayEntry = AppState.analytics.dayWise.find(d => d.day === todayDay);
  if (dayEntry) {
    dayEntry.seconds += seconds;
  }

  // Periodic visual refresh if analytics is visible
  if (AppState.analytics.totalSecondsLogged % 10 === 0) {
    renderFocusAnalytics(AppState.analytics.activeTab);
  }

  // Periodic state persistence every 30 seconds of active study
  if (AppState.analytics.totalSecondsLogged % 30 === 0) {
    persistState();
  }
}

function renderFocusAnalytics(tab = 'fully') {
  const container = document.getElementById('analytics-content-container');
  if (!container) return;

  const totalSecs = AppState.analytics.totalSecondsLogged;
  const formattedTotal = formatSecondsToPretty(totalSecs);

  if (tab === 'fully') {
    // 1. Fully (Total Study Time & Key Metrics)
    container.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-lg">
        <div class="analytics-stat-card border-l-4 border-l-primary">
          <span class="font-label-sm uppercase tracking-wider text-on-surface-variant font-bold">Total Study Invested</span>
          <div class="analytics-stat-value text-primary">${formattedTotal}</div>
          <span class="font-body-sm text-secondary">Logged across all subjects</span>
        </div>

        <div class="analytics-stat-card border-l-4 border-l-tertiary">
          <span class="font-label-sm uppercase tracking-wider text-on-surface-variant font-bold">Focus Blocks Finished</span>
          <div class="analytics-stat-value text-tertiary">${AppState.analytics.totalSessionsCompleted} Blocks</div>
          <span class="font-body-sm text-secondary">100% completion rate</span>
        </div>

        <div class="analytics-stat-card border-l-4 border-l-amber-500">
          <span class="font-label-sm uppercase tracking-wider text-on-surface-variant font-bold">Milestone Swags</span>
          <div class="analytics-stat-value text-amber-600">${AppState.analytics.totalMilestoneSwagsEarned} Earned</div>
          <span class="font-body-sm text-secondary">Awarded on every 15 min focus</span>
        </div>

        <div class="analytics-stat-card border-l-4 border-l-blue-600">
          <span class="font-label-sm uppercase tracking-wider text-on-surface-variant font-bold">Current Habit Streak</span>
          <div class="analytics-stat-value text-blue-600">${AppState.user.streakDays} Days 🔥</div>
          <span class="font-body-sm text-secondary">Gentle study consistency</span>
        </div>
      </div>

      <div class="p-4 rounded-2xl bg-surface-container-low border border-hairline-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm">
            <span class="material-symbols-outlined text-[22px]">verified</span>
          </div>
          <div>
            <h4 class="font-label-lg text-on-surface font-bold">Sanity & Focus Quotient: 96% (Optimal Rhythm)</h4>
            <p class="font-body-sm text-on-surface-variant">Zero burnout detected. You take healthy mindful breathers between sprints.</p>
          </div>
        </div>
        <button class="btn-pill btn-charcoal btn-sm text-xs font-bold shrink-0" onclick="switchAnalyticsTab('subject')">
          View Subject Distribution →
        </button>
      </div>
    `;

  } else if (tab === 'subject') {
    // 2. Each Subject Breakdown
    const subjects = AppState.analytics.subjects;
    container.innerHTML = `
      <div class="flex flex-col gap-3">
        <div class="flex items-center justify-between pb-1">
          <span class="font-label-sm uppercase tracking-wider text-on-surface-variant font-bold">Subject Time Allocations</span>
          <span class="font-label-sm text-secondary">Percentage of total ${formattedTotal} study time</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${subjects.map(sub => {
            const pct = totalSecs > 0 ? Math.round((sub.seconds / totalSecs) * 100) : 0;
            const subPretty = formatSecondsToPretty(sub.seconds);
            return `
              <div class="analytics-subject-row">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="w-3.5 h-3.5 rounded-full shadow-sm" style="background-color: ${sub.color};"></span>
                    <span class="font-headline-sm text-on-surface font-bold text-base">${sub.name}</span>
                  </div>
                  <span class="font-label-lg font-bold text-on-surface">${subPretty} <span class="text-secondary text-xs">(${pct}%)</span></span>
                </div>
                <div class="analytics-bar-bg">
                  <div class="analytics-bar-fill" style="width: ${pct}%; background-color: ${sub.color};"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

  } else if (tab === 'day') {
    // 3. Day-Wise Breakdown (Mon-Sun Bar Chart)
    const days = AppState.analytics.dayWise;
    const currentDayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()];
    const maxDaySecs = Math.max(...days.map(d => d.seconds), 14400);

    container.innerHTML = `
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-headline-sm text-on-surface font-bold">7-Day Study Cadence</h4>
            <p class="font-body-sm text-on-surface-variant">Daily hours spent focused across the current academic week.</p>
          </div>
          <span class="pill-badge pill-badge-coral font-bold text-xs">Today: ${currentDayName}</span>
        </div>

        <div class="chart-bars-wrapper">
          ${days.map(d => {
            const heightPct = Math.round((d.seconds / maxDaySecs) * 100);
            const isToday = d.day === currentDayName;
            const hoursVal = (d.seconds / 3600).toFixed(1) + 'h';
            return `
              <div class="chart-bar-col">
                <span class="chart-bar-val">${hoursVal}</span>
                <div class="chart-bar-pillar ${isToday ? 'is-today' : 'is-primary'}" style="height: ${Math.max(heightPct, 12)}%;" title="${d.label}: ${formatSecondsToPretty(d.seconds)}"></div>
                <span class="chart-bar-label ${isToday ? 'text-primary font-bold' : ''}">${d.day}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div class="flex items-center justify-between text-xs text-on-surface-variant pt-1 font-bold">
          <span>Daily Target: ~2.5 hrs/day</span>
          <span>Weekly Total: ${(days.reduce((acc, d) => acc + d.seconds, 0) / 3600).toFixed(1)} hrs logged</span>
        </div>
      </div>
    `;

  } else if (tab === 'weekly') {
    // 4. Weekly Check-Ins Archive & Comparison (Captured every Sunday on Going to Sleep)
    const savedReports = Array.isArray(AppState.weeklyReports) ? AppState.weeklyReports : [];
    const liveCurrentWeek = buildWeeklyReportSnapshot(getTodayDateString());
    const allWeeks = [liveCurrentWeek].concat(savedReports.filter(r => r.id !== liveCurrentWeek.id));

    const selectedId = AppState.selectedWeeklyReportId && allWeeks.some(w => w.id === AppState.selectedWeeklyReportId)
      ? AppState.selectedWeeklyReportId
      : (savedReports[0]?.id || liveCurrentWeek.id);
    const activeWeek = allWeeks.find(w => w.id === selectedId) || liveCurrentWeek;
    const isLivePreview = !savedReports.some(r => r.id === activeWeek.id);

    const chartWeeks = allWeeks.slice(0, 6).reverse();
    const maxStudyHrs = Math.max(...chartWeeks.map(w => (w.totalStudySeconds || 0) / 3600), 10);

    // Comparison against previous saved week if available
    const activeIdx = allWeeks.findIndex(w => w.id === activeWeek.id);
    const prevWeek = activeIdx >= 0 && activeIdx + 1 < allWeeks.length ? allWeeks[activeIdx + 1] : null;
    let compareBanner = '';
    if (prevWeek) {
      const sleepDelta = (activeWeek.avgSleepMinutes || 0) - (prevWeek.avgSleepMinutes || 0);
      const studyDeltaHrs = (((activeWeek.totalStudySeconds || 0) - (prevWeek.totalStudySeconds || 0)) / 3600).toFixed(1);
      const habitDelta = (activeWeek.habitCompletionRate || 0) - (prevWeek.habitCompletionRate || 0);
      compareBanner = `
        <div class="p-3 rounded-xl bg-surface-container-low border border-hairline-border flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-bold text-on-surface">📈 vs Previous Week (${escapeHtml(prevWeek.label)}):</span>
          <div class="flex flex-wrap items-center gap-3 font-extrabold">
            <span class="${sleepDelta >= 0 ? 'text-emerald-700' : 'text-amber-700'}">😴 ${sleepDelta >= 0 ? '+' : ''}${formatDurationMinutes(Math.abs(sleepDelta))} ${sleepDelta < 0 ? 'less' : 'more'} sleep/night</span>
            <span class="${Number(studyDeltaHrs) >= 0 ? 'text-emerald-700' : 'text-amber-700'}">⏱️ ${Number(studyDeltaHrs) >= 0 ? '+' : ''}${studyDeltaHrs}h study</span>
            <span class="${habitDelta >= 0 ? 'text-emerald-700' : 'text-amber-700'}">✅ ${habitDelta >= 0 ? '+' : ''}${habitDelta}% habits</span>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="flex flex-col gap-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 class="font-headline-sm text-on-surface font-bold">Sunday Weekly Check-Ins &amp; Comparisons</h4>
            <p class="font-body-sm text-on-surface-variant">Saved automatically every Sunday when you press <strong>Going to Sleep</strong> in Build Yourself.</p>
          </div>
          <span class="pill-badge pill-badge-blue font-bold text-xs">${savedReports.length} Saved Sunday Reports</span>
        </div>

        <!-- Week Selector Pills -->
        <div class="flex flex-wrap items-center gap-2">
          ${allWeeks.slice(0, 8).map(w => {
            const isSaved = savedReports.some(r => r.id === w.id);
            const active = w.id === activeWeek.id;
            return `
              <button type="button" onclick="selectAnalyticsWeeklyReport('${w.id}')" class="px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${active ? 'bg-primary text-white border-primary shadow-sm' : 'bg-surface-container-lowest text-on-surface border-hairline-border hover:bg-surface-container'}">
                ${isSaved ? '📊' : '⚡'} ${escapeHtml(w.label)}${!isSaved ? ' (Live)' : ''}
              </button>
            `;
          }).join('')}
        </div>

        ${compareBanner}

        <!-- Selected Week Full Replay Card -->
        <div class="p-4 rounded-2xl bg-surface-container-lowest border border-hairline-border space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-primary">${isLivePreview ? '⚡ Live Current Week So Far' : '📊 Saved Sunday Report'}</span>
              <h5 class="font-headline-sm font-extrabold text-on-surface">${escapeHtml(activeWeek.label)}</h5>
            </div>
            <span class="pill-badge pill-badge-yellow text-xs font-bold">${activeWeek.habitCompletionRate}% Habit Consistency</span>
          </div>
          ${renderWeeklyReportHTML(activeWeek)}
        </div>

        <!-- Multi-Week Study & Habit Comparison Bars -->
        <div class="p-4 rounded-2xl bg-surface-container-low border border-hairline-border">
          <div class="flex items-center justify-between mb-3">
            <span class="font-headline-sm text-sm font-bold text-on-surface">Week-by-Week Trend (Study Hours &amp; Habit %)</span>
            <span class="text-[11px] text-secondary font-semibold">Click any week pill above to inspect</span>
          </div>
          <div class="chart-bars-wrapper">
            ${chartWeeks.map(w => {
              const hrs = Number(((w.totalStudySeconds || 0) / 3600).toFixed(1));
              const heightPct = Math.round((hrs / maxStudyHrs) * 100);
              const isSelected = w.id === activeWeek.id;
              const shortLbl = w.weekStart ? w.weekStart.slice(5) : w.label;
              return `
                <div class="chart-bar-col cursor-pointer" onclick="selectAnalyticsWeeklyReport('${w.id}')" title="${escapeHtml(w.label)}: ${hrs}h study • ${w.habitCompletionRate}% habits • ${w.avgSleepMinutes ? formatDurationMinutes(w.avgSleepMinutes) : 'no sleep'} avg">
                  <span class="chart-bar-val">${hrs}h / ${w.habitCompletionRate}%</span>
                  <div class="chart-bar-pillar ${isSelected ? 'is-today' : 'is-primary'}" style="height: ${Math.max(heightPct, 12)}%;"></div>
                  <span class="chart-bar-label ${isSelected ? 'text-primary font-bold' : ''}">${escapeHtml(shortLbl)}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

  } else if (tab === 'monthly') {
    // 5. Real Monthly History (Aggregated from dailyStudySeconds & Sunday reports)
    const monthTotals = {};
    const dailyMap = AppState.weeklyTracking?.dailyStudySeconds || {};
    Object.entries(dailyMap).forEach(([dateStr, secs]) => {
      if (!dateStr || dateStr.length < 7) return;
      const ym = dateStr.slice(0, 7);
      monthTotals[ym] = (monthTotals[ym] || 0) + (Number(secs) || 0);
    });

    const curYM = getTodayDateString().slice(0, 7);
    if (!monthTotals[curYM]) monthTotals[curYM] = 0;

    const monthEntries = Object.keys(monthTotals).sort().reverse().slice(0, 6).map(ym => {
      const [y, m] = ym.split('-').map(Number);
      const dt = new Date(y, (m || 1) - 1, 1);
      const label = dt.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
      const hours = Number((monthTotals[ym] / 3600).toFixed(1));
      return { ym, label, hours };
    });
    const targetMonthHrs = 75;

    container.innerHTML = `
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div>
            <h4 class="font-headline-sm text-on-surface font-bold">Monthly Study Arc</h4>
            <p class="font-body-sm text-on-surface-variant">Real accumulated focus hours per calendar month (Target: 75 hrs/month).</p>
          </div>
          <span class="pill-badge pill-badge-blue font-bold text-xs">${monthEntries.length} Active Month(s)</span>
        </div>

        <div class="flex flex-col gap-3">
          ${monthEntries.map(m => {
            const pct = Math.min(Math.round((m.hours / targetMonthHrs) * 100), 100);
            return `
              <div class="p-3.5 rounded-2xl bg-surface-container-lowest border border-hairline-border flex flex-col gap-2">
                <div class="flex items-center justify-between font-label-md">
                  <span class="font-bold text-on-surface text-base">${escapeHtml(m.label)}</span>
                  <span class="text-primary font-bold">${m.hours} hrs <span class="text-secondary font-normal">/ 75 hrs goal (${pct}%)</span></span>
                </div>
                <div class="analytics-bar-bg">
                  <div class="analytics-bar-fill bg-primary" style="width: ${pct}%;"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }
}

function selectAnalyticsWeeklyReport(reportId) {
  AppState.selectedWeeklyReportId = reportId;
  renderFocusAnalytics('weekly');
  SoundSystem.playPop();
}

function claimEarlyCoins() {
  const claimBtn = document.getElementById('claim-coins-btn');
  addCoins(50, 'Early study bonus');
  persistState();
  if (claimBtn) {
    claimBtn.innerHTML = `<span class="material-symbols-outlined text-[20px]">stars</span><span>+50 Coins Added!</span>`;
    claimBtn.classList.remove('btn-primary');
    claimBtn.classList.add('btn-soft');
  }
  SoundSystem.playSuccessChime();
  triggerConfetti();
  showToast('🪙 +50 Study Coins added! Spend them in the Sticker Coin Shop!', 'stars');
}

// Box Breathing Visual Modal
let breathingInterval = null;
function openBreathingModal() {
  const modal = document.getElementById('breathing-modal');
  if (!modal) return;
  modal.classList.add('open');

  const orb = document.getElementById('breathing-orb');
  const instruction = document.getElementById('breathing-instruction');

  function runCycle() {
    if (!orb || !instruction) return;
    // Inhale (4s)
    orb.className = 'breathing-orb inhale';
    instruction.textContent = 'Inhale slowly through your nose... (1, 2, 3, 4)';
    SoundSystem.playPop(300);

    setTimeout(() => {
      // Hold (4s)
      orb.className = 'breathing-orb hold';
      instruction.textContent = 'Hold your breath gently... (1, 2, 3, 4)';
      setTimeout(() => {
        // Exhale (4s)
        orb.className = 'breathing-orb exhale';
        instruction.textContent = 'Softly breathe out like a breeze... (1, 2, 3, 4)';
      }, 4000);
    }, 4000);
  }

  runCycle();
  breathingInterval = setInterval(runCycle, 12000);
}

function closeBreathingModal() {
  const modal = document.getElementById('breathing-modal');
  if (modal) modal.classList.remove('open');
  if (breathingInterval) clearInterval(breathingInterval);
}

// Ambient Soundscape Selector, Volume, Mute & Timer Sync Logic
let currentAmbientSound = 'off';

const AMBIENT_SOUND_LABELS = {
  rain: '🌧️ Gentle Rain',
  cafe: '☕ Cozy Cafe',
  fireplace: '🪵 Fireplace Hearth',
  lofi: '🎵 Calm Chimes',
  birds: '🐦 Forest Birds',
  off: 'Off (Silent Sanctuary)'
};

function getAmbientSettings() {
  if (!AppState.ambientSettings) {
    AppState.ambientSettings = { sound: currentAmbientSound || 'off', volume: 70, muted: false, syncWithTimer: true };
  }
  return AppState.ambientSettings;
}

function setupAmbientControls() {
  const prefs = getAmbientSettings();
  currentAmbientSound = prefs.sound || 'off';
  if (SoundSystem.setVolume) SoundSystem.setVolume((prefs.volume ?? 70) / 100);
  if (SoundSystem.setMuted) SoundSystem.setMuted(Boolean(prefs.muted));

  document.querySelectorAll('.soundscape-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const soundType = btn.dataset.sound;
      selectAmbientSound(soundType);
    });
  });

  updateAmbientUI();
}

function updateAmbientUI() {
  const prefs = getAmbientSettings();
  const soundType = prefs.sound || 'off';
  currentAmbientSound = soundType;

  const labelEl = document.getElementById('ambient-current-playing-text');
  const iconEl = document.getElementById('ambient-main-icon');
  const pickerBtn = document.getElementById('ambient-sound-picker-btn');
  const quickMuteBtn = document.getElementById('ambient-quick-mute-btn');
  const quickMuteIcon = document.getElementById('ambient-quick-mute-icon');
  const volSlider = document.getElementById('ambient-volume-slider');
  const volPctEl = document.getElementById('ambient-volume-pct');
  const modalMuteIcon = document.getElementById('ambient-modal-mute-icon');
  const modalMuteLabel = document.getElementById('ambient-modal-mute-label');
  const syncTimerCheck = document.getElementById('ambient-sync-timer-toggle');

  const volVal = prefs.volume !== undefined ? prefs.volume : 70;
  if (volSlider) volSlider.value = volVal;
  if (volPctEl) volPctEl.textContent = `${volVal}%`;
  if (syncTimerCheck) syncTimerCheck.checked = prefs.syncWithTimer !== false;

  if (modalMuteIcon) modalMuteIcon.textContent = prefs.muted ? 'volume_off' : 'volume_up';
  if (modalMuteLabel) modalMuteLabel.textContent = prefs.muted ? 'Unmute' : 'Mute';

  if (soundType === 'off') {
    if (labelEl) labelEl.textContent = 'Off (Silent Sanctuary)';
    if (iconEl) iconEl.textContent = 'headphones';
    if (pickerBtn) {
      pickerBtn.className = 'btn-pill btn-outline btn-sm flex items-center gap-1 font-bold';
      pickerBtn.innerHTML = `<span class="material-symbols-outlined text-[16px]">tune</span><span>Choose Sound</span>`;
    }
    if (quickMuteBtn) quickMuteBtn.classList.add('hidden');
  } else {
    const baseName = AMBIENT_SOUND_LABELS[soundType] || soundType;
    const isPlaying = SoundSystem.isAmbientPlaying ? SoundSystem.isAmbientPlaying() : false;
    let statusSuffix = '(Playing)';
    if (prefs.muted) statusSuffix = '(Muted)';
    else if (!isPlaying && prefs.syncWithTimer !== false && !AppState.timer?.isRunning) statusSuffix = '(Ready for Timer)';

    if (labelEl) labelEl.textContent = `${baseName} ${statusSuffix}`;
    if (iconEl) iconEl.textContent = prefs.muted ? 'volume_off' : (isPlaying ? 'volume_up' : 'headphones');
    if (pickerBtn) {
      pickerBtn.className = 'btn-pill btn-primary btn-sm flex items-center gap-1 font-bold shadow-sm';
      pickerBtn.innerHTML = `<span class="material-symbols-outlined text-[16px]">tune</span><span>Sound</span>`;
    }
    if (quickMuteBtn) {
      quickMuteBtn.classList.remove('hidden');
      quickMuteBtn.classList.add('inline-flex');
    }
    if (quickMuteIcon) quickMuteIcon.textContent = prefs.muted ? 'volume_off' : 'volume_up';
  }

  document.querySelectorAll('.ambient-opt-btn').forEach(btn => {
    const s = btn.dataset.sound;
    const checkEl = document.getElementById(`ambient-check-${s}`);
    if (s === soundType) {
      btn.classList.add('active');
      if (checkEl) checkEl.classList.remove('hidden');
    } else {
      btn.classList.remove('active');
      if (checkEl) checkEl.classList.add('hidden');
    }
  });
}

function openAmbientSoundModal() {
  const modal = document.getElementById('ambient-sound-modal');
  if (!modal) return;
  modal.style.display = 'flex';
  updateAmbientUI();
  SoundSystem.playPop();
}

function closeAmbientSoundModal() {
  const modal = document.getElementById('ambient-sound-modal');
  if (modal) modal.style.display = 'none';
}

async function selectAmbientSound(soundType, { fromTimer = false } = {}) {
  const prefs = getAmbientSettings();
  prefs.sound = soundType;
  currentAmbientSound = soundType;

  if (soundType === 'off') {
    SoundSystem.stopAmbient();
    updateAmbientUI();
    persistState();
    if (!fromTimer) showToast('🔇 Ambient soundscapes turned off.', 'volume_off');
  } else {
    if (SoundSystem.setVolume) SoundSystem.setVolume((prefs.volume ?? 70) / 100);
    if (SoundSystem.setMuted) SoundSystem.setMuted(Boolean(prefs.muted));
    await SoundSystem.startAmbient(soundType);
    updateAmbientUI();
    persistState();
    if (!fromTimer) {
      showToast(`🎧 Ambient active: ${AMBIENT_SOUND_LABELS[soundType] || soundType}`, 'volume_up');
    }
  }

  if (!fromTimer) closeAmbientSoundModal();
}

function resumeAmbientWithTimer() {
  const prefs = getAmbientSettings();
  if (prefs.sound && prefs.sound !== 'off') {
    if (SoundSystem.setVolume) SoundSystem.setVolume((prefs.volume ?? 70) / 100);
    if (SoundSystem.setMuted) SoundSystem.setMuted(Boolean(prefs.muted));
    SoundSystem.startAmbient(prefs.sound).then(() => updateAmbientUI());
  }
}

function pauseAmbientWithTimer() {
  const prefs = getAmbientSettings();
  if (prefs.syncWithTimer !== false) {
    SoundSystem.stopAmbient();
    updateAmbientUI();
  }
}

function setAmbientVolume(val) {
  const prefs = getAmbientSettings();
  const num = Math.max(0, Math.min(100, parseInt(val, 10) || 0));
  prefs.volume = num;
  if (num > 0 && prefs.muted) prefs.muted = false;
  if (SoundSystem.setVolume) SoundSystem.setVolume(num / 100);
  updateAmbientUI();
  persistState();
}

function toggleAmbientMute() {
  const prefs = getAmbientSettings();
  prefs.muted = !prefs.muted;
  if (SoundSystem.setMuted) SoundSystem.setMuted(prefs.muted);
  updateAmbientUI();
  persistState();
  showToast(prefs.muted ? '🔇 Ambient sound muted.' : '🔊 Ambient sound unmuted.', prefs.muted ? 'volume_off' : 'volume_up');
}

function toggleAmbientTimerSync(enabled) {
  const prefs = getAmbientSettings();
  prefs.syncWithTimer = !!enabled;
  updateAmbientUI();
  persistState();
}

// ==========================================================================
// Interactive Timetable Matrix Logic
// ==========================================================================
function renderTimetable() {
  const container = document.getElementById('timetable-render-container');
  if (!container) return;

  const { daysCount, periodsCount, days, periods, cells } = AppState.timetable;

  let html = `
    <div class="timetable-wrapper">
      <table class="timetable-table">
        <thead>
          <tr>
            <th class="timetable-header-day">Day</th>
  `;

  for (let p = 0; p < periodsCount; p++) {
    const period = periods[p] || { name: `Period ${p + 1}`, time: '09:00 - 10:00' };
    html += `
      <th class="timetable-period-th">
        <div class="period-title">${period.name}</div>
        <div class="period-time-badge" onclick="openEditPeriodTimeModal(${p})" title="Click to edit period timing">
          <span class="material-symbols-outlined text-[12px]">schedule</span>
          <span>${period.time}</span>
          <span class="material-symbols-outlined text-[12px] opacity-60">edit</span>
        </div>
      </th>
    `;
  }

  html += `
          </tr>
        </thead>
        <tbody>
  `;

  for (let d = 0; d < daysCount; d++) {
    const dayName = days[d] || `Day ${d + 1}`;
    html += `
      <tr>
        <td class="timetable-header-day">
          <div class="font-headline-md text-on-surface text-sm sm:text-base">${dayName.slice(0, 3).toUpperCase()}</div>
          <span class="font-body-sm text-secondary text-xs">${dayName}</span>
        </td>
    `;

    for (let p = 0; p < periodsCount; p++) {
      const cellKey = `${d}-${p}`;
      const cell = cells[cellKey];

      if (cell) {
        let tagBg = 'bg-primary-fixed text-primary border-primary/20';
        if (cell.color === 'blue') tagBg = 'bg-tertiary-fixed text-tertiary border-blue-200';
        if (cell.color === 'yellow') tagBg = 'bg-butter-yellow text-amber-900 border-yellow-300';
        if (cell.color === 'green') tagBg = 'bg-emerald-100 text-emerald-900 border-emerald-300';
        if (cell.color === 'purple') tagBg = 'bg-purple-100 text-purple-900 border-purple-300';
        if (cell.color === 'gray') tagBg = 'bg-surface-container text-secondary border-hairline-border';

        html += `
          <td class="timetable-cell" onclick="openEditCellModal(${d}, ${p})">
            <div class="cell-subject-card ${tagBg}">
              <div class="flex items-center justify-between">
                <span class="cell-code">${cell.code || 'CLASS'}</span>
                <span class="material-symbols-outlined text-[14px] opacity-60">edit</span>
              </div>
              <div class="cell-title font-bold">${cell.title}</div>
              <div class="cell-meta">
                <span class="material-symbols-outlined text-[13px]">location_on</span>
                <span>${cell.room || 'Campus'}</span>
                ${cell.instructor ? `• <span>${cell.instructor}</span>` : ''}
              </div>
            </div>
          </td>
        `;
      } else {
        html += `
          <td class="timetable-cell" onclick="openEditCellModal(${d}, ${p})">
            <button class="cell-empty-btn" type="button">
              <span class="material-symbols-outlined text-[16px] mr-1">add</span>
              <span>Add Subject</span>
            </button>
          </td>
        `;
      }
    }

    html += `</tr>`;
  }

  html += `
        </tbody>
      </table>
    </div>
  `;

  if (container) container.innerHTML = html;
  const pageContainer = document.getElementById('timetable-page-render-container');
  if (pageContainer) {
    pageContainer.innerHTML = html;
  }
  const modalContainer = document.getElementById('timetable-modal-render-container');
  if (modalContainer) {
    modalContainer.innerHTML = html;
  }
}

function openMobileLandscapeTimetableModal() {
  const modal = document.getElementById('mobile-landscape-timetable-modal');
  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('open');
    renderTimetable();
    try {
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        screen.orientation.lock('landscape').catch(() => {});
      }
    } catch (e) {}
    SoundSystem.playPop();
  }
}

function closeMobileLandscapeTimetableModal() {
  const modal = document.getElementById('mobile-landscape-timetable-modal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open');
    try {
      if (screen.orientation && typeof screen.orientation.unlock === 'function') {
        screen.orientation.unlock();
      }
    } catch (e) {}
  }
}

// Timetable Grid Dimension Config Modal
function openEditTimetableConfigModal() {
  const modal = document.getElementById('timetable-config-modal');
  const daysSelect = document.getElementById('tt-days-count');
  const periodsSelect = document.getElementById('tt-periods-count');

  if (daysSelect) daysSelect.value = AppState.timetable.daysCount;
  if (periodsSelect) periodsSelect.value = AppState.timetable.periodsCount;

  if (modal) modal.classList.add('open');
  SoundSystem.playPop();
}

function closeEditTimetableConfigModal() {
  const modal = document.getElementById('timetable-config-modal');
  if (modal) modal.classList.remove('open');
}

function saveTimetableConfig(e) {
  if (e && e.preventDefault) e.preventDefault();
  const daysCount = parseInt(document.getElementById('tt-days-count').value) || 5;
  const periodsCount = parseInt(document.getElementById('tt-periods-count').value) || 5;

  AppState.timetable.daysCount = Math.min(Math.max(daysCount, 1), 7);
  AppState.timetable.periodsCount = Math.min(Math.max(periodsCount, 1), 8);

  persistState();
  renderTimetable();
  closeEditTimetableConfigModal();
  SoundSystem.playSuccessChime();
  showToast(`Timetable adjusted to ${AppState.timetable.daysCount} days and ${AppState.timetable.periodsCount} periods!`, 'view_timeline');
}

// Cell Subject Editing Modal
let currentEditingCell = { day: 0, period: 0 };

function openEditCellModal(dayIdx, periodIdx) {
  if (!requireAuth('edit your timetable')) return;
  currentEditingCell = { day: dayIdx, period: periodIdx };
  const cellKey = `${dayIdx}-${periodIdx}`;
  const cell = AppState.timetable.cells[cellKey];

  const modal = document.getElementById('cell-edit-modal');
  const dayName = AppState.timetable.days[dayIdx] || `Day ${dayIdx + 1}`;
  const period = AppState.timetable.periods[periodIdx] || { name: `Period ${periodIdx + 1}`, time: '' };

  document.getElementById('cell-modal-slot-desc').textContent = `${dayName} • ${period.name} (${period.time})`;
  document.getElementById('cell-input-code').value = cell ? (cell.code || '') : '';
  document.getElementById('cell-input-title').value = cell ? (cell.title || '') : '';
  document.getElementById('cell-input-room').value = cell ? (cell.room || '') : '';
  document.getElementById('cell-input-instructor').value = cell ? (cell.instructor || '') : '';
  document.getElementById('cell-input-color').value = cell ? (cell.color || 'blue') : 'blue';

  const deleteBtn = document.getElementById('cell-delete-btn');
  if (deleteBtn) {
    deleteBtn.style.display = cell ? 'inline-flex' : 'none';
  }

  if (modal) modal.classList.add('open');
  SoundSystem.playPop();
}

function closeEditCellModal() {
  const modal = document.getElementById('cell-edit-modal');
  if (modal) modal.classList.remove('open');
}

function saveCellData(e) {
  if (e && e.preventDefault) e.preventDefault();
  const { day, period } = currentEditingCell;
  const cellKey = `${day}-${period}`;

  const title = document.getElementById('cell-input-title').value.trim();
  const code = document.getElementById('cell-input-code').value.trim();
  const room = document.getElementById('cell-input-room').value.trim();
  const instructor = document.getElementById('cell-input-instructor').value.trim();
  const color = document.getElementById('cell-input-color').value;

  if (!title) {
    alert('Please enter a subject or class title.');
    return;
  }

  AppState.timetable.cells[cellKey] = {
    code: code || 'CLASS',
    title: title,
    room: room || 'Main Campus',
    instructor: instructor,
    color: color
  };

  persistState();
  renderTimetable();
  closeEditCellModal();
  SoundSystem.playSuccessChime();
  showToast(`Updated timetable block for ${title}!`, 'school');
}

function clearCurrentCell() {
  const { day, period } = currentEditingCell;
  const cellKey = `${day}-${period}`;
  delete AppState.timetable.cells[cellKey];

  persistState();
  renderTimetable();
  closeEditCellModal();
  SoundSystem.playPop(320);
  showToast('Class block cleared from timetable slot.', 'delete');
}

// Period Timing Edit Modal
let currentEditingPeriodIdx = 0;

function openEditPeriodTimeModal(periodIdx) {
  if (!requireAuth('edit timetable periods')) return;
  currentEditingPeriodIdx = periodIdx;
  const modal = document.getElementById('period-time-modal');
  const period = AppState.timetable.periods[periodIdx] || { name: `Period ${periodIdx + 1}`, time: '09:00 - 10:00' };

  document.getElementById('period-time-name').value = period.name;
  document.getElementById('period-time-range').value = period.time;

  if (modal) modal.classList.add('open');
  SoundSystem.playPop();
}

function closeEditPeriodTimeModal() {
  const modal = document.getElementById('period-time-modal');
  if (modal) modal.classList.remove('open');
}

function savePeriodTime(e) {
  if (e && e.preventDefault) e.preventDefault();
  const name = document.getElementById('period-time-name').value.trim();
  const time = document.getElementById('period-time-range').value.trim();

  if (!time) {
    alert('Please enter a valid time range (e.g. 09:00 - 10:00).');
    return;
  }

  AppState.timetable.periods[currentEditingPeriodIdx] = {
    id: `p${currentEditingPeriodIdx + 1}`,
    name: name || `Period ${currentEditingPeriodIdx + 1}`,
    time: time
  };

  persistState();
  renderTimetable();
  closeEditPeriodTimeModal();
  SoundSystem.playSuccessChime();
  showToast(`Updated timing for ${name || 'Period'}!`, 'schedule');
}

// ==========================================================================
// 50 Character Stickers Coin Shop (Priced by Character Fame)
// ==========================================================================

let activeStickerFilter = 'all';
let currentViewingStickerId = null;

function setStickerSortOrder(order) {
  AppState.stickerSortOrder = order || 'default';
  renderStickers(activeStickerFilter);
  SoundSystem.playPop();
}

function filterStickersGrid(filter) {
  activeStickerFilter = filter || 'all';
  renderStickers(activeStickerFilter);
}

function renderStickers(filter = activeStickerFilter || 'all') {
  activeStickerFilter = filter;
  const container = document.getElementById('stickers-display-grid');
  const unlockedCountEl = document.getElementById('stickers-unlocked-count');
  const shopBalanceEl = document.getElementById('rewards-shop-coins-balance');
  const sortSelect = document.getElementById('sticker-sort-select');
  if (!container) return;

  const userCoins = Number(AppState.user?.coins || 0);
  if (shopBalanceEl) shopBalanceEl.textContent = `${userCoins.toLocaleString()} Coins`;
  if (sortSelect && AppState.stickerSortOrder) sortSelect.value = AppState.stickerSortOrder;

  document.querySelectorAll('.sticker-filter-btn').forEach(btn => {
    if (btn.getAttribute('onclick')?.includes(`'${filter}'`)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const total = (AppState.stickers || []).length;
  const unlocked = (AppState.stickers || []).filter(s => s.unlocked).length;

  if (unlockedCountEl) {
    unlockedCountEl.textContent = `${unlocked} of ${total} Owned`;
  }

  let filtered = (AppState.stickers || []).filter(stk => {
    if (filter === 'all') return true;
    if (filter === 'unlocked') return stk.unlocked;
    if (filter.toLowerCase() === 'gaming') {
      return ['gaming', 'dc'].includes((stk.universe || '').toLowerCase());
    }
    return stk.universe && stk.universe.toLowerCase() === filter.toLowerCase();
  });

  const sortOrder = AppState.stickerSortOrder || 'default';
  if (sortOrder === 'price-asc') {
    filtered = filtered.slice().sort((a, b) => getStickerPrice(a) - getStickerPrice(b));
  } else if (sortOrder === 'price-desc') {
    filtered = filtered.slice().sort((a, b) => getStickerPrice(b) - getStickerPrice(a));
  } else if (sortOrder === 'affordable') {
    filtered = filtered.filter(stk => !stk.unlocked && userCoins >= getStickerPrice(stk))
      .sort((a, b) => getStickerPrice(b) - getStickerPrice(a));
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full p-8 text-center neo-card text-on-surface-variant">
        <p class="font-body-md font-bold">${sortOrder === 'affordable' ? 'Keep earning Study Coins to afford your next character sticker!' : 'No stickers match this filter yet.'}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(stk => {
    const isUnlocked = stk.unlocked;
    const isEquipped = AppState.equippedStickerId === stk.id;
    const price = getStickerPrice(stk);
    const fameTier = getStickerFameTier(stk);
    const canAfford = !isUnlocked && userCoins >= price;
    const universeSlug = (stk.universe || 'Arcane').toLowerCase().replace(/\s+/g, '-');
    const isImage = stk.image && (stk.image.includes('/') || stk.image.includes('.'));

    return `
      <div class="sticker-card ${isUnlocked ? 'unlocked' : `locked ${canAfford ? 'affordable' : ''}`}" onclick="showStickerDetailsModal('${stk.id}')" title="${isUnlocked ? `Owned • ${stk.name}` : `Buy ${stk.name} for ${price} Coins`}">
        <div class="sticker-icon-disc">
          ${isImage ? `<img src="${stk.image}" loading="lazy" decoding="async" alt="${escapeHtml(stk.name)}" class="w-full h-full object-cover"/>` : `<span>${stk.emoji || '⭐'}</span>`}
        </div>
        <div class="sticker-universe-pill ${universeSlug}">${escapeHtml(stk.universe || 'Swag')}</div>
        <div class="sticker-quote-banner">${escapeHtml(stk.phrase || stk.quote || 'SUPERB!')}</div>
        <div class="sticker-name">${escapeHtml(stk.name)}</div>
        <div class="sticker-tier">${escapeHtml(fameTier)}</div>
        ${isUnlocked ? `
          <span class="pill-badge ${isEquipped ? 'pill-badge-coral' : 'pill-badge-yellow'} text-[9px] mt-1 font-bold">
            ${isEquipped ? '🎖️ Pinned Badge' : '✨ Owned'}
          </span>
        ` : `
          <span class="sticker-price-badge ${canAfford ? 'can-buy' : 'need-more'}">
            🪙 ${price.toLocaleString()}
          </span>
        `}
      </div>
    `;
  }).join('');
}

function showStickerDetailsModal(stickerId) {
  const stk = (AppState.stickers || []).find(s => s.id === stickerId);
  if (!stk) return;
  currentViewingStickerId = stickerId;
  const modal = document.getElementById('sticker-details-modal');
  if (!modal) return;

  const discEl = document.getElementById('stk-detail-disc');
  const uniEl = document.getElementById('stk-detail-universe-tag');
  const quoteEl = document.getElementById('stk-detail-quote-badge');
  const nameEl = document.getElementById('stk-detail-name');
  const descEl = document.getElementById('stk-detail-desc');
  const tierEl = document.getElementById('stk-detail-tier');
  const pricePillEl = document.getElementById('stk-detail-price-pill');
  const statusEl = document.getElementById('stk-detail-status');
  const primaryBtn = document.getElementById('stk-detail-primary-btn');

  const price = getStickerPrice(stk);
  const fameTier = getStickerFameTier(stk);
  const userCoins = Number(AppState.user?.coins || 0);
  const canAfford = userCoins >= price;

  const isImage = stk.image && (stk.image.includes('/') || stk.image.includes('.'));
  if (discEl) {
    discEl.innerHTML = isImage ? `<img src="${stk.image}" class="w-full h-full object-cover rounded-full"/>` : `<span class="text-4xl">${stk.emoji || '⭐'}</span>`;
  }
  if (uniEl) {
    uniEl.textContent = stk.universe || 'Swag';
    const universeSlug = (stk.universe || 'arcane').toLowerCase().replace(/\s+/g, '-');
    uniEl.className = `sticker-universe-pill ${universeSlug} mb-1`;
  }
  if (quoteEl) quoteEl.textContent = stk.phrase || 'SUPERB!';
  if (nameEl) nameEl.textContent = stk.name;
  if (descEl) {
    descEl.innerHTML = `<span class="font-bold text-primary block mb-1.5 text-sm italic">"${escapeHtml(stk.quote || '')}"</span><span>${escapeHtml(stk.desc || '')}</span>`;
  }
  if (tierEl) tierEl.textContent = `${fameTier} • ${stk.tier || 'Swag'}`;
  if (pricePillEl) pricePillEl.textContent = `🪙 ${price.toLocaleString()} Coins`;

  if (stk.unlocked) {
    const isEquipped = AppState.equippedStickerId === stk.id;
    if (statusEl) {
      statusEl.textContent = isEquipped
        ? '🎖️ Owned & Pinned to your profile!'
        : '✨ Owned! You can pin this character to your profile badge.';
    }
    if (primaryBtn) {
      primaryBtn.disabled = false;
      primaryBtn.className = 'btn-pill btn-primary flex-1';
      primaryBtn.textContent = isEquipped ? 'Pinned ✓' : 'Pin to Profile 🎖️';
      primaryBtn.setAttribute('onclick', 'equipStickerBadge()');
    }
  } else {
    if (statusEl) {
      statusEl.textContent = canAfford
        ? `🪙 You have ${userCoins.toLocaleString()} Coins — ready to buy!`
        : `🔒 Need ${(price - userCoins).toLocaleString()} more Coins (You have ${userCoins.toLocaleString()})`;
    }
    if (primaryBtn) {
      primaryBtn.disabled = !canAfford;
      primaryBtn.className = canAfford ? 'btn-pill btn-primary flex-1 font-bold' : 'btn-pill btn-soft flex-1 opacity-60 cursor-not-allowed';
      primaryBtn.textContent = canAfford ? `Buy for 🪙 ${price.toLocaleString()}` : `Need 🪙 ${(price - userCoins).toLocaleString()} more`;
      primaryBtn.setAttribute('onclick', `buyStickerWithCoins('${stk.id}')`);
    }
  }

  modal.classList.add('open');
  SoundSystem.playPop();
}

function buyStickerWithCoins(stickerId) {
  const stk = (AppState.stickers || []).find(s => s.id === stickerId);
  if (!stk) return;
  if (stk.unlocked) {
    showToast(`${stk.name} is already in your collection!`, 'info');
    return;
  }

  const price = getStickerPrice(stk);
  const userCoins = Number(AppState.user?.coins || 0);
  if (userCoins < price) {
    SoundSystem.playPop(240);
    showToast(`Need ${(price - userCoins).toLocaleString()} more Study Coins to buy ${stk.name}!`, 'warning');
    return;
  }

  deductCoins(price, `Purchased sticker: ${stk.name}`);
  stk.unlocked = true;
  if (!AppState.equippedStickerId) AppState.equippedStickerId = stk.id;

  closeStickerDetailsModal();
  persistState();
  renderStickers(activeStickerFilter);
  renderRewardsStats();
  SoundSystem.playFanfare();
  triggerConfetti();
  showStickerUnlockedCelebration(stk, `Purchased for 🪙 ${price.toLocaleString()} Coins`);
}

function closeStickerDetailsModal() {
  const modal = document.getElementById('sticker-details-modal');
  if (modal) modal.classList.remove('open');
}

function closeStickerUnlockedModal() {
  const modal = document.getElementById('sticker-unlocked-modal');
  if (modal) modal.classList.remove('open');
}

function equipStickerBadge() {
  if (!requireAuth('equip swags to your profile')) return;
  if (currentViewingStickerId) {
    AppState.equippedStickerId = currentViewingStickerId;
    persistState();
    renderStickers(activeStickerFilter);
  }
  closeStickerDetailsModal();
  SoundSystem.playSuccessChime();
  showToast('🎖️ Character sticker pinned to your profile!', 'verified');
}

// Keep stub for backward compatibility if called externally
function awardRandomSticker(reason = 'Sticker Shop', showCelebration = false) {
  return null;
}

function showStickerUnlockedCelebration(sticker, reason = 'Sticker Purchased!') {
  const modal = document.getElementById('sticker-unlocked-modal');
  if (!modal) return;

  const discEl = document.getElementById('unlocked-sticker-disc');
  const uniEl = document.getElementById('unlocked-sticker-universe');
  const quoteEl = document.getElementById('unlocked-sticker-quote');
  const nameEl = document.getElementById('unlocked-sticker-name');
  const descEl = document.getElementById('unlocked-sticker-desc');

  const isImage = sticker.image && (sticker.image.includes('/') || sticker.image.includes('.'));
  if (discEl) {
    discEl.innerHTML = isImage ? `<img src="${sticker.image}" class="w-full h-full object-cover rounded-full"/>` : `<span class="text-5xl">${sticker.emoji || '🤠'}</span>`;
  }
  if (uniEl) {
    uniEl.textContent = sticker.universe || 'Swag';
    const universeSlug = (sticker.universe || 'arcane').toLowerCase().replace(/\s+/g, '-');
    uniEl.className = `sticker-universe-pill ${universeSlug} mb-1`;
  }
  if (quoteEl) {
    quoteEl.textContent = sticker.phrase || sticker.quote || 'BRAVO!';
  }
  if (nameEl) nameEl.textContent = sticker.name;
  if (descEl) {
    descEl.innerHTML = `<span class="font-bold text-primary block mb-1.5 italic">"${escapeHtml(sticker.quote || '')}"</span><span>${escapeHtml(sticker.desc || '')} (${escapeHtml(reason)})</span>`;
  }

  modal.classList.add('open');
  showToast(`✨ NEW STICKER UNLOCKED: ${sticker.name}!`, 'stars');
}

// Weekly Coin Bonus Tracker (Awards Coins for 7-Day Streak; stickers are bought in Shop!)
function checkWeeklySwagAchievements(triggerCelebration = false) {
  if (!AppState.weeklyTracking) AppState.weeklyTracking = {};
  const currentWeek = Math.floor(Date.now() / (7 * 24 * 3600 * 1000));
  if (!AppState.weeklyTracking.awardedWeeklySwags) AppState.weeklyTracking.awardedWeeklySwags = {};
  const awarded = AppState.weeklyTracking.awardedWeeklySwags;

  const streakQualified = (AppState.user?.streakDays || 0) >= 7;
  if (streakQualified && !awarded[`streak-coins-${currentWeek}`]) {
    awarded[`streak-coins-${currentWeek}`] = true;
    addCoins(250, '7-Day Weekly Streak Bonus');
  }

  updateHardToGetSwagUI();
}

function updateHardToGetSwagUI() {
  const streakEl = document.getElementById('swag-progress-streak');
  const marathonEl = document.getElementById('swag-progress-marathon');
  const hwEl = document.getElementById('swag-progress-hw');
  const sessionsEl = document.getElementById('swag-progress-sessions');

  if (streakEl) {
    streakEl.textContent = `Status: ${AppState.user?.streakDays || 0} / 7 Days Active`;
  }
  if (marathonEl) {
    const todayStr = getTodayDateString();
    const todaySeconds = AppState.weeklyTracking?.dailyStudySeconds?.[todayStr] || 0;
    const hrs = (todaySeconds / 3600).toFixed(1);
    marathonEl.textContent = `Today: ${hrs}h studied (+${Math.floor(todaySeconds / 60) * 10} coins)`;
  }
  if (hwEl) {
    const todayStr = getTodayDateString();
    const habits = getTimedHabitsForDate(todayStr);
    const done = habits.filter(h => h.completed).length;
    hwEl.textContent = `Today: ${done} / ${habits.length} habits checked`;
  }
  if (sessionsEl) {
    sessionsEl.textContent = `Completed: ${AppState.weeklyTracking?.weeklyHomeworksCompleted || 0} homeworks`;
  }
}

function renderRewardsStats() {
  const totalTimeEl = document.getElementById('rewards-total-time');
  const streakDaysEl = document.getElementById('rewards-streak-days');
  const swagsCountEl = document.getElementById('rewards-swags-count');
  const shopBalanceEl = document.getElementById('rewards-shop-coins-balance');

  if (shopBalanceEl) {
    shopBalanceEl.textContent = `${Number(AppState.user?.coins || 0).toLocaleString()} Coins`;
  }
  if (totalTimeEl) {
    const totalSec = AppState.analytics?.totalSecondsLogged || 0;
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    totalTimeEl.textContent = `${hours}h ${mins}m`;
  }
  if (streakDaysEl) {
    streakDaysEl.textContent = `${AppState.user?.streakDays || 0} Days`;
  }
  if (swagsCountEl) {
    const unlocked = (AppState.stickers || []).filter(s => s.unlocked).length;
    const total = (AppState.stickers || []).length;
    swagsCountEl.textContent = `${unlocked} / ${total}`;
  }
}

// Schedule Event Creation Modal Handlers
function openAddEventModal() {
  const m = document.getElementById('add-event-modal');
  if (m) m.classList.add('open');
  SoundSystem.playPop();
}

function closeAddEventModal() {
  const m = document.getElementById('add-event-modal');
  if (m) m.classList.remove('open');
}

function handleAddEventSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const title = document.getElementById('evt-title')?.value.trim();
  const date = document.getElementById('evt-date')?.value.trim() || new Date().toISOString().split('T')[0];
  const timeRange = document.getElementById('evt-time')?.value.trim();
  const location = document.getElementById('evt-location')?.value.trim() || 'Campus';
  const category = document.getElementById('evt-category')?.value || 'class';
  const enableReminders = document.getElementById('evt-enable-reminders')?.checked ?? true;

  if (!title || !timeRange) return;

  AppState.schedule.push({
    id: 'sch-' + Date.now(),
    title: title,
    date: date,
    category: category,
    timeRange: timeRange,
    location: location,
    description: `Scheduled ${category} session.`,
    completed: false,
    remindersEnabled: enableReminders,
    icon: category === 'class' ? 'school' : category === 'focus' ? 'bolt' : 'local_cafe'
  });

  persistState();
  renderSchedule();
  renderMyDayUpcomingEvent();
  closeAddEventModal();
  const form = document.getElementById('add-event-form');
  if (form) form.reset();
  SoundSystem.playSuccessChime();
  showToast(`Added "${title}" to your rhythm with reminders active!`, 'calendar_today');
}

// Study Sanctuary Settings & Cloud Sync Handlers
function switchSettingsTab(tab) {
  const btnGeneral = document.getElementById('settings-tab-btn-general');
  const btnSync = document.getElementById('settings-tab-btn-sync');
  const paneGeneral = document.getElementById('settings-pane-general');
  const paneSync = document.getElementById('settings-pane-sync');

  if (tab === 'sync') {
    if (btnGeneral) {
      btnGeneral.className = 'px-3 py-1 rounded-lg text-xs font-bold transition-all text-on-surface-variant hover:text-on-surface';
    }
    if (btnSync) {
      btnSync.className = 'px-3 py-1 rounded-lg text-xs font-bold transition-all bg-surface-container-lowest text-primary shadow-xs flex items-center gap-1';
    }
    if (paneGeneral) paneGeneral.classList.add('hidden');
    if (paneSync) paneSync.classList.remove('hidden');
    if (typeof FirebaseSync !== 'undefined' && FirebaseSync.updateAuthUI) {
      FirebaseSync.updateAuthUI();
    }
    NotificationSystem.updateUI();
  } else {
    if (btnGeneral) {
      btnGeneral.className = 'px-3 py-1 rounded-lg text-xs font-bold transition-all bg-surface-container-lowest text-primary shadow-xs';
    }
    if (btnSync) {
      btnSync.className = 'px-3 py-1 rounded-lg text-xs font-bold transition-all text-on-surface-variant hover:text-on-surface flex items-center gap-1';
    }
    if (paneGeneral) paneGeneral.classList.remove('hidden');
    if (paneSync) paneSync.classList.add('hidden');
  }
}

function handleEmailAuthSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const email = document.getElementById('auth-email-input')?.value || '';
  const password = document.getElementById('auth-password-input')?.value || '';
  const isSignUp = Boolean(window._authModeSignUp);
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.signInWithEmail) {
    FirebaseSync.signInWithEmail(email, password, isSignUp);
  }
}

function openLocalSettingsModal() {
  const m = document.getElementById('local-settings-modal');
  if (!m) return;
  const nameInput = document.getElementById('setting-student-name');
  const majorInput = document.getElementById('setting-major');

  if (nameInput) nameInput.value = AppState.user?.name || '';
  if (majorInput) majorInput.value = AppState.user?.major || '';

  const currentComp = (AppState.user?.companion === 'max' || AppState.companion === 'max') ? 'max' : 'jinx';
  const compRadios = document.querySelectorAll('input[name="companion-choice"]');
  compRadios.forEach(r => {
    r.checked = (r.value === currentComp);
  });

  switchSettingsTab('general');
  m.classList.add('open');
  SoundSystem.playPop();
}

function closeLocalSettingsModal() {
  const m = document.getElementById('local-settings-modal');
  if (m) m.classList.remove('open');
}

function saveLocalSettings(e) {
  if (e && e.preventDefault) e.preventDefault();
  const nameInput = document.getElementById('setting-student-name');
  const majorInput = document.getElementById('setting-major');
  const compRadios = document.querySelectorAll('input[name="companion-choice"]');

  if (nameInput && nameInput.value.trim()) {
    AppState.user.name = nameInput.value.trim();
  }
  if (majorInput) {
    AppState.user.major = majorInput.value.trim() || 'General Studies';
  }

  let selectedComp = 'jinx';
  compRadios.forEach(r => {
    if (r.checked) selectedComp = r.value;
  });
  AppState.companion = selectedComp;
  AppState.user.companion = selectedComp;

  persistState();
  renderApp();
  updateCompanionUI();
  closeLocalSettingsModal();
  SoundSystem.playSuccessChime();
  showToast('Settings saved to your study sanctuary!', 'tune');
}

// Global App Initializer & Startup Orchestrator
function renderApp() {
  const streakEl = document.getElementById('header-streak-count');
  const userInitials = document.getElementById('user-initials');
  const userName = document.getElementById('header-user-name');
  const greetingStudentName = document.getElementById('greeting-student-name');

  const studentName = AppState.user?.name || 'Scholar';
  if (userName) userName.textContent = studentName;
  if (greetingStudentName) greetingStudentName.textContent = studentName;

  if (userInitials) {
    const parts = studentName.split(' ');
    const initials = parts.map(p => p[0]).join('').slice(0, 2).toUpperCase();
    userInitials.textContent = initials || 'SR';
  }

  if (streakEl) {
    streakEl.textContent = `${AppState.user?.streakDays || 0} Days`;
  }

  updateGreeting();
  updateCoinsUI();
  updateCompanionUI();
  updateTimetableReminderUI();
  updateDailyTimetableReminderUI();
  updateTimerDisplay();
  setupAmbientControls();
  NotificationSystem.updateUI();
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.updateAuthUI) {
    FirebaseSync.updateAuthUI();
  }

  // Only render currently visible view synchronously (eliminates mobile startup & sync lag!)
  const isViewVisible = (id) => {
    const el = document.getElementById(`view-${id}`);
    return el && el.style.display !== 'none' && !el.classList.contains('hidden');
  };

  if (isViewVisible('schedule') || !document.getElementById('view-schedule')) {
    renderBagChecklist();
    renderSchedule();
    renderMyDayUpcomingEvent();
    renderMyDayPendingHomeworks();
    renderTimetable();
    updateMyDayWorkloadBadge();
  }
  if (isViewVisible('timer')) {
    renderAssignments();
    syncFocusTimerChecklist();
  }
  if (isViewVisible('build')) {
    renderBuildSection();
    renderBuildTodos();
    renderChallenges();
  }
  if (isViewVisible('rewards')) {
    renderStickers();
    renderRewardsStats();
    updateHardToGetSwagUI();
    renderFocusAnalytics(AppState.analytics?.activeTab || 'fully');
  }
  if (isViewVisible('timetable')) {
    renderTimetable();
  }
  if (isViewVisible('wheel')) {
    renderWheelUI();
  }

  syncAndroidWidgetFromState();
  scheduleNativeAlarmsDebounced();

  closeStickerUnlockedModal();
  closeStickerDetailsModal();

  // Start unified reminders engine
  ReminderEngine.start();
}

// Authoritative Factory Reset: Clears all mock/current data and sets authoritative new epoch
function factoryResetCleanState(promptUser = true) {
  if (promptUser && typeof window !== 'undefined') {
    const ok = window.confirm('Reset all student data to a fresh clean start (0 coins, 0 streak, 0 unlocked swags, empty timetable)? This cannot be undone.');
    if (!ok) return false;
  }

  const freshEpoch = Date.now();

  AppState.resetEpoch = freshEpoch;
  AppState.lastSyncTimestamp = freshEpoch;

  AppState.user = {
    id: 'local-student',
    name: 'Scholar',
    major: 'General Studies',
    year: '1st Year',
    companion: 'jinx',
    streakDays: 0,
    coins: 0
  };
  AppState.companion = 'jinx';

  AppState.bagChecklist = [
    { id: 'bag-1', text: 'Laptop charger & USB cable', checked: false },
    { id: 'bag-2', text: 'Math graphing notebook', checked: false },
    { id: 'bag-4', text: 'Noise cancelling headphones', checked: false }
  ];

  AppState.dailyHabits = getPersonalPlanHabits();
  AppState.personalPlanSeedV1Done = true;
  AppState.dayLogs = {};
  AppState.weeklyReports = [];
  AppState.buildDayModeOverrides = {};
  AppState.selectedBuildDate = '';
  AppState.habitRemindersEnabled = true;
  AppState.equippedStickerId = null;

  AppState.challenges = [
    {
      id: 'chal-1',
      name: 'Daily Exercise',
      details: 'At least 30 minutes of physical activity or workout',
      reminderTime: '08:00',
      reminderEnabled: true,
      history: {}
    },
    {
      id: 'chal-2',
      name: 'Read Book',
      details: 'Read at least 15-20 pages of current book',
      reminderTime: '21:00',
      reminderEnabled: true,
      history: {}
    }
  ];

  AppState.weeklyTracking = {
    dailyStudySeconds: {},
    dailyFocusSessions: {},
    dailyTasksCompleted: {},
    marathonAwardedDates: {},
    weeklyStreakAwarded: null,
    weeklyHomeworkCount: 0,
    weeklySessionCount: 0,
    awardedWeeklySwags: {}
  };
  AppState.sentNotificationKeys = {};

  AppState.deletedEventIds = [];
  AppState.deletedAssignmentIds = [];
  AppState.deletedBagIds = [];
  AppState.deletedHabitIds = [];
  AppState.deletedChallengeIds = [];
  AppState.deletedTodoIds = [];
  AppState.deletedMovieIds = [];
  AppState.deletedGameIds = [];

  AppState.schedule = [];
  AppState.assignments = [];
  AppState.selectedAssignmentId = null;
  AppState.pendingFocusAssignmentId = null;

  AppState.timer = {
    activeAssignmentId: null,
    activeStepIndex: 0,
    durationMinutes: 25,
    secondsRemaining: 25 * 60,
    isRunning: false,
    intervalId: null,
    totalSeconds: 25 * 60,
    sessionSecondsElapsed: 0,
    lastMilestoneAwarded: 0,
    notifiedMilestones: { '25': false, '50': false, '90': false, '100': false }
  };

  AppState.analytics = {
    activeTab: 'fully',
    totalSecondsLogged: 0,
    totalSessionsCompleted: 0,
    totalMilestoneSwagsEarned: 0,
    currentStreakDays: 0,
    subjects: [
      { id: 'cs', name: 'Computer Science', seconds: 0, color: '#B71326' },
      { id: 'math', name: 'Discrete Mathematics', seconds: 0, color: '#316255' },
      { id: 'phys', name: 'Physics Lab', seconds: 0, color: '#D97706' },
      { id: 'des', name: 'Interaction Design', seconds: 0, color: '#4F46E5' },
      { id: 'gen', name: 'General Studies', seconds: 0, color: '#64748B' }
    ],
    dayWise: [
      { day: 'Mon', seconds: 0, label: 'Monday' },
      { day: 'Tue', seconds: 0, label: 'Tuesday' },
      { day: 'Wed', seconds: 0, label: 'Wednesday' },
      { day: 'Thu', seconds: 0, label: 'Thursday' },
      { day: 'Fri', seconds: 0, label: 'Friday' },
      { day: 'Sat', seconds: 0, label: 'Saturday' },
      { day: 'Sun', seconds: 0, label: 'Sunday' }
    ],
    weekly: [
      { week: 'Week 1', hours: 0 },
      { week: 'Week 2', hours: 0 },
      { week: 'Week 3', hours: 0 },
      { week: 'This Week', hours: 0 }
    ],
    monthly: [
      { month: 'June', hours: 0 },
      { month: 'July', hours: 0 },
      { month: 'August', hours: 0 },
      { month: 'September', hours: 0 }
    ]
  };

  AppState.timetable = {
    remindersEnabled: true,
    daysCount: 5,
    periodsCount: 5,
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    periods: [
      { id: 'p1', name: 'Period 1', time: '09:00 - 10:00' },
      { id: 'p2', name: 'Period 2', time: '10:15 - 11:15' },
      { id: 'p3', name: 'Period 3', time: '11:30 - 12:30' },
      { id: 'p4', name: 'Period 4', time: '13:30 - 14:30' },
      { id: 'p5', name: 'Period 5', time: '14:45 - 15:45' },
      { id: 'p6', name: 'Period 6', time: '16:00 - 17:00' },
      { id: 'p7', name: 'Period 7', time: '17:15 - 18:15' },
      { id: 'p8', name: 'Period 8', time: '18:30 - 19:30' }
    ],
    cells: {}
  };

  AppState.stickers = ALL_50_STICKERS.map(s => Object.assign({}, s, { unlocked: false }));

  AppState.wheelState = {
    activeWheelType: 'movies',
    categoryFilter: 'all',
    searchQuery: '',
    durationFilter: 'all',
    hideWatched: true,
    eliminationMode: false,
    eliminatedMovieIds: [],
    movies: [],
    games: [],
    gameCategoryFilter: 'all',
    gameSelectedCategories: [],
    gameDurationFilter: 'all',
    gameCustomMaxDuration: 25,
    gameHideWatched: true,
    gameEliminationMode: false,
    eliminatedGameIds: [],
    gameSearchQuery: '',
    dinnerItems: [
      { id: 'din-1', text: '🍕 Hot Pizza', color: '#ef4444' },
      { id: 'din-2', text: '🍔 Gourmet Burger', color: '#f59e0b' },
      { id: 'din-3', text: '🍣 Fresh Sushi', color: '#10b981' },
      { id: 'din-4', text: '🌮 Street Tacos', color: '#8b5cf6' },
      { id: 'din-5', text: '🍜 Steaming Ramen', color: '#ec4899' },
      { id: 'din-6', text: '🍛 Indian Curry', color: '#f97316' },
      { id: 'din-7', text: '🍝 Creamy Pasta', color: '#06b6d4' },
      { id: 'din-8', text: '🥗 Fresh Green Bowl', color: '#84cc16' }
    ],
    breakItems: [
      { id: 'brk-1', text: '🚶 15m Fresh Air Walk', color: '#10b981' },
      { id: 'brk-2', text: '☕ Coffee or Herbal Tea', color: '#f59e0b' },
      { id: 'brk-3', text: '🧘 10m Gentle Stretch', color: '#06b6d4' },
      { id: 'brk-4', text: '🎵 3 Favorite Songs', color: '#8b5cf6' },
      { id: 'brk-5', text: '😴 20m Power Nap', color: '#6366f1' },
      { id: 'brk-6', text: '🎮 Quick Round of Chess', color: '#ec4899' }
    ]
  };

  // Purge & rewrite local storage immediately
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('adaptive_student_assistant_state', JSON.stringify(AppState));
    }
  } catch (e) {
    console.warn('LocalStorage reset error:', e);
  }

  // Persist authoritative clean state to storage & Cloud Firestore
  persistState();
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.getCurrentUser && FirebaseSync.getCurrentUser()) {
    FirebaseSync.pushLocalToCloudNow();
  }

  closeLocalSettingsModal();
  renderApp();
  showToast('All student data has been reset to 0! Fresh start active. ✨', 'check_circle');
  return true;
}

if (typeof window !== 'undefined') {
  window.factoryResetCleanState = factoryResetCleanState;
}

// Window Event Listeners (Client-side execution only)
if (typeof window !== 'undefined' && typeof document !== 'undefined' && document.addEventListener) {
  const initApp = () => {
    loadSavedState();
    renderApp();
    setupAmbientControls();

    // Initialize modal due datetime default to tomorrow same hour
    setQuickDueDateTime(24);

    // Periodic refresh for live time-left countdowns & Build Yourself Happening Now strip every 30 seconds
    setInterval(() => {
      renderMyDayPendingHomeworks();
      renderMyDayUpcomingEvent();
      updateMyDayWorkloadBadge();
      const timerView = document.getElementById('view-timer');
      if (timerView && timerView.style.display !== 'none') {
        renderAssignments();
      }
      const buildView = document.getElementById('view-build');
      if (buildView && buildView.style.display !== 'none') {
        renderBuildLiveStatusStrip();
      }
    }, 30000);

    // First-time visit & route check: land directly on My Day (schedule)
    const rawHash = window.location.hash.replace('#', '');
    const validViews = ['schedule', 'daily-timetable', 'timer', 'build', 'rewards', 'timetable', 'wheel'];
    if (rawHash && validViews.includes(rawHash)) {
      switchView(rawHash);
    } else {
      switchView('schedule');
    }

    // Tab click listeners
    document.querySelectorAll('.nav-tab-btn, .mobile-nav-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = btn.dataset.view;
        if (target) switchView(target);
      });
    });

    // Homework modal
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    if (openModalBtn) openModalBtn.addEventListener('click', openAddHomeworkModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeAddHomeworkModal);

    const hwForm = document.getElementById('newHomeworkForm');
    if (hwForm) hwForm.addEventListener('submit', handleAddHomeworkSubmit);

    // Initialize Service Worker & notification click navigation
    NotificationSystem.ensureServiceWorker();
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && navigator.serviceWorker.addEventListener) {
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event?.data?.type === 'NAVIGATE_VIEW' && event.data.view) {
          switchView(event.data.view);
        }
      });
    }

    // Initialize Firebase Cloud Auth & Cross-Device Firestore Sync
    if (typeof FirebaseSync !== 'undefined' && FirebaseSync.init) {
      FirebaseSync.init();
    }

    // Mobile Soft-Keyboard Visibility Safeguard (prevents bottom nav overlap & keeps typed field centered)
    let kbBlurTimer = null;
    document.addEventListener('focusin', (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        if (kbBlurTimer) clearTimeout(kbBlurTimer);
        if (window.innerWidth <= 900) {
          document.body.classList.add('keyboard-open');
          setTimeout(() => {
            try {
              e.target.scrollIntoView({ block: 'center', behavior: 'smooth' });
            } catch (_) {}
          }, 220);
        }
      }
    });
    document.addEventListener('focusout', () => {
      if (kbBlurTimer) clearTimeout(kbBlurTimer);
      kbBlurTimer = setTimeout(() => {
        const active = document.activeElement;
        const tag = active?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          document.body.classList.remove('keyboard-open');
        }
      }, 150);
    });

    // Initialize Native Android Mobile Features (Capacitor)
    initNativeMobileApp();
  };

  function initNativeMobileApp() {
    if (typeof window === 'undefined' || !window.Capacitor) return;

    // 1. Android Status Bar Styling (keep WebView safely below status bar)
    if (window.Capacitor.Plugins?.StatusBar) {
      window.Capacitor.Plugins.StatusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
      window.Capacitor.Plugins.StatusBar.setBackgroundColor({ color: '#fcf9f3' }).catch(() => {});
      window.Capacitor.Plugins.StatusBar.setStyle({ style: 'DARK' }).catch(() => {});
    }

    // 2. Sync Android Home Screen Widget & Schedule Background Alarms
    syncAndroidWidgetFromState();
    scheduleNativeAlarmsDebounced();

    // 2. Android Hardware Back Button Handling
    if (window.Capacitor.Plugins?.App) {
      window.Capacitor.Plugins.App.addListener('backButton', () => {
        const calModal = document.getElementById('challenge-calendar-modal');
        if (calModal && calModal.style.display !== 'none') {
          closeChallengeCalendarModal();
          return;
        }
        const addCalModal = document.getElementById('add-challenge-modal');
        if (addCalModal && addCalModal.style.display !== 'none') {
          closeAddChallengeModal();
          return;
        }
        const hwModal = document.getElementById('add-homework-modal');
        if (hwModal && hwModal.style.display !== 'none') {
          closeAddHomeworkModal();
          return;
        }
        const setModal = document.getElementById('local-settings-modal');
        if (setModal && setModal.style.display !== 'none') {
          closeLocalSettingsModal();
          return;
        }
        if (AppState.currentView && AppState.currentView !== 'schedule') {
          switchView('schedule');
          return;
        }
        window.Capacitor.Plugins.App.exitApp();
      });
    }
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
  }
}

// =======================================================================
// MODULE: VERIFIED MOVIE RUNTIMES CATALOG
// =======================================================================
const MOVIE_VERIFIED_RUNTIMES = {
  "the plan man": 121,
  "memento": 113,
  "mulholland drive": 146,
  "coherence": 89,
  "drawing closer": 120,
  "dorothy": 105,
  "photograph": 108,
  "the invisible guest": 106,
  "forgotten": 109,
  "moon": 97,
  "the clovehitch killer": 109,
  "the sixth sense": 107,
  "swiss army man": 97,
  "the lobster": 118,
  "marcel the shell with shoes on": 90,
  "everything everywhere all at once": 139,
  "the man from earth": 87,
  "a tree of life": 80,
  "a ghost story": 92,
  "the grand budapest hotel": 99,
  "the notebook": 123,
  "every you ive loved before": 102,
  "to the solitary me who loved you": 98,
  "klaus": 96,
  "marvins room": 98,
  "the salesman": 124,
  "honey boy": 94,
  "cold war": 89,
  "sound of metal": 120,
  "paterson": 118,
  "capote": 114,
  "the blind side": 129,
  "little miss sunshine": 101,
  "forrest gump": 142,
  "the intouchables": 112,
  "the shawshank redemption": 142,
  "the tree of life": 139,
  "the godfather": 175,
  "schindlers list": 195,
  "2001 a space odyssey": 149,
  "good will hunting": 126,
  "prisoners": 153,
  "whiplash": 106,
  "the usual suspects": 106,
  "the prestige": 130,
  "silver linings playbook": 122,
  "to the bone": 107,
  "girl interrupted": 127,
  "a beautiful mind": 135,
  "words on bathroom walls": 111,
  "now is good": 103,
  "the best of me": 118,
  "remember me": 113,
  "brokeback mountain": 134,
  "we live in time": 107,
  "sinister": 109,
  "host": 57,
  "skinamarink": 100,
  "insidious": 103,
  "the exorcism of emily rose": 119,
  "hell house llc": 93,
  "talk to me": 95,
  "my girl 2": 99,
  "closer": 104,
  "requiem for a dream": 102,
  "call me by your name": 132,
  "the green mile": 189,
  "past lives": 106,
  "all about lily chouchou": 146,
  "three colors blue": 98,
  "rain man": 133,
  "punchdrunk love": 95,
  "do the right thing": 120,
  "minari": 115,
  "faces places": 89,
  "frances ha": 86,
  "the perks of being a wallflower": 103,
  "the substance": 141,
  "robber": 96,
  "october": 115,
  "laila majnu": 140,
  "oldboy": 120,
  "borat": 84,
  "the hangover part iii": 100,
  "the hangover part ii": 102,
  "21 jump street": 109,
  "songs my brothers taught me": 98,
  "taste of cherry": 95,
  "the father": 97,
  "blue valentine": 112,
  "american honey": 163,
  "citizen kane": 119,
  "gladiator": 155,
  "city of god": 130,
  "children of men": 109,
  "e.t. the extraterrestrial": 115,
  "the boy in the striped pajamas": 94,
  "the secret life of walter mitty": 114,
  "12 years a slave": 134,
  "moonlight": 111,
  "life is beautiful": 116,
  "the matrix": 136,
  "the internship": 119,
  "inception": 148,
  "interstellar": 169,
  "shutter island": 138,
  "tenet": 150,
  "the conjuring": 112,
  "hereditary": 127,
  "a quiet place": 90,
  "halloween": 91,
  "spirited away": 125,
  "spiderman into the spiderverse": 117,
  "ratatouille": 111,
  "walle": 98,
  "superbad": 113,
  "the hangover": 100,
  "step brothers": 98,
  "dead poets society": 128,
  "coco": 105,
  "10 things i hate about you": 97,
  "about time": 123,
  "crazy rich asians": 120,
  "la la land": 128,
  "howls moving castle": 119,
  "ferris buellers day off": 103
};

function getVerifiedMovieRuntime(title) {
  if (!title) return null;
  const clean = title.toLowerCase().trim().replace(/[':,-]/g, '').replace(/\s+/g, ' ');
  return MOVIE_VERIFIED_RUNTIMES[clean] || null;
}

function applyVerifiedRuntimesToMovies(movies) {
  if (!Array.isArray(movies)) return;
  movies.forEach(m => {
    if (!m || !m.title) return;
    const verified = getVerifiedMovieRuntime(m.title);
    if (verified) {
      m.duration = verified;
    }
  });
}

// =======================================================================
// MODULE: SPIN THE WHEEL & MOVIE SANCTUARY ENGINE
// =======================================================================


const CATEGORY_CONFIG = {
  horror: { name: 'Horror', emoji: '👻', color: '#dc2626', bg: '#fee2e2', border: '#fca5a5' },
  heartfelt: { name: 'Heart felt', emoji: '🥺', color: '#7c3aed', bg: '#ede9fe', border: '#c4b5fd' },
  adventure: { name: 'Adventure', emoji: '🗺️', color: '#059669', bg: '#d1fae5', border: '#6ee7b7' },
  comedy: { name: 'Comedy', emoji: '😂', color: '#d97706', bg: '#fef3c7', border: '#fcd34d' },
  romance: { name: 'Romance', emoji: '💖', color: '#e11d48', bg: '#ffe4e6', border: '#fda4af' },
  feelgood: { name: 'Feel good', emoji: '☀️', color: '#0284c7', bg: '#e0f2fe', border: '#7dd3fc' }
};

const GAME_CATEGORY_CONFIG = {
  action: { name: 'Action / RPG', emoji: '⚔️', color: '#ea580c', bg: '#ffedd5', border: '#fdba74' },
  story: { name: 'Story / Indie', emoji: '📖', color: '#7c3aed', bg: '#ede9fe', border: '#c4b5fd' },
  adventure: { name: 'Open World', emoji: '🗺️', color: '#059669', bg: '#d1fae5', border: '#6ee7b7' },
  horror: { name: 'Horror / Surv', emoji: '👻', color: '#dc2626', bg: '#fee2e2', border: '#fca5a5' },
  coop: { name: 'Co-op / Comp', emoji: '🏆', color: '#d97706', bg: '#fef3c7', border: '#fcd34d' },
  cozy: { name: 'Cozy / Chill', emoji: '☀️', color: '#0284c7', bg: '#e0f2fe', border: '#7dd3fc' }
};

const GAME_STARTER_PACKS = [
  {
    id: 'game-masterpieces',
    name: '🏆 All-Time Masterpieces',
    desc: 'Unforgettable worlds, deep combat, and iconic storytelling.',
    badge: 'Critically Acclaimed',
    movies: [
      { title: 'Red Dead Redemption 2', year: '2018', category: 'adventure', duration: 50, steamAppId: '1174180', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900.jpg' },
      { title: 'ELDEN RING', year: '2022', category: 'action', duration: 60, steamAppId: '1245620', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg' },
      { title: 'The Witcher 3: Wild Hunt', year: '2015', category: 'adventure', duration: 52, steamAppId: '292030', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/library_600x900.jpg' },
      { title: 'God of War', year: '2018', category: 'action', duration: 21, steamAppId: '1593500', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/library_600x900.jpg' },
      { title: "Baldur's Gate 3", year: '2023', category: 'action', duration: 75, steamAppId: '1086940', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/library_600x900.jpg' }
    ]
  },
  {
    id: 'game-cozy',
    name: '☀️ Cozy, Chill & Brain Reset',
    desc: 'Low-stress escapism, relaxing loops, and wholesome atmospheres.',
    badge: 'Pure Comfort',
    movies: [
      { title: 'Stardew Valley', year: '2016', category: 'cozy', duration: 53, steamAppId: '413150', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/library_600x900.jpg' },
      { title: 'Stray', year: '2022', category: 'cozy', duration: 5, steamAppId: '1332010', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/library_600x900.jpg' },
      { title: 'Journey', year: '2012', category: 'cozy', duration: 2, steamAppId: '638230', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/638230/library_600x900.jpg' },
      { title: 'Unpacking', year: '2021', category: 'cozy', duration: 4, steamAppId: '1135690', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1135690/library_600x900.jpg' },
      { title: 'DAVE THE DIVER', year: '2023', category: 'cozy', duration: 24, steamAppId: '1868140', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1868140/library_600x900.jpg' }
    ]
  },
  {
    id: 'game-weekend',
    name: '⚡ Weekend Beats (< 12 Hours)',
    desc: 'Tight, punchy masterpieces you can finish over a single weekend.',
    badge: 'Short & Sweet',
    movies: [
      { title: 'Portal 2', year: '2011', category: 'story', duration: 8, steamAppId: '620', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/library_600x900.jpg' },
      { title: 'Firewatch', year: '2016', category: 'story', duration: 4, steamAppId: '383870', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/383870/library_600x900.jpg' },
      { title: 'INSIDE', year: '2016', category: 'story', duration: 4, steamAppId: '304430', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/304430/library_600x900.jpg' },
      { title: 'What Remains of Edith Finch', year: '2017', category: 'story', duration: 2, steamAppId: '501300', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/501300/library_600x900.jpg' },
      { title: 'Titanfall 2', year: '2016', category: 'action', duration: 6, steamAppId: '1237970', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1237970/library_600x900.jpg' }
    ]
  },
  {
    id: 'game-indie',
    name: '💎 Indie Darlings & Narrative Gems',
    desc: 'Inventive mechanics, emotional narratives, and endless replayability.',
    badge: 'Indie Excellence',
    movies: [
      { title: 'Hades', year: '2020', category: 'action', duration: 22, steamAppId: '1145360', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/library_600x900.jpg' },
      { title: 'Hollow Knight', year: '2017', category: 'adventure', duration: 27, steamAppId: '367520', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900.jpg' },
      { title: 'Celeste', year: '2018', category: 'story', duration: 8, steamAppId: '504230', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/library_600x900.jpg' },
      { title: 'Outer Wilds', year: '2019', category: 'story', duration: 17, steamAppId: '753640', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/library_600x900.jpg' },
      { title: 'Disco Elysium', year: '2019', category: 'story', duration: 23, steamAppId: '632470', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/library_600x900.jpg' }
    ]
  },
  {
    id: 'game-horror',
    name: '👻 Late-Night Survival Horror',
    desc: 'Spine-chilling tension, eerie sound design, and unforgettable scares.',
    badge: 'Play in the Dark',
    movies: [
      { title: 'Resident Evil 4', year: '2023', category: 'horror', duration: 16, steamAppId: '2050650', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/library_600x900.jpg' },
      { title: 'SILENT HILL 2', year: '2024', category: 'horror', duration: 16, steamAppId: '2124490', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/library_600x900.jpg' },
      { title: 'Outlast', year: '2013', category: 'horror', duration: 5, steamAppId: '238320', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/238320/library_600x900.jpg' },
      { title: 'Subnautica', year: '2018', category: 'horror', duration: 30, steamAppId: '264710', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/264710/library_600x900.jpg' },
      { title: 'Little Nightmares II', year: '2021', category: 'horror', duration: 6, steamAppId: '860510', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/860510/library_600x900.jpg' }
    ]
  },
  {
    id: 'game-coop',
    name: '🏆 Co-op & Squad Break Nights',
    desc: 'Jump in with friends or play a quick competitive match after studying.',
    badge: 'Squad Night',
    movies: [
      { title: 'It Takes Two', year: '2021', category: 'coop', duration: 14, steamAppId: '1426210', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/library_600x900.jpg' },
      { title: 'HELLDIVERS 2', year: '2024', category: 'coop', duration: 3, steamAppId: '553850', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/library_600x900.jpg' },
      { title: 'Lethal Company', year: '2023', category: 'coop', duration: 2, steamAppId: '1966720', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1966720/library_600x900.jpg' },
      { title: 'Overcooked! 2', year: '2018', category: 'coop', duration: 8, steamAppId: '728880', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/728880/library_600x900.jpg' },
      { title: 'Phasmophobia', year: '2020', category: 'coop', duration: 2, steamAppId: '739630', poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/739630/library_600x900.jpg' }
    ]
  }
];

const GAME_VERIFIED_PLAYTIMES = {
  'elden ring': 60, 'red dead redemption 2': 50, 'the witcher 3': 52, 'the witcher 3: wild hunt': 52,
  'hades': 22, 'hades ii': 25, 'hollow knight': 27, 'portal 2': 8, 'stardew valley': 53,
  'firewatch': 4, 'inside': 4, 'stray': 5, 'god of war': 21, 'god of war ragnarok': 26,
  'baldurs gate 3': 75, "baldur's gate 3": 75, 'cyberpunk 2077': 26, 'celeste': 8,
  'disco elysium': 23, 'outer wilds': 17, 'subnautica': 30, 'it takes two': 14,
  'valorant': 1, 'counter-strike 2': 1, 'league of legends': 1, 'rocket league': 1,
  'minecraft': 10, 'gta v': 32, 'grand theft auto v': 32, 'life is strange': 14,
  'sekiro': 30, 'sekiro: shadows die twice': 30, 'bloodborne': 33, 'ghost of tsushima': 25,
  'spider-man': 17, "marvel's spider-man remastered": 17, 'resident evil 4': 16,
  'resident evil 2': 9, 'silent hill 2': 16, 'phasmophobia': 2, 'lethal company': 2,
  'helldivers 2': 3, 'terraria': 50, 'slay the spire': 15, 'balatro': 10,
  'dave the diver': 24, 'unpacking': 4, 'journey': 2, 'what remains of edith finch': 2,
  'titanfall 2': 6, 'undertale': 7, 'omori': 21, 'persona 5 royal': 101,
  'the legend of zelda: breath of the wild': 50, 'tears of the kingdom': 59,
  'super mario odyssey': 13, 'outlast': 5, 'little nightmares ii': 6,
  'overcooked 2': 8, 'overcooked! 2': 8, 'chess': 1, 'the last of us part i': 15,
  'the last of us part ii': 24, 'black myth: wukong': 35, 'claire obscur: expedition 33': 30,
  'clair obscur: expedition 33': 30, 'horizon zero dawn': 23, 'doom eternal': 15,
  'control': 12, 'alan wake 2': 19, 'a short hike': 2, 'gris': 4, 'spiritfarer': 25
};

function getVerifiedGamePlaytime(title) {
  if (!title) return null;
  const clean = title.toLowerCase().trim().replace(/[':,!-]/g, '').replace(/\s+/g, ' ');
  for (const [k, v] of Object.entries(GAME_VERIFIED_PLAYTIMES)) {
    if (k.toLowerCase().replace(/[':,!-]/g, '').replace(/\s+/g, ' ') === clean) return v;
  }
  return null;
}

const KNOWN_GAME_CATEGORIES = {
  'resident evil': 'horror', 'silent hill': 'horror', 'outlast': 'horror', 'amnesia': 'horror',
  'alan wake': 'horror', 'alien isolation': 'horror', 'little nightmares': 'horror', 'subnautica': 'horror',
  'dead space': 'horror', 'layers of fear': 'horror', 'soma': 'horror', 'until dawn': 'horror',
  'stardew valley': 'cozy', 'animal crossing': 'cozy', 'unpacking': 'cozy', 'journey': 'cozy',
  'a short hike': 'cozy', 'spiritfarer': 'cozy', 'stray': 'cozy', 'dave the diver': 'cozy',
  'slime rancher': 'cozy', 'powerwash': 'cozy', 'tetris': 'cozy', 'gris': 'cozy', 'coffee talk': 'cozy',
  'it takes two': 'coop', 'valorant': 'coop', 'counter-strike': 'coop', 'league of legends': 'coop',
  'overwatch': 'coop', 'apex legends': 'coop', 'rocket league': 'coop', 'helldivers': 'coop',
  'lethal company': 'coop', 'phasmophobia': 'coop', 'overcooked': 'coop', 'among us': 'coop',
  'portal 2': 'story', 'life is strange': 'story', 'firewatch': 'story', 'disco elysium': 'story',
  'outer wilds': 'story', 'celeste': 'story', 'undertale': 'story', 'omori': 'story', 'inside': 'story',
  'what remains of edith finch': 'story', 'the last of us': 'story', 'detroit': 'story',
  'red dead redemption': 'adventure', 'the witcher': 'adventure', 'grand theft auto': 'adventure',
  'gta': 'adventure', 'zelda': 'adventure', 'spider-man': 'adventure', 'ghost of tsushima': 'adventure',
  'hollow knight': 'adventure', 'horizon': 'adventure', 'minecraft': 'adventure', 'terraria': 'adventure',
  'elden ring': 'action', 'sekiro': 'action', 'bloodborne': 'action', 'dark souls': 'action',
  'god of war': 'action', 'hades': 'action', 'cyberpunk 2077': 'action', 'doom': 'action',
  'devil may cry': 'action', 'black myth': 'action', 'titanfall': 'action', 'persona': 'action',
  "baldur's gate": 'action', 'baldurs gate': 'action'
};

function detectGameCategory(title, desc = '', extract = '') {
  const cleanTitle = (title || '').toLowerCase().trim();
  for (const [key, cat] of Object.entries(KNOWN_GAME_CATEGORIES)) {
    if (cleanTitle.includes(key)) return cat;
  }
  const text = (title + ' ' + desc + ' ' + extract).toLowerCase();
  const scores = { horror: 0, cozy: 0, coop: 0, story: 0, adventure: 0, action: 0 };
  const count = (re) => (text.match(re) || []).length;
  scores.horror += count(/\b(horror|survival horror|zombie|ghost|psychological horror|scary|haunt|terror|monster)\b/g) * 5;
  scores.cozy += count(/\b(cozy|farming|life sim|relaxing|casual|wholesome|cute|chill|city builder|puzzle)\b/g) * 4.5;
  scores.coop += count(/\b(multiplayer|co-op|online pvp|esports|tactical shooter|battle royale|competitive|party game|team)\b/g) * 4.5;
  scores.story += count(/\b(narrative|story rich|visual novel|indie|choices matter|walking simulator|detective|mystery)\b/g) * 4;
  scores.adventure += count(/\b(open world|exploration|sandbox|metroidvania|survival|craft|adventure)\b/g) * 3.5;
  scores.action += count(/\b(action|rpg|role-playing|souls-like|combat|shooter|fps|hack and slash|roguelike|strategy)\b/g) * 3.5;

  let best = 'action';
  let max = 0;
  for (const [k, v] of Object.entries(scores)) {
    if (v > max) { max = v; best = k; }
  }
  return best;
}

const INSTANT_POPULAR_GAMES = [
  { id: 'steam-1245620', steamAppId: '1245620', title: 'ELDEN RING', year: '2022', category: 'action', duration: 60, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg', stars: 'FromSoftware • Action RPG' },
  { id: 'steam-1174180', steamAppId: '1174180', title: 'Red Dead Redemption 2', year: '2018', category: 'adventure', duration: 50, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg', stars: 'Rockstar Games • Open World' },
  { id: 'steam-1145360', steamAppId: '1145360', title: 'Hades', year: '2020', category: 'action', duration: 22, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg', stars: 'Supergiant Games • Roguelike' },
  { id: 'steam-367520', steamAppId: '367520', title: 'Hollow Knight', year: '2017', category: 'adventure', duration: 27, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg', stars: 'Team Cherry • Metroidvania' },
  { id: 'steam-413150', steamAppId: '413150', title: 'Stardew Valley', year: '2016', category: 'cozy', duration: 53, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg', stars: 'ConcernedApe • Cozy Sim' },
  { id: 'steam-1091500', steamAppId: '1091500', title: 'Cyberpunk 2077', year: '2020', category: 'action', duration: 26, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg', stars: 'CD PROJEKT RED • Sci-Fi RPG' },
  { id: 'steam-292030', steamAppId: '292030', title: 'The Witcher 3: Wild Hunt', year: '2015', category: 'adventure', duration: 52, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg', stars: 'CD PROJEKT RED • Fantasy RPG' },
  { id: 'steam-1086940', steamAppId: '1086940', title: "Baldur's Gate 3", year: '2023', category: 'action', duration: 75, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg', stars: 'Larian Studios • CRPG' },
  { id: 'steam-1593500', steamAppId: '1593500', title: 'God of War', year: '2018', category: 'action', duration: 21, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg', stars: 'Santa Monica Studio • Action' },
  { id: 'steam-2215430', steamAppId: '2215430', title: 'Ghost of Tsushima', year: '2020', category: 'adventure', duration: 25, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/header.jpg', stars: 'Sucker Punch • Open World' },
  { id: 'steam-814380', steamAppId: '814380', title: 'Sekiro: Shadows Die Twice', year: '2019', category: 'action', duration: 30, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg', stars: 'FromSoftware • Action' },
  { id: 'steam-620', steamAppId: '620', title: 'Portal 2', year: '2011', category: 'story', duration: 8, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/header.jpg', stars: 'Valve • Puzzle Story' },
  { id: 'steam-504230', steamAppId: '504230', title: 'Celeste', year: '2018', category: 'story', duration: 8, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg', stars: 'Maddy Makes Games • Indie' },
  { id: 'steam-753640', steamAppId: '753640', title: 'Outer Wilds', year: '2019', category: 'story', duration: 17, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/header.jpg', stars: 'Mobius Digital • Mystery' },
  { id: 'steam-632470', steamAppId: '632470', title: 'Disco Elysium', year: '2019', category: 'story', duration: 23, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/header.jpg', stars: 'ZA/UM • Detective RPG' },
  { id: 'steam-319630', steamAppId: '319630', title: 'Life is Strange', year: '2015', category: 'story', duration: 14, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/319630/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/319630/header.jpg', stars: 'DONTNOD • Episodic Story' },
  { id: 'steam-1332010', steamAppId: '1332010', title: 'Stray', year: '2022', category: 'cozy', duration: 5, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/header.jpg', stars: 'BlueTwelve Studio • Adventure' },
  { id: 'steam-383870', steamAppId: '383870', title: 'Firewatch', year: '2016', category: 'story', duration: 4, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/383870/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/383870/header.jpg', stars: 'Campo Santo • Mystery' },
  { id: 'steam-1426210', steamAppId: '1426210', title: 'It Takes Two', year: '2021', category: 'coop', duration: 14, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/header.jpg', stars: 'Hazelight • Co-op Adventure' },
  { id: 'steam-2050650', steamAppId: '2050650', title: 'Resident Evil 4', year: '2023', category: 'horror', duration: 16, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg', stars: 'Capcom • Survival Horror' },
  { id: 'steam-2124490', steamAppId: '2124490', title: 'SILENT HILL 2', year: '2024', category: 'horror', duration: 16, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/header.jpg', stars: 'Bloober Team • Horror' },
  { id: 'steam-264710', steamAppId: '264710', title: 'Subnautica', year: '2018', category: 'horror', duration: 30, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/264710/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/264710/header.jpg', stars: 'Unknown Worlds • Ocean Survival' },
  { id: 'steam-2379780', steamAppId: '2379780', title: 'Balatro', year: '2024', category: 'cozy', duration: 10, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/header.jpg', stars: 'LocalThunk • Deckbuilder' },
  { id: 'steam-553850', steamAppId: '553850', title: 'HELLDIVERS 2', year: '2024', category: 'coop', duration: 3, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/header.jpg', stars: 'Arrowhead • Co-op Shooter' },
  { id: 'steam-271590', steamAppId: '271590', title: 'Grand Theft Auto V', year: '2015', category: 'adventure', duration: 32, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg', stars: 'Rockstar North • Open World' },
  { id: 'steam-1817070', steamAppId: '1817070', title: "Marvel's Spider-Man", year: '2018', category: 'adventure', duration: 17, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1817070/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1817070/header.jpg', stars: 'Insomniac Games • Action-Adventure' },
  { id: 'steam-1903340', steamAppId: '1903340', title: 'Clair Obscur: Expedition 33', year: '2025', category: 'action', duration: 30, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1903340/library_600x900.jpg', fallbackPoster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1903340/header.jpg', stars: 'Sandfall Interactive • RPG' },
  { id: 'inst-minecraft', title: 'Minecraft', year: '2011', category: 'adventure', duration: 10, poster: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Minecraft_Logo_%28higher_quality%29.png', stars: 'Mojang • Sandbox Survival' },
  { id: 'inst-valorant', title: 'Valorant', year: '2020', category: 'coop', duration: 1, poster: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Valorant_logo_-_pink_color_version.svg/500px-Valorant_logo_-_pink_color_version.svg.png', stars: 'Riot Games • Tactical FPS' },
  { id: 'inst-zelda-botw', title: 'The Legend of Zelda: Breath of the Wild', year: '2017', category: 'adventure', duration: 50, poster: 'https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg', stars: 'Nintendo • Open World' },
  { id: 'inst-bloodborne', title: 'Bloodborne', year: '2015', category: 'action', duration: 33, poster: 'https://upload.wikimedia.org/wikipedia/en/6/68/Bloodborne_Cover_Wallpaper.jpg', stars: 'FromSoftware • PS4 Action RPG' },
  { id: 'inst-tlou', title: 'The Last of Us', year: '2013', category: 'story', duration: 15, poster: 'https://upload.wikimedia.org/wikipedia/en/4/46/Video_Game_Cover_-_The_Last_of_Us.jpg', stars: 'Naughty Dog • Action-Adventure' },
  { id: 'inst-gtasa', title: 'Grand Theft Auto: San Andreas', year: '2004', category: 'adventure', duration: 30, poster: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1547000/library_600x900.jpg', stars: 'Rockstar North • Open World' }
];

function isGamesWheel() {
  return AppState.wheelState?.activeWheelType === 'games';
}

function getActiveMediaWheelType() {
  const t = AppState.wheelState?.activeWheelType || 'movies';
  if (t === 'games') return 'games';
  if (t === 'dinner' || t === 'break') return t;
  return 'movies';
}

function getActiveCategoryConfig() {
  return isGamesWheel() ? GAME_CATEGORY_CONFIG : CATEGORY_CONFIG;
}

function getActiveCollection() {
  if (!AppState.wheelState) return [];
  if (isGamesWheel()) {
    if (!Array.isArray(AppState.wheelState.games)) AppState.wheelState.games = [];
    return AppState.wheelState.games;
  }
  if (!Array.isArray(AppState.wheelState.movies)) AppState.wheelState.movies = [];
  return AppState.wheelState.movies;
}

function getWheelModeFields() {
  if (isGamesWheel()) {
    return {
      catFilterKey: 'gameCategoryFilter',
      selCatsKey: 'gameSelectedCategories',
      durFilterKey: 'gameDurationFilter',
      customMaxKey: 'gameCustomMaxDuration',
      hideKey: 'gameHideWatched',
      elimKey: 'gameEliminationMode',
      elimIdsKey: 'eliminatedGameIds',
      searchKey: 'gameSearchQuery',
      defaultDuration: 20,
      shortThreshold: 15,
      unit: 'h',
      emoji: '🎮',
      nounSingular: 'Game',
      nounPlural: 'Games',
      doneVerb: 'Played'
    };
  }
  return {
    catFilterKey: 'categoryFilter',
    selCatsKey: 'selectedCategories',
    durFilterKey: 'durationFilter',
    customMaxKey: 'customMaxDuration',
    hideKey: 'hideWatched',
    elimKey: 'eliminationMode',
    elimIdsKey: 'eliminatedMovieIds',
    searchKey: 'searchQuery',
    defaultDuration: 110,
    shortThreshold: 100,
    unit: 'm',
    emoji: '🎬',
    nounSingular: 'Movie',
    nounPlural: 'Movies',
    doneVerb: 'Watched'
  };
}


const MOVIE_STARTER_PACKS = [
  {
    id: 'scifi-mind',
    name: '🧠 Mind-Bending Sci-Fi & Heists',
    desc: 'Cinematic masterclasses with twists, deep physics, and high stakes.',
    badge: 'Nolan & Visionaries',
    movies: [
      { title: 'Inception', year: '2010', category: 'adventure', duration: 148, poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg' },
      { title: 'Interstellar', year: '2014', category: 'adventure', duration: 169, poster: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg' },
      { title: 'The Matrix', year: '1999', category: 'adventure', duration: 136, poster: 'https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_.jpg' },
      { title: 'Shutter Island', year: '2010', category: 'heartfelt', duration: 138, poster: 'https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGc@._V1_.jpg' },
      { title: 'Tenet', year: '2020', category: 'adventure', duration: 150, poster: 'https://m.media-amazon.com/images/M/MV5BYzUzOTA5ZTMtMTdlZS00MmQ5LWFmNjEtMjE5MTczN2RjNjE3XkEyXkFqcGc@._V1_.jpg' }
    ]
  },
  {
    id: 'spooky-horror',
    name: '🎃 Spooky Season Essentials',
    desc: 'Chilling hauntings, supernatural tension, and heart-pounding terror.',
    badge: 'Horror Night',
    movies: [
      { title: 'The Conjuring', year: '2013', category: 'horror', duration: 112, poster: 'https://m.media-amazon.com/images/M/MV5BOTRkMDlmZWEtMzQyYy00YzgyLTgwM2QtNzgxYmUwNGQxZmVmXkEyXkFqcGc@._V1_.jpg' },
      { title: 'Hereditary', year: '2018', category: 'horror', duration: 127, poster: 'https://m.media-amazon.com/images/M/MV5BOTU5MDg3OGItZWQ1Ny00ZGVmLTg2YTUtMzBkYzQ1YWIwZjlhXkEyXkFqcGc@._V1_.jpg' },
      { title: 'A Quiet Place', year: '2018', category: 'horror', duration: 90, poster: 'https://m.media-amazon.com/images/M/MV5BMjI0MDMzNTQ0M15BMl5BanBnXkFtZTgwMTM5NzM3NDM@._V1_.jpg' },
      { title: 'Halloween', year: '1978', category: 'horror', duration: 91, poster: 'https://m.media-amazon.com/images/M/MV5BNzFjZmM1ODgtNDUxMC00NGFmLTlhOWItMmE3NDI5PJkEyXkFqcGc@._V1_.jpg' },
      { title: 'Insidious', year: '2010', category: 'horror', duration: 103, poster: 'https://m.media-amazon.com/images/M/MV5BMTYyOTAxMDA0OF5BMl5BanBnXkFtZTcwNzgwNTc1NA@@._V1_.jpg' }
    ]
  },
  {
    id: 'cozy-anime',
    name: '🎨 Studio Ghibli & Cozy Animation',
    desc: 'Heartwarming art, magical comfort, and beautiful storytelling.',
    badge: 'Pure Comfort',
    movies: [
      { title: 'Spirited Away', year: '2001', category: 'feelgood', duration: 125, poster: 'https://m.media-amazon.com/images/M/MV5BNTEyNmEwOWUtYzkyOC00ZTQ4LTllZmUtMjk0Y2YwOGUzYjRiXkEyXkFqcGc@._V1_.jpg' },
      { title: 'Howl\'s Moving Castle', year: '2004', category: 'feelgood', duration: 119, poster: 'https://m.media-amazon.com/images/M/MV5BNmM4YTFmMmItMGE3Yy00MmRkLTlmZGEtMzZlOTQzYjk3MzA2XkEyXkFqcGc@._V1_.jpg' },
      { title: 'Spider-Man: Into the Spider-Verse', year: '2018', category: 'adventure', duration: 117, poster: 'https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgyNV5BMl5BanBnXkFtZTgwNjkwNTM0NjM@._V1_.jpg' },
      { title: 'Ratatouille', year: '2007', category: 'feelgood', duration: 111, poster: 'https://m.media-amazon.com/images/M/MV5BMTMzODU0NTkxMF5BMl5BanBnXkFtZTcwMDg5ODYzMw@@._V1_.jpg' },
      { title: 'WALL-E', year: '2008', category: 'feelgood', duration: 98, poster: 'https://m.media-amazon.com/images/M/MV5BMjExMTg5OTU0NF5BMl5BanBnXkFtZTcwMjMxMzMzMw@@._V1_.jpg' }
    ]
  },
  {
    id: 'classic-laughs',
    name: '😂 Classic Laughs & Buddy Comedies',
    desc: 'Hilarious one-liners, unhinged chaos, and instant stress relievers.',
    badge: 'Pure Comedy',
    movies: [
      { title: 'Superbad', year: '2007', category: 'comedy', duration: 113, poster: 'https://m.media-amazon.com/images/M/MV5BMTc0NjIyNDExMV5BMl5BanBnXkFtZTcwMzk5MzgyMQ@@._V1_.jpg' },
      { title: 'The Hangover', year: '2009', category: 'comedy', duration: 100, poster: 'https://m.media-amazon.com/images/M/MV5BNGQwZjg5YmYtY2VkNC00NzliLTljYTctNzI5NmU3MjE2ODQzXkEyXkFqcGc@._V1_.jpg' },
      { title: '21 Jump Street', year: '2012', category: 'comedy', duration: 109, poster: 'https://m.media-amazon.com/images/M/MV5BMTc3NzQ3OTg3NF5BMl5BanBnXkFtZTcwMjk5OTcxNw@@._V1_.jpg' },
      { title: 'Step Brothers', year: '2008', category: 'comedy', duration: 98, poster: 'https://m.media-amazon.com/images/M/MV5BODViZDg3NGYtM2I0YS00MWVjLTg2YzktODlkYmY1YjVjZDg2XkEyXkFqcGc@._V1_.jpg' },
      { title: 'Ferris Bueller\'s Day Off', year: '1986', category: 'comedy', duration: 103, poster: 'https://m.media-amazon.com/images/M/MV5BMDA0NjZhZWUtNmI2NC00MmFjLTgwZDYtYzVjZmNhNmMzOTE1XkEyXkFqcGc@._V1_.jpg' }
    ]
  },
  {
    id: 'heartfelt-dramas',
    name: '🥺 Deep Tearjerkers & Life Stories',
    desc: 'Profound, emotionally resonant masterpieces that leave you deeply moved.',
    badge: 'Emotional & Moving',
    movies: [
      { title: 'Dead Poets Society', year: '1989', category: 'heartfelt', duration: 128, poster: 'https://m.media-amazon.com/images/M/MV5BNDExMTBlZTYtZGFjNC00MTU2LWI3ZGMtNTQ4ODY0OTliNDU5XkEyXkFqcGc@._V1_.jpg' },
      { title: 'Good Will Hunting', year: '1997', category: 'heartfelt', duration: 126, poster: 'https://m.media-amazon.com/images/M/MV5BOTI0MzcxMTYtZDVkMy00NjY1LTgyMTYtZmUxN2M3NmQ2NWJhXkEyXkFqcGc@._V1_.jpg' },
      { title: 'Coco', year: '2017', category: 'heartfelt', duration: 105, poster: 'https://m.media-amazon.com/images/M/MV5BYjQ5NjM0Y2YtNjZkNC00ZDhkLWJjMWItN2QyNzFkZTFjMWY1XkEyXkFqcGc@._V1_.jpg' },
      { title: 'The Green Mile', year: '1999', category: 'heartfelt', duration: 189, poster: 'https://m.media-amazon.com/images/M/MV5BMTUxMzQyNjA5MF5BMl5BanBnXkFtZTYwOTU2NTY3._V1_.jpg' },
      { title: 'Schindler\'s List', year: '1993', category: 'heartfelt', duration: 195, poster: 'https://m.media-amazon.com/images/M/MV5BNjM1ZDQxYWUtMzQyZS00MTE1LWJmZGYtNGUyNTdlYjM3ZmVmXkEyXkFqcGc@._V1_.jpg' }
    ]
  },
  {
    id: 'comfort-romcoms',
    name: '💖 Comfort 2000s Rom-Coms',
    desc: 'Charming love stories, butterflies, witty banter, and happy endings.',
    badge: 'Romance & Warmth',
    movies: [
      { title: '10 Things I Hate About You', year: '1999', category: 'romance', duration: 97, poster: 'https://m.media-amazon.com/images/M/MV5BMmVhOGJiZDYtMmEzYS00YTZkLTgwZWMtOGFjYzY0OTRhZTU4XkEyXkFqcGc@._V1_.jpg' },
      { title: 'About Time', year: '2013', category: 'romance', duration: 123, poster: 'https://m.media-amazon.com/images/M/MV5BMTA4Yjk0GWUtZDEzYi00YzCmLTk3YWUtYjFiMWJmYWY1MS00XkEyXkFqcGc@._V1_.jpg' },
      { title: 'Crazy Rich Asians', year: '2018', category: 'romance', duration: 120, poster: 'https://m.media-amazon.com/images/M/MV5BMTYxNDMyOTAxN15BMl5BanBnXkFtZTgwMDg1ODYzNTM@._V1_.jpg' },
      { title: 'La La Land', year: '2016', category: 'romance', duration: 128, poster: 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_.jpg' },
      { title: 'The Notebook', year: '2004', category: 'romance', duration: 124, poster: 'https://m.media-amazon.com/images/M/MV5BMTk3OTM5Nzg5M15BMl5BanBnXkFtZTYwMzA0ODI3._V1_.jpg' }
    ]
  }
];

let wheelCurrentAngle = 0;
let wheelIsSpinning = false;
let wheelAnimFrame = null;
let currentCategorizeMovie = null;
let selectedCatModalCategory = 'auto';
let detectedCatModalCategory = 'adventure';
let currentWinnerItem = null;
let movieSearchDebounceTimer = null;
let movieSearchSequence = 0;
let lastTickSliceIndex = -1;

// 400+ Curated Movie Title Knowledge Base for Instant & 100% Accurate Categorization
const KNOWN_MOVIE_CATEGORIES = {
  // Horror
  'fightclub': 'adventure', 'thebreakfastclub': 'heartfelt',
  'theconjuring': 'horror', 'conjuring': 'horror', 'theconjuring2': 'horror', 'theconjuringthedevilmademedoit': 'horror',
  'annabelle': 'horror', 'annabellecreation': 'horror', 'annabellecomeshome': 'horror', 'thenun': 'horror', 'thenun2': 'horror',
  'insidious': 'horror', 'insidiouschapter2': 'horror', 'insidiouschapter3': 'horror', 'insidiousthelastkey': 'horror', 'insidiousthereddoor': 'horror',
  'sinister': 'horror', 'sinister2': 'horror', 'hereditary': 'horror', 'midsommar': 'horror',
  'getout': 'horror', 'us': 'horror', 'nope': 'horror', 'aquietplace': 'horror', 'aquietplacepartii': 'horror', 'aquietplacedayone': 'horror',
  'it': 'horror', 'itchaptertwo': 'horror', 'theshining': 'horror', 'doctorsleep': 'horror',
  'psycho': 'horror', 'halloween': 'horror', 'halloweenends': 'horror', 'halloweenkills': 'horror',
  'scream': 'horror', 'scream2': 'horror', 'scream3': 'horror', 'scream4': 'horror', 'screamvi': 'horror', 'scream7': 'horror',
  'theexorcist': 'horror', 'exorcistbeliever': 'horror', 'saw': 'horror', 'saw2': 'horror', 'saw3': 'horror', 'sawx': 'horror', 'jigsaw': 'horror',
  'alien': 'horror', 'aliens': 'horror', 'alien3': 'horror', 'alienresurrection': 'horror', 'alienromulus': 'horror',
  'smile': 'horror', 'smile2': 'horror', 'barbarian': 'horror', 'talktome': 'horror',
  'terrifier': 'horror', 'terrifier2': 'horror', 'terrifier3': 'horror', 'longlegs': 'horror', 'nosferatu': 'horror',
  '28dayslater': 'horror', '28weekslater': 'horror', 'traintobusan': 'horror', 'coraline': 'horror', 'thething': 'horror',
  'dontbreathe': 'horror', 'thecabininthewoods': 'horror', 'thebabadook': 'horror', 'paranormalactivity': 'horror',
  'thering': 'horror', 'thegrudge': 'horror', 'blairwitchproject': 'horror', 'evildeadrise': 'horror', 'evildead': 'horror',
  'lightsout': 'horror', 'split': 'horror', 'texaschainsawmassacre': 'horror', 'chucky': 'horror', 'childsplay': 'horror',
  'candyman': 'horror', 'themist': 'horror', 'dracula': 'horror', 'frankenstein': 'horror', 'theomen': 'horror',
  'thefirstomen': 'horror', 'ouija': 'horror', 'ouijaoriginofevil': 'horror', 'hostel': 'horror', 'carrie': 'horror',
  'misery': 'horror', 'thewitch': 'horror', 'cloverfield': 'horror', '10cloverfieldlane': 'horror', 'birdbox': 'horror',
  'fresh': 'horror', 'x': 'horror', 'pearl': 'horror', 'maxxxine': 'horror', 'imaculada': 'horror', 'immaculate': 'horror',

  // Comedy
  'superbad': 'comedy', 'borat': 'comedy', 'boratsubsequentmoviefilm': 'comedy',
  'thehangover': 'comedy', 'thehangoverpartii': 'comedy', 'thehangoverpartiii': 'comedy',
  '21jumpstreet': 'comedy', '22jumpstreet': 'comedy', 'stepbrothers': 'comedy', 'anchorman': 'comedy',
  'anchorman2': 'comedy', 'dumbanddumber': 'comedy', 'groundhogday': 'comedy', 'ghostbusters': 'comedy',
  'bridesmaids': 'comedy', 'meangirls': 'comedy', 'clueless': 'comedy', 'ferrisbueller': 'comedy',
  'ferrisbuellersdayoff': 'comedy', 'schoolofrock': 'comedy', 'tropicthunder': 'comedy', 'shaunofthedead': 'comedy',
  'hotfuzz': 'comedy', 'thebiglebowski': 'comedy', 'austinpowers': 'comedy', 'rushhour': 'comedy',
  'rushhour2': 'comedy', 'rushhour3': 'comedy', 'ted': 'comedy', 'ted2': 'comedy', 'meettheparents': 'comedy',
  'meetthefockers': 'comedy', 'zoolander': 'comedy', 'brucealmighty': 'comedy', 'liarliar': 'comedy',
  'themask': 'comedy', 'aceventura': 'comedy', 'gamenight': 'comedy', 'booksmart': 'comedy',
  'knivesout': 'comedy', 'glassonion': 'comedy', 'deadpool': 'comedy', 'deadpool2': 'comedy',
  'deadpoolwolverine': 'comedy', 'deadpoolandwolverine': 'comedy', 'whitechicks': 'comedy',
  'werethemillers': 'comedy', 'wearethemillers': 'comedy', 'bottoms': 'comedy', 'theholdovers': 'comedy',
  'crazyrichasians': 'comedy', 'horriblebosses': 'comedy', 'grownups': 'comedy', 'grownups2': 'comedy',
  'barbie': 'comedy', 'beetlejuice': 'comedy', 'beetlejuicebeetlejuice': 'comedy', 'backtothefuture': 'comedy',
  'homealone': 'comedy', 'homealone2': 'comedy', 'airplane': 'comedy', 'montypython': 'comedy',
  'jackass': 'comedy', 'eurotrip': 'comedy', 'americanpie': 'comedy', 'scarymovie': 'comedy',

  // Romance
  'thenotebook': 'romance', 'titanic': 'romance', 'lalaland': 'romance', 'prideandprejudice': 'romance',
  'mebeforeyou': 'romance', 'abouttime': 'romance', '500daysofsummer': 'romance', 'beforesunrise': 'romance',
  'beforesunset': 'romance', 'beforemidnight': 'romance', 'eternalsunshineofthespotlessmind': 'romance',
  'nottinghill': 'romance', 'prettywoman': 'romance', '10thingsihateaboutyou': 'romance',
  'toalltheboysivelovedbefore': 'romance', 'crazystupidlove': 'romance', 'whenharrymetsally': 'romance',
  'callmebyyourname': 'romance', 'astarisborn': 'romance', 'portraitofaladyonfire': 'romance',
  'romanholiday': 'romance', 'casablanca': 'romance', 'anyonebutyou': 'romance', 'thefaultinourstars': 'romance',
  'silverliningsplaybook': 'romance', 'twilight': 'romance', 'thetwilightsaga': 'romance',
  'youvegotmail': 'romance', 'sleeplessinseattle': 'romance', 'grease': 'romance', 'thevow': 'romance',
  'dearjohn': 'romance', 'allofusstrangers': 'romance', 'pastlives': 'romance', 'carol': 'romance',
  'theideayou': 'romance', 'theideaofyou': 'romance', 'brokebackmountain': 'romance', 'dirtydancing': 'romance',
  'amomenttoremember': 'romance', 'inmoodforlove': 'romance', 'inthemoodforlove': 'romance',

  // Heartfelt (Sad, Tearjerker, Poignant Drama)
  'thefather': 'heartfelt', 'thewhale': 'heartfelt', 'manchesterbythesea': 'heartfelt',
  'bluevalentine': 'heartfelt', 'requiemforadream': 'heartfelt', 'abeautifulmind': 'heartfelt',
  'thepursuitofhappyness': 'heartfelt', 'schindlerslist': 'heartfelt', '12yearsaslave': 'heartfelt',
  'thegreenmile': 'heartfelt', 'lifeisbeautiful': 'heartfelt', 'graveofthefireflies': 'heartfelt',
  'deadpoetssociety': 'heartfelt', 'moonlight': 'heartfelt', 'room': 'heartfelt',
  'thepianist': 'heartfelt', 'bridgetoterabithia': 'heartfelt', 'marleyandme': 'heartfelt',
  'hachiadogstale': 'heartfelt', 'goodwillhunting': 'heartfelt', 'aftersun': 'heartfelt',
  'cinemaparadiso': 'heartfelt', 'tasteofcherry': 'heartfelt', 'songsmybrotherstaughtme': 'heartfelt',
  'thetreeoflife': 'heartfelt', 'americanhoney': 'heartfelt', 'thebansheesofinisherin': 'heartfelt',
  'nomadland': 'heartfelt', 'theironclaw': 'heartfelt', 'zoneofinterest': 'heartfelt',
  'thezoneofinterest': 'heartfelt', 'coda': 'heartfelt', 'philadelphia': 'heartfelt',
  'stillalice': 'heartfelt', 'precious': 'heartfelt', 'whiplash': 'heartfelt', 'joker': 'heartfelt',
  'amadeus': 'heartfelt', 'forrestgump': 'heartfelt', 'theelephantman': 'heartfelt',
  'close': 'heartfelt', 'monster': 'heartfelt', 'dallasbuyersclub': 'heartfelt',

  // Feel Good (Joyful, Wholesome, Inspiring, Animated)
  'paddington': 'feelgood', 'paddington2': 'feelgood', 'amelie': 'feelgood', 'littlemisssunshine': 'feelgood',
  'theintouchables': 'feelgood', 'thesecretlifeofwaltermitty': 'feelgood', 'theterminal': 'feelgood',
  'chef': 'feelgood', 'singstreet': 'feelgood', 'wonka': 'feelgood', 'thegreatestshowman': 'feelgood',
  'spiritedaway': 'feelgood', 'myneighbortotoro': 'feelgood', 'kikisdeliveryservice': 'feelgood',
  'coco': 'feelgood', 'up': 'feelgood', 'insideout': 'feelgood', 'insideout2': 'feelgood',
  'findingnemo': 'feelgood', 'findingdory': 'feelgood', 'toystory': 'feelgood', 'toystory2': 'feelgood',
  'toystory3': 'feelgood', 'toystory4': 'feelgood', 'walle': 'feelgood', 'ratatouille': 'feelgood',
  'monstersinc': 'feelgood', 'theincredibles': 'feelgood', 'theincredibles2': 'feelgood',
  'shrek': 'feelgood', 'shrek2': 'feelgood', 'kungfupanda': 'feelgood', 'kungfupanda2': 'feelgood',
  'howtotrainyourdragon': 'feelgood', 'moana': 'feelgood', 'moana2': 'feelgood', 'frozen': 'feelgood',
  'frozen2': 'feelgood', 'tangled': 'feelgood', 'zootopia': 'feelgood', 'encanto': 'feelgood',
  'despicableme': 'feelgood', 'minions': 'feelgood', 'thelionking': 'feelgood', 'aladdin': 'feelgood',
  'beautyandthebeast': 'feelgood', 'soul': 'feelgood', 'luca': 'feelgood', 'turningred': 'feelgood',
  'theinternship': 'feelgood', 'cars': 'feelgood', 'cars2': 'feelgood', 'thesupermariobrosmovie': 'feelgood',
  'elemental': 'feelgood', 'sing': 'feelgood', 'sing2': 'feelgood', 'peanutbutterfalcon': 'feelgood',

  // Adventure (Action, Sci-Fi, Epic, Superhero)
  'inception': 'adventure', 'interstellar': 'adventure', 'thedarkknight': 'adventure',
  'thedarkknightrises': 'adventure', 'batmanbegins': 'adventure', 'thebatman': 'adventure',
  'avatar': 'adventure', 'avatarthewayofwater': 'adventure', 'avengersendgame': 'adventure',
  'avengersinfinitywar': 'adventure', 'avengers': 'adventure', 'theavengers': 'adventure',
  'ironman': 'adventure', 'spiderman': 'adventure', 'spidermannowayhome': 'adventure',
  'spidermanintothespiderverse': 'adventure', 'spidermanacrossthespiderverse': 'adventure',
  'gladiator': 'adventure', 'gladiator2': 'adventure', 'dune': 'adventure', 'duneparttwo': 'adventure',
  'madmaxfuryroad': 'adventure', 'furiosa': 'adventure', 'thematrix': 'adventure', 'thematrixreloaded': 'adventure',
  'jurassicpark': 'adventure', 'jurassicworld': 'adventure', 'starwars': 'adventure', 'starwarstheempirestrikesback': 'adventure',
  'thelordoftherings': 'adventure', 'thelordoftheringsthefellowshipofthering': 'adventure', 'thelordoftheringsthetwotowers': 'adventure', 'thelordoftheringsthereturnoftheking': 'adventure',
  'harrypotter': 'adventure', 'indianajones': 'adventure', 'topgun': 'adventure', 'topgunmaverick': 'adventure',
  'missionimpossible': 'adventure', 'johnwick': 'adventure', 'piratesofthecaribbean': 'adventure',
  'thehungergames': 'adventure', 'edgeoftomorrow': 'adventure', 'tenet': 'adventure',
  'oppenheimer': 'adventure', 'killbill': 'adventure', '1917': 'adventure', '300': 'adventure',
  'citizenkane': 'adventure', 'cityofgod': 'adventure', 'monkeyman': 'adventure', 'civilwar': 'adventure',
  'blackpanther': 'adventure', 'guardiansofthegalaxy': 'adventure', 'thorragnarok': 'adventure',
  'transformers': 'adventure', 'fastandfurious': 'adventure', 'everythingeverywhereallatonce': 'adventure'
};

function detectMovieCategory(title = '', desc = '', extract = '') {
  const cleanTitle = (title || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  // 1. Direct dictionary match (instant 0ms precision)
  if (KNOWN_MOVIE_CATEGORIES[cleanTitle]) {
    return KNOWN_MOVIE_CATEGORIES[cleanTitle];
  }

  // 2. Prefix or substring match in knowledge base
  for (const [k, cat] of Object.entries(KNOWN_MOVIE_CATEGORIES)) {
    if (k.length >= 4 && (cleanTitle.startsWith(k) || cleanTitle.includes(k))) {
      return cat;
    }
  }

  // 3. Multi-Factor Keyword Scoring
  const text = (title + ' ' + desc + ' ' + extract).toLowerCase();
  const scores = { horror: 0, heartfelt: 0, romance: 0, comedy: 0, feelgood: 0, adventure: 0 };
  const countMatches = (regex) => (text.match(regex) || []).length;

  scores.horror += countMatches(/\b(horror|slasher|supernatural|haunted|ghost|demon|zombie|gore|terrifying|occult|creepy|exorcist|vampire|monsters|monster|psychological horror|jumpscare|sinister|evil|curse|bloody|spooky)\b/g) * 5;
  scores.romance += countMatches(/\b(romantic|romance|love story|falls in love|lovers|rom-com|valentines|dating|romantic comedy|romantic drama|courtship|love|wedding|passion|honeymoon)\b/g) * 4.5;
  scores.comedy += countMatches(/\b(comedy|satire|parody|slapstick|buddy comedy|hilarious|sitcom|humor|laughs|black comedy|mockumentary|action comedy|funny|spoof|absurd|gags|laugh)\b/g) * 4.5;
  scores.feelgood += countMatches(/\b(animated|animation|feel-good|heartwarming|inspirational|whimsical|pixar|disney|ghibli|uplifting|family film|family|musical|wholesome|cheerful|charming|joyful)\b/g) * 4;
  scores.heartfelt += countMatches(/\b(tearjerker|tragic|tragedy|heartbreaking|grief|terminal|loss|melodrama|sad|biographical drama|cry|bereavement|psychological drama|drama film|biographical|poignant|emotional|mourning|devastating|sorrow)\b/g) * 4;
  scores.adventure += countMatches(/\b(adventure|action|sci-fi|science fiction|superhero|fantasy|space opera|heist|quest|epic|voyage|expedition|thriller|combat|mission|superpowers|time travel|secret agent|espionage|dystopian|action thriller)\b/g) * 3;

  // Title-only heuristic boosts
  const tLower = (title || '').toLowerCase();
  if (/\b(conjuring|insidious|annabelle|halloween|exorcist|saw|scream|chainsaw|haunt|blood|omen|demon|curse|dead|corpse|cemetery|nightmare|vampire)\b/.test(tLower)) scores.horror += 10;
  if (/\b(love|heart|romance|valentine|wedding|kiss|marry|bride|groom|dating|lover)\b/.test(tLower)) scores.romance += 10;
  if (/\b(hangover|jump street|superbad|borat|funny|party|comedy|dumb|dumber|grown ups|horrible bosses|ted)\b/.test(tLower)) scores.comedy += 10;
  if (/\b(father|mother|grief|cry|sad|tragedy|tears|whale|dead poets|beautiful mind|dying|pain|farewell|broken)\b/.test(tLower)) scores.heartfelt += 10;
  if (/\b(story|tales|happy|miracle|paddington|shrek|nemo|coco|panda|dragon|lion|toy|pet|magic|sunshine)\b/.test(tLower)) scores.feelgood += 10;
  if (/\b(war|wars|battle|strike|knight|avengers|batman|iron|spider|matrix|dune|gladiator|mission|speed|alien|predator)\b/.test(tLower)) scores.adventure += 10;

  let best = 'adventure';
  let max = 0;
  for (const [k, v] of Object.entries(scores)) {
    if (v > max) {
      max = v;
      best = k;
    }
  }

  // 4. Fallback if no keywords matched
  if (max === 0) {
    if (/\b(man|woman|life|boy|girl|house|days|room|father|mother|people|year)\b/.test(tLower)) return 'heartfelt';
    if (/\b(party|night|boys|girls|crazy|club|game)\b/.test(tLower)) return 'comedy';
    if (/\b(tale|world|land|magic|sun|little|big)\b/.test(tLower)) return 'feelgood';
    return 'adventure';
  }

  return best;
}

function getActiveWheelCategories() {
  if (!AppState.wheelState) return [];
  const f = getWheelModeFields();
  const selCats = AppState.wheelState[f.selCatsKey];
  const catFilter = AppState.wheelState[f.catFilterKey];
  if (Array.isArray(selCats) && selCats.length > 0) {
    return selCats.filter(c => c && c !== 'all');
  }
  if (catFilter && catFilter !== 'all' && catFilter !== 'custom') {
    return [catFilter];
  }
  return [];
}

/**
 * Interleave movies circularly so that no two adjacent movies share the same category,
 * or minimize same-category adjacencies if mathematically impossible (pigeonhole principle).
 */
function interleaveMoviesByCategory(list) {
  if (!Array.isArray(list) || list.length <= 2) return list ? list.slice() : [];
  const n = list.length;
  const groups = {};
  list.forEach(item => {
    const cat = item.category || 'other';
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(item);
  });

  // Sort categories by descending frequency
  const sortedCats = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);
  const ordered = [];
  sortedCats.forEach(cat => ordered.push(...groups[cat]));

  // Place in even positions first (0, 2, 4...), then odd (1, 3, 5...)
  const result = new Array(n);
  let idx = 0;
  for (let i = 0; i < n; i++) {
    result[idx] = ordered[i];
    idx += 2;
    if (idx >= n) {
      idx = 1;
    }
  }

  function countClashes(arr) {
    let clashes = 0;
    const len = arr.length;
    for (let i = 0; i < len; i++) {
      const next = (i + 1) % len;
      if (arr[i].category === arr[next].category) clashes++;
    }
    return clashes;
  }

  let curClashes = countClashes(result);
  if (curClashes > 0) {
    for (let pass = 0; pass < 100 && curClashes > 0; pass++) {
      let improved = false;
      for (let i = 0; i < n; i++) {
        const nextI = (i + 1) % n;
        if (result[i].category === result[nextI].category) {
          for (let j = 0; j < n; j++) {
            if (j === i || j === nextI) continue;
            const temp = result[nextI];
            result[nextI] = result[j];
            result[j] = temp;
            const newClashes = countClashes(result);
            if (newClashes < curClashes) {
              curClashes = newClashes;
              improved = true;
              break;
            } else {
              // Revert
              result[j] = result[nextI];
              result[nextI] = temp;
            }
          }
        }
        if (curClashes === 0) break;
      }
      if (!improved) break;
    }
  }

  return result;
}

function getFilteredWheelItems() {
  if (!AppState.wheelState) return [];
  const type = AppState.wheelState.activeWheelType || 'movies';

  if (type === 'dinner' || type === 'break') {
    let items = (type === 'dinner' ? AppState.wheelState.dinnerItems : AppState.wheelState.breakItems) || [];
    const q = (AppState.wheelState.searchQuery || '').trim().toLowerCase();
    if (q) items = items.filter(it => (it.text || it.title || '').toLowerCase().includes(q));
    return items.slice();
  }

  // Movies or Games wheel
  const isGames = (type === 'games');
  const f = getWheelModeFields();
  if (!isGames && Array.isArray(AppState.wheelState.movies)) {
    applyVerifiedRuntimesToMovies(AppState.wheelState.movies);
  }
  let list = (isGames ? (AppState.wheelState.games || []) : (AppState.wheelState.movies || [])).slice();

  // Hide watched/played filter
  if (AppState.wheelState[f.hideKey] !== false) {
    list = list.filter(m => !m.watched);
  }

  // Category filter (supports multi-selection of categories)
  const selectedCats = getActiveWheelCategories();
  if (selectedCats.length > 0) {
    list = list.filter(m => selectedCats.includes(m.category));
  }

  // Duration / Playtime filter
  const durMode = AppState.wheelState[f.durFilterKey] || 'all';
  if (durMode === 'short') {
    list = list.filter(m => (Number(m.duration) || f.defaultDuration) < f.shortThreshold);
  } else if (durMode === 'feature') {
    list = list.filter(m => (Number(m.duration) || f.defaultDuration) >= f.shortThreshold);
  } else if (durMode === 'custom') {
    const maxDur = Number(AppState.wheelState[f.customMaxKey]) || f.defaultDuration;
    list = list.filter(m => (Number(m.duration) || f.defaultDuration) <= maxDur);
  }

  // Elimination mode
  if (AppState.wheelState[f.elimKey]) {
    const eliminated = new Set(AppState.wheelState[f.elimIdsKey] || []);
    list = list.filter(m => !eliminated.has(m.id));
  }

  // Search filter
  const q = (AppState.wheelState[f.searchKey] || '').trim().toLowerCase();
  if (q) {
    list = list.filter(m => (m.title || '').toLowerCase().includes(q) || (m.year || '').includes(q));
  }

  // Interleave categories circularly so adjacent slices have alternating categories
  return interleaveMoviesByCategory(list);
}

function drawWheel() {
  const canvas = document.getElementById('wheel-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;
  const cx = width / 2;
  const cy = height / 2;
  const radius = cx - 36;

  ctx.clearRect(0, 0, width, height);

  const items = getFilteredWheelItems();

  if (items.length === 0) {
    // Draw empty placeholder wheel
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#cbd5e1';
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 28px "Atkinson Hyperlegible Next", sans-serif';
    ctx.fillText('No Items In This Filter', cx, cy - 20);

    ctx.font = '18px "Atkinson Hyperlegible Next", sans-serif';
    ctx.fillStyle = '#94a3b8';
    const hintMsg = isGamesWheel() ? 'Search a game or open Quick Packs!' : 'Add an item above or select "All"';
    ctx.fillText(hintMsg, cx, cy + 20);
    ctx.restore();
    return;
  }

  const totalWeight = items.reduce((acc, it) => acc + (it.hype ? 2 : 1), 0);
  let currentAngle = wheelCurrentAngle;

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const weight = item.hype ? 2 : 1;
    const sliceAngle = (weight / totalWeight) * 2 * Math.PI;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;

    // Wedge path
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.closePath();

    // Color theme
    let baseColor = '#059669';
    const activeCfg = getActiveCategoryConfig();
    if (item.category && activeCfg[item.category]) {
      baseColor = activeCfg[item.category].color;
    } else if (item.category && CATEGORY_CONFIG[item.category]) {
      baseColor = CATEGORY_CONFIG[item.category].color;
    } else if (item.color) {
      baseColor = item.color;
    }

    const grad = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius);
    grad.addColorStop(0, adjustColorBrightness(baseColor, 35));
    grad.addColorStop(1, baseColor);

    ctx.fillStyle = grad;
    ctx.fill();

    // Slice separator border
    ctx.lineWidth = items.length > 50 ? 1 : 2.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.restore();

    // Render Text in Slice
    ctx.save();
    ctx.translate(cx, cy);
    const midAngle = startAngle + sliceAngle / 2;
    ctx.rotate(midAngle);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    // Text Shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = items.length > 50 ? 2 : 5;
    ctx.fillStyle = '#ffffff';

    const titleText = (item.hype ? '⭐ ' : '') + (item.title || item.text || 'Item');
    const maxChars = items.length > 70 ? 10 : (items.length > 30 ? 14 : 20);
    const truncated = truncateString(titleText, maxChars);

    let fontSize = 22;
    if (items.length > 70) fontSize = 11;
    else if (items.length > 40) fontSize = 14;
    else if (items.length > 20) fontSize = 17;

    ctx.font = `bold ${fontSize}px "Atkinson Hyperlegible Next", sans-serif`;
    ctx.fillText(truncated, radius - (items.length > 70 ? 16 : 24), 0);

    if (item.year && sliceAngle > 0.25) {
      ctx.font = 'bold 13px "Atkinson Hyperlegible Next", sans-serif';
      ctx.fillStyle = '#fef08a';
      ctx.fillText(`(${item.year})`, radius - 24, 20);
    }

    ctx.restore();
    currentAngle = endAngle;
  }

  // Draw Outer Decorative Ring with Pins
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#1c1c18';
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.strokeStyle = '#f59e0b';
  ctx.stroke();

  // 24 Perimeter Pins
  const pinCount = 24;
  for (let p = 0; p < pinCount; p++) {
    const angle = (p / pinCount) * 2 * Math.PI;
    const px = cx + Math.cos(angle) * (radius - 2);
    const py = cy + Math.sin(angle) * (radius - 2);
    ctx.beginPath();
    ctx.arc(px, py, 4.5, 0, 2 * Math.PI);
    ctx.fillStyle = '#fef3c7';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#78350f';
    ctx.stroke();
  }
  ctx.restore();
}

function truncateString(str, num) {
  if (typeof str !== 'string') return '';
  return str.length > num ? str.slice(0, num - 1) + '…' : str;
}

function adjustColorBrightness(hex, percent) {
  let num = parseInt(hex.replace('#', ''), 16);
  let amt = Math.round(2.55 * percent);
  let R = (num >> 16) + amt;
  let G = (num >> 8 & 0x00FF) + amt;
  let B = (num & 0x0000FF) + amt;
  return '#' + (0x1000000 + (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 + (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 + (B < 255 ? (B < 1 ? 0 : B) : 255)).toString(16).slice(1);
}

function spinWheel() {
  if (wheelIsSpinning) return;

  const items = getFilteredWheelItems();
  const f = getWheelModeFields();
  const activeType = getActiveMediaWheelType();
  if (!items || items.length === 0) {
    const emptyMsg = activeType === 'games' ? 'Add games to this category first!' : (activeType === 'movies' ? 'Add movies to this category first!' : 'Add an option to the wheel first!');
    showToast(emptyMsg, 'info');
    return;
  }

  if (items.length === 1 && (activeType === 'movies' || activeType === 'games') && AppState.wheelState[f.elimKey]) {
    openWheelWinnerModal(items[0]);
    return;
  }

  wheelIsSpinning = true;
  const hub = document.getElementById('wheel-center-hub');
  if (hub) hub.classList.add('spinning');

  const banner = document.getElementById('wheel-status-banner');
  if (banner) {
    banner.innerHTML = `<span class="material-symbols-outlined text-amber-500 text-[18px] animate-spin">refresh</span><span>Spinning in progress... Good luck!</span>`;
  }

  SoundSystem.playPop(520);

  let velocity = (Math.random() * 0.12 + 0.32) * Math.PI;
  const friction = 0.988;
  const totalWeight = items.reduce((acc, it) => acc + (it.hype ? 2 : 1), 0);

  function animate() {
    wheelCurrentAngle = (wheelCurrentAngle + velocity) % (2 * Math.PI);
    velocity *= friction;

    // Check pointer slice crossover for realistic audio ticking
    const pointerAngle = (1.5 * Math.PI - wheelCurrentAngle + 4 * Math.PI) % (2 * Math.PI);
    let accum = 0;
    let currentSliceIdx = 0;
    for (let i = 0; i < items.length; i++) {
      const sliceAngle = ((items[i].hype ? 2 : 1) / totalWeight) * 2 * Math.PI;
      if (pointerAngle >= accum && pointerAngle < accum + sliceAngle) {
        currentSliceIdx = i;
        break;
      }
      accum += sliceAngle;
    }

    if (currentSliceIdx !== lastTickSliceIndex) {
      lastTickSliceIndex = currentSliceIdx;
      SoundSystem.playPop(420 + Math.random() * 40);
    }

    drawWheel();

    if (velocity > 0.0018) {
      wheelAnimFrame = requestAnimationFrame(animate);
    } else {
      wheelIsSpinning = false;
      if (hub) hub.classList.remove('spinning');

      const winner = items[currentSliceIdx] || items[0];

      const curType = getActiveMediaWheelType();
      const mf = getWheelModeFields();
      if ((curType === 'movies' || curType === 'games') && AppState.wheelState[mf.elimKey]) {
        if (!AppState.wheelState[mf.elimIdsKey]) AppState.wheelState[mf.elimIdsKey] = [];
        AppState.wheelState[mf.elimIdsKey].push(winner.id);

        const remaining = getFilteredWheelItems();
        if (remaining.length === 1) {
          SoundSystem.playFanfare();
          triggerConfetti();
          openWheelWinnerModal(remaining[0]);
          AppState.wheelState[mf.elimIdsKey] = [];
        } else {
          SoundSystem.playPop(300);
          showToast(`❌ Eliminated: "${winner.title || winner.text}"! ${remaining.length} remain.`, 'info');
          if (banner) {
            banner.innerHTML = `<span class="material-symbols-outlined text-red-500 text-[18px]">close</span><span>Eliminated "${winner.title || winner.text}"! ${remaining.length} ${mf.nounPlural.toLowerCase()} left.</span>`;
          }
        }
        renderWheelUI();
      } else {
        SoundSystem.playFanfare();
        triggerConfetti();
        if (banner) {
          banner.innerHTML = `<span class="material-symbols-outlined text-emerald-500 text-[18px]">celebration</span><span>Tonight's Pick: ${winner.title || winner.text}!</span>`;
        }
        openWheelWinnerModal(winner);
      }
    }
  }

  animate();
}

// Curated Instant Popular Movies for 0ms Instant Typing Response
const INSTANT_POPULAR_MOVIES = [
  { id: 'inst-avatar', title: 'Avatar', year: '2009', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMDEzMmQwZjctZWU2My00MWNlLWE0mMItMDQxGFlNjMTGWi00XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Sam Worthington, Zoe Saldana' },
  { id: 'inst-avengers', title: 'Avengers: Endgame', year: '2019', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Robert Downey Jr., Chris Evans' },
  { id: 'inst-alien', title: 'Alien', year: '1979', category: 'horror', poster: 'https://m.media-amazon.com/images/M/MV5BNmU1OTYzYzAtMDcyOS00MDI0LTg2ZmQtN2NmOGRmOGQ3ZTU5XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Sigourney Weaver, Tom Skerritt' },
  { id: 'inst-american-psycho', title: 'American Psycho', year: '2000', category: 'horror', poster: 'https://m.media-amazon.com/images/M/MV5BYzNmNGE0NWQtNmRhMS00NDczLTkyOTgtMTQ2MTQ4MDI5MDY4XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Christian Bale, Justin Theroux' },
  { id: 'inst-aladdin', title: 'Aladdin', year: '1992', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BNTRiMDdmODUtZTgwOS00MDI1LWI2NGQtMDc1OTQwNWExMjZhXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Scott Weinger, Robin Williams' },
  { id: 'inst-apocalypse-now', title: 'Apocalypse Now', year: '1979', category: 'heartfelt', poster: 'https://m.media-amazon.com/images/M/MV5BYmQyNTA1ZGItNjZjRc00MDZlLWIzZGItZDA2MmZkNDQ5MjFiXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Martin Sheen, Marlon Brando' },
  { id: 'inst-a-beautiful-mind', title: 'A Beautiful Mind', year: '2001', category: 'heartfelt', poster: 'https://m.media-amazon.com/images/M/MV5BMzcwYWFkYzktZjAzNC00OGY1LWI4YTgtNzc5MzVjMDcrNjlkXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Russell Crowe, Ed Harris' },
  { id: 'inst-arrival', title: 'Arrival', year: '2016', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMTExMzU0ODcxNDheQTJeQWpwZ15BbWU4MDE1OTI4MzAy._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Amy Adams, Jeremy Renner' },
  { id: 'inst-a-quiet-place', title: 'A Quiet Place', year: '2018', category: 'horror', poster: 'https://m.media-amazon.com/images/M/MV5BMjI0MDMzNTQ0M15BMl5BanBnXkFtZTgwMTM5NzGQ3NDM@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Emily Blunt, John Krasinski' },
  { id: 'inst-amadeus', title: 'Amadeus', year: '1984', category: 'heartfelt', poster: 'https://m.media-amazon.com/images/M/MV5BNWJlNzUzNGMtYTAwMS00ZjI2LWFmNWQtODcxNWUxODA5YmU1XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'F. Murray Abraham, Tom Hulce' },

  { id: 'inst-batman-begins', title: 'Batman Begins', year: '2005', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BOTY4YjI2N2MtYmFlMC00ZjBhLWE0M2EtMWI2ZTMwYTI0ZTFjXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Christian Bale, Michael Caine' },
  { id: 'inst-barbie', title: 'Barbie', year: '2023', category: 'comedy', poster: 'https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljZDBhNWY1XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Margot Robbie, Ryan Gosling' },
  { id: 'inst-blade-runner', title: 'Blade Runner', year: '1982', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BNzQzMzJhZTEtOWM4NS00MTdhLTg0YjgtMjM4MDRkZjUwZDBlXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Harrison Ford, Rutger Hauer' },
  { id: 'inst-back-to-the-future', title: 'Back to the Future', year: '1985', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Michael J. Fox, Christopher Lloyd' },
  { id: 'inst-black-panther', title: 'Black Panther', year: '2018', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Chadwick Boseman, Michael B. Jordan' },
  { id: 'inst-beetlejuice', title: 'Beetlejuice', year: '1988', category: 'comedy', poster: 'https://m.media-amazon.com/images/M/MV5BN2U5MmM2OWYtYjBhMS00MGMzLTljYWItOGI4M2NiY2FlYThhXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Michael Keaton, Winona Ryder' },

  { id: 'inst-casablanca', title: 'Casablanca', year: '1942', category: 'romance', poster: 'https://m.media-amazon.com/images/M/MV5BNWFmYjAyMGEtMzI2MS00NzNmLWI2YzctYTYwMGY2MzRmYWNlXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Humphrey Bogart, Ingrid Bergman' },
  { id: 'inst-cars', title: 'Cars', year: '2006', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BMTg5NzY0MzA2MV5BMl5BanBnXkFtZTYwNDc3NTc2._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Owen Wilson, Bonnie Hunt' },
  { id: 'inst-coco', title: 'Coco', year: '2017', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BYjQ5NjM0Y2YtNjZkNC00ZDhkLWJjMWItN2QyNzFkZTFhM2E4XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Anthony Gonzalez, Gael García Bernal' },
  { id: 'inst-conjuring', title: 'The Conjuring', year: '2013', category: 'horror', poster: 'https://m.media-amazon.com/images/M/MV5BMTM3NjA1NDMyMV5BMl5BanBnXkFtZTcwMDQzNDMzOQ@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Patrick Wilson, Vera Farmiga' },
  { id: 'inst-coraline', title: 'Coraline', year: '2009', category: 'horror', poster: 'https://m.media-amazon.com/images/M/MV5BMzQxNjM5NzkxNV5BMl5BanBnXkFtZTcwMzg5NDgwMg@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Dakota Fanning, Teri Hatcher' },

  { id: 'inst-dark-knight', title: 'The Dark Knight', year: '2008', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Christian Bale, Heath Ledger' },
  { id: 'inst-dune', title: 'Dune', year: '2021', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BN2FjNmEyNWMtYzM0ZS00NjIyLTg5YzYtODExMTkxODAyODE5XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Timothée Chalamet, Rebecca Ferguson' },
  { id: 'inst-django', title: 'Django Unchained', year: '2012', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMjIyNTQ5NjQ1OV5BMl5BanBnXkFtZTcwODg1MDU4OA@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Jamie Foxx, Christoph Waltz' },
  { id: 'inst-deadpool', title: 'Deadpool', year: '2016', category: 'comedy', poster: 'https://m.media-amazon.com/images/M/MV5BYzE5MjY1ZDgtMTkyNC00MTMyLThhMjItZDA5NWVkNTgwYTMxXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Ryan Reynolds, Morena Baccarin' },

  { id: 'inst-fight-club', title: 'Fight Club', year: '1999', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmIzYzg1N2QxYWYxXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Brad Pitt, Edward Norton' },
  { id: 'inst-forrest-gump', title: 'Forrest Gump', year: '1994', category: 'heartfelt', poster: 'https://m.media-amazon.com/images/M/MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWFlNWFmXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Tom Hanks, Robin Wright' },
  { id: 'inst-finding-nemo', title: 'Finding Nemo', year: '2003', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BMTY1MTI5ODUzN15BMl5BanBnXkFtZTcwMTA4NDY3Mw@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Albert Brooks, Ellen DeGeneres' },
  { id: 'inst-frozen', title: 'Frozen', year: '2013', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BMTQ1MjAwNTBQOF5BMl5BanBnXkFtZTgwNDU2NTcyMDE@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Kristen Bell, Idina Menzel' },

  { id: 'inst-gladiator', title: 'Gladiator', year: '2000', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BYWQ4YmNjYjEtOWE1Zi00Y2U4LWI4NTAtMTU0MjkxNWQ1Dg@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Russell Crowe, Joaquin Phoenix' },
  { id: 'inst-get-out', title: 'Get Out', year: '2017', category: 'horror', poster: 'https://m.media-amazon.com/images/M/MV5BMjUxMDQwNjcyNl5BMl5BanBnXkFtZTgwNzcwMzA3MTI@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Daniel Kaluuya, Allison Williams' },
  { id: 'inst-good-will-hunting', title: 'Good Will Hunting', year: '1997', category: 'heartfelt', poster: 'https://m.media-amazon.com/images/M/MV5BOTI0MzcxMTYtZDVkMy00NjY1LTgyMTYtZmUxN2M3NmQ2NWU2XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Robin Williams, Matt Damon' },

  { id: 'inst-harry-potter', title: "Harry Potter and the Sorcerer's Stone", year: '2001', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BNTU1MzgyMDMtMzBlZS00YzczLThmYWEtMjU3YmFlOWEyMjE1XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Daniel Radcliffe, Emma Watson' },
  { id: 'inst-hereditary', title: 'Hereditary', year: '2018', category: 'horror', poster: 'https://m.media-amazon.com/images/M/MV5BOTU5MDg3OGItZWQ1Ny00ZGVmLWJmOWGZN2FlMSEwN2MwMDg5XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Toni Collette, Alex Wolff' },
  { id: 'inst-home-alone', title: 'Home Alone', year: '1990', category: 'comedy', poster: 'https://m.media-amazon.com/images/M/MV5BMzFkM2YwOTQtYzk2Mi00N2VlLWE3NTItN2Y2MmIzETNhZmY3XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Macaulay Culkin, Joe Pesci' },

  { id: 'inst-inception', title: 'Inception', year: '2010', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Leonardo DiCaprio, Joseph Gordon-Levitt' },
  { id: 'inst-interstellar', title: 'Interstellar', year: '2014', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Matthew McConaughey, Anne Hathaway' },
  { id: 'inst-iron-man', title: 'Iron Man', year: '2008', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMTczNTI2ODUwOF5BMl5BanBnXkFtZTcwMTU0NTIzMw@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Robert Downey Jr., Gwyneth Paltrow' },
  { id: 'inst-it', title: 'It', year: '2017', category: 'horror', poster: 'https://m.media-amazon.com/images/M/MV5BZDVkZmI0YzAtNzdjYi00DINiLWFmNTAtODUwNWUxMC1hNmQ4XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Bill Skarsgård, Jaeden Martell' },

  { id: 'inst-jurassic-park', title: 'Jurassic Park', year: '1993', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Sam Neill, Laura Dern' },
  { id: 'inst-joker', title: 'Joker', year: '2019', category: 'heartfelt', poster: 'https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWJmNDAtMmMzNWU5N2ExMTFlXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Joaquin Phoenix, Robert De Niro' },

  { id: 'inst-la-la-land', title: 'La La Land', year: '2016', category: 'romance', poster: 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM5MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Ryan Gosling, Emma Stone' },
  { id: 'inst-lion-king', title: 'The Lion King', year: '1994', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BYTYxNGMyZCEtMjE3MST00MzNjLWFjNmYtMDk3N2ExMmM4ODFjXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Matthew Broderick, Jeremy Irons' },

  { id: 'inst-matrix', title: 'The Matrix', year: '1999', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Keanu Reeves, Laurence Fishburne' },
  { id: 'inst-monsters-inc', title: 'Monsters, Inc.', year: '2001', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BMTY1NTI0ODUyOF5BMl5BanBnXkFtZTgwMTE5OTg0MzE@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Billy Crystal, John Goodman' },

  { id: 'inst-oppenheimer', title: 'Oppenheimer', year: '2023', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Cillian Murphy, Emily Blunt' },

  { id: 'inst-pulp-fiction', title: 'Pulp Fiction', year: '1994', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BYTViYTE3NWQtcadRk00OGYwLWFjNjgtYmE2MTM2YTgzZmVhXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'John Travolta, Uma Thurman' },
  { id: 'inst-parasite', title: 'Parasite', year: '2019', category: 'heartfelt', poster: 'https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZS00MTAzLWE0KR0tZThjNmNmZTI1M2Q2XkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Song Kang-ho, Lee Sun-kyun' },

  { id: 'inst-ratatouille', title: 'Ratatouille', year: '2007', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BMTMzODU0NTkxMF5BMl5BanBnXkFtZTcwMDg5ODYzMw@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Patton Oswalt, Ian Holm' },

  { id: 'inst-spider-man', title: 'Spider-Man', year: '2002', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BZDEyN2NhMjgtMjdhNi00MmNlLWE5YTgtZGE4DFjM2FlODExXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Tobey Maguire, Kirsten Dunst' },
  { id: 'inst-star-wars', title: 'Star Wars: A New Hope', year: '1977', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BOGUwMDk0YzMtNWE2Yy00ZjIzLTk4ZTAtY2RmYjlmZDE1MTRkXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Mark Hamill, Harrison Ford' },
  { id: 'inst-shrek', title: 'Shrek', year: '2001', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Mike Myers, Eddie Murphy' },
  { id: 'inst-shining', title: 'The Shining', year: '1980', category: 'horror', poster: 'https://m.media-amazon.com/images/M/MV5BYmE1NTkwMjAtMDc2MS00N2EzLWExZGYtZTU0OWYxY2FjYjZhXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Jack Nicholson, Shelley Duvall' },

  { id: 'inst-titanic', title: 'Titanic', year: '1997', category: 'romance', poster: 'https://m.media-amazon.com/images/M/MV5BYzYyN2FiZmUtYWYzMy00MzViLWJkZTMtOGY1ZjgzNWMwN2YxXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Leonardo DiCaprio, Kate Winslet' },
  { id: 'inst-top-gun', title: 'Top Gun: Maverick', year: '2022', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BMmIwZDMyYWUtNTU0ZS00ODjhLTg2ZmQtOTBhODZhYmRhNWFkXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Tom Cruise, Miles Teller' },
  { id: 'inst-toy-story', title: 'Toy Story', year: '1995', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BMTgxOTY4Mjc0MF5BMl5BanBnXkFtZTcwNTA4MDQyMw@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Tom Hanks, Tim Allen' },

  { id: 'inst-up', title: 'Up', year: '2009', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BMTk3NDE2NzI4NF5BMl5BanBnXkFtZTgwNzE1MzEyMDE@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Edward Asner, Jordan Nagai' },

  { id: 'inst-wall-e', title: 'WALL-E', year: '2008', category: 'feelgood', poster: 'https://m.media-amazon.com/images/M/MV5BMjExMTg5OTU0NF5BMl5BanBnXkFtZTcwMjMxMzMzMw@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Ben Burtt, Elissa Knight' },
  { id: 'inst-whiplash', title: 'Whiplash', year: '2014', category: 'heartfelt', poster: 'https://m.media-amazon.com/images/M/MV5BOTA5NDZlZGUtMjAxOS00YTRkLTkwYmMtYWQ0NWEwZDc4ZGVmMQ@@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Miles Teller, J.K. Simmons' },

  { id: 'inst-1917', title: '1917', year: '2019', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BOTdmNTFjNDEtNzg0My00ZjkxLTg1ZDAtVDdkMDY2NWMzLnltXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Dean-Charles Chapman, George MacKay' },
  { id: 'inst-300', title: '300', year: '2006', category: 'adventure', poster: 'https://m.media-amazon.com/images/M/MV5BNWMxYTYzYWQtNGZmNy00MTg5LTk1N2MtNzQ5NjQxYjQ5NTJhXkEyXkFqcGc@._V1_QL75_UX280_CR0,0,280,414_.jpg', stars: 'Gerard Butler, Lena Headey' }
];

// Live Online Search with Instant Underneath Floating Dropdown
function handleWheelMovieSearchInput(event) {
  const query = (event.target.value || '').trim();
  const clearBtn = document.getElementById('wheel-search-clear-btn');
  const dropdown = document.getElementById('wheel-movie-search-dropdown');

  if (clearBtn) {
    if (query) clearBtn.classList.remove('hidden');
    else clearBtn.classList.add('hidden');
  }

  if (movieSearchDebounceTimer) clearTimeout(movieSearchDebounceTimer);

  if (!query) {
    if (dropdown) dropdown.classList.add('hidden');
    return;
  }

  // 1. Instant 0ms Visual Feedback from Curated Catalog
  renderInstantMovieSuggestions(query);

  // 2. Debounced Live Online Network Search (100ms for crisp real-time response)
  movieSearchDebounceTimer = setTimeout(() => {
    searchMoviesOnline(query);
  }, 100);
}

function handleWheelMovieSearchFocus(event) {
  const query = (event.target.value || '').trim();
  if (query) {
    handleWheelMovieSearchInput(event);
  }
}

function renderInstantMovieSuggestions(query) {
  const dropdown = document.getElementById('wheel-movie-search-dropdown');
  if (!dropdown) return;

  const qLower = query.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!qLower) return;

  const catalog = isGamesWheel() ? INSTANT_POPULAR_GAMES : INSTANT_POPULAR_MOVIES;

  // Filter curated popular list: starts with query or contains query
  const startsWithMatches = catalog.filter(m => {
    const cleanTitle = m.title.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleanTitle.startsWith(qLower);
  });
  const containsMatches = catalog.filter(m => {
    const cleanTitle = m.title.toLowerCase().replace(/[^a-z0-9]/g, '');
    return !cleanTitle.startsWith(qLower) && cleanTitle.includes(qLower);
  });

  const matches = [...startsWithMatches, ...containsMatches].slice(0, 5);

  if (matches.length > 0) {
    renderWheelSearchResults(matches, query, true);
  } else {
    dropdown.innerHTML = `
      <div class="p-3 text-center text-xs text-secondary flex items-center justify-center gap-2">
        <span class="material-symbols-outlined animate-spin text-[16px] text-primary">progress_activity</span>
        <span>Searching online for "${escapeHtml(query)}"...</span>
      </div>
    `;
    dropdown.classList.remove('hidden');
  }
}

function handleWheelMovieSearchKeydown(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    const query = (event.target.value || '').trim();
    if (query) {
      openCategorizeMovieModal({
        id: 'mov-' + Date.now(),
        title: query,
        year: '',
        poster: ''
      });
      clearWheelMovieSearch();
    }
  }
}

function clearWheelMovieSearch() {
  const input = document.getElementById('wheel-movie-search-input');
  const clearBtn = document.getElementById('wheel-search-clear-btn');
  const dropdown = document.getElementById('wheel-movie-search-dropdown');
  if (input) input.value = '';
  if (clearBtn) clearBtn.classList.add('hidden');
  if (dropdown) dropdown.classList.add('hidden');
}

function searchViaImdbJsonp(query) {
  return new Promise((resolve) => {
    const cleanQ = query.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!cleanQ) return resolve([]);
    const firstChar = cleanQ[0];
    const callbackName = 'imdb$' + cleanQ;
    const scriptId = 'imdb-jsonp-script-' + Date.now();

    let done = false;
    const timer = setTimeout(() => {
      if (!done) {
        done = true;
        try { delete window[callbackName]; } catch (e) {}
        const el = document.getElementById(scriptId);
        if (el) el.remove();
        resolve([]);
      }
    }, 2800);

    window[callbackName] = function(data) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { delete window[callbackName]; } catch (e) {}
      const el = document.getElementById(scriptId);
      if (el) el.remove();
      resolve(data && Array.isArray(data.d) ? data.d : []);
    };

    const s = document.createElement('script');
    s.id = scriptId;
    s.src = `https://sg.media-imdb.com/suggests/titles/${firstChar}/${encodeURIComponent(cleanQ)}.json`;
    s.onerror = function() {
      if (!done) {
        done = true;
        clearTimeout(timer);
        resolve([]);
      }
    };
    document.body.appendChild(s);
  });
}

function parseImdbData(list, query) {
  return (list || []).slice(0, 8).map(m => {
    let poster = '';
    if (m.i) {
      if (typeof m.i === 'string') poster = m.i;
      else if (m.i.imageUrl) poster = m.i.imageUrl;
      else if (Array.isArray(m.i) && m.i[0]) poster = m.i[0];
    }
    return {
      id: m.id || ('mov-' + Math.random().toString(36).substr(2, 6)),
      title: m.l || query,
      year: m.y ? String(m.y) : (m.tl ? String(m.tl) : ''),
      poster: poster,
      stars: m.s || ''
    };
  });
}

async function searchMoviesOnline(query) {
  const dropdown = document.getElementById('wheel-movie-search-dropdown');
  if (!dropdown) return;

  const seq = ++movieSearchSequence;
  const cleanQ = query.toLowerCase().replace(/[^a-z0-9]/g, '');
  const isGames = isGamesWheel();
  const endpoint = isGames ? 'game-search' : 'movie-search';

  let results = [];

  // 1. Try local server port 3000 proxy
  try {
    const res = await fetch(`http://127.0.0.1:3000/api/${endpoint}?q=${encodeURIComponent(query)}`);
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.results) && data.results.length > 0) {
        results = data.results;
      }
    }
  } catch (e) {}

  // 2. Try relative origin proxy
  if (results.length === 0) {
    try {
      const res = await fetch(`/api/${endpoint}?q=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.results) && data.results.length > 0) {
          results = data.results;
        } else if (!isGames && data && Array.isArray(data.d) && data.d.length > 0) {
          results = parseImdbData(data.d, query);
        }
      }
    } catch (e) {}
  }

  // 3. Direct IMDb JSONP suggestion endpoint (Movies only)
  if (!isGames && results.length === 0 && cleanQ) {
    try {
      const jsonpList = await searchViaImdbJsonp(query);
      if (jsonpList && jsonpList.length > 0) {
        results = parseImdbData(jsonpList, query);
      }
    } catch (e) {}
  }

  // 4. Wikipedia Fallback (uses pilicense=any pageimages + description + extracts for covers & info)
  if (results.length === 0) {
    try {
      if (isGames) {
        const wikiRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query + ' video game')}&gsrlimit=10&prop=pageimages|description|extracts&pilicense=any&exintro=1&explaintext=1&exsentences=1&pithumbsize=500&format=json&origin=*`);
        if (wikiRes.ok) {
          const wikiData = await wikiRes.json();
          const pages = Object.values(wikiData?.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
          results = pages
            .filter(p => !/^(list of|characters of|development of|music of)/i.test(p.title || ''))
            .filter(p => {
              const d = p.description || '';
              const e = p.extract || '';
              return !/\b(video game series|video game franchise|film|novel|soundtrack album|director|designer|composer|protagonist|character|fictional|studio|company)\b/i.test(d) &&
                (/\b(video game|racing game|action-adventure game|role-playing game|shooter|platformer)\b/i.test(d) || /\bis an? (\d{4} )?[\w\s,-]*\bvideo game\b/i.test(e));
            })
            .slice(0, 8)
            .map(p => {
              const yr = ((p.description || '') + ' ' + (p.extract || '')).match(/\b(19[89]\d|20[0-2]\d)\b/);
              const rawTitle = (p.title || '').replace(/\s*\(video game\)|\s*\(\d{4} video game\)/gi, '').trim();
              return {
                id: 'wiki-' + (p.pageid || Math.random().toString(36).substr(2, 6)),
                title: rawTitle,
                year: yr ? yr[1] : '',
                poster: p.thumbnail?.source || '',
                stars: (p.description && p.description.toLowerCase() !== 'video game') ? p.description : (p.extract ? p.extract.slice(0, 90) : 'Video Game'),
                extract: p.extract || ''
              };
            });
        }
      } else {
        const wikiRes = await fetch(`https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=6&namespace=0&format=json&origin=*`);
        if (wikiRes.ok) {
          const wikiData = await wikiRes.json();
          const titles = wikiData[1] || [];
          results = titles.map(t => ({
            id: 'wiki-' + Math.random().toString(36).substr(2, 6),
            title: t,
            year: '',
            poster: '',
            stars: ''
          }));
        }
      }
    } catch (e) {}
  }

  // If user has continued typing and initiated a new search, abandon this stale render
  if (seq !== movieSearchSequence) return;

  // Complement results with instant curated items
  const catalog = isGames ? INSTANT_POPULAR_GAMES : INSTANT_POPULAR_MOVIES;
  const instantMatches = catalog.filter(m => {
    const c = m.title.toLowerCase().replace(/[^a-z0-9]/g, '');
    return c.startsWith(cleanQ);
  });

  const merged = [];
  const seen = new Set();
  results.forEach(m => {
    const k = (m.title || '').toLowerCase().trim();
    if (k && !seen.has(k)) {
      seen.add(k);
      merged.push(m);
    }
  });
  instantMatches.forEach(m => {
    const k = (m.title || '').toLowerCase().trim();
    if (k && !seen.has(k) && merged.length < 8) {
      seen.add(k);
      merged.push(m);
    }
  });

  renderWheelSearchResults(merged, query, false);
}

let lastWheelSearchResults = [];
let lastWheelSearchQuery = '';

function renderWheelSearchResults(results, query, isInstant = false) {
  const dropdown = document.getElementById('wheel-movie-search-dropdown');
  if (!dropdown) return;

  lastWheelSearchResults = Array.isArray(results) ? results.slice() : [];
  lastWheelSearchQuery = query || '';

  if (lastWheelSearchResults.length === 0) {
    dropdown.innerHTML = `
      <div class="p-3 text-center flex flex-col items-center gap-2">
        <span class="text-xs text-secondary">No exact online match found for "${escapeHtml(query)}"</span>
        <button class="btn-pill btn-primary btn-sm text-xs font-bold" onclick="selectWheelSearchCustomQuery()" type="button">
          + Add "${escapeHtml(query)}" Manually
        </button>
      </div>
    `;
    dropdown.classList.remove('hidden');
    return;
  }

  let html = '';
  if (isInstant) {
    html += `
      <div class="px-3 py-1.5 text-[11px] text-secondary flex items-center justify-between border-b border-hairline-border bg-surface-container/30">
        <span>⚡ Quick Matches (searching live...)</span>
        <span class="material-symbols-outlined animate-spin text-[14px] text-primary">progress_activity</span>
      </div>
    `;
  }

  lastWheelSearchResults.forEach((m, idx) => {
    const fallbackEmoji = isGamesWheel() ? '🎮' : '🎬';
    const fbImg = m.fallbackPoster || '';
    const posterImg = m.poster
      ? `<img src="${escapeHtml(m.poster)}" data-fb="${escapeHtml(fbImg)}" data-emoji="${fallbackEmoji}" alt="${escapeHtml(m.title)}" class="w-10 h-14 rounded-md object-cover shrink-0 shadow-sm" onerror="var fb=this.dataset.fb;if(fb&&this.src!==fb){this.src=fb;return;}this.onerror=null;var em=this.dataset.emoji||'🎬';this.outerHTML='<div class=\\'w-10 h-14 rounded-md bg-surface-container flex items-center justify-center text-secondary text-xs font-bold shrink-0\\'>'+em+'</div>';">`
      : `<div class="w-10 h-14 rounded-md bg-surface-container flex items-center justify-center text-secondary text-xs font-bold shrink-0">${fallbackEmoji}</div>`;
    html += `
      <div class="movie-search-item" onclick="selectWheelSearchResultByIndex(${idx})">
        ${posterImg}
        <div class="flex-1 min-w-0">
          <div class="font-label-md font-bold text-on-surface truncate">${escapeHtml(m.title)}</div>
          <div class="text-[11px] text-secondary flex items-center gap-2">
            ${m.year ? `<span class="font-semibold text-primary">${escapeHtml(m.year)}</span>` : ''}
            ${m.stars ? `<span class="truncate max-w-[200px]">${escapeHtml(m.stars)}</span>` : ''}
          </div>
        </div>
        <button class="pill-badge pill-badge-blue font-bold text-[11px] shrink-0 hover:bg-primary hover:text-white transition-colors" type="button">
          + Add
        </button>
      </div>
    `;
  });

  html += `
    <div class="p-2 border-t border-hairline-border text-center">
      <button class="text-xs text-secondary hover:text-primary font-bold transition-colors" onclick="selectWheelSearchCustomQuery()" type="button">
        Can't find it? Add "${escapeHtml(query)}" as custom title &rarr;
      </button>
    </div>
  `;

  dropdown.innerHTML = html;
  dropdown.classList.remove('hidden');
}

function selectWheelSearchResultByIndex(idx) {
  const item = lastWheelSearchResults[idx];
  if (item) {
    selectMovieFromSearch(item);
  }
}

function selectWheelSearchCustomQuery() {
  if (!lastWheelSearchQuery) return;
  selectMovieFromSearch({ title: lastWheelSearchQuery, year: '', poster: '' });
}

function selectMovieFromSearchJSON(jsonStr) {
  try {
    const data = JSON.parse(jsonStr.replace(/&quot;/g, '"'));
    selectMovieFromSearch(data);
  } catch (e) {
    console.warn('Error parsing movie search json:', e);
  }
}

function selectMovieFromSearch(movie) {
  clearWheelMovieSearch();
  openCategorizeMovieModal(movie);
}

// Categorization Modal Helper & Logic
function renderCatModalCategoryGrid() {
  const grid = document.getElementById('cat-modal-options-grid');
  if (!grid) return;
  const cfgMap = getActiveCategoryConfig();
  const keys = Object.keys(cfgMap);
  let html = `
    <button type="button" class="cat-pill active justify-center" data-category="auto" id="cat-pill-auto" onclick="selectCatModalOption('auto')">
      ✨ Auto (<span id="cat-auto-pill-name">Detecting...</span>)
    </button>
  `;
  keys.forEach((k, idx) => {
    const c = cfgMap[k];
    const spanClass = (idx === keys.length - 1) ? 'col-span-2' : '';
    html += `
      <button type="button" class="cat-pill justify-center ${spanClass}" data-category="${k}" onclick="selectCatModalOption('${k}')">
        ${c.emoji} ${c.name}
      </button>
    `;
  });
  grid.innerHTML = html;
}

function updateCatModalAutoUI(catKey) {
  const activeCfg = getActiveCategoryConfig();
  const cfg = activeCfg[catKey] || Object.values(activeCfg)[0] || { name: 'Adventure', emoji: '🗺️' };
  const suggestedEl = document.getElementById('cat-modal-suggested-name');
  const autoPillName = document.getElementById('cat-auto-pill-name');
  if (suggestedEl) {
    suggestedEl.innerHTML = `${cfg.emoji} ${cfg.name}`;
  }
  if (autoPillName) {
    autoPillName.textContent = `${cfg.emoji} ${cfg.name}`;
  }
}

async function openCategorizeMovieModal(movie) {
  currentCategorizeMovie = Object.assign({}, movie);
  selectedCatModalCategory = 'auto';
  const isGames = isGamesWheel();

  renderCatModalCategoryGrid();

  const modal = document.getElementById('modal-categorize-movie');
  const posterEl = document.getElementById('cat-modal-poster');
  const titleEl = document.getElementById('cat-modal-title');
  const subEl = document.getElementById('cat-modal-subtitle');
  const infoSnippetEl = document.getElementById('cat-modal-info-snippet');
  const hypeCheck = document.getElementById('cat-modal-hype-check');
  const durInput = document.getElementById('cat-modal-duration-input');
  const durLabel = document.getElementById('cat-modal-dur-label');
  const durUnit = document.getElementById('cat-modal-dur-unit');
  const submitBtn = document.getElementById('cat-modal-submit-btn');

  if (titleEl) titleEl.textContent = movie.title || (isGames ? 'Untitled Game' : 'Untitled Movie');
  if (subEl) subEl.textContent = isGames
    ? `${movie.year || 'PC / Console'}${movie.stars ? ' • ' + movie.stars : ' • Video Game'}`
    : `${movie.year || 'Unknown Year'} • Feature Film`;
  if (infoSnippetEl) {
    if (movie.extract) {
      infoSnippetEl.textContent = movie.extract;
      infoSnippetEl.classList.remove('hidden');
    } else {
      infoSnippetEl.textContent = '';
      infoSnippetEl.classList.add('hidden');
    }
  }

  if (durLabel) durLabel.textContent = isGames ? 'Playtime:' : 'Runtime:';
  if (durUnit) durUnit.textContent = isGames ? 'h' : 'm';
  if (submitBtn) submitBtn.textContent = isGames ? 'Add to Wheel 🎮' : 'Add to Wheel 🎬';

  if (posterEl) {
    if (movie.poster) {
      posterEl.onerror = () => {
        if (movie.fallbackPoster && posterEl.src !== movie.fallbackPoster) {
          posterEl.src = movie.fallbackPoster;
        } else {
          posterEl.style.display = 'none';
        }
      };
      posterEl.src = movie.poster;
      posterEl.style.display = 'block';
    } else {
      posterEl.src = '';
      posterEl.style.display = 'none';
    }
  }
  if (hypeCheck) hypeCheck.checked = false;
  if (durInput) {
    const defaultDur = isGames ? (getVerifiedGamePlaytime(movie.title) || 20) : (getVerifiedMovieRuntime(movie.title) || 110);
    durInput.value = movie.duration || defaultDur;
  }

  // 1. Initial 0ms categorization
  const activeCfg = getActiveCategoryConfig();
  detectedCatModalCategory = (movie.category && movie.category !== 'auto' && activeCfg[movie.category])
    ? movie.category
    : (isGames ? detectGameCategory(movie.title, '', '') : detectMovieCategory(movie.title, '', ''));

  updateCatModalAutoUI(detectedCatModalCategory);
  selectCatModalOption('auto');

  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('open');
  }

  // 2. Multi-tier asynchronous enrichment to refine auto-categorization
  try {
    let data = null;
    const cleanTitle = (movie.title || '').trim();
    const detailPath = isGames
      ? `/api/game-details?title=${encodeURIComponent(cleanTitle)}&appId=${encodeURIComponent(movie.steamAppId || '')}`
      : `/api/movie-details?title=${encodeURIComponent(cleanTitle)}`;

    try {
      const resA = await fetch(`http://localhost:3000${detailPath}`);
      if (resA.ok) {
        const jsonA = await resA.json();
        if (jsonA && jsonA.found) data = jsonA;
      }
    } catch (e) {}

    if (!data || !data.found) {
      try {
        const resB = await fetch(detailPath);
        if (resB.ok) {
          const jsonB = await resB.json();
          if (jsonB && jsonB.found) data = jsonB;
        }
      } catch (e) {}
    }

    if (!data || !data.found) {
      try {
        const resC = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanTitle + (isGames ? ' video game' : ' film'))}&utf8=&format=json&origin=*`, {
          headers: { 'Accept': 'application/json' }
        });
        if (resC.ok) {
          const jsonC = await resC.json();
          const first = jsonC?.query?.search?.[0];
          if (first) {
            data = {
              found: true,
              title: first.title,
              description: '',
              extract: first.snippet ? first.snippet.replace(/<\/?[^>]+(>|$)/g, '') : ''
            };
          }
        }
      } catch (e) {}
    }

    if (data && (data.found || data.extract || data.description)) {
      if (!currentCategorizeMovie) return;
      const refinedCat = isGames
        ? detectGameCategory(data.title || cleanTitle, data.description || '', data.extract || '')
        : detectMovieCategory(data.title || cleanTitle, data.description || '', data.extract || '');
      if (refinedCat) {
        detectedCatModalCategory = refinedCat;
        updateCatModalAutoUI(detectedCatModalCategory);
      }
      if (data.year && !currentCategorizeMovie.year) {
        currentCategorizeMovie.year = data.year;
      }
      if (isGames) {
        if (data.developer) currentCategorizeMovie.developer = data.developer;
        if (data.platforms) currentCategorizeMovie.platforms = data.platforms;
        if (data.genre) currentCategorizeMovie.genre = data.genre;
        if (data.extract) currentCategorizeMovie.extract = data.extract;
        const metaParts = [currentCategorizeMovie.year || '', data.developer || '', data.platforms || ''].filter(Boolean);
        if (subEl && metaParts.length > 0) subEl.textContent = metaParts.join(' • ');
        if (infoSnippetEl && (data.extract || data.genre)) {
          infoSnippetEl.textContent = data.extract || data.genre;
          infoSnippetEl.classList.remove('hidden');
        }
      }
      if (!currentCategorizeMovie.poster && (data.thumbnail || data.headerImage)) {
        currentCategorizeMovie.poster = data.thumbnail || data.headerImage;
        if (data.headerImage) currentCategorizeMovie.fallbackPoster = data.headerImage;
        if (posterEl) {
          posterEl.src = currentCategorizeMovie.poster;
          posterEl.style.display = 'block';
        }
      }
    }
  } catch (e) {
    console.warn('Auto categorization enrichment error:', e);
  }
}

function closeCategorizeMovieModal() {
  const modal = document.getElementById('modal-categorize-movie');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open');
  }
  currentCategorizeMovie = null;
}

function selectCatModalOption(catKey) {
  selectedCatModalCategory = catKey;
  const grid = document.getElementById('cat-modal-options-grid');
  if (!grid) return;
  grid.querySelectorAll('.cat-pill').forEach(btn => {
    if (btn.dataset.category === catKey) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function confirmCategorizeMovie() {
  if (!currentCategorizeMovie) return;

  const isGames = isGamesWheel();
  const activeCfg = getActiveCategoryConfig();
  const finalCat = (selectedCatModalCategory === 'auto') ? detectedCatModalCategory : selectedCatModalCategory;
  const hypeCheck = document.getElementById('cat-modal-hype-check');
  const durInput = document.getElementById('cat-modal-duration-input');

  const item = {
    id: (isGames ? 'gam-' : 'mov-') + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
    title: currentCategorizeMovie.title.trim(),
    year: currentCategorizeMovie.year || '',
    poster: currentCategorizeMovie.poster || '',
    fallbackPoster: currentCategorizeMovie.fallbackPoster || '',
    steamAppId: currentCategorizeMovie.steamAppId || '',
    developer: currentCategorizeMovie.developer || '',
    platforms: currentCategorizeMovie.platforms || '',
    genre: currentCategorizeMovie.genre || '',
    info: currentCategorizeMovie.extract || currentCategorizeMovie.stars || '',
    category: finalCat || (isGames ? 'action' : 'adventure'),
    duration: Number(durInput?.value) || (isGames ? (getVerifiedGamePlaytime(currentCategorizeMovie.title) || 20) : (getVerifiedMovieRuntime(currentCategorizeMovie.title) || 110)),
    hype: hypeCheck ? hypeCheck.checked : false,
    watched: false,
    rating: 0,
    watchedDate: null,
    addedAt: Date.now()
  };

  if (!AppState.wheelState) AppState.wheelState = {};
  const listKey = isGames ? 'games' : 'movies';
  if (!Array.isArray(AppState.wheelState[listKey])) AppState.wheelState[listKey] = [];

  AppState.wheelState[listKey].unshift(item);
  persistState();

  closeCategorizeMovieModal();
  renderWheelUI();
  SoundSystem.playPop(520);
  showToast(`Added "${item.title}" to ${activeCfg[item.category]?.name || 'Wheel'}! ${isGames ? '🎮' : '🎬'}`, 'check_circle');
}

// Manual Add Modal
function openManualAddMovieModal() {
  const modal = document.getElementById('modal-manual-movie');
  const isGames = isGamesWheel();
  const activeCfg = getActiveCategoryConfig();

  const heading = document.getElementById('manual-modal-heading');
  const sub = document.getElementById('manual-modal-subtext');
  const titleLbl = document.getElementById('manual-modal-title-label');
  const titleInp = document.getElementById('manual-movie-title');
  const durLbl = document.getElementById('manual-modal-dur-label');
  const durInp = document.getElementById('manual-movie-runtime');
  const catSel = document.getElementById('manual-movie-category');

  if (heading) heading.textContent = isGames ? 'Add Game Manually' : 'Add Movie Manually';
  if (sub) sub.textContent = isGames ? "Can't find it online or want a custom game? Fill in the details below:" : "Can't find it online or want a custom entry? Fill in the details below:";
  if (titleLbl) titleLbl.innerHTML = (isGames ? 'Game Title ' : 'Movie Title ') + '<span class="text-primary">*</span>';
  if (titleInp) {
    titleInp.value = '';
    titleInp.placeholder = isGames ? 'e.g. Hades, Minecraft, Valorant...' : 'e.g. My Favorite Indie Film';
  }
  if (durLbl) durLbl.textContent = isGames ? 'Est. Playtime (hrs)' : 'Runtime (min)';
  if (durInp) durInp.value = isGames ? 20 : 110;

  if (catSel) {
    let opts = '<option value="auto" selected>✨ Auto-Detect (Recommended)</option>';
    Object.keys(activeCfg).forEach(k => {
      opts += `<option value="${k}">${activeCfg[k].emoji} ${activeCfg[k].name}</option>`;
    });
    catSel.innerHTML = opts;
  }

  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('open');
  }
}

function closeManualAddMovieModal() {
  const modal = document.getElementById('modal-manual-movie');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open');
  }
}

function submitManualAddMovie(event) {
  event.preventDefault();
  const isGames = isGamesWheel();
  const title = (document.getElementById('manual-movie-title')?.value || '').trim();
  const year = (document.getElementById('manual-movie-year')?.value || '').trim();
  const fallbackDur = isGames ? (getVerifiedGamePlaytime(title) || 20) : (getVerifiedMovieRuntime(title) || 110);
  const runtime = Number(document.getElementById('manual-movie-runtime')?.value) || fallbackDur;
  let category = document.getElementById('manual-movie-category')?.value || 'auto';
  const hype = document.getElementById('manual-movie-hype')?.checked || false;

  if (!title) return;

  if (!category || category === 'auto') {
    category = isGames ? detectGameCategory(title, '', '') : detectMovieCategory(title, '', '');
  }

  const entry = {
    id: (isGames ? 'gam-' : 'mov-') + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
    title,
    year,
    poster: '',
    category: category || (isGames ? 'action' : 'adventure'),
    duration: runtime,
    hype,
    watched: false,
    rating: 0,
    watchedDate: null,
    addedAt: Date.now()
  };

  if (!AppState.wheelState) AppState.wheelState = {};
  const listKey = isGames ? 'games' : 'movies';
  if (!Array.isArray(AppState.wheelState[listKey])) AppState.wheelState[listKey] = [];

  AppState.wheelState[listKey].unshift(entry);
  persistState();

  closeManualAddMovieModal();
  renderWheelUI();
  SoundSystem.playPop(520);
  showToast(`Added "${entry.title}" manually to Wheel! ${isGames ? '🎮' : '🎬'}`, 'check_circle');
}

// Winner Showcase Modal
function openWheelWinnerModal(item) {
  currentWinnerItem = item;
  const wheelType = getActiveMediaWheelType();
  const isGames = (wheelType === 'games');
  const isSimple = (wheelType === 'dinner' || wheelType === 'break');
  const activeCfg = getActiveCategoryConfig();

  const modal = document.getElementById('modal-wheel-winner');
  const posterEl = document.getElementById('winner-modal-poster');
  const titleEl = document.getElementById('winner-modal-title');
  const catEl = document.getElementById('winner-modal-category');
  const yearEl = document.getElementById('winner-modal-year');
  const runtimeEl = document.getElementById('winner-modal-runtime');
  const infoEl = document.getElementById('winner-modal-info');
  const companionAvatar = document.getElementById('winner-modal-companion-avatar');
  const companionName = document.getElementById('winner-modal-companion-name');
  const companionQuote = document.getElementById('winner-modal-companion-quote');

  const badgeIcon = document.getElementById('winner-modal-badge-icon');
  const badgeText = document.getElementById('winner-modal-badge-text');
  const extActions = document.getElementById('winner-modal-external-actions');
  const watchedActions = document.getElementById('winner-modal-watched-actions');
  const simpleActions = document.getElementById('winner-modal-simple-actions');
  const trailerLbl = document.getElementById('winner-modal-trailer-label');
  const imdbLbl = document.getElementById('winner-modal-imdb-label');
  const markLbl = document.getElementById('winner-modal-mark-label');
  const reviewLbl = document.getElementById('winner-modal-review-label');

  if (badgeIcon) badgeIcon.textContent = isGames ? 'sports_esports' : (isSimple ? 'celebration' : 'movie');
  if (badgeText) badgeText.textContent = isGames ? "Tonight's Game Pick!" : (wheelType === 'dinner' ? "Tonight's Craving Pick!" : (wheelType === 'break' ? 'Study Break Activity!' : "Tonight's Feature Presentation!"));

  if (extActions) extActions.classList.toggle('hidden', isSimple);
  if (watchedActions) watchedActions.classList.toggle('hidden', isSimple);
  if (simpleActions) simpleActions.classList.toggle('hidden', !isSimple);

  if (trailerLbl) trailerLbl.textContent = isGames ? 'Gameplay / Trailer (YT)' : 'Watch Trailer (YouTube)';
  if (imdbLbl) imdbLbl.textContent = isGames ? (item.steamAppId ? 'Open on Steam' : 'Search Game Info') : 'View on IMDb';
  if (markLbl) markLbl.textContent = isGames ? 'Mark Played 🎮' : 'Mark Watched 🍿';
  if (reviewLbl) reviewLbl.textContent = isGames ? 'Played & Review ⭐' : 'Watched & Review ⭐';

  const title = item.title || item.text || 'Winner';
  if (titleEl) titleEl.textContent = title;

  if (yearEl) {
    if (isSimple) yearEl.style.display = 'none';
    else {
      yearEl.style.display = 'inline-flex';
      yearEl.textContent = item.year || (isGames ? 'Game' : 'Feature');
    }
  }
  if (runtimeEl) {
    if (isSimple) {
      runtimeEl.textContent = wheelType === 'dinner' ? '🍕 Dinner Pick' : '☕ Study Break';
    } else if (isGames) {
      runtimeEl.textContent = item.duration ? `⏱️ ~${item.duration}h` : '⏱️ ~20h';
    } else {
      runtimeEl.textContent = item.duration ? `${item.duration}m` : 'Feature';
    }
  }

  if (catEl) {
    const cfg = item.category ? (activeCfg[item.category] || CATEGORY_CONFIG[item.category]) : null;
    if (!isSimple && cfg) {
      catEl.textContent = `${cfg.emoji} ${cfg.name}`;
      catEl.className = `cat-badge cat-${item.category} text-xs`;
      catEl.style.display = 'inline-flex';
    } else {
      catEl.style.display = 'none';
    }
  }

  if (infoEl) {
    const infoParts = [];
    if (item.developer) infoParts.push(item.developer);
    if (item.platforms) infoParts.push(item.platforms);
    const metaLine = infoParts.join(' • ');
    const fullInfo = [metaLine, item.info || item.extract || ''].filter(Boolean).join(' — ');
    if (!isSimple && fullInfo) {
      infoEl.textContent = fullInfo;
      infoEl.classList.remove('hidden');
    } else {
      infoEl.textContent = '';
      infoEl.classList.add('hidden');
    }
  }

  if (posterEl) {
    if (item.poster) {
      posterEl.onerror = () => {
        if (item.fallbackPoster && posterEl.src !== item.fallbackPoster) {
          posterEl.src = item.fallbackPoster;
        } else {
          posterEl.src = 'assets/app_icon.png';
        }
      };
      posterEl.src = item.poster;
      posterEl.style.display = 'block';
    } else {
      posterEl.src = 'assets/app_icon.png';
      posterEl.style.display = isSimple ? 'none' : 'block';
    }
  }

  const mascot = AppState.user?.companion || 'jinx';
  if (companionAvatar) {
    companionAvatar.src = mascot === 'max' ? 'assets/max.jpg' : 'assets/jinx.jpg';
  }
  if (companionName) {
    companionName.textContent = mascot === 'max' ? 'Max says:' : 'Jinx says:';
  }

  const movieQuotes = {
    jinx: {
      horror: "BOOM! Turn off all the lights, chuck! Let's get spooked!",
      heartfelt: "Wait, are you gonna cry? ...Hey, I'm not crying, you're crying!",
      adventure: "Hell yeah! Explosions, quests, and mayhem! Let's GO!",
      comedy: "Haha! Prepare to laugh your socks off! Pure chaos!",
      romance: "Aww, mushy love stuff! Fine, I'll allow it this once!",
      feelgood: "Wholesome vibes unlocked! Grab the snacks and relax, champ!"
    },
    max: {
      horror: "Spooky choice... rewind if it gets too scary, okay?",
      heartfelt: "A powerful story. Grab a soft blanket and let the emotions flow.",
      adventure: "Time to step into another world. Every choice creates a new destiny.",
      comedy: "Perfect for shaking off study stress. Laugh loud!",
      romance: "Like a Polaroid picture of a timeless moment. Enjoy every second.",
      feelgood: "Pure comfort. Just what we needed after a long day of focus."
    }
  };

  const gameQuotes = {
    jinx: {
      action: "YES! Grab the big guns and smash some bosses! Zero mercy!",
      story: "Ooh, plot twists and secret endings! Don't skip the cutscenes, chuck!",
      adventure: "A massive map waiting to be blown up and explored! Boot it up!",
      horror: "Lights off, headset UP! Let's see how long you survive without screaming!",
      coop: "Squad up! Time to carry the team and cause absolute chaos!",
      cozy: "Wait... chill vibes?! Fine! You earned a cozy break after all that studying!"
    },
    max: {
      action: "Stay sharp and pace yourself. You've got every fight under control.",
      story: "Every dialogue choice leaves an echo. Take your time soaking in the story.",
      adventure: "Take a screenshot of that scenery for me. Ready for an unforgettable journey!",
      horror: "Keep your flashlight charged... if things go wrong, we can always rewind.",
      coop: "Playing together makes every study break twice as memorable. Have fun!",
      cozy: "Peaceful music and gentle gameplay — just what the mind needs to recharge."
    }
  };

  const catKey = item.category || (isGames ? 'action' : 'adventure');
  let quote = '';
  if (isSimple) {
    quote = mascot === 'max'
      ? (wheelType === 'dinner' ? "Good food fuels great focus. Enjoy every bite!" : "Step away from the desk and recharge your mind.")
      : (wheelType === 'dinner' ? "AWESOME PICK! Go grab that feast right now!" : "Break time! Go have fun and come back stronger!");
  } else {
    const bank = isGames ? gameQuotes : movieQuotes;
    quote = bank[mascot]?.[catKey] || (mascot === 'max' ? "A picture-perfect pick! Enjoy your study break." : "Detonate that start button! Let's go!");
  }

  if (companionQuote) {
    companionQuote.textContent = `"${quote}"`;
  }

  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('open');
  }
}

function closeWheelWinnerModal() {
  const modal = document.getElementById('modal-wheel-winner');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open');
  }
  currentWinnerItem = null;
}

function openWinnerTrailer() {
  if (!currentWinnerItem) return;
  const title = currentWinnerItem.title || currentWinnerItem.text || '';
  const year = currentWinnerItem.year || '';
  const suffix = isGamesWheel() ? ' gameplay trailer' : ' official trailer';
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' ' + year + suffix)}`;
  window.open(url, '_blank');
}

function openWinnerImdb() {
  if (!currentWinnerItem) return;
  const title = currentWinnerItem.title || currentWinnerItem.text || '';
  if (isGamesWheel()) {
    const url = currentWinnerItem.steamAppId
      ? `https://store.steampowered.com/app/${encodeURIComponent(currentWinnerItem.steamAppId)}`
      : `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(title + ' video game')}`;
    window.open(url, '_blank');
    return;
  }
  const url = `https://www.imdb.com/find?q=${encodeURIComponent(title)}`;
  window.open(url, '_blank');
}

function markWinnerWatched() {
  if (!currentWinnerItem) return;
  markMovieWatched(currentWinnerItem.id);
  closeWheelWinnerModal();
}

function markWinnerWatchedAndReview() {
  if (!currentWinnerItem) return;
  const id = currentWinnerItem.id;
  markMovieWatched(id);
  closeWheelWinnerModal();
  openMovieReviewModal(id);
}

function markMovieWatched(movieId) {
  const list = getActiveCollection();
  const m = list.find(x => x.id === movieId);
  if (!m) return;

  m.watched = true;
  m.watchedDate = Date.now();
  persistState();
  renderWheelUI();
  SoundSystem.playPop(520);
  const f = getWheelModeFields();
  showToast(`Moved "${m.title}" to ${f.doneVerb} Archive! ${isGamesWheel() ? '🎮' : '🍿'}`, 'check_circle');
}

function restoreMovieToWheel(movieId) {
  const list = getActiveCollection();
  const m = list.find(x => x.id === movieId);
  if (!m) return;

  m.watched = false;
  persistState();
  renderWheelUI();
  renderWatchedArchiveList();
  SoundSystem.playPop(480);
  showToast(`Returned "${m.title}" to active wheel! ${isGamesWheel() ? '🎮' : '🎬'}`, 'check_circle');
}

function rateWatchedMovie(movieId, stars) {
  const list = getActiveCollection();
  const m = list.find(x => x.id === movieId);
  if (!m) return;

  m.rating = stars;
  if (!m.review) m.review = {};
  m.review.rating = stars;
  m.review.updatedAt = Date.now();
  persistState();
  renderWatchedArchiveList();
  renderWheelMovieLibrary();
  SoundSystem.playPop(500);
}

// Movie Review & Rating State & Controls
let currentReviewMovieId = null;
let currentReviewStars = 0;
let currentReviewTags = new Set();

function openMovieReviewModal(movieId) {
  const list = getActiveCollection();
  const m = list.find(x => x.id === movieId);
  if (!m) return;

  const isGames = isGamesWheel();
  const f = getWheelModeFields();
  const activeCfg = getActiveCategoryConfig();

  currentReviewMovieId = movieId;
  currentReviewStars = m.review?.rating || m.rating || 0;
  currentReviewTags = new Set(m.review?.tags || []);

  const modal = document.getElementById('modal-movie-review');
  if (!modal) return;

  const journalBadge = document.getElementById('review-modal-badge');
  if (journalBadge) journalBadge.textContent = isGames ? 'Game Journal' : 'Movie Journal';

  const dateLbl = document.getElementById('review-modal-date-label');
  if (dateLbl) dateLbl.textContent = isGames ? 'Date Played:' : 'Date Watched:';

  const titleEl = document.getElementById('review-movie-title');
  if (titleEl) titleEl.textContent = m.title || 'Untitled';

  const yearEl = document.getElementById('review-movie-year');
  const durStr = `${m.duration || f.defaultDuration}${f.unit}`;
  if (yearEl) yearEl.textContent = m.year ? `${m.year} • ${durStr}` : durStr;

  const badgeEl = document.getElementById('review-movie-category-badge');
  const cfg = activeCfg[m.category] || CATEGORY_CONFIG[m.category] || CATEGORY_CONFIG.adventure;
  if (badgeEl) {
    badgeEl.className = `cat-badge cat-${m.category} text-[10px]`;
    badgeEl.textContent = `${cfg.emoji} ${cfg.name}`;
  }

  const posterBox = document.getElementById('review-movie-poster-box');
  if (posterBox) {
    const emoji = isGames ? '🎮' : '🎬';
    posterBox.innerHTML = m.poster ? `<img src="${m.poster}" alt="${escapeHtml(m.title)}" class="w-full h-full object-cover" onerror="this.parentElement.textContent='${emoji}'">` : emoji;
  }

  // Render context-relevant reaction tags
  const tagsPicker = document.getElementById('review-tags-picker');
  if (tagsPicker) {
    const tagsList = isGames
      ? ['Masterpiece 🏆', '100% Beat 💯', 'Peak Story 📖', 'Addictive 🎮', 'Cozy Vibes ☕', 'Co-op Blast 👥', 'Overrated 🥱']
      : ['Masterpiece 🏆', 'Must Watch 🔥', 'Mind-Blowing 🤯', 'Emotional 😭', 'Cozy / Comfort 🛋️', 'Hilarious 😂', 'Overrated 🥱'];
    tagsPicker.innerHTML = tagsList.map(t => `<button type="button" class="review-tag-pill" data-tag="${t}" onclick="toggleReviewTag('${t}')">${t}</button>`).join('');
  }

  const idInput = document.getElementById('review-movie-id');
  if (idInput) idInput.value = m.id;

  updateReviewStarDisplay(currentReviewStars);

  const textarea = document.getElementById('review-textarea');
  if (textarea) textarea.value = m.review?.text || '';

  renderReviewTagPills();

  const dateInput = document.getElementById('review-watched-date');
  if (dateInput) {
    const d = m.review?.date || m.watchedDate ? new Date(m.review?.date || m.watchedDate) : new Date();
    dateInput.value = d.toISOString().split('T')[0];
  }

  const delBtn = document.getElementById('review-delete-btn');
  if (delBtn) {
    if (m.review?.text || (m.review?.tags && m.review.tags.length) || m.rating) {
      delBtn.classList.remove('hidden');
    } else {
      delBtn.classList.add('hidden');
    }
  }

  modal.style.display = 'flex';
  modal.classList.add('open');
}

function closeMovieReviewModal() {
  const modal = document.getElementById('modal-movie-review');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open');
  }
  currentReviewMovieId = null;
}

function setReviewStarRating(stars) {
  currentReviewStars = stars;
  updateReviewStarDisplay(stars);
  SoundSystem.playPop(450 + stars * 25);
}

function updateReviewStarDisplay(stars) {
  const container = document.getElementById('review-star-picker');
  const label = document.getElementById('review-rating-label');
  if (container) {
    container.querySelectorAll('.star-picker-icon').forEach(icon => {
      const s = Number(icon.dataset.star) || 0;
      if (s <= stars) {
        icon.classList.add('filled');
        icon.style.color = '#f59e0b';
        icon.style.opacity = '1';
      } else {
        icon.classList.remove('filled');
        icon.style.color = '#cbd5e1';
        icon.style.opacity = '0.5';
      }
    });
  }

  const labels = ['', '1/5 Needs Work 🥱', '2/5 Decent 🍿', '3/5 Good Watch 👍', '4/5 Really Great! 🔥', '5/5 Masterpiece! 🏆'];
  if (label) {
    label.textContent = labels[stars] || 'Tap a star';
    label.style.color = stars >= 4 ? '#f59e0b' : 'var(--on-surface-variant)';
  }
}

function toggleReviewTag(tag) {
  if (currentReviewTags.has(tag)) {
    currentReviewTags.delete(tag);
  } else {
    currentReviewTags.add(tag);
  }
  renderReviewTagPills();
  SoundSystem.playPop(480);
}

function renderReviewTagPills() {
  const container = document.getElementById('review-tags-picker');
  if (!container) return;
  container.querySelectorAll('.review-tag-pill').forEach(btn => {
    const t = btn.dataset.tag;
    if (currentReviewTags.has(t)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function handleSaveMovieReview(e) {
  if (e && e.preventDefault) e.preventDefault();
  const list = getActiveCollection();
  if (!currentReviewMovieId || !list.length) return;

  const m = list.find(x => x.id === currentReviewMovieId);
  if (!m) return;

  const textarea = document.getElementById('review-textarea');
  const dateInput = document.getElementById('review-watched-date');
  const reviewText = textarea ? textarea.value.trim() : '';

  let watchedTimestamp = m.watchedDate || Date.now();
  if (dateInput && dateInput.value) {
    const parts = dateInput.value.split('-');
    if (parts.length === 3) {
      watchedTimestamp = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])).getTime();
    }
  }

  m.watched = true;
  m.watchedDate = watchedTimestamp;
  m.rating = currentReviewStars;

  m.review = {
    rating: currentReviewStars,
    text: reviewText,
    tags: Array.from(currentReviewTags),
    date: watchedTimestamp,
    updatedAt: Date.now()
  };

  persistState();
  closeMovieReviewModal();
  renderWatchedArchiveList();
  renderWheelUI();
  SoundSystem.playPop(580);
  showToast(`🍿 Review saved for "${m.title}"!`, 'check_circle');
}

function handleDeleteMovieReview() {
  const list = getActiveCollection();
  if (!currentReviewMovieId || !list.length) return;
  const m = list.find(x => x.id === currentReviewMovieId);
  if (!m) return;

  delete m.review;
  m.rating = 0;
  persistState();
  closeMovieReviewModal();
  renderWatchedArchiveList();
  renderWheelUI();
  SoundSystem.playPop(350);
  showToast(`Review removed for "${m.title}".`, 'info');
}

function deleteMovieFromWheel(movieId) {
  const isGames = isGamesWheel();
  const list = getActiveCollection();
  const idx = list.findIndex(x => x.id === movieId);
  if (idx !== -1) {
    const title = list[idx].title;
    list.splice(idx, 1);

    // Track deletion tombstone so server mergeStates never resurrects deleted items
    const delKey = isGames ? 'deletedGameIds' : 'deletedMovieIds';
    if (!Array.isArray(AppState[delKey])) AppState[delKey] = [];
    if (!AppState[delKey].includes(movieId)) AppState[delKey].push(movieId);

    // Also remove from eliminated IDs if present
    const elimKey = isGames ? 'eliminatedGameIds' : 'eliminatedMovieIds';
    if (AppState.wheelState && Array.isArray(AppState.wheelState[elimKey])) {
      AppState.wheelState[elimKey] = AppState.wheelState[elimKey].filter(id => id !== movieId);
    }

    persistState();
    renderWheelUI();
    SoundSystem.playPop(300);
    showToast(`Removed "${title}" from wheel.`, 'undo');
  }
}

function toggleMovieHype(movieId) {
  const list = getActiveCollection();
  const m = list.find(x => x.id === movieId);
  if (!m) return;

  m.hype = !m.hype;
  persistState();
  renderWheelUI();
  SoundSystem.playPop(m.hype ? 540 : 400);
  showToast(m.hype ? `⭐ "${m.title}" boosted with 2× wheel chance!` : `Boost removed for "${m.title}".`, 'info');
}

// Category & Filter Controls (Multi-Category Selection Enabled for Movies & Games)
function setWheelCategoryFilter(category) {
  if (!AppState.wheelState) AppState.wheelState = {};
  const f = getWheelModeFields();
  const activeCfg = getActiveCategoryConfig();

  if (category === 'all') {
    AppState.wheelState[f.selCatsKey] = [];
    AppState.wheelState[f.catFilterKey] = 'all';
    persistState();
    renderWheelUI();
    SoundSystem.playPop(480);
    showToast(`Spinning all ${f.nounSingular.toLowerCase()} categories! 🎡`, 'info');
    return;
  }

  let active = getActiveWheelCategories().slice();
  const idx = active.indexOf(category);

  if (idx !== -1) active.splice(idx, 1);
  else active.push(category);

  const allCatKeys = Object.keys(activeCfg);
  if (active.length === 0 || active.length === allCatKeys.length) {
    AppState.wheelState[f.selCatsKey] = [];
    AppState.wheelState[f.catFilterKey] = 'all';
    showToast('Reset to all categories. 🎡', 'info');
  } else {
    AppState.wheelState[f.selCatsKey] = active;
    AppState.wheelState[f.catFilterKey] = active.length === 1 ? active[0] : 'custom';
    const names = active.map(c => activeCfg[c]?.name || c).join(', ');
    showToast(`Spinning ${active.length} selected categories: ${names} 🎯`, 'info');
  }

  persistState();
  renderWheelUI();
  SoundSystem.playPop(520);
}

function setWheelDurationFilter(filter) {
  if (!AppState.wheelState) AppState.wheelState = {};
  const f = getWheelModeFields();
  AppState.wheelState[f.durFilterKey] = filter;
  persistState();
  renderWheelUI();
  SoundSystem.playPop(480);
}

function openCustomRuntimeFilterModal() {
  const modal = document.getElementById('modal-custom-runtime');
  if (!modal) return;
  const isGames = isGamesWheel();
  const f = getWheelModeFields();

  const heading = document.getElementById('custom-runtime-heading');
  const sub = document.getElementById('custom-runtime-subtext');
  const presets = document.getElementById('custom-runtime-presets');
  const slider = document.getElementById('custom-runtime-slider');
  const sliderTitle = document.getElementById('custom-runtime-slider-title');
  const sliderLabels = document.getElementById('custom-runtime-slider-labels');

  if (heading) heading.textContent = isGames ? 'Filter by Max Playtime' : 'Filter by Max Runtime';
  if (sub) sub.textContent = isGames ? 'Only spin games up to your available playtime' : 'Only spin movies up to your available time';
  if (sliderTitle) sliderTitle.textContent = isGames ? 'Max Playtime:' : 'Max Duration:';

  if (presets) {
    const vals = isGames ? [5, 10, 15, 30, 50, 100] : [80, 95, 110, 120, 135, 150];
    presets.innerHTML = vals.map(v => `<button type="button" class="btn-pill btn-soft btn-xs text-xs font-bold" onclick="selectCustomRuntimePreset(${v})">≤ ${v}${f.unit}</button>`).join('');
  }

  const currentMax = Number(AppState.wheelState?.[f.customMaxKey]) || (isGames ? 25 : 110);
  if (slider) {
    slider.min = isGames ? 2 : 55;
    slider.max = isGames ? 120 : 200;
    slider.step = isGames ? 1 : 5;
    slider.value = Math.min(Number(slider.max), Math.max(Number(slider.min), currentMax));
  }
  if (sliderLabels) {
    sliderLabels.innerHTML = isGames
      ? '<span>2h</span><span>25h</span><span>60h</span><span>120h</span>'
      : '<span>55m</span><span>110m</span><span>150m</span><span>200m</span>';
  }

  handleCustomRuntimeSliderInput(slider ? slider.value : currentMax);
  modal.style.display = 'flex';
  modal.classList.add('open');
}

function closeCustomRuntimeFilterModal() {
  const modal = document.getElementById('modal-custom-runtime');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open');
  }
}

function selectCustomRuntimePreset(val) {
  const slider = document.getElementById('custom-runtime-slider');
  if (slider) slider.value = val;
  handleCustomRuntimeSliderInput(val);
  SoundSystem.playPop(500);
}

function handleCustomRuntimeSliderInput(val) {
  const isGames = isGamesWheel();
  const f = getWheelModeFields();
  const num = Number(val) || f.defaultDuration;
  const displayVal = document.getElementById('custom-runtime-display-val');
  if (displayVal) displayVal.textContent = isGames ? `${num} hrs` : `${num} min`;

  const hideDone = AppState.wheelState?.[f.hideKey] !== false;
  const allItems = getActiveCollection();
  const pool = hideDone ? allItems.filter(m => !m.watched) : allItems;
  const matchCount = pool.filter(m => (Number(m.duration) || f.defaultDuration) <= num).length;

  const hintEl = document.getElementById('custom-runtime-match-hint');
  if (hintEl) {
    hintEl.innerHTML = `${f.emoji} Matches <span class="text-primary font-extrabold text-sm">${matchCount}</span> of ${pool.length} ${f.nounPlural.toLowerCase()} on your wheel`;
  }
}

function applyCustomRuntimeFilter() {
  const isGames = isGamesWheel();
  const f = getWheelModeFields();
  const slider = document.getElementById('custom-runtime-slider');
  const val = Number(slider?.value) || f.defaultDuration;
  if (!AppState.wheelState) AppState.wheelState = {};
  AppState.wheelState[f.durFilterKey] = 'custom';
  AppState.wheelState[f.customMaxKey] = val;
  persistState();
  closeCustomRuntimeFilterModal();
  renderWheelUI();
  SoundSystem.playPop(540);
  showToast(`⏱️ Filtered to ${f.nounPlural.toLowerCase()} up to ${val}${f.unit}!`, 'timer');
}

function clearCustomRuntimeFilter() {
  const f = getWheelModeFields();
  if (!AppState.wheelState) AppState.wheelState = {};
  AppState.wheelState[f.durFilterKey] = 'all';
  persistState();
  closeCustomRuntimeFilterModal();
  renderWheelUI();
  SoundSystem.playPop(480);
  showToast('Reset duration filter to All', 'info');
}

let wheelSearchRenderTimer = null;
function handleWheelLibrarySearchInput(val) {
  if (!AppState.wheelState) AppState.wheelState = {};
  const type = getActiveMediaWheelType();
  if (type === 'dinner' || type === 'break') {
    AppState.wheelState.searchQuery = val || '';
  } else {
    const f = getWheelModeFields();
    AppState.wheelState[f.searchKey] = val || '';
  }
  const clearBtn = document.getElementById('wheel-library-search-clear-btn');
  if (clearBtn) {
    if (val && val.trim().length > 0) clearBtn.classList.remove('hidden');
    else clearBtn.classList.add('hidden');
  }
  if (wheelSearchRenderTimer) clearTimeout(wheelSearchRenderTimer);
  wheelSearchRenderTimer = setTimeout(() => {
    const emptyBanner = document.getElementById('wheel-empty-banner');
    const activeItems = getFilteredWheelItems();
    if (emptyBanner) {
      if (activeItems.length === 0) emptyBanner.classList.remove('hidden');
      else emptyBanner.classList.add('hidden');
    }
    renderWheelMovieLibrary();
    drawWheel();
  }, 160);
}

function clearWheelLibrarySearch() {
  if (!AppState.wheelState) AppState.wheelState = {};
  const f = getWheelModeFields();
  AppState.wheelState.searchQuery = '';
  AppState.wheelState[f.searchKey] = '';
  const input = document.getElementById('wheel-library-search');
  if (input) input.value = '';
  const clearBtn = document.getElementById('wheel-library-search-clear-btn');
  if (clearBtn) clearBtn.classList.add('hidden');
  renderWheelUI();
}

function clearWheelFilters() {
  if (!AppState.wheelState) return;
  const f = getWheelModeFields();
  AppState.wheelState[f.searchKey] = '';
  AppState.wheelState[f.catFilterKey] = 'all';
  AppState.wheelState[f.selCatsKey] = [];
  AppState.wheelState[f.durFilterKey] = 'all';
  AppState.wheelState[f.elimKey] = false;
  AppState.wheelState[f.elimIdsKey] = [];
  AppState.wheelState.searchQuery = '';
  const input = document.getElementById('wheel-library-search');
  if (input) input.value = '';
  const clearBtn = document.getElementById('wheel-library-search-clear-btn');
  if (clearBtn) clearBtn.classList.add('hidden');
  persistState();
  renderWheelUI();
  showToast(`Wheel filters cleared! Showing all ${f.nounPlural.toLowerCase()} ${f.emoji}`, 'info');
}

function toggleWheelHideWatched(checked) {
  if (!AppState.wheelState) AppState.wheelState = {};
  const f = getWheelModeFields();
  AppState.wheelState[f.hideKey] = checked;
  persistState();
  renderWheelUI();
}

function toggleWheelEliminationMode(checked) {
  if (!AppState.wheelState) AppState.wheelState = {};
  const f = getWheelModeFields();
  AppState.wheelState[f.elimKey] = checked;
  AppState.wheelState[f.elimIdsKey] = [];
  persistState();
  renderWheelUI();
  showToast(checked ? '⚔️ Elimination Mode ON: Slices will be eliminated one by one!' : 'Elimination Mode OFF.', 'info');
}

function resetWheelEliminations() {
  if (!AppState.wheelState) return;
  const f = getWheelModeFields();
  AppState.wheelState[f.elimIdsKey] = [];
  persistState();
  renderWheelUI();
  showToast('Reset all eliminated slices.', 'check_circle');
}

// Starter Packs Modal
function openStarterPacksModal() {
  const modal = document.getElementById('modal-starter-packs');
  const container = document.getElementById('starter-packs-list-container');
  if (!modal || !container) return;

  const isGames = isGamesWheel();
  const packs = isGames ? GAME_STARTER_PACKS : MOVIE_STARTER_PACKS;
  const heading = document.getElementById('starter-packs-heading');
  if (heading) heading.textContent = isGames ? '1-Click Game Starter Packs' : '1-Click Movie Starter Packs';

  let html = '';
  packs.forEach(pack => {
    html += `
      <div class="p-3.5 rounded-2xl bg-surface-container-low border border-hairline-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <h4 class="font-headline-sm text-sm font-bold text-on-surface">${escapeHtml(pack.name)}</h4>
            <span class="pill-badge pill-badge-yellow text-[10px] font-bold">${escapeHtml(pack.badge)}</span>
          </div>
          <p class="text-xs text-on-surface-variant mt-0.5">${escapeHtml(pack.desc)}</p>
          <div class="flex items-center gap-1.5 mt-2 text-[11px] text-secondary font-semibold">
            <span>Includes:</span>
            <span class="truncate max-w-[280px]">${pack.movies.map(m => m.title).join(', ')}</span>
          </div>
        </div>
        <button class="btn-pill btn-primary btn-sm text-xs font-bold shrink-0 self-start sm:self-center" onclick="importStarterPack('${pack.id}')" type="button">
          + Add Pack (5 ${isGames ? 'Games' : 'Movies'})
        </button>
      </div>
    `;
  });

  container.innerHTML = html;
  modal.style.display = 'flex';
  modal.classList.add('open');
}

function closeStarterPacksModal() {
  const modal = document.getElementById('modal-starter-packs');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open');
  }
}

function importStarterPack(packId) {
  const isGames = isGamesWheel();
  const packs = isGames ? GAME_STARTER_PACKS : MOVIE_STARTER_PACKS;
  const pack = packs.find(p => p.id === packId) || MOVIE_STARTER_PACKS.find(p => p.id === packId) || GAME_STARTER_PACKS.find(p => p.id === packId);
  if (!pack) return;

  const packIsGames = GAME_STARTER_PACKS.some(p => p.id === pack.id);
  const listKey = packIsGames ? 'games' : 'movies';
  if (!AppState.wheelState) AppState.wheelState = {};
  if (!Array.isArray(AppState.wheelState[listKey])) AppState.wheelState[listKey] = [];

  const existingTitles = new Set(AppState.wheelState[listKey].map(m => (m.title || '').toLowerCase().trim()));
  let addedCount = 0;

  pack.movies.forEach(item => {
    if (!existingTitles.has(item.title.toLowerCase().trim())) {
      AppState.wheelState[listKey].unshift({
        id: (packIsGames ? 'gam-' : 'mov-') + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
        title: item.title,
        year: item.year,
        poster: item.poster,
        steamAppId: item.steamAppId || '',
        fallbackPoster: item.steamAppId ? `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${item.steamAppId}/header.jpg` : '',
        category: item.category,
        duration: item.duration,
        hype: false,
        watched: false,
        rating: 0,
        watchedDate: null,
        addedAt: Date.now()
      });
      addedCount++;
    }
  });

  persistState();
  closeStarterPacksModal();
  renderWheelUI();
  SoundSystem.playFanfare();
  showToast(`Added ${addedCount} ${packIsGames ? 'games' : 'movies'} from "${pack.name}" to Wheel! ${packIsGames ? '🎮' : '🍿'}`, 'check_circle');
}

// Watched Movies Archive Modal
function openWatchedArchiveModal() {
  const modal = document.getElementById('modal-watched-archive');
  renderWatchedArchiveList();
  if (modal) {
    modal.style.display = 'flex';
    modal.classList.add('open');
  }
}

function closeWatchedArchiveModal() {
  const modal = document.getElementById('modal-watched-archive');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open');
  }
}

function renderWatchedArchiveList() {
  const container = document.getElementById('watched-archive-list-container');
  const countBadge = document.getElementById('watched-archive-count-badge');
  if (!container) return;

  const isGames = isGamesWheel();
  const f = getWheelModeFields();
  const activeCfg = getActiveCategoryConfig();

  const heading = document.getElementById('watched-archive-heading');
  const subtext = document.getElementById('watched-archive-subtext');
  if (heading) heading.textContent = isGames ? 'Played Games Archive' : 'Watched Movies Archive';
  if (subtext) subtext.textContent = isGames ? 'Rate games you finished, write 1–4 line reviews, or return them to the wheel!' : 'Rate your seen movies, write 1–4 line reviews, or return them to the wheel!';

  if (!isGames && AppState.wheelState && Array.isArray(AppState.wheelState.movies)) {
    applyVerifiedRuntimesToMovies(AppState.wheelState.movies);
  }
  const watched = getActiveCollection().filter(m => m.watched);
  if (countBadge) countBadge.textContent = `${watched.length} ${f.doneVerb}`;

  if (watched.length === 0) {
    container.innerHTML = `
      <div class="p-8 text-center text-secondary text-xs flex flex-col items-center gap-2">
        <span class="material-symbols-outlined text-[36px] text-secondary/40 mb-1">${isGames ? 'sports_esports' : 'movie_filter'}</span>
        <p class="font-bold text-on-surface text-sm">No ${f.doneVerb.toLowerCase()} ${f.nounPlural.toLowerCase()} yet.</p>
        <p>When the wheel picks a winner, click "Mark ${f.doneVerb}" to save it here!</p>
      </div>
    `;
    return;
  }

  let html = '';
  watched.forEach(m => {
    const fallbackImg = m.fallbackPoster || '';
    const emoji = isGames ? '🎮' : '🎬';
    const poster = m.poster ? `<img src="${m.poster}" loading="lazy" decoding="async" alt="${escapeHtml(m.title)}" class="w-14 h-20 object-cover rounded-xl shadow-xs shrink-0" onerror="if('${fallbackImg}' && this.src !== '${fallbackImg}'){this.src='${fallbackImg}';return;}this.outerHTML='<div class=\\'w-14 h-20 rounded-xl bg-surface-container flex items-center justify-center text-secondary shrink-0 text-xl font-bold\\'>${emoji}</div>';">` : `<div class="w-14 h-20 rounded-xl bg-surface-container flex items-center justify-center text-secondary shrink-0 text-xl font-bold">${emoji}</div>`;
    const cfg = activeCfg[m.category] || CATEGORY_CONFIG[m.category] || CATEGORY_CONFIG.adventure;

    const stars = m.review?.rating || m.rating || 0;
    let starsHtml = '';
    for (let s = 1; s <= 5; s++) {
      const isFilled = stars >= s;
      starsHtml += `<span class="star-icon ${isFilled ? 'filled' : ''}" onclick="rateWatchedMovie('${m.id}', ${s})" title="Rate ${s} stars">★</span>`;
    }

    const tagsHtml = (m.review?.tags && m.review.tags.length > 0)
      ? `<div class="flex flex-wrap gap-1.5 mt-1">${m.review.tags.map(t => `<span class="review-tag-badge">${escapeHtml(t)}</span>`).join('')}</div>`
      : '';

    const reviewTextHtml = m.review?.text
      ? `<div class="mt-1.5 p-3 rounded-xl bg-surface-container/60 border-l-2 border-primary text-xs text-on-surface-variant font-serif italic leading-relaxed whitespace-pre-line"><span class="text-primary font-bold mr-1">“</span>${escapeHtml(m.review.text)}<span class="text-primary font-bold ml-1">”</span></div>`
      : '';

    const dateStr = (m.review?.date || m.watchedDate)
      ? new Date(m.review?.date || m.watchedDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
      : '';

    html += `
      <div class="watched-movie-card">
        <!-- Main Info Row -->
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3.5 min-w-0 flex-1">
            ${poster}
            <div class="min-w-0 flex-1">
              <h4 class="font-headline-sm text-sm font-bold text-on-surface truncate">${escapeHtml(m.title)}</h4>
              <div class="flex flex-wrap items-center gap-2 text-[11px] text-secondary mt-1">
                ${m.year ? `<span class="font-semibold text-on-surface">${escapeHtml(m.year)}</span>` : ''}
                <span class="cat-badge cat-${m.category} text-[10px]">${cfg.emoji} ${cfg.name}</span>
                ${m.duration ? `<span class="font-semibold text-on-surface-variant">⏱️ ${m.duration}${f.unit}</span>` : ''}
                ${dateStr ? `<span class="text-[10px] text-secondary/80">• ${f.doneVerb} ${dateStr}</span>` : ''}
              </div>

              <!-- Rating Row -->
              <div class="flex items-center gap-2.5 mt-2">
                <div class="star-rating-box" title="Tap stars to rate">
                  ${starsHtml}
                </div>
                ${stars > 0 ? `<span class="text-xs font-bold text-amber-500">${stars}/5 Stars</span>` : '<span class="text-[11px] text-secondary">Tap stars to rate</span>'}
              </div>
            </div>
          </div>

          <!-- Actions Column (Aligned neatly to the right) -->
          <div class="flex flex-col items-end gap-1.5 shrink-0">
            <button class="btn-pill btn-soft btn-xs text-xs font-bold flex items-center gap-1 text-primary hover:bg-surface-container shadow-xs" onclick="openMovieReviewModal('${m.id}')" type="button" title="Write or edit 1–4 line review">
              <span class="material-symbols-outlined text-[15px]">rate_review</span>
              <span>${m.review?.text || (m.review?.tags && m.review.tags.length) ? 'Edit Review ✍️' : 'Write Review (1–4 lines) ✍️'}</span>
            </button>

            <button class="btn-pill btn-soft btn-xs text-xs font-bold flex items-center gap-1 text-secondary hover:text-on-surface shadow-xs" onclick="restoreMovieToWheel('${m.id}')" type="button" title="Return to active wheel">
              <span class="material-symbols-outlined text-[15px]">undo</span>
              <span>Return</span>
            </button>
          </div>
        </div>

        <!-- Review Tags and Text Quote -->
        ${tagsHtml}
        ${reviewTextHtml}
      </div>
    `;
  });

  container.innerHTML = html;
}

// Wheel Mode Switcher (Movies, Games, Dinner, Break)
function switchActiveWheel(wheelType) {
  if (!AppState.wheelState) AppState.wheelState = {};
  AppState.wheelState.activeWheelType = wheelType;
  clearWheelMovieSearch();

  persistState();
  renderWheelUI();
}

// Add/Delete Simple Custom Items (Dinner & Study Break wheels)
function submitSimpleWheelItem(event) {
  if (event && event.preventDefault) event.preventDefault();
  const input = document.getElementById('wheel-simple-add-input');
  const text = (input?.value || '').trim();
  if (!text) return;

  const type = getActiveMediaWheelType();
  const key = type === 'dinner' ? 'dinnerItems' : 'breakItems';
  if (!Array.isArray(AppState.wheelState[key])) AppState.wheelState[key] = [];

  const colors = ['#ef4444', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ec4899', '#3b82f6'];
  const color = colors[AppState.wheelState[key].length % colors.length];

  AppState.wheelState[key].unshift({
    id: (type === 'dinner' ? 'din-' : 'brk-') + Date.now(),
    text: text,
    color: color
  });

  if (input) input.value = '';
  persistState();
  renderWheelUI();
  SoundSystem.playPop(520);
  showToast(`Added "${text}" to wheel!`, 'check_circle');
}

function deleteSimpleWheelItem(itemId) {
  const type = getActiveMediaWheelType();
  const key = type === 'dinner' ? 'dinnerItems' : 'breakItems';
  if (!Array.isArray(AppState.wheelState[key])) return;
  const idx = AppState.wheelState[key].findIndex(x => x.id === itemId);
  if (idx !== -1) {
    const label = AppState.wheelState[key][idx].text || 'Option';
    AppState.wheelState[key].splice(idx, 1);
    persistState();
    renderWheelUI();
    SoundSystem.playPop(300);
    showToast(`Removed "${label}" from wheel.`, 'info');
  }
}

// Master Render for Wheel View
function renderWheelUI() {
  if (!AppState.wheelState) return;
  if (Array.isArray(AppState.wheelState.movies)) {
    applyVerifiedRuntimesToMovies(AppState.wheelState.movies);
  }

  const wheelType = getActiveMediaWheelType();
  const isGames = (wheelType === 'games');
  const isSimple = (wheelType === 'dinner' || wheelType === 'break');
  const f = getWheelModeFields();
  const activeCfg = getActiveCategoryConfig();

  // Highlight active Wheel Type Switcher Pill
  ['movies', 'games', 'dinner', 'break'].forEach(t => {
    const btn = document.getElementById(`wheel-type-btn-${t}`);
    if (btn) {
      if (t === wheelType) {
        btn.className = 'px-3.5 py-1.5 rounded-full font-label-sm font-bold text-xs bg-primary text-on-primary shadow-xs transition-all';
      } else {
        btn.className = 'px-3.5 py-1.5 rounded-full font-label-sm font-bold text-xs text-on-surface hover:bg-surface-container-high transition-all';
      }
    }
  });

  // Update View Subtitle
  const viewSub = document.getElementById('wheel-view-subtitle');
  if (viewSub) {
    if (isGames) viewSub.textContent = "Can't decide what to play tonight? Pick a genre mood, spin the wheel, and let fate choose.";
    else if (wheelType === 'dinner') viewSub.textContent = "Hungry after studying? Add your cravings and spin to decide dinner.";
    else if (wheelType === 'break') viewSub.textContent = "Time for a well-earned study break? Spin to pick how you'll recharge.";
    else viewSub.textContent = "Can't decide what to watch tonight? Pick your mood, spin the wheel, and let fate choose.";
  }

  // Toggle header quick drawers & filter cards for Movies/Games vs Dinner/Break
  const quickPacksBtn = document.getElementById('wheel-quick-packs-btn');
  const watchedShelfBtn = document.getElementById('wheel-watched-shelf-btn');
  const filterCard = document.getElementById('wheel-filter-card');
  const onlineSearchCard = document.getElementById('wheel-online-search-card');
  const simpleAddCard = document.getElementById('wheel-simple-add-card');

  if (quickPacksBtn) quickPacksBtn.classList.toggle('hidden', isSimple);
  if (watchedShelfBtn) watchedShelfBtn.classList.toggle('hidden', isSimple);
  if (filterCard) filterCard.classList.toggle('hidden', isSimple);
  if (onlineSearchCard) onlineSearchCard.classList.toggle('hidden', isSimple);
  if (simpleAddCard) simpleAddCard.classList.toggle('hidden', !isSimple);

  // Adapt Add/Search & Collection Panel headings
  const addIcon = document.getElementById('wheel-add-icon');
  const addHeading = document.getElementById('wheel-add-heading');
  const addSubtext = document.getElementById('wheel-add-subtext');
  const onlineSearchInput = document.getElementById('wheel-movie-search-input');
  const colIcon = document.getElementById('wheel-collection-icon');
  const colHeading = document.getElementById('wheel-collection-heading');
  const libSearchInput = document.getElementById('wheel-library-search');
  const statusSub = document.getElementById('wheel-status-subtext');

  if (isGames) {
    if (addIcon) addIcon.textContent = 'sports_esports';
    if (addHeading) addHeading.textContent = 'Add Games to Wheel';
    if (addSubtext) addSubtext.textContent = 'Type any game title. Live online matches with cover art will appear directly underneath:';
    if (onlineSearchInput) onlineSearchInput.placeholder = 'e.g. Elden Ring, Hades, Stardew Valley...';
    if (colIcon) colIcon.textContent = 'sports_esports';
    if (colHeading) colHeading.textContent = 'My Game Collection';
    if (libSearchInput) libSearchInput.placeholder = 'Search through added games...';
  } else if (!isSimple) {
    if (addIcon) addIcon.textContent = 'movie_filter';
    if (addHeading) addHeading.textContent = 'Add Movies to Wheel';
    if (addSubtext) addSubtext.textContent = 'Type any movie title. Live online matches with posters will appear directly underneath:';
    if (onlineSearchInput) onlineSearchInput.placeholder = 'e.g. Inception, The Conjuring, Superbad...';
    if (colIcon) colIcon.textContent = 'video_library';
    if (colHeading) colHeading.textContent = 'My Wheel Collection';
    if (libSearchInput) libSearchInput.placeholder = 'Search through added movies...';
  } else {
    const simpleIcon = document.getElementById('wheel-simple-add-icon');
    const simpleHeading = document.getElementById('wheel-simple-add-heading');
    const simpleSub = document.getElementById('wheel-simple-add-subtext');
    const simpleInput = document.getElementById('wheel-simple-add-input');
    if (simpleIcon) simpleIcon.textContent = wheelType === 'dinner' ? 'restaurant' : 'coffee';
    if (simpleHeading) simpleHeading.textContent = wheelType === 'dinner' ? 'Add Food Craving' : 'Add Study Break Idea';
    if (simpleSub) simpleSub.textContent = wheelType === 'dinner' ? 'Add another meal, snack, or takeout option to spin:' : 'Add a quick recharge activity to your study break wheel:';
    if (simpleInput) simpleInput.placeholder = wheelType === 'dinner' ? 'e.g. 🥟 Dumplings, 🍨 Ice Cream...' : 'e.g. 🎨 Sketch for 10m, 🎧 Lo-fi Chill...';
    if (colIcon) colIcon.textContent = wheelType === 'dinner' ? 'restaurant_menu' : 'free_breakfast';
    if (colHeading) colHeading.textContent = wheelType === 'dinner' ? 'Dinner Wheel Slices' : 'Study Break Slices';
    if (libSearchInput) libSearchInput.placeholder = 'Filter slices...';
  }

  let activeItems = [];

  if (!isSimple) {
    const selectedCats = getActiveWheelCategories();
    const isAllActive = selectedCats.length === 0;
    const activeDuration = AppState.wheelState[f.durFilterKey] || 'all';
    const hideWatched = AppState.wheelState[f.hideKey] !== false;
    const elimMode = !!AppState.wheelState[f.elimKey];

    const allItems = getActiveCollection();
    const unwatchedItems = allItems.filter(m => !m.watched);
    const pool = hideWatched ? unwatchedItems : allItems;

    // Update filter headings
    const filterHeading = document.getElementById('wheel-filter-heading');
    if (filterHeading) filterHeading.textContent = isGames ? 'Game Genre & Mood' : 'Wheel Category Mood';

    const durLabel = document.getElementById('wheel-dur-label');
    if (durLabel) durLabel.textContent = isGames ? 'Playtime:' : 'Runtime:';

    const durShortBtn = document.getElementById('dur-filter-short');
    const durFeatureBtn = document.getElementById('dur-filter-feature');
    if (durShortBtn) durShortBtn.textContent = isGames ? '< 15h' : '< 100m';
    if (durFeatureBtn) durFeatureBtn.textContent = isGames ? '15h+' : '100m+';

    const hideLabel = document.getElementById('wheel-hide-watched-label');
    if (hideLabel) hideLabel.textContent = isGames ? 'Hide Played' : 'Hide Watched';

    // Category counts & dynamic pills
    const counts = {};
    Object.keys(activeCfg).forEach(k => { counts[k] = 0; });
    pool.forEach(m => {
      if (counts[m.category] !== undefined) counts[m.category]++;
    });

    const row = document.getElementById('wheel-category-pills-row');
    if (row) {
      let pillsHtml = `<button class="cat-pill ${isAllActive ? 'active' : ''}" data-cat="all" onclick="setWheelCategoryFilter('all')" type="button">All (<span id="cat-count-all">${pool.length}</span>)</button>`;
      Object.keys(activeCfg).forEach(k => {
        const c = activeCfg[k];
        const activeCls = selectedCats.includes(k) ? 'active' : '';
        pillsHtml += `<button class="cat-pill ${activeCls}" data-cat="${k}" onclick="setWheelCategoryFilter('${k}')" type="button">${c.emoji} ${c.name} (<span id="cat-count-${k}">${counts[k]}</span>)</button>`;
      });
      pillsHtml += `<button id="wheel-clear-cat-btn" class="cat-pill ${selectedCats.length > 1 ? '' : 'hidden'} !bg-surface-container !text-secondary hover:!text-on-surface text-xs font-bold" onclick="setWheelCategoryFilter('all')" type="button" title="Reset all selected categories to All">✕ Reset (${selectedCats.length})</button>`;
      row.innerHTML = pillsHtml;
    }

    // Duration Filter Highlights
    ['all', 'short', 'feature'].forEach(d => {
      const btn = document.getElementById(`dur-filter-${d}`);
      if (btn) {
        if (d === activeDuration) {
          btn.className = 'px-2 py-0.5 rounded-full font-bold bg-surface-container text-on-surface';
        } else {
          btn.className = 'px-2 py-0.5 rounded-full font-semibold text-secondary hover:bg-surface-container';
        }
      }
    });

    const customBtn = document.getElementById('dur-filter-custom');
    const customLabel = document.getElementById('dur-filter-custom-label');
    if (customBtn) {
      if (activeDuration === 'custom') {
        const maxVal = AppState.wheelState[f.customMaxKey] || f.defaultDuration;
        customBtn.className = 'px-2 py-0.5 rounded-full font-bold bg-primary text-on-primary flex items-center gap-1 shadow-xs';
        if (customLabel) customLabel.textContent = `≤ ${maxVal}${f.unit}`;
      } else {
        customBtn.className = 'px-2 py-0.5 rounded-full font-semibold text-secondary hover:bg-surface-container flex items-center gap-1';
        if (customLabel) customLabel.textContent = 'Custom Max...';
      }
    }

    const hideCheck = document.getElementById('wheel-hide-watched-toggle');
    if (hideCheck) hideCheck.checked = hideWatched;

    const elimCheck = document.getElementById('wheel-elimination-toggle');
    if (elimCheck) elimCheck.checked = elimMode;

    const resetElimBtn = document.getElementById('wheel-reset-elim-btn');
    if (resetElimBtn) {
      if (elimMode && (AppState.wheelState[f.elimIdsKey] || []).length > 0) {
        resetElimBtn.classList.remove('hidden');
      } else {
        resetElimBtn.classList.add('hidden');
      }
    }

    activeItems = getFilteredWheelItems();
    if (activeItems.length === 0 && pool.length > 0) {
      AppState.wheelState[f.searchKey] = '';
      AppState.wheelState[f.catFilterKey] = 'all';
      AppState.wheelState[f.selCatsKey] = [];
      AppState.wheelState[f.elimKey] = false;
      AppState.wheelState[f.elimIdsKey] = [];
      persistState();
      activeItems = getFilteredWheelItems();
    }

    const countBadge = document.getElementById('wheel-active-count-badge');
    if (countBadge) {
      let catSummary = '';
      if (selectedCats.length > 1) {
        catSummary = ` • ${selectedCats.length} Moods`;
      } else if (selectedCats.length === 1) {
        catSummary = ` • ${activeCfg[selectedCats[0]]?.name || selectedCats[0]}`;
      }
      countBadge.textContent = `${activeItems.length} Slices Active${catSummary}`;
    }

    const watchedCount = allItems.filter(m => m.watched).length;
    const watchedBtnText = document.getElementById('header-watched-shelf-btn-text');
    if (watchedBtnText) {
      watchedBtnText.textContent = `${f.doneVerb} (${watchedCount})`;
    }

    if (statusSub) {
      const catLabelText = selectedCats.length === 0 ? `All ${f.nounPlural}` : selectedCats.map(c => activeCfg[c]?.name || c).join(' + ');
      statusSub.textContent = `Category: ${catLabelText} • ⭐ Starred ${f.nounPlural.toLowerCase()} have 2× chance of winning!`;
    }

    const emptyBanner = document.getElementById('wheel-empty-banner');
    const emptyText = document.getElementById('wheel-empty-text');
    const emptyResetBtn = document.getElementById('wheel-empty-reset-btn');
    if (emptyText) emptyText.textContent = `No ${f.nounPlural.toLowerCase()} match current filter or search!`;
    if (emptyResetBtn) emptyResetBtn.textContent = `🔄 Show All ${f.nounPlural}`;
    if (emptyBanner) {
      emptyBanner.classList.toggle('hidden', activeItems.length > 0);
    }

    if (libSearchInput && libSearchInput.value !== (AppState.wheelState[f.searchKey] || '')) {
      libSearchInput.value = AppState.wheelState[f.searchKey] || '';
    }
  } else {
    activeItems = getFilteredWheelItems();
    if (statusSub) {
      statusSub.textContent = wheelType === 'dinner' ? '🍕 Add cravings on the right & press Spacebar to spin!' : '☕ Add study break ideas on the right & press Spacebar to spin!';
    }
    const emptyBanner = document.getElementById('wheel-empty-banner');
    if (emptyBanner) emptyBanner.classList.add('hidden');
  }

  const libSearchClearBtn = document.getElementById('wheel-library-search-clear-btn');
  const activeQuery = isSimple ? AppState.wheelState.searchQuery : AppState.wheelState[f.searchKey];
  if (libSearchClearBtn) {
    libSearchClearBtn.classList.toggle('hidden', !(activeQuery && activeQuery.trim().length > 0));
  }

  renderWheelMovieLibrary();
  drawWheel();
}

function renderWheelMovieLibrary() {
  const container = document.getElementById('wheel-movies-list-container');
  const countText = document.getElementById('wheel-collection-count-text');
  if (!container) return;

  const wheelType = getActiveMediaWheelType();
  const isGames = (wheelType === 'games');
  const isSimple = (wheelType === 'dinner' || wheelType === 'break');
  const items = getFilteredWheelItems();

  if (isSimple) {
    if (countText) countText.textContent = `${items.length} options on wheel`;
    if (items.length === 0) {
      container.innerHTML = `
        <div class="p-6 text-center text-secondary text-xs flex flex-col items-center gap-2">
          <span class="material-symbols-outlined text-[32px] text-secondary/40">casino</span>
          <p>No slices yet! Add an option above to start spinning.</p>
        </div>
      `;
      return;
    }
    container.innerHTML = items.map(it => `
      <div class="movie-lib-card">
        <span class="w-4 h-4 rounded-full shrink-0 border border-white shadow-xs" style="background:${it.color || '#059669'};"></span>
        <div class="flex-1 min-w-0">
          <h4 class="font-label-md font-bold text-on-surface truncate">${escapeHtml(it.text || it.title || 'Option')}</h4>
        </div>
        <button class="p-1 rounded-lg hover:bg-surface-container text-red-500 shrink-0" onclick="deleteSimpleWheelItem('${it.id}')" title="Remove slice" type="button">
          <span class="material-symbols-outlined text-[18px]">delete</span>
        </button>
      </div>
    `).join('');
    return;
  }

  const f = getWheelModeFields();
  const activeCfg = getActiveCategoryConfig();
  const selectedCats = getActiveWheelCategories();

  if (countText) {
    let catLabel = 'All Moods';
    if (selectedCats.length === 1) {
      catLabel = activeCfg[selectedCats[0]]?.name || selectedCats[0];
    } else if (selectedCats.length > 1) {
      catLabel = selectedCats.map(c => activeCfg[c]?.name || c).join(' + ');
    }
    countText.textContent = `${items.length} ${f.nounPlural} on wheel (${catLabel})`;
  }

  if (items.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-secondary text-xs flex flex-col items-center gap-2">
        <span class="material-symbols-outlined text-[32px] text-secondary/40">${isGames ? 'sports_esports' : 'movie_off'}</span>
        <p>No ${f.nounPlural.toLowerCase()} match! Try Quick Packs or search online above.</p>
        <div class="flex items-center gap-2">
          <button class="btn-pill btn-soft btn-sm text-xs font-bold" onclick="clearWheelFilters()">
            🔄 Show All ${f.nounPlural}
          </button>
          <button class="btn-pill btn-primary btn-sm text-xs font-bold" onclick="openStarterPacksModal()">
            ✨ Quick Packs
          </button>
        </div>
      </div>
    `;
    return;
  }

  let html = '';
  items.forEach(m => {
    const cfg = activeCfg[m.category] || CATEGORY_CONFIG[m.category] || CATEGORY_CONFIG.adventure;
    const emoji = isGames ? '🎮' : '🎬';
    const fbImg = m.fallbackPoster || '';
    const poster = m.poster ? `<img src="${m.poster}" loading="lazy" decoding="async" alt="${escapeHtml(m.title)}" onerror="if('${fbImg}' && this.src !== '${fbImg}'){this.src='${fbImg}';return;}this.outerHTML='<div class=\\'w-11 h-15 rounded-lg bg-surface-container flex items-center justify-center text-secondary text-xs font-bold shrink-0\\'>${emoji}</div>';">` : `<div class="w-11 h-15 rounded-lg bg-surface-container flex items-center justify-center text-secondary text-xs font-bold shrink-0">${emoji}</div>`;

    html += `
      <div class="movie-lib-card ${m.hype ? 'hyped' : ''} ${m.watched ? 'watched-card' : ''}">
        ${poster}
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <h4 class="font-label-md font-bold text-on-surface truncate">${escapeHtml(m.title)}</h4>
            ${m.hype ? `<span class="pill-badge pill-badge-yellow text-[10px] font-bold">2× Chance</span>` : ''}
            ${m.watched ? `<span class="pill-badge pill-badge-emerald text-[10px] font-bold">✓ ${f.doneVerb}</span>` : ''}
          </div>
          <div class="flex items-center gap-2 text-[11px] text-secondary mt-0.5 flex-wrap">
            ${m.year ? `<span>${escapeHtml(m.year)}</span>` : ''}
            <span class="cat-badge cat-${m.category} text-[10px]">${cfg.emoji} ${cfg.name}</span>
            ${m.duration ? `<span>${m.duration}${f.unit}</span>` : ''}
            ${isGames && m.developer ? `<span class="truncate max-w-[140px] text-secondary/80">• ${escapeHtml(m.developer)}</span>` : ''}
          </div>
          ${isGames && m.info ? `<p class="text-[10px] text-secondary/80 truncate mt-0.5">${escapeHtml(m.info)}</p>` : ''}
        </div>

        <div class="flex items-center gap-1 shrink-0">
          <button class="p-1 rounded-lg hover:bg-surface-container text-amber-500" onclick="toggleMovieHype('${m.id}')" title="${m.hype ? 'Remove Hype Boost' : 'Boost with 2x Winning Chance'}" type="button">
            <span class="material-symbols-outlined text-[18px]">${m.hype ? 'star' : 'star_border'}</span>
          </button>

          <button class="p-1 rounded-lg hover:bg-surface-container ${m.watched ? 'text-emerald-500' : 'text-secondary hover:text-emerald-500'}" onclick="markMovieWatched('${m.id}')" title="${m.watched ? 'Already Marked ' + f.doneVerb : 'Mark as ' + f.doneVerb}" type="button">
            <span class="material-symbols-outlined text-[18px]">${m.watched ? 'check_circle' : 'check_circle_outline'}</span>
          </button>

          <button class="p-1 rounded-lg hover:bg-surface-container text-red-500" onclick="deleteMovieFromWheel('${m.id}')" title="Delete from Wheel" type="button">
            <span class="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// Keyboard Spacebar listener to spin wheel
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.repeat) {
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable)) {
        return; // Don't trigger when user is typing in an input
      }
      const wheelSection = document.getElementById('view-wheel');
      if (wheelSection && !wheelSection.classList.contains('hidden') && wheelSection.style.display !== 'none') {
        e.preventDefault();
        spinWheel();
      }
    }
  });

  // Close movie search dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const input = document.getElementById('wheel-movie-search-input');
    const dropdown = document.getElementById('wheel-movie-search-dropdown');
    if (!dropdown || dropdown.classList.contains('hidden')) return;
    if (input && (input === e.target || input.contains(e.target))) return;
    if (dropdown && dropdown.contains(e.target)) return;
    dropdown.classList.add('hidden');
  });
}


// Export for Node.js test environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AppState,
    NotificationSystem,
    ReminderEngine,
    ALL_50_STICKERS,
    PETS_DATA,
    addCoins,
    deductCoins,
    updateCoinsUI,
    updateGreeting,
    getActiveCompanion,
    cycleActiveCompanion,
    updateCompanionUI,
    renderBagChecklist,
    toggleBagItem,
    addBagItem,
    editBagItem,
    deleteBagItem,
    renderSchedule,
    toggleScheduleItem,
    renderAssignments,
    toggleAssignmentCompleted,
    applyHomeworkToFocusTimer,
    toggleTimetableReminders,
    toggleEventReminder,
    toggleHomeworkReminder,
    renderStickers,
    filterStickersGrid,
    awardRandomSticker,
    checkWeeklySwagAchievements,
    timerTick,
    toggleTimer,
    switchView,
    renderApp,
    applyStateData,
    persistState,
    getTodayDateString,
    renderDailyHabits,
    toggleDailyHabit,
    renderBuildTodos,
    setBuildTodoFilter,
    toggleBuildTodo,
    handleAddBuildTodoSubmit,
    clearNewTodoDateInput,
    setQuickNewTodoDate,
    openEditBuildTodoModal,
    closeEditBuildTodoModal,
    handleSaveEditBuildTodo,
    deleteBuildTodo,
    clearCompletedBuildTodos,
    handleAddHabitSubmit,
    deleteDailyHabit,
    getTimedHabitsForDate,
    isHolidayTimetableForDate,
    openHabitEditorModal,
    closeHabitEditorModal,
    handleSaveHabitEditor,
    updateHabitDayScopeUI,
    getPersonalPlanHabits,
    openWokeUpModal,
    closeWokeUpModal,
    handleWokeUpSubmit,
    openGoingSleepEntry,
    openSundayAnalyticsModal,
    confirmSundayGoingToSleep,
    launchFocusFromHabit,
    buyStickerWithCoins,
    setStickerSortOrder,
    selectAnalyticsWeeklyReport,
    updateMyDayWorkloadBadge,
    calculateChallengeStreak,
    renderChallenges,
    openChallengeCalendarModal,
    closeChallengeCalendarModal,
    renderChallengeCalendarModalGrid,
    toggleChallengeDay,
    navigateChallengeCalendarMonth,
    saveCurrentChallengeSettings,
    toggleCurrentChallengeReminder,
    deleteCurrentChallenge,
    openAddChallengeModal,
    closeAddChallengeModal,
    handleAddChallengeSubmit,
    toggleDailyTimetableReminders,
    syncAndroidWidgetFromState,
    scheduleNativeAlarmsDebounced,
    setAmbientVolume,
    toggleAmbientMute,
    toggleAmbientTimerSync,
    buildPersistPayload,
    importWheelOnlyData,
    switchSettingsTab,
    openMobileLandscapeTimetableModal,
    closeMobileLandscapeTimetableModal,
    openAmbientSoundModal,
    closeAmbientSoundModal,
    selectAmbientSound,
    openTimerResetConfirmModal,
    closeTimerResetConfirmModal,
    confirmTimerReset,
    openCustomTimerModal,
    closeCustomTimerModal,
    applyCustomTimerMinutes,
    renderMyDayUpcomingEvent,
    factoryResetCleanState,
    detectMovieCategory,
    getFilteredWheelItems,
    drawWheel,
    spinWheel,
    handleWheelMovieSearchInput,
    handleWheelMovieSearchFocus,
    handleWheelMovieSearchKeydown,
    clearWheelMovieSearch,
    searchMoviesOnline,
    renderWheelSearchResults,
    selectMovieFromSearch,
    openCategorizeMovieModal,
    closeCategorizeMovieModal,
    confirmCategorizeMovie,
    openManualAddMovieModal,
    closeManualAddMovieModal,
    submitManualAddMovie,
    openWheelWinnerModal,
    closeWheelWinnerModal,
    openWinnerTrailer,
    openWinnerImdb,
    markWinnerWatched,
    markWinnerWatchedAndReview,
    markMovieWatched,
    restoreMovieToWheel,
    rateWatchedMovie,
    openMovieReviewModal,
    closeMovieReviewModal,
    setReviewStarRating,
    toggleReviewTag,
    handleSaveMovieReview,
    handleDeleteMovieReview,
    getActiveWheelCategories,
    deleteMovieFromWheel,
    toggleMovieHype,
    setWheelCategoryFilter,
    setWheelDurationFilter,
    toggleWheelHideWatched,
    toggleWheelEliminationMode,
    resetWheelEliminations,
    openStarterPacksModal,
    closeStarterPacksModal,
    importStarterPack,
    openWatchedArchiveModal,
    closeWatchedArchiveModal,
    switchActiveWheel,
    renderWheelUI,
    interleaveMoviesByCategory,
    clearWheelFilters,
    clearWheelLibrarySearch,
    handleWheelLibrarySearchInput,
    openCustomRuntimeFilterModal,
    closeCustomRuntimeFilterModal,
    selectCustomRuntimePreset,
    handleCustomRuntimeSliderInput,
    applyCustomRuntimeFilter,
    clearCustomRuntimeFilter,
    NotificationQueueManager,
    MOVIE_VERIFIED_RUNTIMES,
    getVerifiedMovieRuntime,
    applyVerifiedRuntimesToMovies,
    GAME_CATEGORY_CONFIG,
    GAME_STARTER_PACKS,
    detectGameCategory,
    getVerifiedGamePlaytime,
    submitSimpleWheelItem,
    deleteSimpleWheelItem,
    selectWheelSearchResultByIndex,
    selectWheelSearchCustomQuery
  };
}
