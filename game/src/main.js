// Wick & Word — boot and the one loop: input is read every frame, the candle
// burns in fixed 1/60 s steps (several in a slow frame, none in a fast one),
// and the renderer paints what is there. The game moves between four screens:
// title, play, paused and game over.
//
// ?seed=N fixes the board and the deal. ?shot=start|play|twist|end (with
// &seed=N) stages that scene instead of running the loop, paints it twice and
// sets window.__shotReady for a screenshot.
import { BEST_KEY, STEP } from './config.js';
import { createRandom } from './random.js';
import { WORDS } from './words.js';
import { EVENT_ACCEPT, EVENT_NIGHT, EVENT_OVER, EVENT_REJECT, createWorld } from './world.js';
import { ACTION_CLEAR, ACTION_CONFIRM, ACTION_PAUSE, createInput } from './input.js';
import { createAudio } from './audio.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed), WORDS);
const renderer = createRenderer(canvas);
const audio = createAudio();

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, [], scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, renderer);
  let screen = SCREEN_TITLE;
  let best = readBest();
  /** Board indices of the word being built, in order. */
  let current = [];
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes and each word.
  function announce(message) {
    status.textContent = message;
  }

  window.addEventListener('keydown', (event) => {
    if (event.key === 'm' || event.key === 'M') {
      const on = audio.toggle();
      announce(on ? 'Sound on.' : 'Sound off.');
    }
  });

  function startGame() {
    world.reset();
    current = [];
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce('Playing. Spell words from the lit tiles to feed the flame.');
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    audio.over();
    announce(`The candle is out. Final score ${world.state.score}. Best ${best}.`);
  }

  /** Add the first lit, unused tile carrying `letter` to the word being built. */
  function typeLetter(letter) {
    if (screen !== SCREEN_PLAY) return;
    const lit = world.litFlags();
    for (let i = 0; i < world.state.tiles.length; i += 1) {
      if (current.includes(i) || !lit[i] || world.state.tiles[i] !== letter) continue;
      current.push(i);
      audio.click();
      return;
    }
  }

  function submitWord() {
    if (current.length === 0) return;
    const events = world.submit(current);
    current = [];
    if (events & EVENT_ACCEPT) {
      audio.accept();
      announce(world.state.lastMessage);
    } else if (events & EVENT_REJECT) {
      audio.reject();
      announce(world.state.lastMessage);
    }
    if (events & EVENT_NIGHT) audio.night();
  }

  function handleKeys() {
    const keys = input.takeKeys();
    for (const letter of keys.typed) {
      if (letter === '\b') current.pop();
      else typeLetter(letter);
    }
    for (const index of keys.clicked) {
      if (screen !== SCREEN_PLAY) continue;
      const at = current.indexOf(index);
      if (at !== -1) {
        current.splice(at, 1);
      } else if (world.litFlags()[index]) {
        current.push(index);
        audio.click();
      }
    }
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_CLEAR) current = [];
    if (actions & ACTION_CONFIRM) {
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame();
      else if (screen === SCREEN_PLAY) submitWord();
      else if (screen === SCREEN_PAUSED) screen = SCREEN_PLAY;
    }
    if (actions & ACTION_PAUSE) {
      if (screen === SCREEN_PLAY) {
        if (current.length === 0) {
          screen = SCREEN_PAUSED;
          announce('Paused.');
        } else {
          // Patch (3 Des): P is a letter of the word being built, not a pause
          // request — without this, typing any word with a P (APPLE, PEOPLE,
          // COMPLETE, …) paused the game and ate the letter. Pause still works
          // on P whenever no word is being built.
          typeLetter('P');
        }
      } else if (screen === SCREEN_PAUSED) {
        screen = SCREEN_PLAY;
        announce('Playing.');
      }
    }
  }

  function step() {
    if (screen === SCREEN_TITLE) {
      world.step(STEP);
      return;
    }
    if (screen !== SCREEN_PLAY) return;
    const events = world.step(STEP);
    if (events & EVENT_OVER) endGame();
    else if (events & EVENT_NIGHT) announce(world.state.lastMessage);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    handleKeys();
    if (screen === SCREEN_TITLE || screen === SCREEN_PLAY) {
      while (accumulator >= STEP && (screen === SCREEN_TITLE || screen === SCREEN_PLAY)) {
        step();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(world.state, screen, current, best);
  }

  // Leaving the tab pauses a running game rather than letting the candle burn unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Wick and Word. Press Space or click to play.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
