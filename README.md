# Twin Tides

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/novantasette797-ux/twin-tides/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/novantasette797-ux/twin-tides/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

An offline spot-the-difference game in three illustrated dives. Find five changes in Captain’s Cove, six at Sunset Salvage and seven in Midnight Bloom. Finish all three to unlock a shuffled run.

![Two views of Captain’s Cove with two finds marked](screenshots/1.jpg)

Click a changed detail in either picture. Both sides get a check mark. Press **H** for a temporary search area, **P** to pause or **M** to toggle sound.

Each find earns 100 points. Each dive starts with 90 seconds and two hints. Save a hint for 25 points and earn one point per second left. A miss costs three seconds. When the clock runs out, Zen mode lets you finish at your own pace.

## Run it

Open `game/index.html` directly in desktop Chrome. All artwork and sound are generated locally. No build or dependencies are required.

To reproduce the make.fun dossier with Node 22.18 or newer, run

```sh
MAKEFUN_OUTPUT_DIR=.work/output node main.ts
```

## Design

`game/reef.js` draws the environment with SVG paths. `game/dives.js` pairs each change with a hit region in the same coordinate system. `game/play.js` handles timing, input, audio and scoring. The root packager uses the unchanged make.fun library in `vendor/`.

Released under the [MIT License](LICENSE).

---

<sub>Built for [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
