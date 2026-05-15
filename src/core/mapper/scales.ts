const PENTATONIC_MAJOR = ['C', 'D', 'E', 'G', 'A'];
const PENTATONIC_MINOR = ['C', 'Eb', 'F', 'G', 'Bb'];
const OCTAVES = [3, 4, 5, 6];

export function pentatonicNote(stepIndex: number, isMinor = false): string {
  const scale = isMinor ? PENTATONIC_MINOR : PENTATONIC_MAJOR;
  const total = scale.length * OCTAVES.length;
  const clamped = Math.max(0, Math.min(stepIndex, total - 1));
  const note = scale[clamped % scale.length];
  const octave = OCTAVES[Math.floor(clamped / scale.length)];
  return `${note}${octave}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
