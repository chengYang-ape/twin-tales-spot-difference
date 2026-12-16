// Tiny WebAudio chimes, synthesized live so the game ships no sound files.
let context = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, start, length, type = 'sine', gain = 0.12) {
  if (muted) return;
  context ??= new (window.AudioContext || window.webkitAudioContext)();
  const osc = context.createOscillator();
  const amp = context.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, context.currentTime + start);
  amp.gain.exponentialRampToValueAtTime(0.001, context.currentTime + start + length);
  osc.connect(amp).connect(context.destination);
  osc.start(context.currentTime + start);
  osc.stop(context.currentTime + start + length);
}

export function playFoundChime(combo) {
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.16);
  tone(base * 1.5, 0.09, 0.22);
}
export function playWrongBuzz() { tone(150, 0, 0.22, 'square', 0.05); }
export function playHintPing() { tone(1180, 0, 0.3, 'sine', 0.08); }
export function playWinFanfare() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.34)); }
export function playLoseTone() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.1)); }
