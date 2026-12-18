import { useEffect, useState } from 'react';
import './CodeEditor.css';

const CODE_FILES = [
  {
    name: 'Hero.jsx',
    terminal: [
      '$ npm run dev',
      'VITE ready in 420ms',
      'Local: http://localhost:5173/',
    ],
    lines: [
      'import React from "react";',
      '',
      'const Hero = () => {',
      '  return (',
      '    <section className="hero">',
      '      <h1>',
      '        Think Bigger.',
      '        Build Smarter.',
      '        Grow Faster.',
      '      </h1>',
      '      <p>Turning ideas into digital experiences.</p>',
      '      <button>Let\'s Talk</button>',
      '    </section>',
      '  );',
      '};',
      '',
      'export default Hero;',
    ],
  },
  {
    name: 'Home.jsx',
    terminal: [
      '$ npm run dev',
      'VITE ready in 420ms',
      'Local: http://localhost:5173/',
    ],
    lines: [
      'import Navbar from "../components/Navbar";',
      'import Hero from "../components/Hero";',
      '',
      'export default function Home() {',
      '  return (',
      '    <main className="home-page">',
      '      <Navbar />',
      '      <Hero />',
      '    </main>',
      '  );',
      '}',
    ],
  },
  {
    name: 'App.jsx',
    terminal: [
      '$ npm run build',
      'vite v6.4.6 building for production...',
      '✓ 154 modules transformed.',
    ],
    lines: [
      'import { BrowserRouter, Route, Routes } from "react-router-dom";',
      'import Home from "./pages/Home";',
      '',
      'export default function App() {',
      '  return (',
      '    <BrowserRouter>',
      '      <Routes>',
      '        <Route path="/" element={<Home />} />',
      '      </Routes>',
      '    </BrowserRouter>',
      '  );',
      '}',
    ],
  },
];

const EXPLORER_TREE = [
  { label: '▾ SAREN-TECH', indent: 0, folder: true },
  { label: '▾ src', indent: 1, folder: true },
  { label: '▾ components', indent: 2, folder: true },
  { label: 'Navbar.jsx', indent: 3, file: 'Navbar.jsx' },
  { label: 'Hero.jsx', indent: 3, file: 'Hero.jsx' },
  { label: '▾ pages', indent: 2, folder: true },
  { label: 'Home.jsx', indent: 3, file: 'Home.jsx' },
  { label: 'App.jsx', indent: 2, file: 'App.jsx' },
  { label: 'main.jsx', indent: 2, file: 'main.jsx' },
  { label: '▸ public', indent: 1, folder: true },
  { label: 'package.json', indent: 1, file: 'package.json' },
];

function tokenizeLine(line) {
  const tokens = [];
  const regex =
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:import|from|function|return|export|default|const|let|var)\b|\b(?:React|Hero|Home|App|BrowserRouter|Routes|Route|Navbar)\b|<\/?[A-Za-z0-9]+|\/?>|[{}()[\].,:;=&]|#[0-9a-fA-F]{3,6}|\s+|[^\s"'{}()[\].,:;=&<>]+)/g;
  let match;
  while ((match = regex.exec(line)) !== null) {
    const word = match[0];
    let cls = 'tok-plain';
    if (word.startsWith('"') || word.startsWith("'")) cls = 'tok-str';
    else if (
      /^(import|from|function|return|export|default|const|let|var)$/.test(
        word
      )
    ) {
      cls = 'tok-kw';
    } else if (
      /^(React|Hero|Home|App|BrowserRouter|Routes|Route|Navbar)$/.test(word)
    ) {
      cls = 'tok-fn';
    } else if (word.startsWith('<') || word === '/>' || word === '>') {
      cls = 'tok-tag';
    }
    tokens.push({ text: word, cls });
  }
  return tokens;
}

