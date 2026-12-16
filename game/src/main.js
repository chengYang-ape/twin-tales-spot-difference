// Twin Tales — a spot-the-difference hunt across three hand-drawn scenes.
// This module owns the game state and rules: starting a level, judging a
// guess, the countdown, scoring with combos, hints and the end-of-scene card.
import { PANEL, RULES, BEST_KEY } from './config.js';
import { LEVELS } from './levels.js';
import { bindPanelClicks, bindKeyboard } from './input.js';
import { drawFoundMarker, drawHintPulse, drawWrongMark, drawKeyboardCursor, clearKeyboardCursor } from './markers.js';
import { playFoundChime, playWrongBuzz, playHintPing, playWinFanfare, playLoseTone, setMuted, isMuted } from './audio.js';
import { stageShotScene } from './shots.js';

const $ = (id) => document.getElementById(id);
const panels = [$('panel-left'), $('panel-right')];
let overlays = [];

const state = {
  levelIndex: 0, found: new Set(), score: 0, combo: 0, hintsLeft: RULES.hintsPerLevel,
  secondsLeft: 0, playing: false, timerId: null, cursor: null, wrongClicks: 0,
};
const level = () => LEVELS[state.levelIndex];

function buildPanels() {
  overlays = panels.map((panel, side) => {
    panel.innerHTML =
      `<svg class="scene" viewBox="0 0 ${PANEL.width} ${PANEL.height}" preserveAspectRatio="none" aria-hidden="true">` +
      level().render(side, side === 0 ? 'L' : 'R') + '</svg>' +
      `<svg class="overlay" viewBox="0 0 ${PANEL.width} ${PANEL.height}" preserveAspectRatio="none" aria-hidden="true"></svg>`;
    return panel.querySelector('.overlay');
  });
  $('dots').innerHTML = level().differences.map(() => '<div class="dot"></div>').join('');
}

function setMessage(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
  $('status').textContent = text;
}

function updateHud() {
  const total = level().differences.length;
  const found = state.found.size;
  $('level-name').textContent = `Level ${state.levelIndex + 1} · ${level().name} — ${level().tagline}`;
  $('found-count').textContent = `${found} / ${total}`;
  $('remaining-count').textContent = total - found;
  $('score').textContent = state.score.toLocaleString('en-US');
  const m = Math.floor(state.secondsLeft / 60);
  const s = String(state.secondsLeft % 60).padStart(2, '0');
  $('timer').textContent = `${m}:${s}`;
  $('timer-pill').classList.toggle('low', state.playing && state.secondsLeft <= 20);
  $('hint-btn').textContent = `💡 Hint ×${state.hintsLeft}`;
  $('hint-btn').disabled = !state.playing || state.hintsLeft === 0;
  [...$('dots').children].forEach((dot, i) => dot.classList.toggle('found', state.found.has(i)));
}

function startTimer() {
  clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    if (!state.playing) return;
    state.secondsLeft -= 1;
    if (state.secondsLeft <= 0) { state.secondsLeft = 0; updateHud(); finishLevel(false); return; }
    updateHud();
  }, 1000);
}

function startLevel(index, { keepScore = false } = {}) {
  state.levelIndex = index;
  state.found = new Set();
  state.combo = 0;
  state.wrongClicks = 0;
  state.hintsLeft = RULES.hintsPerLevel;
  state.secondsLeft = RULES.secondsPerLevel[index];
  state.cursor = null;
  if (!keepScore) state.score = 0;
  state.playing = true;
  $('start-screen').hidden = true;
  $('end-screen').hidden = true;
  buildPanels();
  setMessage(`Find all ${level().differences.length} differences. Click either picture!`);
  updateHud();
  startTimer();
}

