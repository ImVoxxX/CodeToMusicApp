import type { AstAnalysis } from '@/core/parser/types';

interface StatsCardProps {
  analysis: AstAnalysis;
}

export function StatsCard({ analysis }: StatsCardProps) {
  return (
    <section className="card">
      <header className="card-header">
        <div className="card-header-title">
          <span className="pip" style={{ background: 'var(--stage-parser)' }} />
          <span style={{ color: 'var(--stage-parser)' }}>AST · PARSE</span>
        </div>
        <span className="card-header-meta">02</span>
      </header>
      <div className="card-body">
        <div className="stat-grid">
          <StatRow label="Functions" value={analysis.functionCount} />
          <StatRow label="Loops" value={analysis.loopCount} />
          <StatRow label="Branches" value={analysis.branchCount} />
          <StatRow label="Call expressions" value={analysis.callCount} />
          <StatRow label="Comments" value={analysis.commentCount} />
          <StatRow label="Max depth" value={analysis.maxDepth} />
          <StatRow label="Lines" value={analysis.lineCount} />
        </div>
      </div>
    </section>
  );
}

function StatRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="stat-row">
      <span className="stat-label">{label}</span>
      <span className="stat-value parser">{value}</span>
    </div>
  );
}
