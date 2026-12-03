// The screenshot scenes behind ?shot=start|play|twist|end. Each one plays the
// real rules forward from a fresh world for a fixed stretch, steered by a
// simple autopilot (find a word the lit tiles can spell, spell it, wait a
// beat), so every frame is what a short game really looks like and the same
// seed always gives the same frame.
import { STEP } from './config.js';
import { WORDS } from './words.js';
import { EVENT_OVER, findWordOnBoard } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** The dictionary as an array, longest words first, for the autopilot. */
const BY_LENGTH_DESC = [...WORDS].sort((a, b) => b.length - a.length);
const BY_LENGTH_ASC = [...WORDS].sort((a, b) => a.length - b.length);

const START_SECONDS = 5;
const PLAY_SECONDS = 48;
const TWIST_TARGET_LIGHT = 20;
const END_LIMIT_SECONDS = 600;

/** The best word the lit tiles can spell right now, or null. */
function bestWord(world, list) {
  const state = world.state;
  const lit = world.litFlags();
  for (const word of list) {
    const picks = findWordOnBoard(word, state.tiles, lit);
    if (picks !== null) return { word, picks };
  }
  return null;
}

/**
 * Play forward for `seconds`, spelling a word every `interval` seconds with the
 * given word list, and stop early if the game ends or `stopWhen` says so.
 */
function playFor(world, seconds, interval, list, stopWhen) {
  const steps = Math.round(seconds / STEP);
  let nextWordAt = 1.5;
  for (let index = 0; index < steps; index += 1) {
    const t = index * STEP;
    if (t >= nextWordAt) {
      const found = bestWord(world, list);
      if (found !== null) world.submit(found.picks);
      nextWordAt = t + interval;
    }
    if (world.step(STEP) & EVENT_OVER) break;
    if (stopWhen && stopWhen(world.state)) break;
  }
}

/**
 * Set `world` to the named scene (start, play, twist or end; any other name is
 * start) and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'twist' && name !== 'end') {
    for (let index = 0; index < START_SECONDS / STEP; index += 1) world.step(STEP);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    // A confident player: long words, quick rhythm, night 2 or 3 by the frame.
    playFor(world, PLAY_SECONDS, 2.1, BY_LENGTH_DESC, null);
    return { screen: world.state.over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
  }
  if (name === 'twist') {
    // A good start, then a stall: short words, long pauses, the light draining
    // to a sliver while the lantern sits in a corner of the board.
    playFor(world, 40, 2.1, BY_LENGTH_DESC, null);
    playFor(world, 240, 6.5, BY_LENGTH_ASC, (s) => s.light <= TWIST_TARGET_LIGHT);
    return { screen: world.state.over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
  }
  // A hurried player: short words, slow rhythm, the candle burns out.
  playFor(world, END_LIMIT_SECONDS, 6.5, BY_LENGTH_ASC, null);
  return { screen: SCREEN_OVER, best: world.state.score };
}
