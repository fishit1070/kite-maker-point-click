// scene.js — one job: paint the beach as one SVG picture from the game state.
// Adi stands on the sand (his shadow sits on sand, never on water); the kite's
// shape changes with the repair — bare frame, spar, indigo skin, tail, then flight.

import { PALETTE, WIND } from './config.js';
import { kiteStage } from './state.js';

function cloud(x, y, s, o) {
  return `<g opacity="${o}"><ellipse cx="${x}" cy="${y}" rx="${118 * s}" ry="${20 * s}" fill="#ffffff"/>`
    + `<ellipse cx="${x + 60 * s}" cy="${y - 8 * s}" rx="${80 * s}" ry="${16 * s}" fill="#ffffff"/>`
    + `<ellipse cx="${x - 70 * s}" cy="${y + 6 * s}" rx="${70 * s}" ry="${14 * s}" fill="#ffffff"/></g>`;
}

function adiFigure(state, t) {
  const a = state.adi;
  const walking = a.walking && !state.frozen;
  const swing = walking ? Math.sin(t / 90 + a.step) * 10 : 0;
  const bob = walking ? Math.abs(Math.sin(t / 90 + a.step)) * 3 : 0;
  const hx = a.x, hy = a.y - 78 - bob; // head centre
  const handX = a.x + 34 * a.facing, handY = a.y - 52 - bob;
  const kite = kiteStage(state);
  const stringTarget = kite === 'flown'
    ? { x: 838, y: 168 }
    : { x: 716, y: 414 };
  // Adi reads by silhouette: big, yellow shirt, kite string in hand.
  return `<g transform="translate(${a.x} ${a.y}) scale(1.3) translate(${-a.x} ${-a.y})">
    <ellipse cx="${a.x}" cy="${a.y + 4}" rx="34" ry="7" fill="#000" opacity="0.16"/>
    <path d="M ${a.x - 8} ${a.y - 46} L ${a.x - 12 - swing} ${a.y} L ${a.x - 2} ${a.y} Z" fill="#3a5a7a"/>
    <path d="M ${a.x + 8} ${a.y - 46} L ${a.x + 12 + swing} ${a.y} L ${a.x + 2} ${a.y} Z" fill="#33506e"/>
    <path d="M ${a.x - 20} ${a.y - 96} L ${a.x - 16} ${a.y - 44} L ${a.x + 16} ${a.y - 44} L ${a.x + 20} ${a.y - 96} Z" fill="#f1c40f"/>
    <path d="M ${a.x - 20} ${a.y - 96} L ${a.x - 30} ${a.y - 66} L ${a.x - 18} ${a.y - 60} Z" fill="#f5c99b"/>
    <path d="M ${a.x + 20} ${a.y - 96} L ${handX} ${handY} L ${a.x + 16} ${a.y - 58} Z" fill="#f5c99b"/>
    <circle cx="${hx}" cy="${hy}" r="21" fill="#f5c99b"/>
    <path d="M ${hx - 21} ${hy - 2} Q ${hx - 20} ${hy - 26} ${hx} ${hy - 26} Q ${hx + 20} ${hy - 26} ${hx + 21} ${hy - 2} L ${hx + 14} ${hy - 6} Q ${hx + 8} ${hy - 18} ${hx} ${hy - 18} Q ${hx - 8} ${hy - 18} ${hx - 14} ${hy - 6} Z" fill="#241a12"/>
    <circle cx="${hx - 7}" cy="${hy + 1}" r="3" fill="#0d1f2a"/>
    <circle cx="${hx + 7}" cy="${hy + 1}" r="3" fill="#0d1f2a"/>
    <path d="M ${hx - 6} ${hy + 10} Q ${hx} ${hy + 16} ${hx + 6} ${hy + 10}" stroke="#7b241c" stroke-width="2" fill="none"/>
    <line x1="${handX}" y1="${handY}" x2="${stringTarget.x}" y2="${stringTarget.y}" stroke="#333" stroke-width="2"/>
  </g>`;
}

