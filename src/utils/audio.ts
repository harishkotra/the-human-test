export class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  // Background ambient synth elements
  private drone1: OscillatorNode | null = null;
  private drone2: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private ambientGainNode: GainNode | null = null;
  private ambientInterval: any = null;
  private isAmbientPlaying: boolean = false;

  constructor() {
    // Lazy initialized when first sound plays
  }

  private init() {
    if (!this.ctx) {
      try {
        this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (e) {
        console.warn("Web Audio API not supported", e);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMute(mute: boolean) {
    this.isMuted = mute;
    if (mute) {
      this.pauseAmbient();
    } else {
      this.resumeAmbient();
    }
  }

  getMuted() {
    return this.isMuted;
  }

  // Generates a retro retro low-fidelity crushed waveform
  playTone(freq: number, type: OscillatorType = 'sine', duration: number = 0.1, volume: number = 0.05) {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      
      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio context might fail to initialize or play
    }
  }

  // Starts the corporate government background hum and eerie random pings
  startAmbient() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.isAmbientPlaying) return;

      // Deep subsonic cabinet/server rumbles
      this.drone1 = this.ctx.createOscillator();
      this.drone2 = this.ctx.createOscillator();
      this.filter = this.ctx.createBiquadFilter();
      this.ambientGainNode = this.ctx.createGain();

      // 55Hz (A1) and slight detune 55.6Hz produces slowing eerie rhythmic beating
      this.drone1.type = 'sawtooth';
      this.drone1.frequency.setValueAtTime(55, this.ctx.currentTime);

      this.drone2.type = 'sawtooth';
      this.drone2.frequency.setValueAtTime(55.6, this.ctx.currentTime);

      // Deep filter to remove harshness, leaving an unsettling hollow rumble
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(110, this.ctx.currentTime);
      this.filter.Q.setValueAtTime(4, this.ctx.currentTime);

      // Extremely quiet background presence
      this.ambientGainNode.gain.setValueAtTime(0.008, this.ctx.currentTime);

      this.drone1.connect(this.filter);
      this.drone2.connect(this.filter);
      this.filter.connect(this.ambientGainNode);
      this.ambientGainNode.connect(this.ctx.destination);

      this.drone1.start();
      this.drone2.start();
      this.isAmbientPlaying = true;

      // Eerie slow minor-scale radar pings in the background
      const eeriePings = [147.01, 155.56, 174.61, 196.00]; // Re, Mib, Fa, Sol in flat spaces
      this.ambientInterval = setInterval(() => {
        if (this.isMuted || !this.ctx) return;
        const pingFreq = eeriePings[Math.floor(Math.random() * eeriePings.length)];
        // Play very quiet resonant drone ping
        this.playTone(pingFreq, 'triangle', 2.2, 0.005);
        if (Math.random() < 0.25) {
          // Occasional tiny compliance static clicking glitch
          setTimeout(() => {
            this.glitch();
          }, 800);
        }
      }, 4200);

    } catch (e) {
      console.warn("Could not play ambient synth", e);
    }
  }

  pauseAmbient() {
    try {
      if (this.drone1) {
        this.drone1.stop();
        this.drone1.disconnect();
        this.drone1 = null;
      }
      if (this.drone2) {
        this.drone2.stop();
        this.drone2.disconnect();
        this.drone2 = null;
      }
      if (this.ambientInterval) {
        clearInterval(this.ambientInterval);
        this.ambientInterval = null;
      }
      this.isAmbientPlaying = false;
    } catch (e) {
      // Ignored
    }
  }

  resumeAmbient() {
    this.startAmbient();
  }

  click() {
    // Retro low-fidelity pulse click
    this.playTone(850, 'sine', 0.04, 0.06);
    this.playTone(350, 'square', 0.015, 0.03);
  }

  success() {
    // Retro level success arcade style
    this.playTone(523.25, 'sine', 0.08, 0.05); // C5
    setTimeout(() => {
      this.playTone(659.25, 'sine', 0.08, 0.05); // E5
    }, 60);
    setTimeout(() => {
      this.playTone(783.99, 'sine', 0.08, 0.05); // G5
    }, 120);
    setTimeout(() => {
      this.playTone(1046.50, 'sine', 0.22, 0.06); // C6
    }, 180);
  }

  fail() {
    // Low-fi retro buzzy fault sound
    this.playTone(160, 'sawtooth', 0.3, 0.06);
    setTimeout(() => {
      this.playTone(120, 'square', 0.35, 0.05);
    }, 110);
  }

  levelUp() {
    // Satisfying compliance bell
    this.playTone(622.25, 'triangle', 0.1, 0.05);
    setTimeout(() => {
      this.playTone(932.33, 'triangle', 0.18, 0.05);
    }, 80);
  }

  tick() {
    this.playTone(520, 'sine', 0.008, 0.015);
  }

  glitch() {
    const randomFreq = 90 + Math.random() * 600;
    this.playTone(randomFreq, 'square', 0.035, 0.018);
  }
}

export const sound = new SoundEngine();

