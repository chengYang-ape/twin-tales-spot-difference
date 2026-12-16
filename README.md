# Twin Tales — Spot the Difference

A hand-drawn spot-the-difference game for the make.fun bounty
"Make the best spot the difference game". Two near-identical SVG scenes sit
side by side; each hides **7 differences** — a vanished cloud, a pink taxi,
a rooftop cat that wandered off. Find them all before the clock runs out.

## How to play

- **Click** a difference in either picture. Found spots get a green ring and
  tick on both panels; the counter shows how many remain.
- **Wrong clicks** cost 50 points and 5 seconds, and break your combo.
- **Combos**: consecutive finds earn growing bonus points.
- **Hints**: 3 per scene, 100 points each — a golden ring pulses on a
  still-hidden difference.
- **Keyboard**: arrow keys move a shared cursor on both panels, Enter
  guesses, `H` hints, `1`–`3` pick a scene, `R` restarts.
- Finish a scene for a time bonus and a 1–3 star rating; scores carry
  across scenes and the best score is kept in the browser.

## Scenes

1. **Seaside Sunset** — sun, sailboat, lighthouse, crab and friends (150s).
2. **Forest Cabin** — roof, window light, chimney smoke, a fox, an owl (135s).
3. **City Night** — moon, billboard, traffic light, taxi, street lamp (120s).

Every scene is original SVG artwork drawn in code — no images, no fonts,
no network requests. The game runs offline from `game/index.html`.

## Layout

- `game/index.html` — page shell and styles.
- `game/src/main.js` — game state and rules (levels, guesses, timer, score).
- `game/src/scene-seaside.js`, `scene-forest.js`, `scene-city.js` — one
  hand-drawn scene each, with its difference list.
- `game/src/levels.js` — the scene roster, easiest first.
- `game/src/input.js` — pointer guesses and the keyboard cursor.
- `game/src/markers.js` — found rings, hint pulses, wrong-click crosses.
- `game/src/audio.js` — synthesized WebAudio chimes (no sound files).
- `game/src/config.js` — scoring and timing constants.
- `game/src/shots.js` — `?shot=cover|forest|city|complete` screenshot scenes.
- `screenshots/` — 4 screenshots of the game (first by name is the cover).
- `main.ts` + `vendor/makefun-game.ts` — the make.fun hand-in: copies
  `game/` and `screenshots/` to `/output` and writes `dossier.json`.

## Run it

```sh
node serve.ts            # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier locally
```

MIT licensed — see `LICENSE`.
