import type { MusicScore } from '@/core/mapper/types';
import { WaveformBars } from './WaveformBars';

interface PlaybackControlsProps {
  isPlaying: boolean;
  disabled: boolean;
  score: MusicScore;
  parseError: string | null;
  getMeter: () => number;
  onToggle: () => void;
}

export function PlaybackControls({
  isPlaying,
  disabled,
  score,
  parseError,
  getMeter,
  onToggle
}: PlaybackControlsProps) {
  const durationSec = score.totalBeats * (60 / score.bpm);

  return (
    <section className="card playback-card">
      <header className="card-header">
        <div className="card-header-title">
          <span className="pip" style={{ background: 'var(--stage-output)' }} />
          <span style={{ color: 'var(--stage-output)' }}>OUTPUT · STREAM</span>
        </div>
        <span className="card-header-meta">05</span>
      </header>
      <div className="card-body">
        <button
          type="button"
          className={`play-btn ${isPlaying ? 'playing' : ''}`}
          onClick={onToggle}
          disabled={disabled}
        >
          <span className={`play-btn-icon ${isPlaying ? 'pause' : 'play'}`} aria-hidden="true" />
          <span>{isPlaying ? 'STOP' : 'COMPILE & PLAY'}</span>
        </button>

        <WaveformBars active={isPlaying} getLevel={getMeter} />

        <p className="playback-meta">
          {score.notes.length} notes · {durationSec.toFixed(1)}s @ {score.bpm} BPM
        </p>

        {parseError && (
          <div className="error-banner" role="alert">
            <strong>PARSE ERROR</strong>
            <span style={{ marginLeft: 6 }}>{parseError}</span>
          </div>
        )}
      </div>
    </section>
  );
}
