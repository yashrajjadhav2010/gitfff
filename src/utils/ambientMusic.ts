/**
 * Gentle, zero-dependency Web Audio ambient melody player.
 * Plays a warm, soft felt-piano progression only when explicitly toggled on.
 */

class AmbientMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private schedulerId: number | null = null;
  private isPlaying = false;
  private stepIndex = 0;

  // Gentle Cmaj7 -> Em7 -> Fmaj7 -> G6 warm arpeggiated notes (Hz)
  private readonly sequence: number[][] = [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [329.63, 392.0, 493.88, 587.33], // Em7
    [174.61, 261.63, 329.63, 440.0], // Fmaj7
    [196.0, 293.66, 392.0, 493.88],  // G6
  ];

  public start(): boolean {
    if (this.isPlaying) return true;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }

      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      const now = this.ctx.currentTime;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.14, now + 1.2);

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(920, now);
      this.filter.Q.setValueAtTime(0.7, now);

      // Subtle warm delay echo for a soft room feel
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.setValueAtTime(0.38, now);
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.setValueAtTime(0.28, now);

      this.filter.connect(this.masterGain);
      this.filter.connect(this.delayNode);
      this.delayNode.connect(delayFeedback);
      delayFeedback.connect(this.delayNode);
      this.delayNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.isPlaying = true;
      this.stepIndex = 0;

      // Play first note immediately, then step smoothly every 950ms
      this.playNextNote();
      this.schedulerId = window.setInterval(() => {
        this.playNextNote();
      }, 950);

      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  private playNextNote(): void {
    if (!this.ctx || !this.filter || !this.isPlaying) return;

    const chordIndex = Math.floor(this.stepIndex / 4) % this.sequence.length;
    const noteInChord = this.stepIndex % 4;
    const freq = this.sequence[chordIndex][noteInChord];
    this.stepIndex += 1;

    const now = this.ctx.currentTime;
    const duration = noteInChord === 0 ? 3.2 : 2.1;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(noteInChord === 0 ? 0.36 : 0.24, now + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(this.filter);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // Ignore ramp errors during teardown
      }
    }
  }

  public playSparkleChime(): void {
    if (!this.isPlaying || !this.ctx || !this.filter) return;
    try {
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        if (!this.ctx || !this.filter) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = now + idx * 0.07;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.14, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);
        osc.connect(gain);
        gain.connect(this.filter);
        osc.start(start);
        osc.stop(start + 0.9);
      });
    } catch {
      // Ignore audio chime errors
    }
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const ambientMusic = new AmbientMusicPlayer();
