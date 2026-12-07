// shots.js — one job: frozen, deterministic states for the maker's screenshots.
// ?shot=1 is the cover: mid-game, spar fitted, two objects in the inventory,
// both characters, six labelled hotspots, one dialogue line. The other shots
// show the trade, the repair and the flight. Real play never uses these presets.

import { EXAMINE, KARTA_LINES, USE_ALONE } from './story.js';

function base(state) {
  state.frozen = true;
  state.adi.walking = false;
  state.target = null;
  state.pendingAction = null;
}

export function applyShot(state, n) {
  if (!n) return false;
  base(state);
  if (n === 1) {
    state.metKarta = true;
    state.ribbonFound = true;
    state.paperGot = true;
    state.sparOn = true;
    state.inventory = ['paper', 'tail'];
    state.adi.x = 560;
    state.adi.y = 492;
    state.dialog = EXAMINE.kite.spar;
    state.dialogHint = 'Paper next \u2014 then the tail ribbon. The wind comes at 3 PM.';
    state.linesRead = 6;
    state.clicks = 14;
    return true;
  }
  if (n === 2) {
    state.metKarta = true;
    state.ribbonFound = true;
    state.inventory = ['spar', 'ribbon'];
    state.adi.x = 452;
    state.adi.y = 486;
    state.dialog = KARTA_LINES.trade;
    state.dialogHint = KARTA_LINES.trade.hint;
    state.linesRead = 4;
    state.clicks = 9;
    return true;
  }
  if (n === 3) {
    state.metKarta = true;
    state.ribbonFound = true;
    state.paperGot = true;
    state.sparOn = true;
    state.paperOn = true;
    state.inventory = ['tail'];
    state.adi.x = 560;
    state.adi.y = 492;
    state.dialog = EXAMINE.kite.paper;
    state.dialogHint = 'One thing left: tie on the tail ribbon.';
    state.linesRead = 8;
    state.clicks = 19;
    return true;
  }
  if (n === 4) {
    state.metKarta = true;
    state.ribbonFound = true;
    state.paperGot = true;
    state.sparOn = true;
    state.paperOn = true;
    state.tailOn = true;
    state.windWest = true;
    state.kiteFlown = true;
    state.won = true;
    state.inventory = [];
    state.adi.x = 560;
    state.adi.y = 492;
    state.dialog = USE_ALONE.kite.ready;
    state.dialogHint = '';
    state.linesRead = 11;
    state.clicks = 27;
    state.startedAt = Date.now() - 187000;
    return true;
  }
  return false;
}

export function shotNumber() {
  const q = new URLSearchParams(window.location.search);
  const n = parseInt(q.get('shot') || '', 10);
  return Number.isInteger(n) && n >= 1 && n <= 4 ? n : 0;
}
