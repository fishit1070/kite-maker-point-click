// input.js — one job: every rule that answers a click.
// Walk first, act on arrival: one click walks Adi there AND uses the answer.
// The puzzle answers come from the story (story.js), never from trying everything.

import { HOTSPOTS } from './config.js';
import {
  INTRO_LINE, KARTA_LINES, EXAMINE, WRONG_USE, TALK_TO, USE_ALONE,
} from './story.js';
import { hasItem, giveItem, takeItem } from './state.js';
import { blip, pickup, success, whoosh } from './sound.js';

export function say(state, line, hint) {
  state.dialog = line;
  state.dialogHint = hint || '';
  if (line) state.linesRead += 1;
}

export function pickItem(state, id) {
  state.pickedItem = state.pickedItem === id ? null : id;
  blip();
}

export function setVerb(state, verb) {
  state.verb = verb;
  state.pickedItem = null;
  blip();
}

function walkTo(state, hs, action) {
  state.target = { x: hs.standX };
  state.pendingAction = action;
  state.adi.walking = true;
}

export function clickHotspot(state, hsId) {
  const hs = HOTSPOTS.find((h) => h.id === hsId);
  if (!hs || state.paused || state.won) return;
  state.clicks += 1;
  const item = state.pickedItem;
  blip();
  if (item) {
    walkTo(state, hs, () => useItemOn(state, item, hs.id));
    return;
  }
  if (state.verb === 'look') {
    walkTo(state, hs, () => examine(state, hs.id));
  } else if (state.verb === 'talk') {
    walkTo(state, hs, () => talkTo(state, hs.id));
  } else {
    walkTo(state, hs, () => useAlone(state, hs.id));
  }
}

export function clickGround(state, x) {
  if (state.paused || state.won) return;
  state.clicks += 1;
  state.target = { x: Math.max(80, Math.min(1220, x)) };
  state.pendingAction = null;
  state.adi.walking = true;
}

function examine(state, id) {
  if (id === 'kite') {
    const stage = state.kiteFlown ? 'flown' : state.tailOn ? 'ready' : state.paperOn ? 'paper' : state.sparOn ? 'spar' : 'bare';
    say(state, EXAMINE.kite[stage]);
  } else if (id === 'sock') {
    say(state, state.windWest ? EXAMINE.sock.west : EXAMINE.sock.calm);
  } else if (id === 'pool') {
    say(state, state.ribbonFound ? EXAMINE.pool.empty : EXAMINE.pool.withRibbon);
  } else {
    say(state, EXAMINE[id]);
  }
}

function talkTo(state, id) {
  if (id === 'karta') return talkKarta(state);
  say(state, TALK_TO[id]);
}

function talkKarta(state) {
  if (state.kiteFlown) { say(state, KARTA_LINES.afterFlight); return; }
  if (state.paperGot) { say(state, KARTA_LINES.afterTrade); return; }
  if (!state.metKarta) {
    state.metKarta = true;
    say(state, KARTA_LINES.firstMeet, KARTA_LINES.firstMeet.hint);
    return;
  }
  if (hasItem(state, 'ribbon')) return tradeRibbon(state);
  say(state, KARTA_LINES.waiting, KARTA_LINES.waiting.hint);
}

function tradeRibbon(state) {
  takeItem(state, 'ribbon');
  giveItem(state, 'paper');
  giveItem(state, 'tail');
  state.paperGot = true;
  success();
  say(state, KARTA_LINES.trade, KARTA_LINES.trade.hint);
}

function useAlone(state, id) {
  if (id === 'karta') return talkKarta(state);
  if (id === 'kite') {
    if (state.kiteFlown) { say(state, EXAMINE.kite.flown); return; }
    if (state.tailOn) {
      if (state.windWest) return flyKite(state);
      say(state, USE_ALONE.kite.notReady, 'She is whole \u2014 but read the wind sock first.');
      return;
    }
    say(state, USE_ALONE.kite.notReady);
    return;
  }
  if (id === 'sock') {
    state.windWest = true;
    whoosh();
    if (state.tailOn) say(state, USE_ALONE.sock.west, 'The dragon can fly NOW \u2014 use her!');
    else say(state, USE_ALONE.sock.calm, 'Finish the kite first: spar, paper, tail.');
    return;
  }
  if (id === 'pool') {
    if (!state.ribbonFound) {
      state.ribbonFound = true;
      giveItem(state, 'ribbon');
      pickup();
      say(state, USE_ALONE.pool.withRibbon, 'A ribbon for a promise. Take it to Pak Karta.');
    } else {
      say(state, USE_ALONE.pool.empty);
    }
    return;
  }
  say(state, USE_ALONE[id]);
}

function useItemOn(state, item, target) {
  state.pickedItem = null;
  if (target === 'karta' && item === 'ribbon') return tradeRibbon(state);
  if (target === 'kite' && item === 'spar' && !state.sparOn) {
    state.sparOn = true;
    takeItem(state, 'spar');
    success();
    say(state, { who: 'Adi', text: '\u201CThe spar slides in straight and true \u2014 her spine is strong again. Now the paper skin.\u201D' });
    return;
  }
  if (target === 'kite' && item === 'paper' && state.sparOn && !state.paperOn) {
    state.paperOn = true;
    takeItem(state, 'paper');
    success();
    say(state, { who: 'Adi', text: '\u201CIndigo paper, glued and stretched \u2014 she shines like deep water. One thing left: the tail.\u201D' });
    return;
  }
  if (target === 'kite' && item === 'tail' && state.paperOn && !state.tailOn) {
    state.tailOn = true;
    takeItem(state, 'tail');
    success();
    say(state, { who: 'Adi', text: '\u201CThe tail ribbon is tied \u2014 long enough to dance. She is whole! Now the wind\u2026\u201D' }, 'Read the wind sock, then fly her.');
    return;
  }
  if (target === 'kite' && item === 'paper' && !state.sparOn) {
    say(state, { who: 'Adi', text: '\u201CPaper needs a frame to hold it. Spar first \u2014 a kite is built in order, like a promise.\u201D' });
    return;
  }
  if (target === 'kite' && item === 'tail' && !state.paperOn) {
    say(state, { who: 'Adi', text: '\u201CA tail needs skin to hang from. Paper first, then the tail.\u201D' });
    return;
  }
  const key = item + ':' + target;
  say(state, WRONG_USE[key] || WRONG_USE.default);
}

export function flyKite(state) {
  state.kiteFlown = true;
  state.won = true;
  state.adi.facing = 1;
  whoosh();
  success();
  say(state, USE_ALONE.kite.ready);
  return true;
}

export function intro(state) {
  say(state, INTRO_LINE, 'Talk to Pak Karta at his bamboo stall.');
}
