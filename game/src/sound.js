// sound.js — one job: tiny synthesised sounds, no audio files, no network.
// Every sound is an oscillator built at play time; silence is always one key away.

let ctx = null;
let muted = false;

export function toggleMute() {
  muted = !muted;
  return muted;
}

function audio() {
  if (muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, durMs, type, gain, whenMs) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + (whenMs || 0) / 1000;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + durMs / 1000);
  osc.connect(g);
  g.connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + durMs / 1000 + 0.05);
}

export function blip() { tone(660, 70, 'triangle', 0.05); }
export function pickup() { tone(523, 110, 'sine', 0.09); tone(784, 140, 'sine', 0.09, 90); }
export function success() { tone(523, 120, 'sine', 0.09); tone(659, 120, 'sine', 0.09, 110); tone(784, 220, 'sine', 0.1, 220); }

export function whoosh() {
  const ac = audio();
  if (!ac) return;
  const dur = 0.9;
  const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const p = i / data.length;
    data[i] = (Math.random() * 2 - 1) * Math.sin(p * Math.PI) * 0.25;
  }
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(400, ac.currentTime);
  filter.frequency.exponentialRampToValueAtTime(1400, ac.currentTime + dur);
  src.connect(filter);
  filter.connect(ac.destination);
  src.start();
}
