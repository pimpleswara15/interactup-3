export type SoundMode = 'funny' | 'futuristic' | 'minimal' | 'silent';

export type SoundCue =
  | 'click'
  | 'nodeOpen'
  | 'save'
  | 'complete'
  | 'achieve'
  | 'error'
  | 'navigate';

const CUE_COOLDOWN_MS: Record<SoundCue, number> = {
  click: 90,
  nodeOpen: 160,
  save: 180,
  complete: 300,
  achieve: 320,
  error: 220,
  navigate: 200,
};

class InteractUpSoundEngine {
  private ctx: AudioContext | null = null;
  private lastPlayedAt: Partial<Record<SoundCue, number>> = {};
  private lastAnySoundAt = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private playTone(
    ctx: AudioContext,
    options: {
      type: OscillatorType;
      startFreq: number;
      endFreq?: number;
      duration: number;
      gain: number;
      delay?: number;
    }
  ) {
    const now = ctx.currentTime + (options.delay ?? 0);
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = options.type;
    osc.frequency.setValueAtTime(options.startFreq, now);
    if (options.endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(30, options.endFreq),
        now + options.duration
      );
    }

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.exponentialRampToValueAtTime(options.gain, now + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);

    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + options.duration + 0.02);
  }

  public play(cue: SoundCue, mode: SoundMode): void {
    if (mode === 'silent') return;

    const nowMs = Date.now();
    // Prevent overlapping or annoying rapid-fire bursts
    if (nowMs - this.lastAnySoundAt < 65) return;
    const lastCue = this.lastPlayedAt[cue] ?? 0;
    if (nowMs - lastCue < CUE_COOLDOWN_MS[cue]) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.lastAnySoundAt = nowMs;
    this.lastPlayedAt[cue] = nowMs;

    if (mode === 'minimal') {
      switch (cue) {
        case 'click':
        case 'navigate':
          this.playTone(ctx, { type: 'sine', startFreq: 540, endFreq: 480, duration: 0.055, gain: 0.035 });
          break;
        case 'nodeOpen':
          this.playTone(ctx, { type: 'sine', startFreq: 420, endFreq: 660, duration: 0.09, gain: 0.04 });
          break;
        case 'save':
          this.playTone(ctx, { type: 'sine', startFreq: 640, endFreq: 780, duration: 0.09, gain: 0.045 });
          break;
        case 'complete':
        case 'achieve':
          this.playTone(ctx, { type: 'sine', startFreq: 523.25, duration: 0.08, gain: 0.04 });
          this.playTone(ctx, { type: 'sine', startFreq: 659.25, duration: 0.12, gain: 0.04, delay: 0.07 });
          break;
        case 'error':
          this.playTone(ctx, { type: 'sine', startFreq: 280, endFreq: 210, duration: 0.11, gain: 0.04 });
          break;
      }
      return;
    }

    if (mode === 'futuristic') {
      switch (cue) {
        case 'click':
          this.playTone(ctx, { type: 'triangle', startFreq: 720, endFreq: 1080, duration: 0.06, gain: 0.055 });
          break;
        case 'nodeOpen':
          this.playTone(ctx, { type: 'sine', startFreq: 240, endFreq: 860, duration: 0.18, gain: 0.065 });
          this.playTone(ctx, { type: 'triangle', startFreq: 640, endFreq: 980, duration: 0.14, gain: 0.03, delay: 0.04 });
          break;
        case 'save':
          this.playTone(ctx, { type: 'triangle', startFreq: 587.3, duration: 0.09, gain: 0.06 });
          this.playTone(ctx, { type: 'sine', startFreq: 880, duration: 0.15, gain: 0.06, delay: 0.08 });
          break;
        case 'complete':
          this.playTone(ctx, { type: 'triangle', startFreq: 440, duration: 0.09, gain: 0.06 });
          this.playTone(ctx, { type: 'triangle', startFreq: 554.37, duration: 0.09, gain: 0.06, delay: 0.08 });
          this.playTone(ctx, { type: 'sine', startFreq: 880, duration: 0.2, gain: 0.07, delay: 0.16 });
          break;
        case 'achieve':
          this.playTone(ctx, { type: 'sine', startFreq: 523.25, duration: 0.09, gain: 0.06 });
          this.playTone(ctx, { type: 'sine', startFreq: 659.25, duration: 0.09, gain: 0.06, delay: 0.07 });
          this.playTone(ctx, { type: 'sine', startFreq: 783.99, duration: 0.1, gain: 0.06, delay: 0.14 });
          this.playTone(ctx, { type: 'triangle', startFreq: 1046.5, duration: 0.22, gain: 0.065, delay: 0.21 });
          break;
        case 'error':
          this.playTone(ctx, { type: 'sawtooth', startFreq: 240, endFreq: 150, duration: 0.14, gain: 0.035 });
          break;
        case 'navigate':
          this.playTone(ctx, { type: 'sine', startFreq: 320, endFreq: 640, duration: 0.12, gain: 0.045 });
          break;
      }
      return;
    }

    // Funny Mode (Suggested Default) — playful, buoyant, never harsh
    switch (cue) {
      case 'click':
        this.playTone(ctx, { type: 'sine', startFreq: 340, endFreq: 780, duration: 0.065, gain: 0.07 });
        break;
      case 'nodeOpen':
        this.playTone(ctx, { type: 'sine', startFreq: 290, endFreq: 920, duration: 0.15, gain: 0.065 });
        this.playTone(ctx, { type: 'triangle', startFreq: 680, endFreq: 1020, duration: 0.09, gain: 0.04, delay: 0.07 });
        break;
      case 'save':
        this.playTone(ctx, { type: 'sine', startFreq: 523.25, endFreq: 659.25, duration: 0.08, gain: 0.07 });
        this.playTone(ctx, { type: 'sine', startFreq: 783.99, endFreq: 1046.5, duration: 0.12, gain: 0.07, delay: 0.075 });
        break;
      case 'complete':
        this.playTone(ctx, { type: 'triangle', startFreq: 523.25, duration: 0.08, gain: 0.07 });
        this.playTone(ctx, { type: 'triangle', startFreq: 659.25, duration: 0.08, gain: 0.07, delay: 0.08 });
        this.playTone(ctx, { type: 'sine', startFreq: 783.99, endFreq: 1046.5, duration: 0.18, gain: 0.08, delay: 0.16 });
        break;
      case 'achieve':
        this.playTone(ctx, { type: 'sine', startFreq: 440, duration: 0.07, gain: 0.07 });
        this.playTone(ctx, { type: 'sine', startFreq: 554.37, duration: 0.07, gain: 0.07, delay: 0.065 });
        this.playTone(ctx, { type: 'sine', startFreq: 659.25, duration: 0.07, gain: 0.07, delay: 0.13 });
        this.playTone(ctx, { type: 'triangle', startFreq: 880, endFreq: 1174.6, duration: 0.18, gain: 0.075, delay: 0.195 });
        break;
      case 'error':
        // Gentle cartoon boop
        this.playTone(ctx, { type: 'sine', startFreq: 310, endFreq: 170, duration: 0.14, gain: 0.07 });
        this.playTone(ctx, { type: 'sine', startFreq: 210, endFreq: 135, duration: 0.12, gain: 0.055, delay: 0.09 });
        break;
      case 'navigate':
        this.playTone(ctx, { type: 'sine', startFreq: 360, endFreq: 620, duration: 0.1, gain: 0.045 });
        break;
    }
  }
}

export const soundEngine = new InteractUpSoundEngine();
