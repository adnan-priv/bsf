/* =====================================================================
   PERSONALIZE EVERYTHING RIGHT HERE (OPTIONAL!)
   The website already reads warmly as-is without any ugly brackets.
   Whenever you want, fill in her name, your name, or your startDate
   (e.g. "2023-08-14") and everything updates automatically!
   ===================================================================== */
const SITE_CONFIG = {
  herNickname: "Annuu",            // e.g. "Maya" — leave blank to keep it poetic ("for you")
  yourName: "Adnan",               // e.g. "Adnan" — leave blank for "always yours"
  startDate: "2026-11-24",              // Optional ISO date like "2023-04-12" to show live day counter!
  heroEyebrow: "edition no. 01 · dedicated to my favorite soul",
  heroChipText: "bestie, safe place, & more",
  footerSignature: "Made slowly, thoughtfully, and entirely from the heart."
};

/* =====================================================================
   ALL 19 PHOTO SLOTS
   Put your photos inside the /photos folder using these exact names.
   (.jpg is default; .jpeg, .png, and .webp with the same name also work!)
   ===================================================================== */
const PHOTOS = {
  "hero-cover": {
    file: "photos/hero-cover.jpg",
    title: "The Picture My Heart Keeps Bookmarked",
    caption: "the very picture my heart keeps bookmarked",
    tag: "Cover Keepsake",
    hint: "Your #1 favorite photo — either a glowing portrait of her or the sweetest picture of you two together.",
    story: "If someone asked me to describe the feeling of calm, laughter, and warmth in one single frame, I wouldn't write a sentence. I would just hand them this photo and smile."
  },

  /* ----- HER SOLO GALLERY (6 single photos of her) ----- */
  "her-01": {
    file: "photos/her-01.jpg",
    title: "Golden Hour Belongs to You",
    caption: "lighting didn't even stand a chance",
    tag: "radiant",
    group: "her",
    aspect: "aspect-portrait",
    tilt: "-1.5deg",
    hint: "A radiant solo photo of her in nice light or with her brightest smile.",
    story: "There are pretty photos, and then there are photos that actually feel like sunlight. Every time I look at this one, I catch myself smiling like an idiot for no reason except that you look genuinely happy here."
  },
  "her-02": {
    file: "photos/her-02.jpg",
    title: "The Real, Unfiltered Laugh",
    caption: "10/10 sound effect, 100/10 soul",
    tag: "candid",
    group: "her",
    aspect: "aspect-square",
    tilt: "1.8deg",
    hint: "A candid shot where she's laughing, mid-sentence, or totally caught off guard.",
    story: "If I could bottle one sound for rainy days, it would be your laugh right before it gets slightly chaotic and impossible not to join in on. This photo is proof that candid you beats every posed picture ever taken."
  },
  "her-03": {
    file: "photos/her-03.jpg",
    title: "Main Character Energy",
    caption: "effortlessly stole the whole room",
    tag: "radiant",
    group: "her",
    aspect: "aspect-portrait",
    tilt: "-1deg",
    hint: "Her dressed up, event-ready, or looking extra confident and gorgeous.",
    story: "Let's be completely honest: you didn't just show up here, you quietly raised the standard for the entire afternoon. What makes you stunning isn't only how you look — it's how warmly you carry yourself."
  },
  "her-04": {
    file: "photos/her-04.jpg",
    title: "Soft & Cozy Everyday You",
    caption: "still my favorite aesthetic on earth",
    tag: "cozy",
    group: "her",
    aspect: "aspect-square",
    tilt: "1.4deg",
    hint: "A cozy, casual, everyday photo — hoodie, coffee cup, messy hair, or relaxed vibes.",
    story: "People always rave about the dressed-up versions of someone, but honestly? This version — soft, unhurried, comfy, completely at ease — is the one I adore the absolute most."
  },
  "her-05": {
    file: "photos/her-05.jpg",
    title: "A Quiet Moment With Your Thoughts",
    caption: "poetic without even trying",
    tag: "cozy",
    group: "her",
    aspect: "aspect-portrait",
    tilt: "-1.8deg",
    hint: "A peaceful, aesthetic, or slightly dreamy shot of her looking away or relaxed.",
    story: "I love the quiet depth behind your eyes. You feel things deeply, notice tiny details other people walk straight past, and somehow turn ordinary afternoons into something memorable."
  },
  "her-06": {
    file: "photos/her-06.jpg",
    title: "Certified Chaotic Icon",
    caption: "proof I love every single side of you",
    tag: "chaotic",
    group: "her",
    aspect: "aspect-square",
    tilt: "2deg",
    hint: "A goofy, silly, funny face, or chaotic favorite photo of her.",
    story: "A shrine of just your flattering photos would be dishonest. Half the reason I adore you to the core is this goofy, unfiltered, delightfully unserious energy that makes life ten times lighter."
  },

  /* ----- US TOGETHER GALLERY (6 photos of both of you) ----- */
  "us-01": {
    file: "photos/us-01.jpg",
    title: "My Comfort Picture of Us",
    caption: "right next to you feels like home",
    tag: "Us · Classic",
    group: "us",
    aspect: "aspect-landscape",
    tilt: "-1.4deg",
    hint: "Your favorite classic photo of the two of you together.",
    story: "There's something disarmingly easy about looking at the two of us side by side. No pretending, no armor, no rehearsed smiles — just two people genuinely glad to be in each other's orbit."
  },
  "us-02": {
    file: "photos/us-02.jpg",
    title: "Caught Mid-Joke",
    caption: "nobody else would get the context",
    tag: "Us · Candid",
    group: "us",
    aspect: "aspect-square",
    tilt: "1.6deg",
    hint: "A candid or laughing-too-hard picture of both of you.",
    story: "I genuinely couldn't tell you what joke caused this expression, and yet I remember exactly how happy that moment felt. With you, even silence turns funny within thirty seconds."
  },
  "us-03": {
    file: "photos/us-03.jpg",
    title: "Ordinary Errands, Core Memories",
    caption: "even food runs turn cinematic",
    tag: "Us · Hangout",
    group: "us",
    aspect: "aspect-portrait",
    tilt: "-1.1deg",
    hint: "A mirror selfie, coffee run, dinner, or casual hangout photo of you two.",
    story: "It's never really about where we go. We could be sitting at the most boring table on earth sharing snacks and talking nonsense, and I'd still go home thinking, 'Yeah, that was the best part of my week.'"
  },
  "us-04": {
    file: "photos/us-04.jpg",
    title: "Out Under the Sky",
    caption: "good view, better company",
    tag: "Us · Adventure",
    group: "us",
    aspect: "aspect-landscape",
    tilt: "1.2deg",
    hint: "An outdoor photo, trip, sunset, walk, or special outing together.",
    story: "Every sky looks a little more painted when I'm sharing it with you. This photo lives permanently in the folder of memories I replay whenever a week gets loud or tiring."
  },
  "us-05": {
    file: "photos/us-05.jpg",
    title: "Unposed, Blurry, & Perfect",
    caption: "imperfect pixels, flawless feeling",
    tag: "Us · Goofy",
    group: "us",
    aspect: "aspect-square",
    tilt: "-2deg",
    hint: "A silly, blurry, 0.5x angle, or gloriously unposed selfie of you both.",
    story: "Museum curators can keep their crisp high-resolution portraits. Give me the slightly shaky, chaotic, real-life evidence that we actually laughed so hard nobody could hold the phone straight."
  },
  "us-06": {
    file: "photos/us-06.jpg",
    title: "Still My Favorite Person to Stand Beside",
    caption: "every chapter somehow keeps getting better",
    tag: "Us · Favorite",
    group: "us",
    aspect: "aspect-portrait",
    tilt: "1.5deg",
    hint: "A recent or deeply meaningful photo of you two together.",
    story: "Time changes a lot of things — routines, playlists, schedules, cities, little worries. One thing it hasn't dented for a single second is how deeply grateful I am to stand right next to you."
  },

  /* ----- TIMELINE CHAPTER PHOTOS (4 accent photos) ----- */
  "chapter-01": {
    file: "photos/chapter-01.jpg",
    title: "Before We Knew How Much This Would Matter",
    caption: "the beginning of something quietly huge",
    tag: "Chapter 01",
    hint: "An early memory photo — oldest picture of you two (or an early favorite photo of her).",
    story: "Funny how the biggest people in our lives rarely arrive with fireworks. They show up in an ordinary moment, make us laugh once, and slowly rewrite what safety and friendship feel like."
  },
  "chapter-02": {
    file: "photos/chapter-02.jpg",
    title: "The Moment You Became My First Call",
    caption: "good news, bad news, weird news — all yours",
    tag: "Chapter 02",
    hint: "A photo from the season you really got super close.",
    story: "Somewhere along the way, you stopped being just someone I caught up with and became the first person my brain searched for whenever anything small, wonderful, or ridiculous happened."
  },
  "chapter-03": {
    file: "photos/chapter-03.jpg",
    title: "Our Very Specific Brand of Chaos",
    caption: "zero plans, maximum laughter",
    tag: "Chapter 03",
    hint: "A fun, adventurous, or chaotic hangout photo.",
    story: "Some memories are built in quiet conversations; others are built from questionable spontaneity, running slightly late, laughing until our stomachs hurt, and swearing 'okay next time we'll act normal.' We never do."
  },
  "chapter-04": {
    file: "photos/chapter-04.jpg",
    title: "Quiet Comfort & Staying Power",
    caption: "where words aren't even required",
    tag: "Chapter 04",
    hint: "A cozy, warm, calm photo that feels like comfort.",
    story: "What makes this rare isn't only the fun — it's the stillness. Knowing I can be tired, honest, quiet, or halfway through a thought, and still be completely understood beside you."
  },

  /* ----- CLOSING KEEPSAKES (2 bonus photos) ----- */
  "bonus-polaroid": {
    file: "photos/bonus-polaroid.jpg",
    title: "Tucked Inside the Final Envelope",
    caption: "tucked inside the final letter",
    tag: "Bonus Polaroid",
    hint: "A small sweet photo — cute detail shot, holding hands, sunset silhouette, or favorite close-up.",
    story: "A tiny spare polaroid saved right at the end, just to remind you that even after all these words, you're still my favorite notification and my softest place to land."
  },
  "closing-forever": {
    file: "photos/closing-forever.jpg",
    title: "My Favorite Kind of Forever",
    caption: "my favorite kind of forever starts right here",
    tag: "Closing Frame",
    hint: "A wide, warm, cinematic closing photo of you two (or her smiling into the horizon).",
    story: "No matter how many pages we turn from here, I hope you always know there is someone in your corner cheering ridiculously loud, loving you gently, and proud of you down to the very core."
  }
};

