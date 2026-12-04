// Wick & Word — the game itself, with no DOM in it, so the same code runs in the
// browser and in a headless playtest.
//
// The board is a 6x6 grid of letter tiles in the dark. A lantern stands on the
// board; only the tiles inside its glow can be used. The candle burns down
// every second. Spelling a word feeds the flame and the lantern hops to the
// middle of the word you just spelled, so your words steer the light. The
// letters you spend burn out and fresh letters rise in their place. Three
// tiles are gilded: they score triple. The night deepens every five words and
// the candle burns faster. When the light reaches zero, the dark wins.

import {
  BOARD, COMBO, GILDED_COUNT, LENGTH_BONUS, LETTER_BAG, LIGHT, NIGHT, WORD,
} from './config.js';
import { isWord, letterValue, suggestWord, wordLetterValue } from './words.js';

export const EVENT_ACCEPT = 1;
export const EVENT_REJECT = 2;
export const EVENT_OVER = 4;
export const EVENT_NIGHT = 8;

export const REJECT_TOO_SHORT = 'too-short';
export const REJECT_NOT_WORD = 'not-word';
export const REJECT_USED = 'used-word';
export const REJECT_DARK = 'dark-tile';
export const REJECT_TILE_USED = 'tile-used';

/** Distance in tiles between two board points. */
function distance(ax, ay, bx, by) {
  return Math.hypot(ax - bx, ay - by);
}

/** The glow radius, in tile units, at a given light level. */
export function glowRadius(light) {
  const t = Math.max(0, Math.min(1, light / LIGHT.max));
  return LIGHT.radiusAtEmpty + (LIGHT.radiusAtFull - LIGHT.radiusAtEmpty) * t;
}

/** The candle's burn rate on a given night. */
export function burnRate(night) {
  return LIGHT.drainPerSecond + LIGHT.drainPerNight * (night - 1);
}

/** Score for a word: letter values (gilded tiles triple) + length bonus, times combo. */
export function scoreWord(word, gildedFlags, combo) {
  let letters = 0;
  for (let i = 0; i < word.length; i += 1) {
    const value = letterValue(word[i]);
    letters += gildedFlags[i] ? value * 3 : value;
  }
  if (word.length >= LENGTH_BONUS.atLeast) letters += LENGTH_BONUS.points;
  return Math.round(letters * combo);
}

/** The combo multiplier after `streak` accepted words in a row. */
export function comboFor(streak) {
  return Math.min(COMBO.max, 1 + COMBO.step * Math.max(0, streak - 1));
}

/** Can the letters of `word` be picked from the lit tiles of this board, each tile once? */
export function findWordOnBoard(word, tiles, lit) {
  const used = new Set();
  const picks = [];
  for (const letter of word) {
    let found = -1;
    for (let i = 0; i < tiles.length; i += 1) {
      if (used.has(i) || !lit[i] || tiles[i] !== letter) continue;
      found = i;
      break;
    }
    if (found === -1) return null;
    used.add(found);
    picks.push(found);
  }
  return picks;
}

/** Is there any dictionary word at all to be found on the lit tiles? */
export function anyWordOnBoard(tiles, lit, dictionary) {
  for (const word of dictionary) {
    if (findWordOnBoard(word, tiles, lit) !== null) return word;
  }
  return null;
}

