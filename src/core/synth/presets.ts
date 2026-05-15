import * as Tone from 'tone';

export function createMelodySynth(): Tone.PolySynth {
  return new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: 'triangle' },
    envelope: { attack: 0.02, decay: 0.2, sustain: 0.2, release: 0.6 }
  });
}

export function createChordSynth(): Tone.PolySynth {
  return new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: 'sine' },
    envelope: { attack: 0.1, decay: 0.3, sustain: 0.5, release: 1.2 }
  });
}

export function createDrumSynth(): Tone.MembraneSynth {
  return new Tone.MembraneSynth({
    pitchDecay: 0.05,
    octaves: 4,
    envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 1.4 }
  });
}

export function createReverb(): Tone.Reverb {
  return new Tone.Reverb({ decay: 4, wet: 0.3 });
}

export function createDelay(): Tone.FeedbackDelay {
  return new Tone.FeedbackDelay('8n', 0.25);
}
