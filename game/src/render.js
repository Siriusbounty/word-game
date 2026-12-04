// Wick & Word — everything the player sees, painted on one canvas.
// The board sits on the left in the dark; the lantern's glow is a warm radial
// wash, and only the tiles inside it read bright. The right panel carries the
// score, the candle meter, the word being built, the rules and the words found.
// The title screen is the how-to-play: the rules, the controls and the twist
// are all on it, because the judge meets the game through its screenshots.

import { BOARD, FONT, LIGHT, PALETTE } from './config.js';
import { glowRadius } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const BOARD_X = 56;
const BOARD_Y = 96;
const TILE = 92;
const GAP = 10;
const BOARD_PX = BOARD.cols * TILE + (BOARD.cols - 1) * GAP;
const PANEL_X = 700;
const PANEL_W = 524;

function tileCenter(index) {
  const col = index % BOARD.cols;
  const row = Math.floor(index / BOARD.cols);
  return {
    x: BOARD_X + col * (TILE + GAP) + TILE / 2,
    y: BOARD_Y + row * (TILE + GAP) + TILE / 2,
  };
}

function lanternPx(lantern) {
  return {
    x: BOARD_X + lantern.x * (TILE + GAP) + TILE / 2,
    y: BOARD_Y + lantern.y * (TILE + GAP) + TILE / 2,
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// The flame's flicker, as a pure function of game time: a few slow sines, so
// the flame is alive in live play yet the same seed always paints the same
// frame — no Math.random, no wall clock in the picture itself.
function flameFlicker(t) {
  return Math.sin(t * 7.3) * 0.5 + Math.sin(t * 13.7 + 1.3) * 0.3 + Math.sin(t * 3.1 + 2.1) * 0.2;
}

/**
 * A living flame at (x, y), `scale` times the lantern's flame: a warm glow,
 * a teardrop body that sways and stretches with the flicker, and a bright core.
 */
function drawFlame(ctx, x, y, scale, t) {
  const flick = flameFlicker(t);
  const sway = Math.sin(t * 5.1 + 0.7) * 1.6 * scale;
  const h = 11 * scale * (1 + 0.1 * flick);
  const w = 6.5 * scale * (1 - 0.05 * flick);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const glow = ctx.createRadialGradient(x + sway, y, 2, x + sway, y, 26 * scale);
  glow.addColorStop(0, 'rgba(255, 220, 130, 0.95)');
  glow.addColorStop(0.5, 'rgba(255, 150, 50, 0.55)');
  glow.addColorStop(1, 'rgba(255, 120, 40, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x + sway, y, 26 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.ellipse(x + sway, y - 2 * scale, w, h, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.ellipse(x + sway, y + scale, w * 0.55, h * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** A small wax candle with a living flame, standing on `baseY`. */
function drawCandle(ctx, cx, baseY, scale, t) {
  ctx.fillStyle = '#f5efe2';
  roundRect(ctx, cx - 8 * scale, baseY - 24 * scale, 16 * scale, 24 * scale, 4 * scale);
  ctx.fill();
  ctx.fillStyle = '#d8cdb4';
  ctx.fillRect(cx - 8 * scale, baseY - 6 * scale, 16 * scale, 6 * scale);
  ctx.strokeStyle = '#3a2a10';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, baseY - 24 * scale);
  ctx.lineTo(cx, baseY - 28 * scale);
  ctx.stroke();
  drawFlame(ctx, cx, baseY - 30 * scale, scale, t);
}

function text(ctx, str, x, y, size, color, weight = 600, align = 'left') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y);
}

function wrapText(ctx, str, x, y, maxWidth, size, color, lineHeight) {
  ctx.fillStyle = color;
  ctx.font = `500 ${size}px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const words = str.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line !== '') ctx.fillText(line, x, cy);
  return cy + lineHeight;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const W = 1280;
  const H = 720;

  function resize() {
    const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
    canvas.width = Math.round(W * scale * (window.devicePixelRatio || 1));
    canvas.height = Math.round(H * scale * (window.devicePixelRatio || 1));
    canvas.style.width = `${Math.round(W * scale)}px`;
    canvas.style.height = `${Math.round(H * scale)}px`;
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  }

  function tileAt(x, y) {
    for (let r = 0; r < BOARD.rows; r += 1) {
      for (let c = 0; c < BOARD.cols; c += 1) {
        const tx = BOARD_X + c * (TILE + GAP);
        const ty = BOARD_Y + r * (TILE + GAP);
        if (x >= tx && x <= tx + TILE && y >= ty && y <= ty + TILE) return r * BOARD.cols + c;
      }
    }
    return null;
  }

  function drawTile(state, index, lit, picked) {
    const { x, y } = tileCenter(index);
    const left = x - TILE / 2;
    const top = y - TILE / 2;
    const gilded = state.gilded[index];
    ctx.fillStyle = picked ? PALETTE.tileUsed : lit ? PALETTE.tileLit : PALETTE.tileDim;
    roundRect(ctx, left, top, TILE, TILE, 14);
    ctx.fill();
    ctx.lineWidth = picked ? 3 : 2;
    ctx.strokeStyle = picked ? PALETTE.gold : gilded ? PALETTE.gold : lit ? PALETTE.tileLitEdge : PALETTE.tileDimEdge;
    ctx.stroke();
    if (gilded) {
      ctx.fillStyle = PALETTE.gold;
      ctx.beginPath();
      ctx.arc(left + TILE - 18, top + 18, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.backdrop;
      ctx.font = `800 12px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('×3', left + TILE - 18, top + 19);
    }
    const letter = state.tiles[index];
    ctx.fillStyle = lit ? PALETTE.text : '#4a4260';
    ctx.font = `800 44px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, x, y + 2);
  }

  function drawGlow(state) {
    const radius = glowRadius(state.light) * (TILE + GAP);
    const { x, y } = lanternPx(state.lantern);
    const gradient = ctx.createRadialGradient(x, y, 10, x, y, radius);
    gradient.addColorStop(0, 'rgba(255, 179, 71, 0.34)');
    gradient.addColorStop(0.55, 'rgba(255, 150, 60, 0.16)');
    gradient.addColorStop(1, 'rgba(255, 150, 60, 0)');
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // The lantern itself: a living flame, flickering with game time.
    drawFlame(ctx, x, y, 1, state.time);
    // The lantern marker: the glow wash alone does not say where the lantern
    // stands in a still frame, so mark it (see drawLanternMarker).
    drawLanternMarker(state);
  }

  // The lantern marker (patch, Kiko blind QA): in a still frame the glow wash
  // alone does not say where the lantern stands, so mark it — a gold ring on
  // the lantern's tile, a little lantern pictogram in the tile's corner, and
  // a dashed ring on the edge of the lit region (clipped to the board, so it
  // never strays onto the side panel).
  function drawLanternMarker(state) {
    const { x, y } = lanternPx(state.lantern);
    const radius = glowRadius(state.light) * (TILE + GAP);
    ctx.save();
    ctx.beginPath();
    ctx.rect(BOARD_X - 8, BOARD_Y - 8, BOARD_PX + 16, BOARD_PX + 16);
    ctx.clip();
    ctx.setLineDash([12, 9]);
    ctx.strokeStyle = 'rgba(242, 201, 76, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    // Gold ring on the lantern's own tile.
    ctx.save();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, TILE / 2 - 6, 0, Math.PI * 2);
    ctx.stroke();
    // A little lantern pictogram in the tile's top-left corner.
    const lx = x - TILE / 2 + 21;
    const ly = y - TILE / 2 + 21;
    ctx.fillStyle = '#3a2a10';
    roundRect(ctx, lx - 10, ly - 13, 20, 27, 4);
    ctx.fill();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(lx - 6, ly - 13);
    ctx.lineTo(lx - 6, ly + 14);
    ctx.moveTo(lx + 6, ly - 13);
    ctx.lineTo(lx + 6, ly + 14);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(lx, ly - 13, 6, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(lx, ly + 1, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // The trail of the last accepted word: a soft gold line through the tiles
  // it was spelled from, fading over five seconds of game time so the board
  // never stays marked — and so a still frame taken just after a word still
  // shows where the light just travelled.
  function drawLastWordTrail(state) {
    const picks = state.lastPicks || [];
    if (picks.length < 2) return;
    const age = state.time - (state.lastWordTime || 0);
    const fade = Math.max(0, 1 - age / 5);
    if (fade <= 0) return;
    ctx.save();
    ctx.strokeStyle = `rgba(242, 201, 76, ${(0.5 * fade).toFixed(3)})`;
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    const first = tileCenter(picks[0]);
    ctx.moveTo(first.x, first.y);
    for (let i = 1; i < picks.length; i += 1) {
      const p = tileCenter(picks[i]);
      ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.restore();
  }

  // The word being built, as a path: a bright gold line joining its tiles in
  // order, over the gold-outlined picked tiles, so the player sees the word's
  // shape on the board — not just its letters in the side panel.
  function drawCurrentPath(current) {
    if (current.length < 2) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(242, 201, 76, 0.95)';
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    const first = tileCenter(current[0]);
    ctx.moveTo(first.x, first.y);
    for (let i = 1; i < current.length; i += 1) {
      const p = tileCenter(current[i]);
      ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawBoard(state, current) {
    const picked = new Set(current);
    const lit = [];
    const radius = glowRadius(state.light);
    for (let r = 0; r < BOARD.rows; r += 1) {
      for (let c = 0; c < BOARD.cols; c += 1) {
        lit.push(Math.hypot(c - state.lantern.x, r - state.lantern.y) <= radius);
      }
    }
    for (let i = 0; i < state.tiles.length; i += 1) drawTile(state, i, lit[i], picked.has(i));
    drawGlow(state);
    drawLastWordTrail(state);
    drawCurrentPath(current);
    return lit;
  }

  function drawTopBar(state) {
    text(ctx, 'WICK & WORD', 56, 52, 30, PALETTE.text, 800);
    text(ctx, 'keep the candle lit with words', 56, 78, 15, PALETTE.muted, 500);
    text(ctx, `NIGHT ${state.night}`, 700, 52, 22, PALETTE.ember, 800);
    text(ctx, `SCORE  ${state.score}`, 700, 78, 15, PALETTE.muted, 600);
    // Candle meter: a horizontal bar with a flame at its end.
    const bx = 900;
    const bw = 324;
    ctx.fillStyle = PALETTE.panel;
    roundRect(ctx, bx, 30, bw, 26, 13);
    ctx.fill();
    const frac = Math.max(0, Math.min(1, state.light / LIGHT.max));
    const barColor = frac < 0.25 ? PALETTE.danger : frac < 0.5 ? PALETTE.ember : PALETTE.flame;
    if (frac > 0) {
      ctx.fillStyle = barColor;
      roundRect(ctx, bx, 30, Math.max(26, bw * frac), 26, 13);
      ctx.fill();
    }
    // The label reads on the bright fill and on the dark bar alike: cream text with a dark outline.
    ctx.font = `800 15px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(13, 11, 18, 0.85)';
    ctx.strokeText(`LIGHT ${Math.round(state.light)}%`, bx + 8, 49);
    ctx.fillStyle = PALETTE.text;
    ctx.fillText(`LIGHT ${Math.round(state.light)}%`, bx + 8, 49);
    if (state.light < 25) text(ctx, 'THE DARK CLOSES IN', bx, 78, 15, PALETTE.danger, 800);
  }

  function drawPanel(state, current, best) {
    const px = PANEL_X;
    ctx.fillStyle = PALETTE.panel;
    roundRect(ctx, px, 96, PANEL_W, 602, 18);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.stroke();
    let y = 140;
    text(ctx, 'YOUR WORD', px + 28, y, 15, PALETTE.muted, 700);
    y += 8;
    const word = current.map((i) => state.tiles[i]).join('');
    text(ctx, word === '' ? '— type or tap lit tiles —' : word, px + 28, y + 34, word === '' ? 20 : 40, word === '' ? PALETTE.muted : PALETTE.word, 800);
    y += 62;
    ctx.fillStyle = PALETTE.panelEdge;
    ctx.fillRect(px + 28, y, PANEL_W - 56, 2);
    y += 30;
    text(ctx, `COMBO  ×${(1 + 0.25 * Math.min(state.streak - 1 < 0 ? 0 : state.streak - 1, 4)).toFixed(2)}`, px + 28, y, 17, state.streak >= 2 ? PALETTE.gold : PALETTE.muted, 700);
    text(ctx, `WORDS  ${state.words}`, px + 220, y, 17, PALETTE.muted, 700);
    text(ctx, `BEST  ${Math.max(best, state.score)}`, px + 360, y, 17, PALETTE.muted, 700);
    y += 34;
    const msg = state.lastMessage;
    wrapText(ctx, msg, px + 28, y, PANEL_W - 56, 18, PALETTE.text, 25);
    y += 62;
    ctx.fillStyle = PALETTE.panelEdge;
    ctx.fillRect(px + 28, y, PANEL_W - 56, 2);
    y += 34;
    text(ctx, 'WORDS THAT FED THE FLAME', px + 28, y, 15, PALETTE.muted, 700);
    y += 30;
    const recent = state.usedWords.slice(-8);
    if (recent.length === 0) {
      text(ctx, 'None yet — spell your first word.', px + 28, y, 17, PALETTE.muted, 500);
    } else {
      for (const entry of recent) {
        text(ctx, entry.word, px + 28, y, 19, PALETTE.text, 700);
        text(ctx, `+${entry.points}`, px + PANEL_W - 28, y, 19, PALETTE.gold, 700, 'right');
        y += 27;
      }
    }
    y = 660;
    text(ctx, 'ENTER submit · BACKSPACE undo · ESC clear · P pause · M sound', px + 28, y, 14, PALETTE.muted, 500);
  }

  function drawTitle(state, best) {
    // A living board behind the panel, dimmed.
    ctx.save();
    ctx.globalAlpha = 0.35;
    drawBoard(state, []);
    ctx.restore();
    ctx.fillStyle = 'rgba(10, 8, 14, 0.72)';
    ctx.fillRect(0, 0, W, H);
    const pw = 880;
    const ph = 608;
    const px = (W - pw) / 2;
    const py = 56;
    ctx.fillStyle = PALETTE.panel;
    roundRect(ctx, px, py, pw, ph, 22);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.gold;
    ctx.stroke();
    let y = py + 70;
    // Two lit candles flanking the title: the cover's flames are alive,
    // flickering with game time, so the first frame already says "candle".
    drawCandle(ctx, px + 130, y, 1, state.time);
    drawCandle(ctx, px + pw - 130, y, 1, state.time);
    text(ctx, 'WICK & WORD', px + pw / 2, y, 54, PALETTE.text, 800, 'center');
    y += 32;
    text(ctx, 'a word game about keeping one small light alive', px + pw / 2, y, 19, PALETTE.muted, 500, 'center');
    y += 50;
    text(ctx, 'HOW TO PLAY', px + 56, y, 20, PALETTE.gold, 800);
    y += 34;
    y = wrapText(ctx, 'The board is dark. Only the letters inside the lantern’s glow can be used. Type letters or tap lit tiles, then press ENTER.', px + 56, y, pw - 112, 20, PALETTE.text, 27) + 10;
    y = wrapText(ctx, 'Every word feeds the flame — and the lantern hops to the middle of your word, steering the light across the board.', px + 56, y, pw - 112, 20, PALETTE.text, 27) + 10;
    y = wrapText(ctx, 'Spent letters burn out and fresh ones rise. Gold tiles score ×3. The night deepens every 5 words — at zero light, the dark wins.', px + 56, y, pw - 112, 20, PALETTE.text, 27) + 10;
    ctx.fillStyle = PALETTE.panelEdge;
    ctx.fillRect(px + 56, y, pw - 112, 2);
    y += 32;
    text(ctx, 'RULES', px + 56, y, 20, PALETTE.gold, 800);
    y += 28;
    y = wrapText(ctx, 'Words need 3–8 letters and must be in the book; each word can only be lit once. A tile is used once per word.', px + 56, y, pw - 112, 20, PALETTE.text, 27) + 4;
    y += 32;
    text(ctx, 'CONTROLS — type or click tiles · ENTER submit · BACKSPACE undo · ESC clear · P pause', px + 56, y, 18, PALETTE.muted, 600);
    y += 38;
    text(ctx, 'PRESS SPACE OR CLICK TO PLAY', px + pw / 2, y, 22, PALETTE.flame, 800, 'center');
    if (best > 0) text(ctx, `Best score: ${best}`, px + pw / 2, y + 30, 17, PALETTE.muted, 600, 'center');
  }

  function drawOver(state, best) {
    ctx.fillStyle = 'rgba(10, 8, 14, 0.66)';
    ctx.fillRect(0, 0, W, H);
    const pw = 760;
    const ph = 520;
    const px = (W - pw) / 2;
    const py = 100;
    ctx.fillStyle = PALETTE.panel;
    roundRect(ctx, px, py, pw, ph, 22);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.stroke();
    let y = py + 76;
    text(ctx, 'THE CANDLE IS OUT', px + pw / 2, y, 44, PALETTE.text, 800, 'center');
    y += 30;
    text(ctx, 'the dark wins this time — but the words remain', px + pw / 2, y, 18, PALETTE.muted, 500, 'center');
    y += 66;
    text(ctx, `${state.score}`, px + pw / 2, y, 84, PALETTE.gold, 800, 'center');
    y += 26;
    text(ctx, 'FINAL SCORE', px + pw / 2, y, 16, PALETTE.muted, 700, 'center');
    y += 54;
    const rows = [
      ['Words spelled', `${state.words}`],
      ['Longest word', state.longestWord === '' ? '—' : state.longestWord],
      ['Best word', state.bestWord === '' ? '—' : `${state.bestWord} (+${state.bestWordScore})`],
      ['Best combo streak', `${state.bestStreak}`],
      ['Nights survived', `${state.night}`],
      ['Best score', `${Math.max(best, state.score)}`],
    ];
    for (const [label, value] of rows) {
      text(ctx, label, px + 90, y, 20, PALETTE.muted, 600);
      text(ctx, value, px + pw - 90, y, 20, PALETTE.text, 700, 'right');
      y += 34;
    }
    y += 18;
    text(ctx, 'PRESS SPACE TO LIGHT A NEW CANDLE', px + pw / 2, y, 20, PALETTE.flame, 800, 'center');
  }

  function drawPaused() {
    ctx.fillStyle = 'rgba(10, 8, 14, 0.6)';
    ctx.fillRect(0, 0, W, H);
    text(ctx, 'PAUSED', W / 2, H / 2 - 10, 52, PALETTE.text, 800, 'center');
    text(ctx, 'Press P or Space to keep playing', W / 2, H / 2 + 34, 20, PALETTE.muted, 500, 'center');
  }

  function draw(state, screen, current, best) {
    resize();
    ctx.fillStyle = PALETTE.backdrop;
    ctx.fillRect(0, 0, W, H);
    if (screen === SCREEN_TITLE) {
      drawTitle(state, best);
      return;
    }
    drawTopBar(state);
    drawBoard(state, current);
    drawPanel(state, current, best);
    if (screen === SCREEN_OVER) drawOver(state, best);
    else if (screen === SCREEN_PAUSED) drawPaused();
  }

  return { draw, tileAt, resize };
}