function kartaFigure() {
  const x = 356, feet = 472;
  // Pak Karta reads by silhouette: wide straw hat, apron, bigger than Adi.
  return `<g transform="translate(356 472) scale(1.15) translate(-356 -472)">
    <ellipse cx="${x}" cy="${feet + 4}" rx="40" ry="8" fill="#000" opacity="0.16"/>
    <path d="M ${x - 12} ${feet - 52} L ${x - 14} ${feet} L ${x - 2} ${feet} Z" fill="#4a3220"/>
    <path d="M ${x + 12} ${feet - 52} L ${x + 14} ${feet} L ${x + 2} ${feet} Z" fill="#3e2a1a"/>
    <path d="M ${x - 26} ${feet - 108} L ${x - 22} ${feet - 50} L ${x + 22} ${feet - 50} L ${x + 26} ${feet - 108} Z" fill="#7a4a21"/>
    <path d="M ${x - 26} ${feet - 108} L ${x - 22} ${feet - 50} L ${x + 22} ${feet - 50} L ${x + 26} ${feet - 108} Z" fill="#d8c49a" opacity="0.35"/>
    <rect x="${x - 20}" y="${feet - 104}" width="40" height="52" rx="6" fill="#e8dcc0"/>
    <path d="M ${x - 26} ${feet - 104} L ${x - 38} ${feet - 70} L ${x - 24} ${feet - 64} Z" fill="#f5c99b"/>
    <path d="M ${x + 26} ${feet - 104} L ${x + 40} ${feet - 76} L ${x + 26} ${feet - 66} Z" fill="#f5c99b"/>
    <circle cx="${x}" cy="${feet - 124}" r="22" fill="#f5c99b"/>
    <path d="M ${x - 12} ${feet - 116} Q ${x} ${feet - 110} ${x + 12} ${feet - 116}" stroke="#5d3a1a" stroke-width="3" fill="none"/>
    <circle cx="${x - 8}" cy="${feet - 126}" r="3" fill="#0d1f2a"/>
    <circle cx="${x + 8}" cy="${feet - 126}" r="3" fill="#0d1f2a"/>
    <path d="M ${x - 7} ${feet - 112} Q ${x} ${feet - 107} ${x + 7} ${feet - 112}" stroke="#7b241c" stroke-width="2" fill="none"/>
    <ellipse cx="${x}" cy="${feet - 142}" rx="42" ry="10" fill="#d4a017"/>
    <path d="M ${x - 26} ${feet - 142} Q ${x} ${feet - 168} ${x + 26} ${feet - 142} Z" fill="#e8c85a"/>
    <path d="M ${x - 26} ${feet - 142} Q ${x} ${feet - 168} ${x + 26} ${feet - 142} Q ${x} ${feet - 148} ${x - 26} ${feet - 142}" fill="#c89b3c"/>
  </g>`;
}

