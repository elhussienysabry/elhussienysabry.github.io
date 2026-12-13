/**
 * Small procedural sound set for the sketchbook.
 *
 * Every sound is built in the browser with the Web Audio API; no audio file is
 * downloaded. The musical material is D major pentatonic (D, E, F#, A, B), so
 * the notes always sit well together. This is the same idea as the reference
 * portfolio: marimba and bell notes for melodies, filtered noise for paper and
 * wood.
 *
 * Browsers keep audio locked until the visitor interacts with the page. The
 * first page load stays silent; sounds after a click or a key press play.
 */

export type SoundId = 'page-flip' | 'marimba' | 'bell' | 'tap' | 'theme-light' | 'theme-dark';

export type ToneVoice = Extract<SoundId, 'page-flip' | 'marimba' | 'bell' | 'tap'>;

export const TONE_VOICES: ToneVoice[] = ['page-flip', 'marimba', 'bell', 'tap'];

let context: AudioContext | null = null;
let noise: AudioBuffer | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!context) {
    try {
      context = new Ctor();
    } catch {
      return null;
    }
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

/** Call from a real user gesture so later sounds are allowed to play. */
export function unlockAudio(): void {
  getContext();
}

/** Perceived loudness: a linear slider sounds uneven, so curve it. */
function level(volume: number): number {
  const v = Math.min(100, Math.max(0, volume)) / 100;
  return Math.pow(v, 1.6);
}

const midiToHz = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

interface ToneOptions {
  /** Seconds after the start of the sound. */
  at: number;
  hz: number;
  /** Glide down or up to this frequency by the end. */
  hzEnd?: number;
  type: OscillatorType;
  /** Length in seconds. */
  dur: number;
  peak: number;
  attack?: number;
}

function tone(ctx: AudioContext, dest: AudioNode, o: ToneOptions): void {
  const now = ctx.currentTime;
  const start = now + o.at;
  const attack = o.attack ?? 0.008;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = o.type;
  osc.frequency.setValueAtTime(o.hz, start);
  if (o.hzEnd) osc.frequency.exponentialRampToValueAtTime(o.hzEnd, start + o.dur);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(o.peak, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + o.dur);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(start);
  osc.stop(start + o.dur + 0.05);
}

interface NoiseOptions {
  at: number;
  from: number;
  mid?: number;
  to?: number;
  q: number;
  dur: number;
  peak: number;
  attack?: number;
}

function getNoise(ctx: AudioContext): AudioBuffer {
  if (noise && noise.sampleRate === ctx.sampleRate) return noise;
  const frames = Math.floor(ctx.sampleRate * 1);
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i += 1) data[i] = Math.random() * 2 - 1;
  noise = buffer;
  return buffer;
}

function brush(ctx: AudioContext, dest: AudioNode, o: NoiseOptions): void {
  const now = ctx.currentTime;
  const start = now + o.at;
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = getNoise(ctx);
  filter.type = 'bandpass';
  filter.Q.value = o.q;
  filter.frequency.setValueAtTime(o.from, start);
  if (o.mid) filter.frequency.exponentialRampToValueAtTime(o.mid, start + o.dur * 0.55);
  if (o.to) filter.frequency.exponentialRampToValueAtTime(o.to, start + o.dur);
  const attack = o.attack ?? 0.01;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(o.peak, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + o.dur);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  source.start(start);
  source.stop(start + o.dur + 0.05);
}

/** A marimba-like note: a sine body plus a quiet octave. */
function marimba(ctx: AudioContext, dest: AudioNode, midi: number, at: number, peak: number): void {
  const hz = midiToHz(midi);
  tone(ctx, dest, { at, hz, type: 'sine', dur: 0.26, peak, attack: 0.01 });
  tone(ctx, dest, { at, hz: hz * 2, type: 'sine', dur: 0.1, peak: peak * 0.22, attack: 0.006 });
}

/** A bell note: a sine body, a triangle octave and a faint twelfth. */
function bell(ctx: AudioContext, dest: AudioNode, midi: number, at: number, peak: number): void {
  const hz = midiToHz(midi);
  tone(ctx, dest, { at, hz, type: 'sine', dur: 0.5, peak, attack: 0.005 });
  tone(ctx, dest, { at, hz: hz * 2, type: 'triangle', dur: 0.28, peak: peak * 0.24, attack: 0.004 });
  tone(ctx, dest, { at, hz: hz * 3, type: 'sine', dur: 0.16, peak: peak * 0.08, attack: 0.003 });
}

/** Pentatonic phrases, in D major: D4 E4 F#4 A4 B4 D5 E5 F#5 A5. */
function playInto(ctx: AudioContext, dest: AudioNode, id: SoundId, v: number): void {
  switch (id) {
    case 'page-flip':
      // Airy paper sweep with a soft rustle under it, like a page turning.
      brush(ctx, dest, {
        at: 0,
        from: 750,
        mid: 1950,
        to: 850,
        q: 1.3,
        dur: 0.15,
        peak: v * 0.9,
        attack: 0.018,
      });
      brush(ctx, dest, {
        at: 0.01,
        from: 380,
        to: 240,
        q: 0.8,
        dur: 0.13,
        peak: v * 0.42,
        attack: 0.016,
      });
      marimba(ctx, dest, 74, 0.02, v * 0.3);
      break;

    case 'marimba':
      marimba(ctx, dest, 74, 0, v * 0.5);
      marimba(ctx, dest, 81, 0.075, v * 0.55);
      marimba(ctx, dest, 78, 0.16, v * 0.35);
      break;

    case 'bell':
      bell(ctx, dest, 74, 0, v * 0.4);
      bell(ctx, dest, 78, 0.065, v * 0.32);
      bell(ctx, dest, 81, 0.13, v * 0.26);
      break;

    case 'tap':
      // Soft matte tap: a short band of noise and a damped low sine.
      brush(ctx, dest, {
        at: 0,
        from: 1350,
        to: 1150,
        q: 1.8,
        dur: 0.016,
        peak: v * 0.5,
        attack: 0.002,
      });
      tone(ctx, dest, {
        at: 0,
        hz: 280,
        hzEnd: 140,
        type: 'sine',
        dur: 0.032,
        peak: v * 0.55,
        attack: 0.002,
      });
      break;

    case 'theme-dark':
      [69, 64, 62].forEach((m, i) => marimba(ctx, dest, m, i * 0.105, v * 0.4));
      break;

    case 'theme-light':
      [62, 69, 76].forEach((m, i) => marimba(ctx, dest, m, i * 0.1, v * 0.4));
      break;
  }
}

/** Play one sound at the given master volume (0–100). */
export function playSound(id: SoundId, volume: number): void {
  if (volume <= 0) return;
  const ctx = getContext();
  if (!ctx || ctx.state === 'closed') return;

  const master = ctx.createGain();
  master.gain.value = level(volume) * 0.28;
  master.connect(ctx.destination);

  try {
    playInto(ctx, master, id, 1);
  } catch {
    master.disconnect();
    return;
  }

  window.setTimeout(() => master.disconnect(), 1400);
}

/** The page tone uses the voice picked in Settings. */
export function playVoice(voice: ToneVoice, volume: number): void {
  playSound(voice, volume);
}
