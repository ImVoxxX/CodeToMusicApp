import { useEffect, useState } from 'react';

interface WaveformBarsProps {
  active: boolean;
  getLevel: () => number;
  bars?: number;
}

const IDLE_HEIGHT = 4;

export function WaveformBars({ active, getLevel, bars = 14 }: WaveformBarsProps) {
  const [heights, setHeights] = useState<number[]>(() => new Array(bars).fill(IDLE_HEIGHT));

  useEffect(() => {
    if (!active) {
      setHeights(new Array(bars).fill(IDLE_HEIGHT));
      return;
    }

    let raf = 0;
    const tick = () => {
      const level = getLevel();
      const t = performance.now() / 200;
      setHeights(prev =>
        prev.map((_, i) => {
          const variation = Math.sin(t + i * 0.7) * 0.5 + 0.5;
          const baseline = 6 + variation * 8;
          return baseline + level * 32 * variation;
        })
      );
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, getLevel, bars]);

  return (
    <div className="waveform-bars" aria-hidden="true">
      {heights.map((h, i) => (
        <div key={i} className="waveform-bar" style={{ height: `${h}px` }} />
      ))}
    </div>
  );
}
