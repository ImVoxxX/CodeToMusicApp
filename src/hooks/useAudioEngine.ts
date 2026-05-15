import { useEffect, useMemo, useRef } from 'react';
import { AudioEngine } from '@/core/synth/audioEngine';
import type { MusicScore } from '@/core/mapper/types';

export interface AudioEngineHandle {
  play: (score: MusicScore, onComplete?: () => void) => Promise<void>;
  stop: () => void;
  getMeter: () => number;
}

/**
 * Lazily instantiates the AudioEngine on first interaction.
 * Lazy init avoids creating an AudioContext before user gesture,
 * which would be suspended on most browsers anyway.
 */
export function useAudioEngine(): AudioEngineHandle {
  const ref = useRef<AudioEngine | null>(null);

  useEffect(() => {
    return () => {
      if (ref.current) {
        ref.current.dispose();
        ref.current = null;
      }
    };
  }, []);

  return useMemo<AudioEngineHandle>(
    () => ({
      play: async (score, onComplete) => {
        if (!ref.current) ref.current = new AudioEngine();
        await ref.current.play(score, onComplete);
      },
      stop: () => {
        ref.current?.stop();
      },
      getMeter: () => ref.current?.getMeter() ?? 0
    }),
    []
  );
}
