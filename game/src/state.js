// state.js — one job: the game's memory — flags, inventory, position, clock.
// Every rule in the game reads this one object, so a screenshot preset is one assignment.

import { ITEMS } from './config.js';

export function freshState() {
  return {
    // Quest flags — Pak Karta's memory lives here.
    metKarta: false,
    ribbonFound: false,
    paperGot: false,
    sparOn: false,
    paperOn: false,
    tailOn: false,
    kiteFlown: false,
    windWest: false,
    // Inventory: Adi starts with the one thing he owns — the borrowed spar.
    inventory: [ITEMS.spar.id],
    pickedItem: null,
    verb: 'use',
    // Adi walks on the sand; his feet never enter the sea.
    adi: { x: 520, y: 492, facing: 1, walking: false, step: 0 },
    target: null,
    pendingAction: null,
    dialog: null,
    dialogHint: '',
    linesRead: 0,
    clicks: 0,
    startedAt: Date.now(),
    finishedAt: null,
    paused: false,
    won: false,
    frozen: false,
  };
}

export function questStep(state) {
  if (state.kiteFlown) return 'fly';
  if (state.tailOn) return 'fly';
  if (state.paperOn) return 'tail';
  if (state.sparOn) return 'paper';
  if (state.paperGot) return 'spar';
  if (state.ribbonFound) return 'trade';
  if (state.metKarta) return 'ribbon';
  return 'meet';
}

export function kiteStage(state) {
  if (state.kiteFlown) return 'flown';
  if (state.tailOn) return 'ready';
  if (state.paperOn) return 'paper';
  if (state.sparOn) return 'spar';
  return 'bare';
}

export function objectiveFor(state) {
  if (state.kiteFlown) return 'flown';
  if (state.tailOn) return 'kiteReady';
  if (state.paperOn) return 'paperOn';
  if (state.sparOn) return 'sparOn';
  if (state.paperGot) return 'paperGot';
  if (state.ribbonFound) return 'ribbonFound';
  if (state.metKarta) return 'meetKarta';
  return 'start';
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function takeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.pickedItem === id) state.pickedItem = null;
}

export function elapsedSeconds(state) {
  const end = state.finishedAt || Date.now();
  return Math.max(1, Math.round((end - state.startedAt) / 1000));
}