function dragonKite(state, t) {
  const stage = kiteStage(state);
  const sway = state.frozen ? 0 : Math.sin(t / 700) * 4;
  if (stage === 'flown') {
    return `<g transform="translate(861 140) scale(1.2) translate(-861 -140)">
      <path d="M 838 ${138 + sway} L 884 ${138 + sway} L 861 ${188 + sway} Z" fill="#e74c3c" stroke="#8a5a2b" stroke-width="3"/>
      <path d="M 838 ${138 + sway} L 884 ${138 + sway} L 861 ${104 + sway} Z" fill="#f1c40f" stroke="#8a5a2b" stroke-width="3"/>
      <circle cx="861" cy="${138 + sway}" r="7" fill="#fff"/>
      <path d="M 861 ${188 + sway} q -12 12 0 24 q 12 12 0 24 q -12 12 0 24" stroke="#e74c3c" stroke-width="4" fill="none"/>
      <path d="M 861 ${212 + sway} l -8 14 l 16 0 Z" fill="#c0392b"/>
      <path d="M 861 ${236 + sway} l -8 14 l 16 0 Z" fill="#c0392b"/>
    </g>`;
  }
  const cx = 742, cy = 428;
  // No skin until the paper is on: bare frame and spar-only both show the open frame.
  const skinned = stage === 'paper' || stage === 'ready';
  const skin = skinned ? '#2e4a7a' : 'none';
  const skinTop = skinned ? '#e74c3c' : 'none';
  const tail = (stage === 'ready' || stage === 'paper') && state.tailOn
    ? `<path d="M ${cx} ${cy + 62} q -14 14 0 26 q 14 12 0 24" stroke="#e74c3c" stroke-width="4" fill="none"/>
       <path d="M ${cx} ${cy + 88} l -9 15 l 18 0 Z" fill="#c0392b"/>
       <path d="M ${cx} ${cy + 112} l -9 15 l 18 0 Z" fill="#c0392b"/>`
    : '';
  const spar = state.sparOn
    ? `<line x1="${cx}" y1="${cy - 58}" x2="${cx}" y2="${cy + 62}" stroke="#8a5a2b" stroke-width="5"/>
       <line x1="${cx - 52}" y1="${cy}" x2="${cx + 52}" y2="${cy}" stroke="#8a5a2b" stroke-width="5"/>`
    : `<line x1="${cx}" y1="${cy - 58}" x2="${cx}" y2="${cy + 62}" stroke="#8a5a2b" stroke-width="3" stroke-dasharray="6 5"/>
       <line x1="${cx - 52}" y1="${cy}" x2="${cx + 52}" y2="${cy}" stroke="#8a5a2b" stroke-width="3" stroke-dasharray="6 5"/>`;
  return `<g transform="translate(742 460) scale(1.15) translate(-742 -460)">
    <ellipse cx="${cx}" cy="${cy + 66}" rx="72" ry="9" fill="#000" opacity="0.14"/>
    <path d="M ${cx - 52} ${cy} L ${cx} ${cy + 62} L ${cx + 52} ${cy} L ${cx} ${cy - 58} Z" fill="${skin}" stroke="#8a5a2b" stroke-width="3"/>
    <path d="M ${cx - 52} ${cy} L ${cx + 52} ${cy} L ${cx} ${cy - 58} Z" fill="${skinTop}" stroke="#8a5a2b" stroke-width="3"/>
    ${spar}
    <circle cx="${cx}" cy="${cy}" r="9" fill="#fff" stroke="#8a5a2b" stroke-width="2"/>
    ${tail}
  </g>`;
}

function windSock(state) {
  const west = state.windWest || state.kiteFlown;
  const sock = west
    ? `<path d="M 1124 214 L 1196 228 L 1124 244 Z" fill="#ff8c42"/>
       <path d="M 1196 228 L 1168 233 L 1196 238 Z" fill="#fff" opacity="0.75"/>`
    : `<path d="M 1124 214 L 1146 268 L 1132 272 Z" fill="#ff8c42" opacity="0.85"/>`;
  return `<g>
    <line x1="1124" y1="472" x2="1124" y2="214" stroke="#5d3a1a" stroke-width="6"/>
    ${sock}
  </g>`;
}

function tidePool(state) {
  const ribbon = !state.ribbonFound
    ? `<path d="M 1032 486 q 20 -10 40 0 q -20 10 -40 0 Z" fill="#c0392b"/>
       <path d="M 1052 486 q 10 -14 20 0 q -10 6 -20 0 Z" fill="#e74c3c"/>`
    : '';
  return `<g>
    <ellipse cx="1052" cy="492" rx="66" ry="20" fill="#7fb8d9"/>
    <ellipse cx="1052" cy="490" rx="48" ry="13" fill="#a8d8ea"/>
    <circle cx="1020" cy="488" r="5" fill="#f5e6c8"/>
    <circle cx="1084" cy="494" r="4" fill="#f5e6c8"/>
    <circle cx="1062" cy="484" r="4" fill="#e8b4b8"/>
    ${ribbon}
  </g>`;
}

