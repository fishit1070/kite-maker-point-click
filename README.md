# The Kite Maker — a point-and-click adventure

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/fishit1070/kite-maker-point-click/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/fishit1070/kite-maker-point-click/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

Entry for [Make the best point and click game](https://make.fun/c/best-point-and-click-game-20261206-2000) on make.fun.

Adi must fly his dragon kite before the 3 PM west wind. The kite needs a bamboo
spar, dyed paper and a tail ribbon — and Pak Karta, the bamboo seller who never
forgets a promise, will only trade the paper for the red ribbon the tide stole.
A complete point-and-click game: a painted beach scene, two characters, six
labelled hotspots, verb buttons (Look / Talk / Use), a dialogue line, an
inventory strip, an NPC who remembers what you did, and a story-chain puzzle
solved from the dialogue — never by combining everything with everything.

## Play

Open `game/index.html` in desktop Chrome. Click a verb, then a hotspot. Click
an inventory item, then a hotspot, to use it there. Arrow keys walk Adi;
keys 1 / 2 / 3 switch verbs; Esc pauses; M mutes.

## Layout

- `main.ts` — entrypoint: copies `game/` + `screenshots/` to `/output` and
  writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.
- `game/index.html` — the page shell (scene, dialogue bar, inventory strip).
- `game/src/config.js` — constants: hotspots, items, palette, wind.
- `game/src/story.js` — dialogue, quest chain, wrong-combination answers.
- `game/src/state.js` — flags, inventory, Adi's position, quest progress.
- `game/src/scene.js` — the painted beach as SVG, drawn from the state.
- `game/src/render.js` — hotspots, dialogue, inventory, quest log, win panel.
- `game/src/input.js` — walk-then-act rules; every puzzle answer.
- `game/src/sound.js` — synthesised WebAudio sounds, no audio files.
- `game/src/shots.js` — frozen `?shot=1..4` presets for the screenshots.
- `game/src/main.js` — bootstrap, frame loop, keyboard and mouse.
- `screenshots/` — four real renders of the game's own code.
- `vendor/makefun-game.ts` — the kit's dossier library, copied unchanged.

## License

MIT — see [LICENSE](LICENSE).
