import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';
import type { CodeTemplate, Language } from './templates';

interface CodePanelProps {
  code: string;
  language: Language;
  templates: CodeTemplate[];
  templateId: string;
  onCodeChange: (code: string) => void;
  onTemplateChange: (id: string) => void;
}

const editorTheme = EditorView.theme({
  '&': { backgroundColor: 'transparent' },
  '.cm-line': { padding: '0 16px' }
});

export function CodePanel({
  code,
  language,
  templates,
  templateId,
  onCodeChange,
  onTemplateChange
}: CodePanelProps) {
  const active = templates.find((t) => t.id === templateId);

  return (
    <section className="card code-panel">
      <header className="card-header">
        <div className="card-header-title">
          <span className="pip" style={{ background: 'var(--text-secondary)' }} />
          <span>01 · SOURCE</span>
          {active && <span className="template-vibe">{active.vibe}</span>}
        </div>
        <div className="template-picker">
          <span className="template-picker-label">TEMPLATE</span>
          <select
            className="template-select"
            value={templateId}
            onChange={(e) => onTemplateChange(e.target.value)}
            aria-label="Select template"
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} · .{t.language === 'typescript' ? 'TS' : 'JS'}
              </option>
            ))}
          </select>
        </div>
      </header>
      <div className="code-editor-wrap">
        <CodeMirror
          value={code}
          onChange={onCodeChange}
          theme={oneDark}
          height="100%"
          extensions={[
            javascript({ typescript: language === 'typescript', jsx: true }),
            editorTheme
          ]}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightSpecialChars: true,
            history: true,
            foldGutter: true,
            drawSelection: true,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            syntaxHighlighting: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: false,
            highlightActiveLine: true,
            highlightSelectionMatches: true
          }}
        />
      </div>
    </section>
  );
}
