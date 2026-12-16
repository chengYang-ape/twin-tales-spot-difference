// Pointer and keyboard input. A click on either panel becomes a guess in
// panel coordinates (600x450); arrow keys move a shared cursor on both
// panels and Enter guesses there, so the game plays with mouse or keyboard.
import { PANEL } from './config.js';

export function bindPanelClicks(panels, onGuess) {
  panels.forEach((panel, side) => {
    panel.addEventListener('pointerdown', (event) => {
      const rect = panel.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * PANEL.width;
      const y = ((event.clientY - rect.top) / rect.height) * PANEL.height;
      onGuess(x, y, side);
    });
  });
}

export function bindKeyboard({ onGuessAtCursor, onMoveCursor, onHint, onRestart, onPickLevel }) {
  const step = 22;
  window.addEventListener('keydown', (event) => {
    const moves = {
      ArrowLeft: [-step, 0], ArrowRight: [step, 0],
      ArrowUp: [0, -step], ArrowDown: [0, step],
    };
    if (moves[event.key]) {
      event.preventDefault();
      onMoveCursor(...moves[event.key]);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onGuessAtCursor();
    } else if (event.key === 'h' || event.key === 'H') onHint();
    else if (event.key === 'r' || event.key === 'R') onRestart();
    else if (['1', '2', '3'].includes(event.key)) onPickLevel(Number(event.key) - 1);
  });
}
