// story.js — one job: every word the game speaks, and the quest chain that orders them.
// The puzzle is a story chain, never "combine everything with everything": each object
// has exactly one honest place, and the dialogue — not trial and error — says where.

export const INTRO_LINE = {
  who: 'Adi',
  text: '\u201CThe west wind comes at three \u2014 the dragon needs a new tail. Bamboo from Pak Karta, coloured paper from\u2026 hmm, where is the coloured paper?\u201D',
};

export const OBJECTIVES = {
  start: 'OBJECTIVE \u2014 FLY THE DRAGON KITE BEFORE THE 3 PM WIND',
  meetKarta: 'OBJECTIVE \u2014 PAK KARTA WANTS HIS RED RIBBON BACK (CHECK THE TIDE POOL)',
  ribbonFound: 'OBJECTIVE \u2014 TAKE THE RED RIBBON TO PAK KARTA',
  paperGot: 'OBJECTIVE \u2014 REPAIR THE KITE: SPAR, THEN PAPER, THEN TAIL',
  sparOn: 'OBJECTIVE \u2014 SPAR ON! NOW THE DYED PAPER SKIN',
  paperOn: 'OBJECTIVE \u2014 SKIN ON! NOW THE TAIL RIBBON',
  kiteReady: 'OBJECTIVE \u2014 THE KITE IS WHOLE \u2014 READ THE WIND SOCK, THEN FLY HER',
  flown: 'OBJECTIVE \u2014 THE DRAGON FLIES!',
};

// Pak Karta remembers everything. His lines change with what Adi has done —
// that memory is the puzzle: he only trades the paper for the ribbon he lost.
export const KARTA_LINES = {
  firstMeet: {
    who: 'Pak Karta',
    text: '\u201CAdi! You still owe me that bamboo spar from last festival\u2026 and my red ribbon \u2014 the tide stole it this morning. Bring the ribbon back and the dyed paper is yours. A promise is a promise.\u201D',
    hint: 'He remembers the borrowed spar. The ribbon is somewhere the tide left it.',
  },
  waiting: {
    who: 'Pak Karta',
    text: '\u201CNo ribbon, no paper, Nak. The tide pool, down by the water \u2014 look where the shells gather.\u201D',
    hint: 'The tide pool, down by the water.',
  },
  trade: {
    who: 'Pak Karta',
    text: '\u201CThe ribbon! You kept your word. Here \u2014 indigo paper, and a spare tail ribbon for your dragon. Fly her high, Adi, so the whole beach sees.\u201D',
    hint: 'Paper and tail ribbon are yours. Repair the kite: spar, paper, tail.',
  },
  afterTrade: {
    who: 'Pak Karta',
    text: '\u201CSpar first, then paper, then the tail \u2014 a kite is built in order, like a promise. The wind sock will tell you when she is ready to fly.\u201D',
    hint: 'Spar, then paper, then tail. Then read the wind.',
  },
  afterFlight: {
    who: 'Pak Karta',
    text: '\u201CLook at her go! I knew that spar had one more festival in it. You fly like your grandmother, Adi.\u201D',
    hint: 'The dragon flies. The day is won.',
  },
};

export const EXAMINE = {
  kite: {
    bare: { who: 'Adi', text: '\u201CMy dragon \u2014 her frame is cracked, her skin is torn, her tail is gone. She needs a spar, dyed paper, and a tail ribbon, in that order.\u201D' },
    spar: { who: 'Adi', text: '\u201CThe spar holds her spine straight. Now the paper skin \u2014 Pak Karta traded me the indigo sheet.\u201D' },
    paper: { who: 'Adi', text: '\u201CIndigo skin, bright as deep water. One thing left: the tail ribbon, so she can dance instead of spin.\u201D' },
    ready: { who: 'Adi', text: '\u201CShe is whole \u2014 spar, skin and tail. The wind sock says west at three. Time to fly.\u201D' },
    flown: { who: 'Adi', text: '\u201CThere she goes \u2014 higher than the fishing boats, higher than the clouds!\u201D' },
  },
  stall: { who: 'Adi', text: '\u201CPak Karta\u2019s stall: bamboo poles, paper rolls, string and glue. Everything a kite needs \u2014 if you have something to trade.\u201D' },
  karta: { who: 'Adi', text: '\u201CPak Karta has sold kites on this beach for forty years. He never forgets a face \u2014 or a debt.\u201D' },
  sock: {
    calm: { who: 'Adi', text: '\u201CThe wind sock hangs limp. East breeze, too soft for a dragon. The west wind comes at three.\u201D' },
    west: { who: 'Adi', text: '\u201CThe sock points west and snaps straight \u2014 three o\u2019clock wind! The dragon can fly NOW.\u201D' },
  },
  pool: {
    withRibbon: { who: 'Adi', text: '\u201CSomething red among the shells\u2026 Pak Karta\u2019s ribbon! The tide left it here like a returned letter.\u201D' },
    empty: { who: 'Adi', text: '\u201CJust shells and clear water now. The ribbon is already back with its owner.\u201D' },
  },
  boat: { who: 'Adi', text: '\u201CThe fishing boat rocks on the morning swell. The fishermen wave \u2014 they will watch the dragon fly at three.\u201D' },
};

