import React, { useState } from 'react';
import { contrastRatio, simulateVision, wcagBadge } from './colorMath.js';

const PRESETS = ['#1f131b', '#881337', '#be123c', '#fda4af', '#fff1f2', '#ffffff'];

export default function App() {
  const [colors, setColors] = useState(PRESETS);
  const [mode, setMode] = useState('normal');
  const [copied, setCopied] = useState(false);

  const updateColor = (idx, val) => {
    setColors((prev) => prev.map((c, i) => (i === idx ? val : c)));
  };

  const exportCss = () => {
    const vars = colors.map((c, i) => `  --color-${i + 1}: ${c};`).join('\n');
    navigator.clipboard?.writeText(`:root {\n${vars}\n}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="page">
      <header className="top">
        <div>
          <p className="eyebrow">ACCESSIBILITY DESIGN UTILITY</p>
          <h1>ColorLab WCAG Studio</h1>
          <p className="sub">Live contrast matrix, color-vision simulation, and CSS variable export.</p>
        </div>
        <button className="export-btn" onClick={exportCss}>
          {copied ? 'Copied CSS ✓' : 'Copy CSS Variables'}
        </button>
      </header>

      <section className="controls">
        <div className="swatches">
          {colors.map((hex, i) => (
            <label key={i} className="swatch">
              <input type="color" value={hex} onChange={(e) => updateColor(i, e.target.value)} />
              <span className="hex">{hex.toUpperCase()}</span>
            </label>
          ))}
        </div>
        <div className="modes">
          {['normal', 'deuteranopia', 'protanopia', 'tritanopia'].map((m) => (
            <button key={m} className={mode === m ? 'tab active' : 'tab'} onClick={() => setMode(m)}>
              {m}
            </button>
          ))}
        </div>
      </section>

      <section className="matrix-wrap">
        <table className="matrix">
          <thead>
            <tr><th>FG / BG</th>{colors.map((bg, i) => <th key={i}>{bg.toUpperCase()}</th>)}</tr>
          </thead>
          <tbody>
            {colors.map((fg, r) => (
              <tr key={r}>
                <th>{fg.toUpperCase()}</th>
                {colors.map((bg, c) => {
                  const sFg = simulateVision(fg, mode);
                  const sBg = simulateVision(bg, mode);
                  const ratio = contrastRatio(sFg, sBg);
                  const badge = wcagBadge(ratio);
                  return (
                    <td key={c} style={{ background: sBg, color: sFg }}>
                      <div className="ratio">{ratio}:1</div>
                      <span className={`badge ${badge.replace(' ', '-').toLowerCase()}`}>{badge}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
