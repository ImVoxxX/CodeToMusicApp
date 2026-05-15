import type { MusicScore } from '@/core/mapper/types';

interface MusicCardProps {
  score: MusicScore;
}

export function MusicCard({ score }: MusicCardProps) {
  const durationSec = score.totalBeats * (60 / score.bpm);

  return (
    <section className="card">
      <header className="card-header">
        <div className="card-header-title">
          <span className="pip" style={{ background: 'var(--stage-mapper)' }} />
          <span style={{ color: 'var(--stage-mapper)' }}>MUSICAL · MAP</span>
        </div>
        <span className="card-header-meta">03</span>
      </header>
      <div className="card-body">
        <div className="stat-grid">
          <Row label="Tempo" value={`${score.bpm} BPM`} />
          <Row label="Scale" value={score.isMinor ? 'C minor pentatonic' : 'C major pentatonic'} />
          <Row label="Notes" value={String(score.notes.length)} />
          <Row label="Reverb wet" value={`${Math.round(score.reverbWet * 100)}%`} />
          <Row label="Duration" value={`${durationSec.toFixed(1)}s`} />
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat-row">
      <span className="stat-label">{label}</span>
      <span className="stat-value mapper">{value}</span>
    </div>
  );
}
