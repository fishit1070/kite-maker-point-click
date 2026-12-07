// main.js — one job: start the game, run the frame loop, wire the controls.
// Walking and using happen in one click; the loop moves Adi, then runs the
// action he walked for. Nothing here fetches anything: the game is its own files.

import { WALK, VERBS } from './config.js';
import { freshState } from './state.js';
import { buildHotspots, renderScene, renderHud, showCursorLabel, showWin, hideWin } from './render.js';
import { clickHotspot, clickGround, pickItem, setVerb, intro } from './input.js';
import { toggleMute } from './sound.js';
import { applyShot, shotNumber } from './shots.js';

let state = freshState();
let hoveredHotspot = null;
let winShown = false;

window.__kitePickItem = (id) => {
  pickItem(state, id);
  renderHud(state);
};

function bindVerbs() {
  for (const btn of document.querySelectorAll('#verbs button')) {
    btn.addEventListener('click', () => {
      setVerb(state, btn.dataset.verb);
      renderHud(state);
    });
  }
}

function bindOverlays() {
  document.getElementById('resume-btn').addEventListener('click', () => {
    state.paused = false;
    document.getElementById('pause-overlay').classList.remove('show');
  });
  document.getElementById('restart-btn').addEventListener('click', () => {
    state = freshState();
    document.getElementById('pause-overlay').classList.remove('show');
    hideWin();
    winShown = false;
    intro(state);
    renderHud(state);
  });
  document.getElementById('again-btn').addEventListener('click', () => {
    state = freshState();
    hideWin();
    winShown = false;
    intro(state);
    renderHud(state);
  });
}

function bindKeys() {
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      state.paused = !state.paused;
      document.getElementById('pause-overlay').classList.toggle('show', state.paused);
      return;
    }
    if (state.paused || state.won) return;
    const verb = VERBS.find((v) => v.key === ev.key);
    if (verb) { setVerb(state, verb.id); renderHud(state); return; }
    if (ev.key === 'm' || ev.key === 'M') { toggleMute(); return; }
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
      ev.preventDefault();
      const dir = ev.key === 'ArrowLeft' ? -1 : 1;
      state.adi.facing = dir;
      state.target = { x: Math.max(80, Math.min(1220, state.adi.x + dir * 60)) };
      state.pendingAction = null;
      state.adi.walking = true;
    }
  });
}

function bindPointer() {
  const game = document.getElementById('game');
  const scene = document.getElementById('scene');
  game.addEventListener('mousemove', (ev) => {
    const rect = game.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const label = hoveredHotspot
      ? document.querySelector('.hotspot[data-id="' + hoveredHotspot + '"] .tag').textContent
      : null;
    showCursorLabel(state, x, y, label);
  });
  scene.addEventListener('click', (ev) => {
    const rect = game.getBoundingClientRect();
    clickGround(state, ev.clientX - rect.left);
    renderHud(state);
  });
  document.querySelectorAll('.hotspot').forEach((el) => {
    el.addEventListener('mouseenter', () => { hoveredHotspot = el.dataset.id; });
    el.addEventListener('mouseleave', () => { hoveredHotspot = null; });
  });
}

function stepWalk(dtMs) {
  if (!state.target || !state.adi.walking) return;
  const dx = state.target.x - state.adi.x;
  const step = (WALK.speedPxPerSec * dtMs) / 1000;
  if (Math.abs(dx) <= Math.max(step, WALK.arrivePx)) {
    state.adi.x = state.target.x;
    state.adi.walking = false;
    state.target = null;
    const action = state.pendingAction;
    state.pendingAction = null;
    if (action) action();
    renderHud(state);
    return;
  }
  state.adi.facing = dx > 0 ? 1 : -1;
  state.adi.x += Math.sign(dx) * step;
  state.adi.step += 1;
}

function loop(t) {
  if (!state.paused) {
    if (!state.frozen) stepWalk(16);
    renderScene(state, t);
    if (state.won && !winShown) {
      winShown = true;
      showWin(state);
    }
  }
  requestAnimationFrame(loop);
}

function start() {
  buildHotspots((id) => {
    clickHotspot(state, id);
    renderHud(state);
  });
  bindVerbs();
  bindOverlays();
  bindKeys();
  bindPointer();
  const shot = shotNumber();
  if (shot) {
    applyShot(state, shot);
    if (shot === 4) {
      renderHud(state);
      renderScene(state, 0);
      showWin(state);
      winShown = true;
      return;
    }
  } else {
    intro(state);
  }
  renderHud(state);
  renderScene(state, 0);
  requestAnimationFrame(loop);
}

start();