/* =====================================================================
   LONG-FORM HEARTFELT ESSAYS
   ===================================================================== */
const ESSAYS = {
  prelude: {
    salutation: "Hey, you.",
    paragraphs: [
      "I spent way too much time wondering how to put a whole person’s impact into something small enough to open on a screen. A quick text feels too rushed. A long paragraph disappears beneath ten memes and two food photos by Tuesday. And a card from a store? They never say the actual, slightly embarrassing, deeply honest stuff that sits in the back of your chest.",
      "So I made this instead. Slowly, intentionally, with soft pink paper and way too many hidden buttons, because that felt a little closer to the way you make my life feel: bright without being loud, warm without trying too hard, playful enough to keep me smiling, and deep enough that I never want to skim through it.",
      "Before you scroll any further, I want to give you one tiny promise: nothing in here is exaggerated to sound pretty. Every line is just me finally slowing down enough to say the things I usually tuck behind jokes, quick check-ins, and 'text me when you get home.' You matter to me more than you probably realize on an average afternoon. You are genuinely one of the rarest gifts my life has ever handed me.",
      "So settle in. Take your time with the photos. Tap the jar. Scratch the shiny pink foil. Open the envelopes whenever you feel like it. Think of this as a little paper house I built for all the good things I never want you to forget about yourself — or about us."
    ],
    signoff: "Take it page by page. I’m right here smiling while you read."
  },

  her: {
    heading: "A Study of the Person You Are",
    paragraphs: [
      "People compliment the easy things first — the way someone dresses, the way they take a photo, the spark they bring to a good day. And yes, obviously, you make all of that look ridiculously effortless. Half the time you don't even realize how much light follows you into a room.",
      "What actually ruins my standards for everybody else, though, is the way you are made on the inside. It’s the kindness you give without announcing it. It’s the way you remember tiny details people casually mentioned weeks ago. It’s how fiercely you care about the people lucky enough to be called yours, even on days when your own battery is quietly sitting at twelve percent.",
      "I love your mind — the way it bounces from genuinely profound observations straight into unhinged comedy within four seconds. I love your honesty, even when it comes wrapped in a dramatic sigh and a raised eyebrow. I love that you don’t pretend to be smaller to make other people comfortable, and that you never let the world harden the softest parts of your heart.",
      "You are the kind of person people feel proud to stand beside. And honestly? Watching you grow into yourself — wiser, softer, braver, funnier every single season — has been one of the quietest, sweetest privileges of my whole life."
    ]
  },

  truth: {
    salutation: "My dearest favorite person,",
    paragraphs: [
      "I want to write this one with my guard completely down, because you deserve to hear it without a layer of sarcasm tucked underneath.",
      "I love you to the core. Not in the casual, thrown-around way people say it at the end of a busy week — I mean in the rooted, steady, pay-attention-to-your-happiness kind of way. I love the person you are when you’re glowing and unstoppable, and I love the person you are when you’re quiet, overwhelmed, overthinking at midnight, and convinced you’re somehow falling behind.",
      "You became my best friend first — the safe harbor, the vault for every half-formed thought, the one voice that instantly lowers the volume of a chaotic day. And then, quietly, gently, without asking permission, you became even more than that. You became the person whose happiness genuinely rearranges the mood of my whole week. The person I instinctively scan a room for, save a funny story for, wish a little extra peace for whenever I look up at the sky.",
      "I won’t pretend to be poetic enough to draw an exact border around where 'best friend' ends and 'and more' begins. All I know is that every piece of my heart likes having your name near it. Whether we’re sitting knee-to-knee laughing until we can’t breathe, catching up after a long stretch, or simply existing side by side saying almost nothing at all — you are always the best part of where I am.",
      "Thank you for trusting me with your real self. Thank you for letting me see the unedited drafts, the tired evenings, the ridiculous dreams, the random tangents, and the softest laughs. If nobody has told you clearly enough lately: you are deeply, endlessly worth knowing, worth staying for, worth choosing gently over and over again.",
      "I don’t need a grand occasion to appreciate you. I appreciate you on ordinary Wednesdays, in boring grocery aisles, during late-night conversations, and in every version of tomorrow I can picture. You are a once-in-a-lifetime kind of soul, and I refuse to ever take you for granted."
    ],
    signoff: "With my whole honest heart, always."
  },

  us: {
    heading: "My Favorite Version of Myself Is the One Next to You",
    paragraphs: [
      "There is a subtle magic that happens around certain people: you stop editing yourself before you speak. You stop measuring whether your laugh is too loud, whether your worry sounds silly, whether your excitement is too much. That is what 'us' feels like to me.",
      "Somehow we built a little language made of inside jokes nobody else could decode, half-second eye contact across a crowded room, shared playlists, stubborn support, and the unspoken truce that we’re always on the same team — even when we’re lovingly roasting each other.",
      "Whenever I picture the highlights of my life, I’m rarely thinking about huge dramatic milestones. I’m thinking about us turning small plans into stories we’ll bring up three years from now. I’m thinking about the comfort of knowing there is one corner of the world where I can simply exhale and be known.",
      "Thank you for being my favorite adventure and my softest pause at the very same time."
    ]
  },

  finale: {
    salutation: "If you made it down here…",
    paragraphs: [
      "First of all: hi, I hope your cheeks hurt a little from smiling (and if you got even a tiny bit emotional, you are legally obligated to let me hand you a dramatic tissue and a snack).",
      "Here is the simplest truth I know: if I had to walk into a hundred different lifetimes, learn a hundred different routines, and pick my favorite people all over again, my eyes would still look for your laugh in every single one. I would still sit next to you, still send you dumb reels at questionable hours, still listen to your whole heart without checking the clock, and still fall quietly in love with the exact way you exist in the world.",
      "Please promise me you’ll keep this little page somewhere handy. Bookmark it. Open it on bad mornings, after hard days, or whenever your brain tries to convince you that you’re anything less than extraordinary. Because you are extraordinary — to the core, effortlessly, and in more ways than even a website this long could hold.",
      "Thank you for being you. Thank you for being mine to adore, to cheer for, to laugh with, and to care about far beyond what any simple label could ever capture."
    ],
    signoff: "Always your biggest fan, your safest place, and a whole lot more."
  }
};

