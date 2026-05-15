import type { AstAnalysis, AstEvent } from '../parser/types';
import { clamp, pentatonicNote } from './scales';
import type { MusicNote, MusicScore } from './types';

const STEP = 0.25; // 16th-note units

export function mapToMusic(analysis: AstAnalysis): MusicScore {
  const isMinor = analysis.parseError !== null || analysis.branchCount > 5;
  const bpm = Math.round(clamp(80 + analysis.functionCount * 8, 70, 180));
  const reverbWet = clamp(
    0.15 + (analysis.commentCount / Math.max(analysis.lineCount, 1)) * 0.6,
    0.15,
    0.7
  );

  const lineDensity = clamp(analysis.lineCount / 30, 0.3, 1);
  const baseVelocity = 0.4 + lineDensity * 0.4;

  const notes: MusicNote[] = [];
  let time = 0;

  for (const event of analysis.events) {
    time = appendNotes(notes, event, time, isMinor, baseVelocity);
  }

  if (notes.length === 0) {
    for (let i = 0; i < 4; i++) {
      notes.push({
        time: i * STEP * 2,
        pitch: pentatonicNote(i + 4, isMinor),
        duration: '8n',
        velocity: 0.55,
        instrument: 'melody'
      });
    }
    time = STEP * 8;
  }

  return {
    bpm,
    reverbWet,
    isMinor,
    totalBeats: Math.max(time, 4),
    notes
  };
}

function appendNotes(
  notes: MusicNote[],
  event: AstEvent,
  time: number,
  isMinor: boolean,
  baseVelocity: number
): number {
  switch (event.type) {
    case 'function': {
      notes.push({
        time,
        pitch: pentatonicNote(event.depth + 4, isMinor),
        duration: '4n',
        velocity: clamp(baseVelocity + 0.2, 0, 1),
        instrument: 'melody'
      });
      return time + STEP * 2;
    }

    case 'branch': {
      const root = event.depth + 2;
      notes.push({
        time,
        pitch: pentatonicNote(root, isMinor),
        duration: '4n',
        velocity: baseVelocity,
        instrument: 'chord'
      });
      notes.push({
        time,
        pitch: pentatonicNote(root + 2, isMinor),
        duration: '4n',
        velocity: baseVelocity * 0.85,
        instrument: 'chord'
      });
      return time + STEP * 2;
    }

    case 'loop': {
      for (let i = 0; i < 4; i++) {
        notes.push({
          time: time + i * STEP,
          pitch: i % 2 === 0 ? 'C2' : 'G2',
          duration: '16n',
          velocity: clamp(baseVelocity + 0.1, 0, 1),
          instrument: 'drum'
        });
        notes.push({
          time: time + i * STEP,
          pitch: pentatonicNote(event.depth + i, isMinor),
          duration: '16n',
          velocity: baseVelocity,
          instrument: 'melody'
        });
      }
      return time + STEP * 4;
    }

    case 'call': {
      notes.push({
        time,
        pitch: pentatonicNote(event.depth, isMinor),
        duration: '16n',
        velocity: clamp(baseVelocity - 0.1, 0, 1),
        instrument: 'melody'
      });
      return time + STEP;
    }

    case 'return': {
      notes.push({
        time,
        pitch: pentatonicNote(Math.max(event.depth - 2, 0), isMinor),
        duration: '4n',
        velocity: clamp(baseVelocity + 0.1, 0, 1),
        instrument: 'melody'
      });
      return time + STEP * 2;
    }

    case 'variable':
    case 'await': {
      notes.push({
        time,
        pitch: pentatonicNote(event.depth + 1, isMinor),
        duration: '16n',
        velocity: clamp(baseVelocity - 0.15, 0, 1),
        instrument: 'melody'
      });
      return time + STEP;
    }

    default:
      return time;
  }
}
