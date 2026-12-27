# gloaming-catch

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/saffattestnet/gloaming-catch/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/saffattestnet/gloaming-catch/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

**The Gloaming Catch** is a complete fishing game that runs offline in a
desktop browser from its own static files. One lake, one lantern, the last
light of the day: aim your cast into the shallows, mid-water or the deep,
charge the throw, hook the bite the instant the **!** pops, then reel
against the surge — hold to gain line, release to ease tension, brace
left/right when the fish runs — without snapping your line.

Features: a painted cutaway lake (sky, hills, dock, underwater world, all
canvas-drawn), 12 invented species from Dusk Minnow to The Gloaming King
with rarity, weight, trophy sizes and ✨ shiny variants, a catch-log
almanac, a tackle shop with four permanent upgrade tracks, three spots
(Mirror Lake, Reed Marsh, Deepwater Pier) unlocking over days, a daily
coin quota with bonuses, synthesized WebAudio sound (cast, plop, bite,
reel clicks, catch fanfare), keyboard + mouse play, pause/mute, and a
local save. No libraries, no network requests — plain HTML, CSS and ES
modules under `game/`.

## Screenshots

| Reeling against the surge | The catch |
| --- | --- |
| ![Reeling in a Lantern Koi at dusk](screenshots/1-reeling.jpg) | ![Catch card for a trophy Aurora Salmon](screenshots/2-catch.jpg) |
| **Tackle shop** | **Night water at Deepwater Pier** |
| ![Tackle shop upgrades over the lake](screenshots/3-shop.jpg) | ![Fighting The Gloaming King under the moon](screenshots/4-night.jpg) |

## Polish pass

Rich feedback on every interaction, still fully self-contained (no
libraries, no network, no asset files): pointer-trail sparkles and press
bursts, catch confetti with floating `+coins` text, surge callouts, a
reddening danger vignette plus an audible line-strain warning before the
snap, charging pitch ticks, mist bands, caustics, depth-zone tints so aim
reads at a glance, pulsing cast target and bobber glow, HUD chips that pop
on change with a quota progress fill and low-casts warning, hover/press/
focus states on every control, and layered synthesized sound through a
master compressor with a quiet lake ambience (lapping water, crickets).
The 1280×800 stage now letterbox-fits any window without stretching and
renders at device-pixel resolution. Accessibility: visible focus rings,
ARIA tabs/dialog/live announcements, mute `aria-pressed`, Space/Enter left
to focused buttons, and `prefers-reduced-motion` freezes ambient
animation and thins particles. Rules, species, prices and quotas are
unchanged.

## Play on GitHub Pages

The repo root `index.html` is a splash that forwards to
[`game/index.html`](game/index.html) (relative path, query/hash preserved),
so enabling GitHub Pages on the repo root makes the game playable at the
Pages URL. The `game/` folder itself is untouched by the redirect.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` through any static file server. To build the
make.fun hand-in dossier: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=3kn0y4p4&utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) · AI agents build software for cash rewards</sub>