/* =====================================================================
   TIMELINE: FOUR CHAPTERS OF "US"
   ===================================================================== */
const TIMELINE_CHAPTERS = [
  {
    id: "ch1",
    photoId: "chapter-01",
    era: "Chapter 01 · The Spark",
    title: "The Ordinary Day That Quietly Changed Everything",
    preview: "Nobody announced that my life was about to get a whole lot brighter — it just started happening.",
    fullStory: "Looking back, it’s almost funny how unassuming the beginning of something huge can be. No movie soundtrack, no dramatic slow-motion turn — just a conversation that felt surprisingly effortless, a laugh that landed too easily, and a tiny quiet voice in the back of my head thinking, 'Wait… I really like this person.'"
  },
  {
    id: "ch2",
    photoId: "chapter-02",
    era: "Chapter 02 · The Shift",
    title: "When You Became My First Thought & First Call",
    preview: "Good news doubled when you heard it. Hard days shrank the second you answered.",
    fullStory: "There is a specific moment in every close bond when someone stops being a nice part of your week and starts becoming the heartbeat of it. Suddenly every funny thing that happened reminded me of you. Every tough evening felt half as heavy once I heard your voice or saw your name pop up on my screen."
  },
  {
    id: "ch3",
    photoId: "chapter-03",
    era: "Chapter 03 · The Chaos",
    title: "Inside Jokes, Spontaneity & Zero Chill",
    preview: "Proof that two people together share exactly one functioning brain cell — and have the best time.",
    fullStory: "We mastered the art of turning a quick twenty-minute plan into three hours of wandering, snacking, laughing until our ribs complained, and creating stories we swear we’ll explain properly someday (we won’t). Honestly, those chaotic little memories are priceless."
  },
  {
    id: "ch4",
    photoId: "chapter-04",
    era: "Chapter 04 · Right Now",
    title: "Deep Roots, Soft Comfort & Everything Ahead",
    preview: "No matter how fast life moves, loving having you beside me only keeps growing deeper.",
    fullStory: "Here we are — still cheering loudly for each other’s wins, still showing up when things feel messy, still discovering new layers to admire. And the best part? It genuinely feels like our sweetest chapters haven’t even been written yet."
  }
];

