export type Instrument = 'melody' | 'drum' | 'chord';

export interface MusicNote {
  time: number;
  pitch: string;
  duration: string;
  velocity: number;
  instrument: Instrument;
}

export interface MusicScore {
  bpm: number;
  reverbWet: number;
  isMinor: boolean;
  totalBeats: number;
  notes: MusicNote[];
}
