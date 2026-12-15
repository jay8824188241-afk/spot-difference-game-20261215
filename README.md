# spot-difference-game-20261215

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jay8824188241-afk/spot-difference-game-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jay8824188241-afk/spot-difference-game-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

## Twin Lanterns — Spot the Difference

Two pictures, a handful of quiet changes. Twin Lanterns is a three-scene
spot-the-difference hunt painted entirely in code on canvas: **Lantern Harbor
at Dusk** (7 differences), **The Corner Bakery** (8) and **Starlight
Observatory Garden** (10). Each scene shows two near-identical pictures side
by side; click a difference on either side to ring it on both, with a burst
of sparkles, a chime that climbs with your streak, and a big counter of how
many are still hiding.

- **Timer pressure:** 120s, then 110s, then 100s, with a draining time bar
  that turns red and ticks in the last ten seconds. Leftover seconds become
  score at the end of each scene.
- **Streaks and slips:** finds within 12 seconds of each other build a streak
  worth +20 a step; a wrong click costs 25 points and 3 seconds and leaves a
  red cross where you guessed.
- **Hints that behave:** three per scene, −50 points, a pulsing gold ring on
  both pictures for a moment — never a free answer left on screen.
- **Stars and settlement:** each scene awards 1–3 stars for few slips, and
  the final card totals all 25 differences, your score and your stars.
  Running out of time reveals the hidden spots in coral so you learn the
  scene before retrying.
- **Keyboard and mouse:** click either picture, or move the dashed ring with
  the arrow keys / WASD, switch pictures with Tab, mark with Enter, hint
  with H, pause with P, restart with R, mute with M. Sounds are synthesized
  with WebAudio — no files, no network, no build step.

The source is split by job: `game/src/game.js` (state, input, timer,
scoring), `game/src/levels.js` (the three hunts and their difference spots),
one `scene-*.js` per picture, `game/src/paint.js` (shared canvas
primitives) and `game/src/audio.js` (the chimes). `main.ts` hands the game
in: it copies `game/` and `screenshots/` to `/output` (or
`$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json`.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 in a desktop browser
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=d1n6bjq8&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