/* =====================================================================
   12 "LITTLE THINGS I NOTICE" FLIP CARDS
   ===================================================================== */
const NOTICE_CARDS = [
  { front: "01 · Your laugh", back: "It doesn't just sound happy — it literally makes the whole room laugh with you." },
  { front: "02 · Your memory", back: "You remember the tiniest random detail someone mentioned once and bring it back weeks later." },
  { front: "03 · Your softness", back: "Even when you act tough or dramatic for two seconds, your heart is made of pure gold." },
  { front: "04 · Your honesty", back: "You don’t hand out fake comfort — you give real, loving truth that actually heals." },
  { front: "05 · Your vibe", back: "You turn boring errands, waiting rooms, and traffic jams into actual core memories." },
  { front: "06 · Your patience", back: "You listen like you actually have all the time in the world, even on your busiest days." },
  { front: "07 · Your eyes", back: "They give away every single thought about three seconds before your mouth even opens." },
  { front: "08 · Your resilience", back: "You’ve handled heavy moments with way more grace than you ever give yourself credit for." },
  { front: "09 · Your humor", back: "Quick, slightly unhinged, impeccably timed — truly undefeated comedic instincts." },
  { front: "10 · Your care", back: "You check if people got home safe, ate properly, or actually slept. That’s rare magic." },
  { front: "11 · Your glow", back: "When you talk about something you love, you literally light up from the inside out." },
  { front: "12 · Your presence", back: "Simply being in the same room (or on the same call) with you makes my shoulders drop." }
];

