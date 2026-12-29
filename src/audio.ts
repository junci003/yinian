import type { VenueId } from './types';

export type SoundScene = VenueId | 'home';
export type ChimeStyle = 'bell' | 'bowl' | 'stone' | 'chapel' | 'drop';

interface SceneProfile {
  chord: number[];
  noiseFreq: number;
  noiseGain: number;
  gain: number;
  chimeStyle?: ChimeStyle;
  chimeEveryMs?: [number, number];
}

const PROFILES: Record<SoundScene, SceneProfile> = {
  home: {
    chord: [110, 164.81, 220, 329.63],
    noiseFreq: 520,
    noiseGain: 0.028,
    gain: 0.7,
  },
  temple: {
    chord: [98, 146.83, 196, 293.66],
    noiseFreq: 480,
    noiseGain: 0.034,
    gain: 0.95,
    chimeStyle: 'bell',
    chimeEveryMs: [15000, 25000],
  },
  tao: {
    chord: [110, 164.81, 246.94, 329.63],
    noiseFreq: 760,
    noiseGain: 0.04,
    gain: 0.85,
    chimeStyle: 'stone',
    chimeEveryMs: [13000, 22000],
  },
  church: {
    chord: [130.81, 196, 261.63, 329.63],
    noiseFreq: 400,
    noiseGain: 0.022,
    gain: 0.9,
    chimeStyle: 'chapel',
    chimeEveryMs: [22000, 34000],
  },
  quiet: {
    chord: [123.47, 185, 246.94, 369.99],
    noiseFreq: 900,
    noiseGain: 0.038,
    gain: 0.72,
    chimeStyle: 'drop',
    chimeEveryMs: [16000, 27000],
  },
};

interface ChimeProfile {
  base: number;
  partials: number[];
  gains: number[];
  decay: number;
}

const CHIMES: Record<ChimeStyle, ChimeProfile> = {
  bell: { base: 220, partials: [1, 2.01, 2.74, 4.12], gains: [0.1, 0.036, 0.018, 0.008], decay: 3.6 },
  bowl: { base: 293.66, partials: [1, 2.71, 5.18], gains: [0.11, 0.026, 0.01], decay: 4.2 },
  stone: { base: 523.25, partials: [1, 2.01, 3.04], gains: [0.055, 0.018, 0.007], decay: 2.4 },
  chapel: { base: 261.63, partials: [1, 2, 3.01, 4.03], gains: [0.085, 0.036, 0.016, 0.007], decay: 3.8 },
  drop: { base: 659.25, partials: [1, 2.01], gains: [0.035, 0.009], decay: 1.3 },
};

export function chimeStyleForVenue(venueId: VenueId): ChimeStyle {
  return { temple: 'bell', tao: 'stone', church: 'chapel', quiet: 'drop' }[venueId] as ChimeStyle;
}

export class Soundscape {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private ambientNodes: AudioScheduledSourceNode[] = [];
  private chimeTimers: number[] = [];
  private fadeTimer: number | null = null;
  private generation = 0;
  private scene: SoundScene = 'home';
  private active = false;

  get enabled(): boolean {
    return this.active;
  }

  get currentScene(): SoundScene {
    return this.scene;
  }

  private ensure(): boolean {
    if (this.ctx) return true;
    const Ctor =
      window.AudioContext ??
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return false;
    try {
      const ctx = new Ctor();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      const reverb = ctx.createConvolver();
      reverb.buffer = this.makeImpulse(ctx, 3.1, 2.4);
      const wet = ctx.createGain();
      wet.gain.value = 0.32;
      reverb.connect(wet);
      wet.connect(master);

      const send = ctx.createGain();
      send.gain.value = 1;
      send.connect(reverb);

      this.ctx = ctx;
      this.master = master;
      this.reverbSend = send;
      return true;
    } catch {
      return false;
    }
  }

