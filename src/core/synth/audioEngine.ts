import * as Tone from 'tone';
import type { MusicNote, MusicScore } from '../mapper/types';
import {
  createChordSynth,
  createDelay,
  createDrumSynth,
  createMelodySynth,
  createReverb
} from './presets';

export class AudioEngine {
  private melody = createMelodySynth();
  private chord = createChordSynth();
  private drums = createDrumSynth();
  private reverb = createReverb();
  private delay = createDelay();
  private meter = new Tone.Meter({ smoothing: 0.85 });
  private part: Tone.Part<MusicNote> | null = null;
  private toneStarted = false;

  constructor() {
    // Signal chain:
    //   melody -> delay -> reverb -> meter -> destination
    //   chord  ----------> reverb -> meter -> destination
    //   drums  -----------------------> meter -> destination
    this.delay.connect(this.reverb);
    this.melody.connect(this.delay);
    this.chord.connect(this.reverb);
    this.reverb.connect(this.meter);
    this.drums.connect(this.meter);
    this.meter.toDestination();
  }

  async play(score: MusicScore, onComplete?: () => void): Promise<void> {
    if (!this.toneStarted) {
      await Tone.start();
      this.toneStarted = true;
    }

    this.stop();

    Tone.Transport.bpm.value = score.bpm;
    this.reverb.wet.value = score.reverbWet;

    this.part = new Tone.Part<MusicNote>((time, note) => {
      try {
        if (note.instrument === 'drum') {
          this.drums.triggerAttackRelease(note.pitch, note.duration, time, note.velocity);
        } else if (note.instrument === 'chord') {
          this.chord.triggerAttackRelease(note.pitch, note.duration, time, note.velocity);
        } else {
          this.melody.triggerAttackRelease(note.pitch, note.duration, time, note.velocity);
        }
      } catch {
        // Skip malformed note silently — keeps playback resilient to weird AST shapes
      }
    }, score.notes.map(n => [n.time, n] as [number, MusicNote]));

    this.part.start(0);

    const endSeconds = score.totalBeats * (60 / score.bpm) + 1;
    Tone.Transport.scheduleOnce(() => {
      this.stop();
      onComplete?.();
    }, `+${endSeconds}`);

    Tone.Transport.start();
  }

  stop(): void {
    Tone.Transport.stop();
    Tone.Transport.cancel();
    if (this.part) {
      this.part.dispose();
      this.part = null;
    }
  }

  getMeter(): number {
    const value = this.meter.getValue();
    const db = typeof value === 'number' ? value : value[0];
    if (db === -Infinity || Number.isNaN(db)) return 0;
    // Map -60 dB .. 0 dB linearly to 0..1
    return Math.max(0, Math.min(1, (db + 60) / 60));
  }

  dispose(): void {
    this.stop();
    this.melody.dispose();
    this.chord.dispose();
    this.drums.dispose();
    this.delay.dispose();
    this.reverb.dispose();
    this.meter.dispose();
  }
}
