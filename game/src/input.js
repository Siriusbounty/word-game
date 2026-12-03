// Wick & Word — keyboard and mouse input.
// Typing a letter picks the first lit, unused tile carrying it; clicking a tile
// picks that tile. Enter submits, Backspace drops the last letter, Escape
// clears the word, Space starts the game.

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_CLEAR = 4;

export function createInput(canvas, board) {
  let direction = 0;
  let actions = 0;
  /** Letters typed since the last read, in order. */
  const typed = [];
  /** Board indices clicked since the last read, in order. */
  const clicked = [];

  function onKeyDown(event) {
    if (event.repeat) return;
    const key = event.key;
    if (key === 'Enter' || key === ' ') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (key === 'Escape') {
      actions |= ACTION_CLEAR;
    } else if (key === 'Backspace') {
      typed.push('\b');
      event.preventDefault();
    } else if (key === 'p' || key === 'P') {
      actions |= ACTION_PAUSE;
    } else if (/^[a-zA-Z]$/.test(key)) {
      typed.push(key.toUpperCase());
    }
  }

  function onPointerDown(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    const hit = board.tileAt(x, y);
    if (hit !== null) clicked.push(hit);
    else actions |= ACTION_CONFIRM;
  }

  window.addEventListener('keydown', onKeyDown);
  canvas.addEventListener('pointerdown', onPointerDown);

  return {
    takeActions() {
      const out = actions;
      actions = 0;
      return out;
    },
    /** Letters typed and tiles clicked since the last call. */
    takeKeys() {
      const out = { typed: typed.splice(0), clicked: clicked.splice(0) };
      return out;
    },
    get direction() {
      return direction;
    },
  };
}