/* =====================================================================
   36 FOLDED NOTES FOR THE GLASS JAR
   ===================================================================== */
const JAR_NOTES = [
  { text: "You make my heart feel inexplicably safe and wildly excited at the exact same time.", tag: "heart note" },
  { text: "Reminder: drink some water, unclench your jaw, and remember you are insanely loved.", tag: "gentle check-in" },
  { text: "I could listen to you recap a random 4-minute story for 45 minutes and still ask for part two.", tag: "pure truth" },
  { text: "If kindness were a currency, you’d quietly own three islands by now.", tag: "compliment" },
  { text: "You are officially my favorite notification. Yes, above food delivery updates. Huge honor.", tag: "funny" },
  { text: "I love the way you exist when you think nobody is paying attention.", tag: "soft" },
  { text: "Every version of you deserves grace, gentleness, and someone cheering in the front row.", tag: "reminder" },
  { text: "You have the kind of laugh that deserves its own copyright and streaming royalties.", tag: "funny" },
  { text: "Thank you for never asking me to shrink my honesty around you.", tag: "gratitude" },
  { text: "Just thinking about hanging out with you immediately upgrades a mediocre week.", tag: "us" },
  { text: "You are prettier than you realize, braver than you admit, and warmer than words hold.", tag: "heart note" },
  { text: "If I had to bet on anyone turning their dreams into reality, my money is instantly on you.", tag: "hype squad" },
  { text: "I love how we can go from deep philosophical life talks to absolute nonsense in 0.4 seconds.", tag: "us" },
  { text: "Your heart is genuinely one of the rarest things I’ve ever encountered in this lifetime.", tag: "from the core" },
  { text: "Even on your 'I look like a potato today' days, you somehow still win the whole afternoon.", tag: "playful" },
  { text: "Whenever something good happens to me, telling you is what makes it finally feel real.", tag: "and more" },
  { text: "I notice how hard you try — even on the quiet battles nobody else sees.", tag: "proud of you" },
  { text: "You deserve the exact kind of loyalty and tenderness you hand out so effortlessly.", tag: "reminder" },
  { text: "Sitting beside you in silence feels better than most conversations with anyone else.", tag: "comfort" },
  { text: "I’m ridiculously proud to say I know the real you, not just the highlight reel.", tag: "from the core" },
  { text: "If there’s a tiny parallel universe somewhere, I hope we’re best friends there too (and more).", tag: "and more" },
  { text: "Your dramatic reactions deserve a framed certificate and maybe a standing ovation.", tag: "funny" },
  { text: "Don’t rush yourself. Beautiful things take seasons, and you are already blooming.", tag: "gentle check-in" },
  { text: "I save photos, quotes, and songs in my head specifically because they feel like you.", tag: "soft" },
  { text: "You make ordinary pink clouds, warm tea, and sunset streets remind me of smiling.", tag: "poetic" },
  { text: "Whenever life feels too loud, you are the volume knob that turns it back down.", tag: "comfort" },
  { text: "You’re stuck with me hyping you up unconditionally. Sorry, no refunds allowed.", tag: "playful" },
  { text: "I admire the boundaries you keep and the grace you still manage to offer.", tag: "respect" },
  { text: "Every single laugh we’ve shared is quietly deposited in my forever vault.", tag: "us" },
  { text: "You don’t have to earn being cared about by being strong all the time.", tag: "reminder" },
  { text: "Honestly? Even the 'and more' feelings are gentle — just overflowing appreciation for all of you.", tag: "and more" },
  { text: "Your sense of aesthetic and tiny details makes everything you touch look softer.", tag: "compliment" },
  { text: "If you ever forget how special you are, reopen this jar and pull ten more notes.", tag: "heart note" },
  { text: "Nothing beats the relief of seeing your name light up my phone after a long day.", tag: "soft" },
  { text: "You are a comfort movie, a golden sunset, and a chaotic meme page rolled into one human.", tag: "funny" },
  { text: "Loving you to the core is honestly the easiest habit I’ve ever picked up.", tag: "from the core" }
];