// Wrong combinations answer with story, not silence: each refusal teaches the chain.
export const WRONG_USE = {
  'spar:pool': { who: 'Adi', text: '\u201CThe spar would only float away. The pool hides something red, though \u2014 look closer.\u201D' },
  'spar:boat': { who: 'Adi', text: '\u201CThe fishermen have their own oars. The spar belongs to the dragon.\u201D' },
  'spar:sock': { who: 'Adi', text: '\u201CThe sock needs wind, not bamboo. The spar belongs to the dragon.\u201D' },
  'spar:stall': { who: 'Adi', text: '\u201CPak Karta laughs: \u201CYou want to sell me my own bamboo, Nak?\u201D\u201D' },
  'ribbon:kite': { who: 'Adi', text: '\u201CThe ribbon is Pak Karta\u2019s, not the dragon\u2019s. A promise first \u2014 take it to him.\u201D' },
  'ribbon:pool': { who: 'Adi', text: '\u201CYou already fished it out. Don\u2019t throw it back!\u201D' },
  'ribbon:sock': { who: 'Adi', text: '\u201CThe sock flies on wind, not ribbon. Pak Karta is waiting for this.\u201D' },
  'paper:pool': { who: 'Adi', text: '\u201CPaper and seawater do not mix. The paper belongs on the dragon.\u201D' },
  'paper:boat': { who: 'Adi', text: '\u201CThe fishermen need no paper. The dragon does.\u201D' },
  'paper:sock': { who: 'Adi', text: '\u201CThe sock is cloth, not paper. The dragon is waiting for her skin.\u201D' },
  'tail:pool': { who: 'Adi', text: '\u201CThe tail ribbon stays dry until the kite wears it.\u201D' },
  'tail:boat': { who: 'Adi', text: '\u201CThe boat has no kite to dress. The dragon does.\u201D' },
  'default': { who: 'Adi', text: '\u201CThat doesn\u2019t belong there. Think: what does the story need next?\u201D' },
};

export const TALK_TO = {
  kite: { who: 'Adi', text: '\u201CFly soon, my dragon. First a spar, then paper, then a tail.\u201D' },
  stall: { who: 'Adi', text: '\u201CThe stall doesn\u2019t answer. Pak Karta does \u2014 he is standing right there.\u201D' },
  sock: { who: 'Adi', text: '\u201CThe sock says nothing. It only points \u2014 and today it will point west.\u201D' },
  pool: { who: 'Adi', text: '\u201CThe tide pool gurgles. If it could talk, it would say: look for red.\u201D' },
  boat: { who: 'Adi', text: '\u201C\u201CThree o\u2019clock, little kite-maker!\u201D the fishermen call. \u201CWe\u2019ll be watching!\u201D\u201D' },
};

export const USE_ALONE = {
  kite: {
    notReady: { who: 'Adi', text: '\u201CShe isn\u2019t ready to fly yet \u2014 spar, paper, tail, in that order. Then the wind.\u201D' },
    ready: { who: 'Adi', text: '\u201CNow! The wind is west, the hour is three \u2014 FLY, DRAGON, FLY!\u201D' },
  },
  sock: {
    calm: { who: 'Adi', text: '\u201CYou watch the sock. It stirs, east, soft. Not yet. Three o\u2019clock.\u201D' },
    west: { who: 'Adi', text: '\u201CWest wind! The sock snaps straight like a flag. The dragon can fly NOW.\u201D' },
  },
  pool: {
    withRibbon: { who: 'Adi', text: '\u201CYou reach into the cool water \u2014 the red ribbon comes up, dripping and bright.\u201D' },
    empty: { who: 'Adi', text: '\u201COnly shells now. You already found what the tide was keeping.\u201D' },
  },
  stall: { who: 'Adi', text: '\u201CYou could browse all day, but Pak Karta trades, he doesn\u2019t give. Talk to him.\u201D' },
  boat: { who: 'Adi', text: '\u201CToo far to wade, and the tide is coming in. Wave back instead.\u201D' },
};

export const QUEST_STEPS = [
  { id: 'meet', label: 'Talk to Pak Karta at his stall' },
  { id: 'ribbon', label: 'Find the red ribbon in the tide pool' },
  { id: 'trade', label: 'Return the ribbon \u2014 earn the dyed paper' },
  { id: 'spar', label: 'Fit the bamboo spar to the dragon' },
  { id: 'paper', label: 'Skin the kite with dyed paper' },
  { id: 'tail', label: 'Tie on the tail ribbon' },
  { id: 'fly', label: 'Read the wind sock and fly at 3 PM' },
];

export const WIN_TEXT = 'The dragon climbs past the fishing boats, past the clouds, tail dancing red against the blue \u2014 and the whole beach cheers her name. Pak Karta was right: a kite built on a kept promise always flies highest.';