function stall() {
  return `<g>
    <rect x="58" y="238" width="212" height="108" fill="#8a5a2b"/>
    <rect x="48" y="218" width="232" height="28" fill="#e74c3c"/>
    <rect x="48" y="240" width="232" height="6" fill="#c0392b"/>
    <line x1="92" y1="256" x2="92" y2="346" stroke="#d4a017" stroke-width="6"/>
    <line x1="132" y1="256" x2="132" y2="346" stroke="#d4a017" stroke-width="6"/>
    <line x1="172" y1="256" x2="172" y2="346" stroke="#d4a017" stroke-width="6"/>
    <line x1="212" y1="256" x2="212" y2="346" stroke="#d4a017" stroke-width="6"/>
    <line x1="238" y1="256" x2="238" y2="346" stroke="#d4a017" stroke-width="6"/>
    <rect x="76" y="300" width="60" height="14" rx="4" fill="#2e4a7a"/>
    <rect x="150" y="300" width="60" height="14" rx="4" fill="#e74c3c"/>
    <rect x="100" y="322" width="90" height="12" rx="4" fill="#f1c40f"/>
    <rect x="64" y="354" width="200" height="26" rx="6" fill="#f5e6c8" opacity="0.92"/>
    <text x="164" y="372" font-size="16" fill="#5d3a1a" text-anchor="middle" font-weight="bold" font-family="Georgia, serif">BAMBU &amp; KERTAS</text>
  </g>`;
}

function fishingBoat(t) {
  const bob = t ? Math.sin(t / 900) * 2 : 0;
  return `<g>
    <path d="M 862 ${326 + bob} L 950 ${326 + bob} L 928 ${344 + bob} L 884 ${344 + bob} Z" fill="#7a4a21"/>
    <line x1="906" y1="326" x2="906" y2="292" stroke="#5d3a1a" stroke-width="4"/>
    <path d="M 906 ${294 + bob} L 936 ${324 + bob} L 906 ${324 + bob} Z" fill="#f5e6c8"/>
    <circle cx="876" cy="318" r="5" fill="#f5c99b"/>
    <circle cx="930" cy="318" r="5" fill="#f5c99b"/>
  </g>`;
}

export function paintScene(state, t) {
  const time = state.frozen ? 0 : t;
  const drift = state.frozen ? 0 : (time / 120) % 1400;
  return `<svg width="1280" height="560" viewBox="0 0 1280 560" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${PALETTE.skyTop}"/><stop offset="0.62" stop-color="${PALETTE.skyMid}"/><stop offset="1" stop-color="${PALETTE.skyLow}"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2e86b8"/><stop offset="1" stop-color="${PALETTE.sea}"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="560" fill="url(#sky)"/>
  <circle cx="400" cy="100" r="36" fill="#fff8d6"/>
  <circle cx="400" cy="100" r="56" fill="#fff8d6" opacity="0.35"/>
  ${cloud((660 + drift * 0.2) % 1400 - 60, 70, 1, 0.75)}
  ${cloud((780 + drift * 0.15) % 1400 - 60, 58, 1.2, 0.6)}
  ${cloud((1020 + drift * 0.25) % 1400 - 60, 128, 0.85, 0.5)}
  <rect y="292" width="1280" height="100" fill="url(#sea)"/>
  <path d="M 0 312 Q 160 304 320 312 T 640 312 T 960 312 T 1280 312" stroke="${PALETTE.seaLight}" stroke-width="3" fill="none"/>
  <path d="M 0 352 Q 160 344 320 352 T 640 352 T 960 352 T 1280 352" stroke="${PALETTE.seaLight}" stroke-width="2" fill="none" opacity="0.6"/>
  ${fishingBoat(time)}
  <path d="M 0 372 Q 640 348 1280 372 L 1280 560 L 0 560 Z" fill="${PALETTE.sand}"/>
  <path d="M 0 372 Q 640 348 1280 372 L 1280 396 Q 640 372 0 396 Z" fill="${PALETTE.sandDark}" opacity="0.7"/>
  <ellipse cx="240" cy="520" rx="90" ry="10" fill="#e0c48d" opacity="0.6"/>
  <ellipse cx="1180" cy="530" rx="70" ry="8" fill="#e0c48d" opacity="0.6"/>
  ${stall()}
  ${tidePool(state)}
  ${dragonKite(state, time)}
  ${windSock(state)}
  ${kartaFigure()}
  ${adiFigure(state, time)}
  </svg>`;
}
