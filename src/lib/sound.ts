// Tiny 8-bit sound engine — square-wave blips via WebAudio
let ctx: AudioContext | null = null;
let enabled = false;

export function setSoundEnabled(v: boolean) {
  enabled = v;
  if (v && !ctx) {
    try {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch {
      /* no audio */
    }
  }
}

export function isSoundEnabled() {
  return enabled;
}

export function blip(freq = 880, dur = 0.06, type: OscillatorType = "square", vol = 0.025) {
  if (!enabled) return;
  try {
    if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (ctx.state === "suspended") void ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur);
  } catch {
    /* no audio */
  }
}

export function arpeggio(base = 440) {
  blip(base, 0.07);
  setTimeout(() => blip(base * 1.25, 0.07), 70);
  setTimeout(() => blip(base * 1.5, 0.09), 140);
  setTimeout(() => blip(base * 2, 0.12), 210);
}

export function coinSound() {
  blip(988, 0.08, "square", 0.03);
  setTimeout(() => blip(1319, 0.24, "square", 0.03), 80);
}