export function createWorld(random, dictionary) {
  const total = BOARD.cols * BOARD.rows;
  const state = {
    tiles: [],
    gilded: [],
    lantern: { x: (BOARD.cols - 1) / 2, y: (BOARD.rows - 1) / 2 },
    light: LIGHT.start,
    score: 0,
    words: 0,
    streak: 0,
    bestStreak: 0,
    night: 1,
    usedWords: [],
    usedSet: new Set(),
    longestWord: '',
    bestWord: '',
    bestWordScore: 0,
    lastMessage: '',
    lastWord: '',
    lastPoints: 0,
    /** Board indices of the last accepted word, in order — its fading trail on the board. */
    lastPicks: [],
    /** Game time of the last accepted word, for the trail's fade. */
    lastWordTime: 0,
    over: false,
    time: 0,
  };

  function dealLetter() {
    return random.pick(LETTER_BAG);
  }

  function dealBoard() {
    const tiles = [];
    let vowels = 0;
    for (let i = 0; i < total; i += 1) {
      const letter = dealLetter();
      if ('AEIOU'.includes(letter)) vowels += 1;
      tiles.push(letter);
    }
    // A board starved of vowels spells nothing: swap some consonants for vowels.
    let guard = 0;
    while (vowels < 10 && guard < 200) {
      const i = random.int(total);
      if (!'AEIOU'.includes(tiles[i])) {
        tiles[i] = random.pick('AEIOU');
        vowels += 1;
      }
      guard += 1;
    }
    return tiles;
  }

  function litFlags() {
    const radius = glowRadius(state.light);
    const flags = [];
    for (let r = 0; r < BOARD.rows; r += 1) {
      for (let c = 0; c < BOARD.cols; c += 1) {
        flags.push(distance(c, r, state.lantern.x, state.lantern.y) <= radius);
      }
    }
    return flags;
  }

  function placeGilded() {
    const lit = litFlags();
    const candidates = [];
    for (let i = 0; i < total; i += 1) {
      if (lit[i] && !state.gilded[i]) candidates.push(i);
    }
    const shuffled = random.shuffle(candidates);
    let have = state.gilded.filter(Boolean).length;
    for (const i of shuffled) {
      if (have >= GILDED_COUNT) break;
      state.gilded[i] = true;
      have += 1;
    }
  }

  function reset() {
    state.tiles = dealBoard();
    state.gilded = new Array(total).fill(false);
    state.lantern = { x: (BOARD.cols - 1) / 2, y: (BOARD.rows - 1) / 2 };
    state.light = LIGHT.start;
    state.score = 0;
    state.words = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.night = 1;
    state.usedWords = [];
    state.usedSet = new Set();
    state.longestWord = '';
    state.bestWord = '';
    state.bestWordScore = 0;
    state.lastMessage = 'Spell a word from the lit tiles.';
    state.lastWord = '';
    state.lastPoints = 0;
    state.lastPicks = [];
    state.lastWordTime = 0;
    state.over = false;
    state.time = 0;
    // Re-deal while the opening board holds no word at all in the light.
    let guard = 0;
    while (anyWordOnBoard(state.tiles, litFlags(), dictionary) === null && guard < 100) {
      state.tiles = dealBoard();
      guard += 1;
    }
    placeGilded();
  }

  /**
   * Submit a word spelled from `picks` (board indices, in order). Returns an
   * event bitmask; state.lastMessage explains a rejection in plain words.
   */
  function submit(picks) {
    if (state.over) return 0;
    const word = picks.map((i) => state.tiles[i]).join('');
    const lit = litFlags();
    for (const i of picks) {
      if (!lit[i]) {
        state.streak = 0;
        state.lastMessage = 'That tile is in the dark — the lantern cannot reach it.';
        return EVENT_REJECT;
      }
    }
    if (new Set(picks).size !== picks.length) {
      state.streak = 0;
      state.lastMessage = 'A tile can only be used once in a word.';
      return EVENT_REJECT;
    }
    if (word.length < WORD.minLength) {
      state.streak = 0;
      state.lastMessage = `Too short — words need at least ${WORD.minLength} letters.`;
      return EVENT_REJECT;
    }
    if (!isWord(word)) {
      state.streak = 0;
      // A bare rejection teaches nothing: offer the nearest words in the
      // book, so the player learns a valid word instead of guessing blind.
      const suggestions = suggestWord(word, 2);
      state.lastMessage = suggestions.length > 0
        ? `"${word}" is not in the book. Try ${suggestions.join(' or ')}?`
        : `"${word}" is not in the book. Try another word.`;
      return EVENT_REJECT;
    }
    if (state.usedSet.has(word)) {
      state.streak = 0;
      state.lastMessage = `"${word}" already lit this candle. Find a new word.`;
      return EVENT_REJECT;
    }
    const combo = comboFor(state.streak + 1);
    const gildedFlags = picks.map((i) => state.gilded[i]);
    const points = scoreWord(word, gildedFlags, combo);
    state.score += points;
    state.words += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.usedSet.add(word);
    state.usedWords.push({ word, points });
    state.lastWord = word;
    state.lastPoints = points;
    state.lastPicks = [...picks];
    state.lastWordTime = state.time;
    if (word.length > state.longestWord.length) state.longestWord = word;
    if (points > state.bestWordScore) {
      state.bestWordScore = points;
      state.bestWord = word;
    }
    // The flame feeds, and the lantern hops to the middle of the word.
    state.light = Math.min(LIGHT.max, state.light + LIGHT.feedBase + LIGHT.feedPerLetter * word.length);
    let cx = 0;
    let cy = 0;
    for (const i of picks) {
      cx += i % BOARD.cols;
      cy += Math.floor(i / BOARD.cols);
    }
    state.lantern = { x: cx / picks.length, y: cy / picks.length };
    // The spent letters burn out; fresh letters rise in their place.
    for (const i of picks) {
      state.tiles[i] = dealLetter();
      state.gilded[i] = false;
    }
    placeGilded();
    const night = 1 + Math.floor(state.words / NIGHT.wordsPerNight);
    let events = EVENT_ACCEPT;
    if (night > state.night && night <= NIGHT.max) {
      state.night = night;
      state.lastMessage = `Night ${night} falls — the candle burns faster.`;
      events |= EVENT_NIGHT;
    } else {
      state.lastMessage = `+${points} — "${word}" feeds the flame.`;
    }
    return events;
  }

  /** Advance the candle by `dt` seconds. Returns EVENT_OVER when the light dies. */
  function step(dt) {
    if (state.over) return 0;
    state.time += dt;
    state.light -= burnRate(state.night) * dt;
    if (state.light <= 0) {
      state.light = 0;
      state.over = true;
      state.lastMessage = 'The dark wins. The candle is out.';
      return EVENT_OVER;
    }
    return 0;
  }

  reset();

  return {
    state,
    reset,
    submit,
    step,
    litFlags,
    glowRadius: () => glowRadius(state.light),
    burnRate: () => burnRate(state.night),
  };
}
