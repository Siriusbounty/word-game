// Wick & Word — every tuning number and colour in one place.
// The board is a fixed 1280x720 logical area; the renderer scales it to the
// window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const BOARD = { cols: 6, rows: 6 };

/** The candle's light: 0..100. The game ends when it reaches 0. */
export const LIGHT = {
  start: 78,
  max: 100,
  /** Light lost per second on night 1; each deeper night adds perNight. */
  drainPerSecond: 1.35,
  drainPerNight: 0.16,
  /** Light a word feeds back: base + perLetter * word length. */
  feedBase: 4,
  feedPerLetter: 2.2,
  /** Glow radius in tile units, from the lantern, as a function of light. */
  radiusAtFull: 4.6,
  radiusAtEmpty: 1.15,
};

/** A word is accepted after this many nights of play; the night deepens every N words. */
export const NIGHT = { wordsPerNight: 5, max: 6 };

/** How many gilded tiles sit on the board at once; a gilded tile scores triple. */
export const GILDED_COUNT = 3;

/** Word rules. */
export const WORD = { minLength: 3, maxLength: 8 };

/** Letter values, in the spirit of classic word games, written out by hand. */
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

/** Bonus points for a word of this length and above, on top of its letters. */
export const LENGTH_BONUS = { atLeast: 5, points: 10 };

/** Combo: each accepted word in a row without a rejection adds this much multiplier, capped. */
export const COMBO = { step: 0.25, max: 2.0 };

/** How often new letters are dealt, in tile draws: the letter bag, weighted by English frequency. */
export const LETTER_BAG =
  'EEEEEEEEEEEE' + 'AAAAAAAAA' + 'IIIIIIIII' + 'OOOOOOOO' + 'NNNNNN' + 'RRRRRR' +
  'TTTTTT' + 'LLLL' + 'SSSS' + 'UUUU' + 'DDDD' + 'GGG' + 'BB' + 'CC' + 'MM' +
  'PP' + 'FF' + 'HH' + 'VV' + 'WW' + 'YY' + 'K' + 'J' + 'X' + 'Q' + 'Z';

export const PALETTE = {
  backdrop: '#0d0b12',
  panel: '#17131f',
  panelEdge: '#2c2438',
  text: '#f5efe2',
  muted: '#a89ec0',
  gold: '#f2c94c',
  goldDim: '#8a6d2b',
  ember: '#ff7a3d',
  flame: '#ffb347',
  tileLit: '#2e2640',
  tileLitEdge: '#6b5a8f',
  tileDim: '#14101c',
  tileDimEdge: '#241d33',
  tileUsed: '#3a2f16',
  word: '#ffe9a8',
  danger: '#ff5a4e',
  ok: '#7ddc8a',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'wick-and-word.best';
