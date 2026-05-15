import { useCallback, useState } from 'react';
import { CodePanel } from './features/editor/CodePanel';
import {
  TEMPLATES,
  DEFAULT_TEMPLATE_ID,
  getTemplate
} from './features/editor/templates';
import { StatsCard } from './features/pipeline/StatsCard';
import { MusicCard } from './features/pipeline/MusicCard';
import { PlaybackControls } from './features/playback/PlaybackControls';
import { useCodeAnalysis } from './hooks/useCodeAnalysis';
import { useAudioEngine } from './hooks/useAudioEngine';

export function App() {
  const [templateId, setTemplateId] = useState<string>(DEFAULT_TEMPLATE_ID);
  const [code, setCode] = useState<string>(() => getTemplate(DEFAULT_TEMPLATE_ID).code);
  const [isPlaying, setIsPlaying] = useState(false);

  const { analysis, score } = useCodeAnalysis(code);
  const engine = useAudioEngine();

  const language = getTemplate(templateId).language;

  const handleTemplateChange = (id: string) => {
    setTemplateId(id);
    setCode(getTemplate(id).code);
  };

  const handleToggle = useCallback(async () => {
    if (isPlaying) {
      engine.stop();
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    try {
      await engine.play(score, () => setIsPlaying(false));
    } catch (err) {
      console.error('[audio]', err);
      setIsPlaying(false);
    }
  }, [engine, isPlaying, score]);

  const getMeter = useCallback(() => engine.getMeter(), [engine]);

  const playbackDisabled = score.notes.length === 0;

  return (
    <div className="app">
      <header className="header">
        <div className="header-dots">
          <span className="header-dot cyan" />
          <span className="header-dot green" />
          <span className="header-dot amber" />
        </div>
        <span className="header-eyebrow">CODE → MUSIC COMPILER · PIPELINE TOPOLOGY</span>
        <span className="header-byline">
          <span className="header-byline-prefix">by</span> Nicolas Benedetti
        </span>
        <span className="header-version">v1.0</span>
      </header>

      <main className="main">
        <CodePanel
          code={code}
          language={language}
          templates={TEMPLATES}
          templateId={templateId}
          onCodeChange={setCode}
          onTemplateChange={handleTemplateChange}
        />

        <aside className="pipeline-panel">
          <StatsCard analysis={analysis} />
          <MusicCard score={score} />
          <PlaybackControls
            isPlaying={isPlaying}
            disabled={playbackDisabled}
            score={score}
            parseError={analysis.parseError}
            getMeter={getMeter}
            onToggle={handleToggle}
          />
        </aside>
      </main>

      <footer className="footer">
        <span>STACK</span>
        <div className="stack-chips">
          <span className="stack-chip">React</span>
          <span className="stack-chip">TypeScript</span>
          <span className="stack-chip">Tone.js</span>
          <span className="stack-chip">CodeMirror 6</span>
          <span className="stack-chip">Web Audio API</span>
          <span className="stack-chip">@babel/parser</span>
          <span className="stack-chip">Vite</span>
        </div>
        <span>BUILD · DEPLOY · STREAM</span>
      </footer>
    </div>
  );
}
