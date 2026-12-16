// Screenshot staging behind ?shot=cover|forest|city|complete. Each scene
// starts a real level and plays real guesses through the game's own rules,
// so the frame shows a genuine mid-hunt moment: some differences ringed,
// several still hidden, and the remaining counter part-way down.
export function stageShotScene(name, game) {
  const scenes = {
    cover: { level: 0, finds: [0, 1, 4], secondsLeft: 107, score: 640 },
    forest: { level: 1, finds: [1, 4], secondsLeft: 92, score: 1180 },
    city: { level: 2, finds: [0, 1, 3, 5], secondsLeft: 74, score: 1930 },
    complete: { level: 0, finds: [0, 1, 2, 3, 4, 5, 6], secondsLeft: 58, score: 1240 },
  };
  const scene = scenes[name] ?? scenes.cover;
  game.startLevel(scene.level, { keepScore: true });
  game.state.score = scene.score;
  game.state.secondsLeft = scene.secondsLeft;
  for (const index of scene.finds) {
    const diff = game.level.differences[index];
    game.guessAt(diff.x, diff.y, 1, { silent: true });
  }
  game.state.secondsLeft = scene.secondsLeft;
  game.updateHud();
  game.freezeTimer();
}