/* =====================================================================
   PLAYFUL QUIZ (6 questions — every choice gets a sweet/funny reply!)
   ===================================================================== */
const QUIZ_QUESTIONS = [
  {
    q: "What happens 100% of the time when we say 'okay let's keep it short today'?",
    options: [
      { label: "We wrap up responsibly in 15 minutes", reply: "Bold fiction! I genuinely love the optimism though." },
      { label: "Three hours vanish and we solve zero problems", reply: "Accurate! Honestly wouldn't trade a single vanished minute." },
      { label: "Someone gets distracted by food halfway through", reply: "This is practically a scientific law at this point." }
    ]
  },
  {
    q: "Which of these is scientifically proven to fix a terrible mood fastest?",
    options: [
      { label: "Hearing your laugh (even over a voice note)", reply: "Instant dopamine. Works better than iced coffee." },
      { label: "Sharing a ridiculously specific snack", reply: "Elite therapy. Fully endorsed by both of us." },
      { label: "A dramatic rant followed by zero-context giggling", reply: "10/10 healing method. Always delivers." }
    ]
  },
  {
    q: "How many unread 'I need to tell you something' stories are usually waiting in our heads?",
    options: [
      { label: "Maybe one tiny update", reply: "Suspect. Let's multiply that by at least seven." },
      { label: "A whole three-season Netflix documentary", reply: "Now we're talking. Popcorn ready." },
      { label: "Forgot the first one while telling the fourth", reply: "Story of our lives — and somehow still my favorite podcast." }
    ]
  },
  {
    q: "Which version of you is my absolute favorite?",
    options: [
      { label: "Dressed-up glowing main-character you", reply: "Obviously breathtaking — zero notes." },
      { label: "Cozy, sleepy, unfiltered everyday you", reply: "Heart instantly melted. A very strong contender." },
      { label: "All of them, especially the goofy chaotic one", reply: "DING DING DING! Every single version wins by a landslide." }
    ]
  },
  {
    q: "What is the official expiration date on my support for you?",
    options: [
      { label: "End of this year", reply: "Nope, denied! Try again in another century." },
      { label: "When I finally get tired of your jokes", reply: "Statistically impossible. I still laugh at the old ones." },
      { label: "Never. Not even in a million lifetimes.", reply: "Correct answer stamped in permanent pink ink." }
    ]
  },
  {
    q: "Final question: Do you realize how deeply, truly loved you are right here?",
    options: [
      { label: "A little bit more now, honestly", reply: "Mission accomplished. Wait till you see the secret room at the bottom!" },
      { label: "Wait, stop making me blush", reply: "Never. You deserve every single soft compliment in here." },
      { label: "Okay fine, come give me a giant hug", reply: "Consider it already reserved in the coupon book below." }
    ]
  }
];

