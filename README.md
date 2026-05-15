# Code → Music Compiler

Compile source code into music. Source is parsed into an AST with [@babel/parser](https://babeljs.io/docs/babel-parser), AST events are mapped onto a pentatonic scale, and the resulting score is synthesized in the browser with [Tone.js](https://tonejs.github.io/) over the Web Audio API.

> **Personal portfolio project** — this repository was built by Nicolas Benedetti as a personal portfolio piece to explore AST traversal, audio synthesis, and front-end engineering. It is not a commercial product and is not intended for production use.

## How it works

```
source code  ──►  @babel/parser  ──►  AST walker  ──►  music mapper  ──►  Tone.js  ──►  Web Audio
                                      (events)        (pentatonic         (synth +
                                                       scale + BPM)        reverb)
```

- **Functions** become melodic notes, pitched by nesting depth.
- **Branches** (`if`, `switch`, ternary) become two-note chords.
- **Loops** add a 16th-note drum + melody pattern.
- **Calls / returns / variables / `await`** add shorter ornamental notes.
- **Comment density** drives reverb wetness; **function count** drives BPM; **parse errors or many branches** flip the scale to minor.

See [src/core/mapper/musicMapper.ts](src/core/mapper/musicMapper.ts) for the full mapping.

## Stack

React · TypeScript · Vite · Tone.js · CodeMirror 6 · @babel/parser · Web Audio API

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # start Vite dev server
npm run build      # type-check + production build
npm run preview    # preview the production build
npm run typecheck  # tsc --noEmit
```

## Project structure

```
src/
  core/
    parser/   AST parsing and walking
    mapper/   AST → musical score (pentatonic scales, BPM, dynamics)
    synth/    Tone.js audio engine and instrument presets
  features/
    editor/     CodeMirror panel and code templates
    pipeline/   Stats and music score visualizations
    playback/   Transport controls and waveform meter
  hooks/      React hooks wiring analysis and audio
  styles/     Global CSS and design tokens
```

---

## Legal

### License

This project is released under the [MIT License](LICENSE). You are free to use, copy, modify, and distribute the source under the terms of that license. The software is provided **"as is", without warranty of any kind**, express or implied.

If a `LICENSE` file is not yet present in the repository, the intent of the author is for the MIT License to apply; the canonical text is available at <https://opensource.org/license/mit>.

### Third-party software

This project depends on open-source libraries that are each distributed under their own licenses. The licenses remain with the upstream projects; nothing in this repository overrides them. Notable runtime dependencies:

- **React**, **React DOM** — MIT (© Meta Platforms, Inc. and affiliates)
- **Tone.js** — MIT (© Yotam Mann)
- **@babel/parser** — MIT (© the Babel project)
- **CodeMirror 6** (`@codemirror/*`, `@uiw/react-codemirror`) — MIT
- **Vite**, **@vitejs/plugin-react**, **TypeScript** — MIT / Apache-2.0 (build-time only)

Full license texts ship inside each package under `node_modules/<package>/LICENSE`.

### Fonts

The UI uses **JetBrains Mono**, loaded from [Google Fonts](https://fonts.google.com/specimen/JetBrains+Mono) and distributed under the [SIL Open Font License 1.1](https://scripts.sil.org/OFL).

### Audio output

Audio is synthesized in real time from user-provided code. No copyrighted musical material is bundled, sampled, or reproduced. Output is procedurally generated from the AST mapping described above.

### User code & data

The application runs entirely client-side. Code entered into the editor is parsed and processed in your browser; it is not transmitted to any server by this project. Hosting providers, browser extensions, or third-party tooling may apply their own data handling — this notice covers only the code in this repository.

### Disclaimer

This is a personal, non-commercial portfolio project intended for demonstration and educational purposes. It is not affiliated with, endorsed by, or sponsored by any of the libraries, vendors, or trademark holders referenced above. All product names, logos, and brands are property of their respective owners.

---

Built by **Nicolas Benedetti**.