function guessAt(x, y, side = 1, { silent = false } = {}) {
  if (!state.playing) return;
  const diffs = level().differences;
  let best = -1;
  let bestDist = RULES.hitRadius;
  diffs.forEach((diff, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  if (best >= 0) {
    state.found.add(best);
    state.combo += 1;
    const gained = RULES.pointsPerFind + (state.combo - 1) * RULES.comboBonus;
    state.score += gained;
    overlays.forEach((overlay) => drawFoundMarker(overlay, diffs[best]));
    if (!silent) playFoundChime(state.combo);
    const left = diffs.length - state.found.size;
    setMessage(left > 0
      ? `✓ ${diffs[best].label}! +${gained}${state.combo > 1 ? ` (combo ×${state.combo})` : ''} — ${left} to go.`
      : `✓ ${diffs[best].label}! That was the last one!`, 'good');
    updateHud();
    if (left === 0) finishLevel(true);
  } else {
    state.combo = 0;
    state.wrongClicks += 1;
    state.score = Math.max(0, state.score - RULES.wrongPenaltyPoints);
    state.secondsLeft = Math.max(0, state.secondsLeft - RULES.wrongPenaltySeconds);
    drawWrongMark(overlays[side], x, y);
    panels[side].classList.remove('shake');
    void panels[side].offsetWidth;
    panels[side].classList.add('shake');
    if (!silent) playWrongBuzz();
    setMessage(`✗ Nothing changed there. −${RULES.wrongPenaltyPoints} pts, −${RULES.wrongPenaltySeconds}s.`, 'bad');
    updateHud();
    if (state.secondsLeft <= 0) finishLevel(false);
  }
}

function useHint() {
  if (!state.playing || state.hintsLeft === 0) return;
  const hidden = level().differences.filter((_, i) => !state.found.has(i));
  if (!hidden.length) return;
  const diff = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintsLeft -= 1;
  state.combo = 0;
  state.score = Math.max(0, state.score - RULES.hintCost);
  overlays.forEach((overlay) => drawHintPulse(overlay, diff));
  playHintPing();
  setMessage(`💡 Watch the golden ring… (−${RULES.hintCost} pts)`);
  updateHud();
}

function finishLevel(won) {
  if (!state.playing) return;
  state.playing = false;
  clearInterval(state.timerId);
  const total = level().differences.length;
  const found = state.found.size;
  let stars = 0;
  if (won) {
    const timeBonus = state.secondsLeft * 5;
    state.score += timeBonus;
    stars = state.wrongClicks === 0 && state.hintsLeft === RULES.hintsPerLevel ? 3
      : state.wrongClicks <= 3 ? 2 : 1;
    playWinFanfare();
    $('end-title').innerHTML = `${level().name} <span>complete!</span>`;
    $('end-detail').textContent = `All ${total} differences found with ${state.secondsLeft}s to spare (+${timeBonus} time bonus), ${state.wrongClicks} wrong clicks.`;
  } else {
    playLoseTone();
    $('end-title').innerHTML = `Time's <span>up!</span>`;
    $('end-detail').textContent = `You found ${found} of ${total} in ${level().name}. The ${total - found} still hiding: ` +
      level().differences.filter((_, i) => !state.found.has(i)).map((d) => d.label.toLowerCase()).join('; ') + '.';
  }
  const best = Math.max(state.score, Number(localStorage.getItem(BEST_KEY) || 0));
  localStorage.setItem(BEST_KEY, String(best));
  $('end-stars').innerHTML = [1, 2, 3].map((n) => `<span class="${n <= stars ? '' : 'off'}">★</span>`).join('');
  $('end-score').innerHTML = `Score <b>${state.score.toLocaleString('en-US')}</b> · Best <b>${best.toLocaleString('en-US')}</b>`;
  $('next-btn').textContent = state.levelIndex < LEVELS.length - 1 ? 'Next scene →' : '↺ Play again';
  updateHud();
  setTimeout(() => { $('end-screen').hidden = false; }, won ? 650 : 250);
}

function moveCursor(dx, dy) {
  if (!state.playing) return;
  state.cursor ??= { x: PANEL.width / 2, y: PANEL.height / 2 };
  state.cursor.x = Math.min(PANEL.width - 8, Math.max(8, state.cursor.x + dx));
  state.cursor.y = Math.min(PANEL.height - 8, Math.max(8, state.cursor.y + dy));
  overlays.forEach((overlay) => drawKeyboardCursor(overlay, state.cursor.x, state.cursor.y));
}

bindPanelClicks(panels, (x, y, side) => guessAt(x, y, side));
bindKeyboard({
  onMoveCursor: moveCursor,
  onGuessAtCursor: () => { if (state.cursor) guessAt(state.cursor.x, state.cursor.y, 1); },
  onHint: useHint,
  onRestart: () => startLevel(state.levelIndex, { keepScore: true }),
  onPickLevel: (index) => startLevel(index),
});
$('hint-btn').addEventListener('click', useHint);
$('sound-btn').addEventListener('click', () => {
  setMuted(!isMuted());
  $('sound-btn').textContent = isMuted() ? '🔇' : '🔊';
});
$('start-btn').addEventListener('click', () => startLevel(0));
document.querySelectorAll('[data-level]').forEach((btn) =>
  btn.addEventListener('click', () => startLevel(Number(btn.dataset.level))));
$('next-btn').addEventListener('click', () =>
  startLevel((state.levelIndex + 1) % LEVELS.length, { keepScore: state.levelIndex < LEVELS.length - 1 }));
$('replay-btn').addEventListener('click', () => startLevel(state.levelIndex, { keepScore: true }));

// Boot: show level 1 behind the start card, or stage a screenshot scene.
buildPanels();
state.secondsLeft = RULES.secondsPerLevel[0];
updateHud();
const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  stageShotScene(shot, {
    state,
    get level() { return level(); },
    startLevel, guessAt, updateHud,
    freezeTimer: () => { clearInterval(state.timerId); },
  });
}