export default function CodeEditor({ visible }) {
  const [fileIdx, setFileIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const file = CODE_FILES[fileIdx];
  const fullText = file.lines.join('\n');

  useEffect(() => {
    if (!visible) return undefined;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduced) {
      setCharCount(fullText.length);
      return undefined;
    }

    let timeoutId;
    if (charCount < fullText.length) {
      const nextChar = fullText[charCount];
      const delay = nextChar === '\n' ? 110 : 24 + Math.random() * 28;
      timeoutId = window.setTimeout(() => {
        setCharCount((c) => c + 1);
      }, delay);
    } else {
      timeoutId = window.setTimeout(() => {
        setFileIdx((i) => (i + 1) % CODE_FILES.length);
        setCharCount(0);
      }, 1600);
    }

    return () => window.clearTimeout(timeoutId);
  }, [visible, charCount, fullText]);

  const visibleLines = fullText.slice(0, charCount).split('\n');
  const lastRow = visibleLines.length;
  const lastCol = (visibleLines[visibleLines.length - 1] || '').length + 1;
  const progressRatio = fullText.length > 0 ? charCount / fullText.length : 1;
  const visibleTermCount = Math.max(
    1,
    Math.ceil(progressRatio * file.terminal.length)
  );

  return (
    <div className={`vscode-root${visible ? ' is-visible' : ''}`}>
      {/* Title Bar */}
      <div className="vscode-titlebar">
        <div className="vscode-dots" aria-hidden="true">
          <span className="vscode-dot dot-red" />
          <span className="vscode-dot dot-yellow" />
          <span className="vscode-dot dot-green" />
        </div>
        <span className="vscode-title">
          SAREN-TECH — {file.name} — Visual Studio Code
        </span>
      </div>

      {/* Main Workbench */}
      <div className="vscode-workbench">
        {/* Activity Bar */}
        <div className="vscode-activity" aria-hidden="true">
          <span className="vscode-act-item is-active" />
          <span className="vscode-act-item" />
          <span className="vscode-act-item" />
        </div>

        {/* File Explorer */}
        <aside className="vscode-sidebar" aria-label="Explorer">
          <p className="vscode-sidebar-title">EXPLORER</p>
          <ul className="vscode-tree">
            {EXPLORER_TREE.map((node) => {
              const isActive = node.file === file.name;
              return (
                <li
                  key={node.label}
                  className={`vscode-tree-item indent-${node.indent}${
                    node.folder ? ' is-folder' : ''
                  }${isActive ? ' is-active' : ''}`}
                >
                  {node.label}
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Editor + Terminal */}
        <div className="vscode-main">
          <div className="vscode-tabs">
            {CODE_FILES.map((f, idx) => (
              <span
                key={f.name}
                className={`vscode-tab${idx === fileIdx ? ' is-active' : ''}`}
              >
                {f.name}
              </span>
            ))}
          </div>

          <div className="vscode-code-area">
            {visibleLines.slice(-11).map((lineText, idx, arr) => {
              const lineNum = visibleLines.length - arr.length + idx + 1;
              const isCurrent = idx === arr.length - 1;
              return (
                <div
                  key={lineNum}
                  className={`vscode-code-line${isCurrent ? ' is-current' : ''}`}
                >
                  <span className="vscode-line-num">{lineNum}</span>
                  <code className="vscode-line-text">
                    {tokenizeLine(lineText).map((tok, tIdx) => (
                      <span key={tIdx} className={tok.cls}>
                        {tok.text}
                      </span>
                    ))}
                    {isCurrent && <span className="vscode-cursor" />}
                  </code>
                </div>
              );
            })}
          </div>

          <div className="vscode-terminal">
            <div className="vscode-term-head">TERMINAL</div>
            <div className="vscode-term-body">
              {file.terminal.slice(0, visibleTermCount).map((tLine) => (
                <p
                  key={tLine}
                  className={`vscode-term-line${
                    tLine.startsWith('$')
                      ? ' is-cmd'
                      : tLine.includes('ready') || tLine.includes('✓')
                        ? ' is-ok'
                        : ' is-url'
                  }`}
                >
                  {tLine}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="vscode-statusbar">
        <span className="vscode-status-brand">SAREN TECH</span>
        <span className="vscode-status-branch">main*</span>
        <span className="vscode-status-pos">
          Ln {lastRow}, Col {lastCol} &nbsp; UTF-8 &nbsp; JSX
        </span>
      </div>
    </div>
  );
}