  private makeImpulse(ctx: AudioContext, seconds: number, decay: number): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const buffer = ctx.createBuffer(2, length, rate);
    for (let channel = 0; channel < 2; channel += 1) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** decay;
      }
    }
    return buffer;
  }

  private makeNoise(ctx: AudioContext, seconds: number): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const buffer = ctx.createBuffer(1, length, rate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.018 * white) / 1.018;
      data[i] = last * 3.2;
    }
    return buffer;
  }

  async enable(scene?: SoundScene): Promise<void> {
    if (scene) this.scene = scene;
    if (!this.ensure() || !this.ctx || !this.master) return;
    const generation = ++this.generation;
    if (this.fadeTimer !== null) {
      window.clearTimeout(this.fadeTimer);
      this.fadeTimer = null;
    }
    try {
      await this.ctx.resume();
    } catch {
      // 浏览器可能仍要求用户手势；下一次点击会再尝试。
    }
    // 等待 resume 期间用户可能已经关闭了声音；旧的开启任务不得再恢复播放。
    if (generation !== this.generation) return;
    this.active = true;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(0.62, this.ctx.currentTime, 0.45);
    this.rebuildAmbience();
  }

  disable(): void {
    this.generation += 1;
    this.active = false;
    this.clearAmbience();
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(0, now, 0.12);
    this.fadeTimer = window.setTimeout(() => {
      this.fadeTimer = null;
    }, 700);
  }

  setScene(scene: SoundScene): void {
    if (this.scene === scene) return;
    this.scene = scene;
    if (this.active) this.rebuildAmbience();
  }

  private clearAmbience(): void {
    for (const timer of this.chimeTimers) window.clearTimeout(timer);
    this.chimeTimers = [];
    for (const node of this.ambientNodes) {
      try {
        node.stop();
      } catch {
        // 已经停止的节点忽略即可。
      }
      try {
        node.disconnect();
      } catch {
        // ignore
      }
    }
    this.ambientNodes = [];
  }

  private rebuildAmbience(): void {
    this.clearAmbience();
    if (!this.active || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const profile = PROFILES[this.scene];
    const bus = ctx.createGain();
    bus.gain.value = profile.gain;
    bus.connect(this.master);

    profile.chord.forEach((frequency, index) => {
      const osc = ctx.createOscillator();
      osc.type = index === 0 ? 'sine' : 'triangle';
      osc.frequency.value = frequency;
      osc.detune.value = index % 2 === 0 ? -3 : 2.5;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 720 + index * 90;
      filter.Q.value = 0.25;

      const gain = ctx.createGain();
      gain.gain.value = 0.045 / (1 + index * 0.72);

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.035 + index * 0.013;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = gain.gain.value * 0.4;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(bus);
      osc.start();
      lfo.start();
      this.ambientNodes.push(osc, lfo);
    });

    const noise = ctx.createBufferSource();
    noise.buffer = this.makeNoise(ctx, 5.5);
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = profile.noiseFreq;
    noiseFilter.Q.value = 0.2;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = profile.noiseGain;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(bus);
    noise.start();
    this.ambientNodes.push(noise);

    const noiseLfo = ctx.createOscillator();
    noiseLfo.frequency.value = 0.055;
    const noiseLfoGain = ctx.createGain();
    noiseLfoGain.gain.value = profile.noiseGain * 0.45;
    noiseLfo.connect(noiseLfoGain);
    noiseLfoGain.connect(noiseGain.gain);
    noiseLfo.start();
    this.ambientNodes.push(noiseLfo);

    if (profile.chimeStyle && profile.chimeEveryMs) {
      this.scheduleAmbientChime(profile.chimeStyle, profile.chimeEveryMs);
    }
  }

  private scheduleAmbientChime(style: ChimeStyle, range: [number, number]): void {
    const delay = range[0] + Math.random() * (range[1] - range[0]);
    const timer = window.setTimeout(() => {
      if (!this.active) return;
      this.chime(style, 0.42);
      this.scheduleAmbientChime(style, range);
    }, delay);
    this.chimeTimers.push(timer);
  }

  chime(style: ChimeStyle = 'bowl', volume = 1): void {
    if (!this.active || !this.ctx || !this.master || !this.reverbSend) return;
    const ctx = this.ctx;
    const now = ctx.currentTime + 0.01;
    const profile = CHIMES[style];
    profile.partials.forEach((partial, index) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = profile.base * partial;
      const gain = ctx.createGain();
      const peak = profile.gains[index] * volume;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + profile.decay * (1 - index * 0.13));
      osc.connect(gain);
      gain.connect(this.master!);
      gain.connect(this.reverbSend!);
      osc.start(now);
      osc.stop(now + profile.decay + 0.2);
    });
  }
}