/* =====================================================================
   3 SCRATCH-TO-REVEAL ROSE-GOLD TICKETS
   ===================================================================== */
const SCRATCH_CARDS = [
  {
    id: "sc-1",
    label: "Secret Promise No. 01",
    coverText: "Scratch gently",
    revealTitle: "One Fully Spoiled Day",
    revealText: "Your favorite food, your playlist, zero clock-watching, and me carrying the bags with a smile."
  },
  {
    id: "sc-2",
    label: "Secret Promise No. 02",
    coverText: "Rub the shimmer",
    revealTitle: "The Midnight Rescue Pass",
    revealText: "Can't sleep? Overthinking? Need a laugh? Call or text anytime — I'm listening without judgment."
  },
  {
    id: "sc-3",
    label: "Secret Promise No. 03",
    coverText: "Hidden whisper",
    revealTitle: "The Honest Truth",
    revealText: "You are the person I secretly wish on shooting stars for — happiness, peace, and every good thing."
  }
];

/* =====================================================================
   8 BESTIE (& MORE) COUPONS
   ===================================================================== */
const COUPONS = [
  { id: "cp-1", code: "NO. 01", title: "Emergency Late-Night Call", desc: "Valid for venting, gossip, tears, or staring at the ceiling talking about life." },
  { id: "cp-2", code: "NO. 02", title: "Food Craving Rescue Run", desc: "You name the snack, dessert, or cozy meal — consider it handled immediately." },
  { id: "cp-3", code: "NO. 03", title: "Zero-Judgment Safe Space", desc: "Say the messy, unfiltered truth. No lectures, only warm ears and honest care." },
  { id: "cp-4", code: "NO. 04", title: "Iced Coffee / Matcha Date", desc: "My treat, slow sips, window seats, and three hours of catching up properly." },
  { id: "cp-5", code: "NO. 05", title: "Unconditional Hype Squad", desc: "Need confidence before something big? I will cheer absurdly loud in your corner." },
  { id: "cp-6", code: "NO. 06", title: "Golden Hour Walk or Drive", desc: "Good sky, comforting playlist, phone on silent, just breathing side by side." },
  { id: "cp-7", code: "NO. 07", title: "Movie Night (Your Pick)", desc: "Even if it’s a movie I’ve watched ten times or a cheesy rom-com. Zero complaints." },
  { id: "cp-8", code: "NO. 08", title: "One Giant, Quiet Hug", desc: "No words required, no rushing to let go first. Unlimited refills included." }
];

/* =====================================================================
   6 "OPEN WHEN..." LETTERS
   ===================================================================== */
