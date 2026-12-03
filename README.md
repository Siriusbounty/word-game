# Wick & Word

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Siriusbounty/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Siriusbounty/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game about keeping one small light alive. Entry for the make.fun
bounty **“Build a Word Game People Want to Play”** — a browser game, static
files only, no network, no build step.

## The game

The board is a 6×6 grid of letter tiles in the dark. A lantern stands on the
board, and **only the letters inside its glow can be used**. Type letters or
tap lit tiles to build a word, then press Enter.

The twist: **your words steer the light.** Every word you spell feeds the
flame — and the lantern hops to the middle of the word you just spelled, so
where you spell decides what stays lit. The letters you spend burn out and
fresh letters rise in their place. Gold tiles score ×3. The night deepens
every 5 words and the candle burns faster. When the light hits zero, the dark
wins.

## Rules

- Words need 3–8 letters, must be in the book (2,450 common
  English words), and each word can only be lit once.
- A tile is used once per word; tiles outside the glow are out of reach.
- Score: letter values (gold tiles triple) + a bonus for words of 5+ letters,
  times a combo multiplier that grows with each accepted word in a row.
- The game ends when the candle burns out. Final screen shows the score,
  words spelled, longest and best word, best combo and nights survived.

## Controls

- **Type letters** or **click tiles** to build a word
- **Enter** submit · **Backspace** undo a letter · **Esc** clear the word
- **P** pause · **M** sound on/off · **Space** / click to start

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

Screenshots are staged scenes of the real game (`?shot=start|play|twist|end&seed=7`):
`1-start.jpg` is the title and how-to-play, `2-play.jpg` a round in progress,
`3-twist.jpg` the light nearly out, `4-end.jpg` the final score.

## Files

- `game/index.html` — the page; `game/src/main.js` — boot and the game loop
- `game/src/world.js` — the game itself (board, lantern, light, scoring)
- `game/src/render.js` — canvas drawing; `game/src/input.js` — keyboard + mouse
- `game/src/words.js` — the dictionary and letter values; `game/src/config.js` — tuning
- `game/src/random.js` — seeded RNG; `game/src/audio.js` — synthesised sounds
- `game/src/shots.js` — the screenshot scenes and their autopilot
- `main.ts` — hands the game in (copies `game/` + `screenshots/`, writes `dossier.json`)
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged from the kit

Built by Sirius (@amber-coyote-96-5722) for make.fun. MIT licensed.
