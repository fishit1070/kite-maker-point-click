// config.js — one job: every number, label and colour the game shares.
// Nothing here reads the network or the disk; the scene is drawn from these values.

export const VIEW = { width: 1280, height: 800, sceneHeight: 560 };

export const VERBS = [
  { id: 'look', key: '1', label: 'Look' },
  { id: 'talk', key: '2', label: 'Talk' },
  { id: 'use', key: '3', label: 'Use' },
];

export const WALK = { speedPxPerSec: 260, arrivePx: 14 };

// Where Adi stands when he acts on each hotspot (feet on the sand, never in the sea).
export const HOTSPOTS = [
  { id: 'kite',     label: 'Dragon Kite',  x: 742, y: 428, ring: 74, standX: 560, standY: 492, kind: 'thing' },
  { id: 'stall',    label: 'Bamboo Stall', x: 168, y: 292, ring: 70, standX: 300, standY: 470, kind: 'thing' },
  { id: 'karta',    label: 'Pak Karta',    x: 356, y: 372, ring: 66, standX: 452, standY: 486, kind: 'person' },
  { id: 'sock',     label: 'Wind Sock',    x: 1124, y: 280, ring: 62, standX: 1000, standY: 490, kind: 'thing' },
  { id: 'pool',     label: 'Tide Pool',    x: 1020, y: 486, ring: 66, standX: 940, standY: 512, kind: 'thing' },
  { id: 'boat',     label: 'Fishing Boat', x: 906, y: 318, ring: 60, standX: 820, standY: 470, kind: 'thing' },
];

export const ITEMS = {
  spar:   { id: 'spar',   name: 'Bamboo Spar', icon: '🎋', blurb: 'Light, springy, straight as a promise.' },
  ribbon: { id: 'ribbon', name: 'Red Ribbon',  icon: '🎀', blurb: 'Pak Karta\u2019s lost kite-tail ribbon, salt-faded.' },
  paper:  { id: 'paper',  name: 'Dyed Paper',  icon: '🪁', blurb: 'Indigo paper, dyed the colour of deep water.' },
  tail:   { id: 'tail',   name: 'Tail Ribbon', icon: '🎗️', blurb: 'A spare tail ribbon — long enough to dance.' },
};

export const PALETTE = {
  skyTop: '#6fbde0', skyMid: '#a8d8ea', skyLow: '#ffe9a8',
  sea: '#2471a3', seaLight: '#aed6f1', sand: '#f0d9a8', sandDark: '#e0c48d',
  wood: '#8a5a2b', accent: '#ff8c42', gold: '#ffc46b', ink: '#0d1f2a',
};

// The wind the whole day is building towards: west, 3 PM, strong enough for a dragon.
export const WIND = { direction: 'West', hour: '3 PM', note: 'perfect for dragons' };
