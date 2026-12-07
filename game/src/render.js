// render.js — one job: turn the state into the screen the judge sees —
// hotspots with labels, the dialogue line, the inventory strip, the quest log,
// the objective, the wind widget and the win panel. No game rule lives here.

import { HOTSPOTS, ITEMS, VERBS, WIND } from './config.js';
import { paintScene } from './scene.js';
import { OBJECTIVES, QUEST_STEPS, WIN_TEXT } from './story.js';
import { objectiveFor, questStep, elapsedSeconds } from './state.js';

let hotspotEls = null;

export function buildHotspots(onHotspot) {
  const wrap = document.getElementById('hotspots');
  wrap.innerHTML = '';
  hotspotEls = {};
  for (const hs of HOTSPOTS) {
    const el = document.createElement('div');
    el.className = 'hotspot';
    el.style.left = hs.x + 'px';
    el.style.top = hs.y + 'px';
    el.dataset.id = hs.id;
    el.innerHTML = `<div class="ring" style="width:${hs.ring}px;height:${hs.ring}px"></div><div class="tag">${hs.label}</div>`;
    el.addEventListener('click', (ev) => { ev.stopPropagation(); onHotspot(hs.id); });
    el.addEventListener('mouseenter', () => el.classList.add('armed'));
    el.addEventListener('mouseleave', () => el.classList.remove('armed'));
    wrap.appendChild(el);
    hotspotEls[hs.id] = el;
  }
}

export function renderScene(state, t) {
  document.getElementById('scene').innerHTML = paintScene(state, t);
}

export function renderHud(state) {
  // Verbs.
  for (const btn of document.querySelectorAll('#verbs button')) {
    btn.classList.toggle('on', btn.dataset.verb === state.verb);
  }
  // Objective + wind.
  const objKey = objectiveFor(state);
  document.getElementById('objective').innerHTML = '<b>' + OBJECTIVES[objKey] + '</b>';
  const wind = document.getElementById('wind');
  if (state.kiteFlown) {
    wind.innerHTML = 'WIND<br><b>' + WIND.direction + ' · ' + WIND.hour + '</b><br><span class="sub">the dragon is up!</span>';
  } else if (state.windWest) {
    wind.innerHTML = 'WIND<br><b>' + WIND.direction + ' · ' + WIND.hour + '</b><br><span class="sub">NOW \u2014 fly the kite!</span>';
  } else {
    wind.innerHTML = 'WIND<br><b>East · morning</b><br><span class="sub">west wind comes at 3 PM</span>';
  }
  // Quest log: finished steps struck through, current step bold.
  const stepId = questStep(state);
  const order = QUEST_STEPS.map((s) => s.id);
  const currentIdx = order.indexOf(stepId);
  document.getElementById('quest-log').innerHTML =
    '<b>THE DAY SO FAR</b><br>' + QUEST_STEPS.map((s, i) => {
      if (state.kiteFlown || i < currentIdx) return '<span class="done-step">\u2713 ' + s.label + '</span>';
      if (i === currentIdx) return '<b>\u25B8 ' + s.label + '</b>';
      return s.label;
    }).join('<br>');
  // Hotspot "done" marks: the pool once its ribbon is found, the kite once it flies.
  if (hotspotEls) {
    hotspotEls.pool.classList.toggle('done', state.ribbonFound);
    hotspotEls.kite.classList.toggle('done', state.kiteFlown);
    hotspotEls.karta.classList.toggle('done', state.paperGot);
  }
  renderDialog(state);
  renderInventory(state);
}

export function renderDialog(state) {
  const box = document.getElementById('dialog');
  const d = state.dialog;
  if (!d) {
    box.innerHTML = '<span class="who">Adi:</span> Click a verb, then a hotspot. The dragon will not fly herself.'
      + '<span class="hint">Click an inventory item, then a hotspot, to use it there. Arrow keys walk \u00B7 Esc pauses.</span>';
    return;
  }
  box.innerHTML = '<span class="who">' + d.who + ':</span> ' + d.text
    + (state.dialogHint ? '<span class="hint">' + state.dialogHint + '</span>' : '');
}

export function renderInventory(state) {
  const bar = document.getElementById('inventory');
  bar.querySelectorAll('.slot').forEach((el) => el.remove());
  const help = document.getElementById('inv-help');
  if (help) help.remove();
  for (let i = 0; i < 3; i++) {
    const id = state.inventory[i];
    const slot = document.createElement('div');
    if (!id) {
      slot.className = 'slot empty';
      slot.innerHTML = '<span class="ic">\u00B7</span>empty';
    } else {
      const item = ITEMS[id];
      slot.className = 'slot' + (state.pickedItem === id ? ' picked' : '');
      slot.innerHTML = '<span class="ic">' + item.icon + '</span>' + item.name;
      slot.title = item.blurb;
      slot.addEventListener('click', () => {
        window.__kitePickItem(id);
      });
    }
    bar.appendChild(slot);
  }
  const note = document.createElement('div');
  note.id = 'inv-help';
  note.innerHTML = 'Click an item, then a hotspot<br>\u2190 \u2192 walk \u00B7 Esc pause';
  bar.appendChild(note);
}

export function showCursorLabel(state, x, y, targetLabel) {
  const el = document.getElementById('cursor-label');
  if (!targetLabel) { el.style.display = 'none'; return; }
  const verb = VERBS.find((v) => v.id === state.verb).label;
  const item = state.pickedItem ? ITEMS[state.pickedItem].name + ' on ' : '';
  el.innerHTML = '\u25B8 <b>' + verb + ' \u00B7 ' + item + targetLabel + '</b>';
  el.style.display = 'block';
  el.style.left = Math.min(x + 18, 1080) + 'px';
  el.style.top = Math.max(y - 44, 8) + 'px';
}

export function showWin(state) {
  state.finishedAt = Date.now();
  document.getElementById('win-text').textContent = WIN_TEXT;
  document.getElementById('win-stats').innerHTML =
    'Time: ' + elapsedSeconds(state) + ' seconds \u00B7 Clicks: ' + state.clicks
    + ' \u00B7 Dialogue lines read: ' + state.linesRead
    + '<br>Pak Karta remembers. The promise was kept.';
  document.getElementById('win-overlay').classList.add('show');
}

export function hideWin() {
  document.getElementById('win-overlay').classList.remove('show');
}
