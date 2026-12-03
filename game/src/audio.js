// Wick & Word — a few small synthesised sounds, no audio files.
// Everything is an oscillator through a gain envelope; nothing is loaded.

export function createAudio() {
  let context = null;
  let enabled = true;

  function ensure() {
    if (context) return context;
    try {
      const Ctor = window.AudioContext ?? window.webkitAudioContext;
      if (!Ctor) return null;
      context = new Ctor();
    } catch {
      return null;
    }
    return context;
  }

  function tone(freq, seconds, type, gainValue, when = 0) {
    if (!enabled) return;
    const ctx = ensure();
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') void ctx.resume();
      const start = ctx.currentTime + when;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + seconds + 0.05);
    } catch {
      // Sound is garnish: a failure here must never break the game.
    }
  }

  return {
    click() {
      tone(660, 0.06, 'sine', 0.05);
    },
    accept() {
      tone(523.25, 0.12, 'sine', 0.08);
      tone(783.99, 0.18, 'sine', 0.08, 0.07);
    },
    reject() {
      tone(196, 0.16, 'square', 0.04);
    },
    night() {
      tone(392, 0.2, 'triangle', 0.07);
      tone(311.13, 0.3, 'triangle', 0.07, 0.12);
    },
    over() {
      tone(329.63, 0.25, 'sine', 0.08);
      tone(261.63, 0.35, 'sine', 0.08, 0.18);
      tone(196, 0.5, 'sine', 0.08, 0.38);
    },
    toggle() {
      enabled = !enabled;
      return enabled;
    },
    get enabled() {
      return enabled;
    },
  };
}
