class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted: boolean = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.12,
    delay: number = 0,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playStep(isPositive: boolean = true) {
    this.playTone(isPositive ? 340 : 260, 0.07, 'triangle', 0.08, 0, isPositive ? 420 : 210);
  }

  playJump() {
    this.playTone(280, 0.18, 'sine', 0.12, 0, 580);
  }

  playCorrect() {
    this.playTone(523.25, 0.12, 'triangle', 0.12, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.12, 0.09);
    this.playTone(783.99, 0.22, 'triangle', 0.14, 0.18);
  }

  playWrong() {
    this.playTone(240, 0.16, 'sawtooth', 0.08, 0, 180);
    this.playTone(180, 0.22, 'sawtooth', 0.08, 0.14, 130);
  }

  playDogBark() {
    this.playTone(320, 0.09, 'square', 0.08, 0, 180);
    this.playTone(360, 0.11, 'square', 0.08, 0.12, 160);
  }

  playFriendEncounter() {
    this.playTone(440, 0.1, 'sine', 0.1, 0);
    this.playTone(554.37, 0.14, 'sine', 0.1, 0.09);
  }

  playCoin() {
    this.playTone(987.77, 0.08, 'sine', 0.1, 0);
    this.playTone(1318.51, 0.2, 'sine', 0.1, 0.07);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.4 : 0.14, 'triangle', 0.14, idx * 0.11);
    });
  }
}

export const soundFX = new SoundEngine();