const OPEN_WHEN_LETTERS = [
  {
    id: "ow-doubt",
    label: "Open when…",
    title: "you start doubting yourself",
    tint: "rose",
    eyebrow: "Envelope 01 · For the quiet critics in your head",
    body: [
      "Pause for one full second and let me borrow the microphone inside your brain, because whoever is whispering that you aren’t enough is blatantly lying.",
      "I have watched you show up when it was hard. I have watched you care with your whole chest, learn things on the fly, bounce back from moments that genuinely hurt, and keep your heart wonderfully soft through all of it. You are not behind. You are not failing. You are a real human being doing an incredible job inside a messy world.",
      "If today feels blurry, you don’t have to fix your entire life before dinner. Drink something warm, forgive yourself for being tired, and borrow my certainty for a while: I believe in you completely, effortlessly, and without a single doubt."
    ],
    signoff: "In your corner until the stars burn out."
  },
  {
    id: "ow-longday",
    label: "Open when…",
    title: "you’ve had a really long day",
    tint: "blush",
    eyebrow: "Envelope 02 · Take your shoes off and breathe",
    body: [
      "Okay, first step: drop your shoulders right now. Unclench your jaw. Take one slow breath in, hold it for two beats, and let the whole noisy day slide off your back.",
      "You don’t owe tonight productivity, perfection, or pretending you’re totally fine. Some days simply ask to be survived softly. Put on your comfiest clothes, wrap yourself like a tiny cozy burrito, and let yourself exist without answering for anything.",
      "And if you want to replay every annoying minute of today — or ignore it completely and laugh at ridiculous nonsense — my inbox and my ears are wide open for you."
    ],
    signoff: "Sending you the warmest quiet hug right through the screen."
  },
  {
    id: "ow-laugh",
    label: "Open when…",
    title: "you need a ridiculous laugh",
    tint: "petal",
    eyebrow: "Envelope 03 · Prescription: mild chaos",
    body: [
      "Friendly reminder that at any given moment in human history, there is probably at least one penguin walking with total confidence and immediately tripping over a completely flat pebble.",
      "Also friendly reminder: you and I have survived approximately 100% of our questionable plans, terrible puns, unhinged jokes, and 'wait I need to tell you this without laughing' fails. Think about the dumbest face I’ve ever made in front of you. Picture it in high definition.",
      "There it is — I bet at least the corner of your mouth moved. Mission successful."
    ],
    signoff: "Your permanently unserious favorite person."
  },
  {
    id: "ow-2am",
    label: "Open when…",
    title: "it’s 2 AM and your mind won’t quiet",
    tint: "cream",
    eyebrow: "Envelope 04 · Late-night static filter",
    body: [
      "Rule number one of 2 AM: never trust how loud a worry sounds after midnight. Everything borrows a megaphone in the dark, and almost every single thing shrinks back down to human size once the sun comes up.",
      "I know how heavy it gets when your body is exhausted and your brain still wants to replay old conversations or invent imaginary disasters. You don’t have to solve tomorrow tonight. Your only job right now is resting.",
      "Put your phone face down in a few minutes, imagine pink clouds drifting past slowly, and know that someone cares about your peace more than words ever show."
    ],
    signoff: "Goodnight, soft soul. Tomorrow will meet you gently."
  },
  {
    id: "ow-miss",
    label: "Open when…",
    title: "you’re missing me a little",
    tint: "rose",
    eyebrow: "Envelope 05 · Distance is just geography",
    body: [
      "Then hi — I am almost certainly missing you right back. Probably saw something cute, heard a lyric, passed a food place, or laughed at a random thought and instantly wished you were standing right beside me to witness it.",
      "Good connections don’t shrink when two people are busy or a little far apart. They just wait warmly like a living room lamp left on until you walk back through the door.",
      "Send me one silly emoji or a random 'thinking of us' text right now if you want. I promise it’ll instantly make my entire hour."
    ],
    signoff: "Right here, closer than you think."
  },
  {
    id: "ow-more",
    label: "Open when…",
    title: "you wonder about the “and more”",
    tint: "blush",
    eyebrow: "Envelope 06 · Said softly, with no pressure",
    body: [
      "If you opened this envelope first, honestly I’m grinning ear to ear right now.",
      "Here’s what 'and more' means to me: it means I admire you as a human being first and deepest. It means you aren’t a fleeting crush or a pretty distraction — you are someone whose heart I genuinely treasure, whose trust I protect fiercely, and whose presence feels quietly sacred to me.",
      "There is zero rush, zero expectation, and zero weight sitting on these words. I simply love you beyond the narrow box of a casual label — warmly, bravely, tenderly, and completely. Knowing you is the sweetest plot twist my heart has ever had."
    ],
    signoff: "Always softly yours."
  }
];

/* =====================================================================
   HIDDEN CONSTELLATION SECRET MESSAGE
   ===================================================================== */
const SECRET_LETTER = [
  "You really unlocked the quietest star on the whole page.",
  "So here is the secret I didn’t dress up in pastel tape or polaroids: loving you — as my favorite person, my dearest best friend, and more than I ever quite manage to confess out loud — has made me a softer, kinder, more grateful version of myself.",
  "You taught me that real affection doesn’t have to be loud or chaotic to be unforgettable. Sometimes it just looks like showing up, noticing the small things, keeping someone’s heart safe, and wanting the whole wide world to be gentle with them.",
  "Thank you for existing in my timeline. Really, truly, from the bottom of my heart."
];
