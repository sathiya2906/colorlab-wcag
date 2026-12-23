# ColorLab WCAG Studio

An interactive **React + Vite** color accessibility studio built to evaluate foreground/background contrast ratios against **WCAG 2.1** standards, preview palettes under simulated color-vision deficiencies, and export ready-to-use CSS custom properties.

**Live Demo:** https://colorlab-wcag.vercel.app

## Problem & Motivation
Designers and developers often pick visually pleasing color palettes that fail contrast accessibility checks or become indistinguishable for users with red-green or blue-yellow color blindness. ColorLab WCAG Studio puts live contrast math and vision simulation side by side inside a single lightweight browser tool.

## System Flowchart
```mermaid
flowchart TD
  A["User Edits Palette Colors (Hex)"] --> B["Color-Vision Mode Selector"]
  B --> C["Normal / Deuteranopia / Protanopia / Tritanopia"]
  C --> D["RGB Matrix Transform (simulateVision)"]
  D --> E["WCAG 2.1 Relative Luminance Engine"]
  E --> F["Contrast Ratio Calculation (1:1 to 21:1)"]
  F --> G["Badge Classifier: AAA / AA / AA Large / Fail"]
  G --> H["Interactive N x N Contrast Matrix UI"]
  A --> I["One-Click :root CSS Variables Export"]
```

## Key Features
- **Live N × N Contrast Matrix:** Automatically evaluates every foreground/background pairing and displays exact ratio values (e.g., `21:1` for black on white).
- **WCAG 2.1 Compliance Badges:** Labels every pair as `AAA` (≥ 7:1), `AA` (≥ 4.5:1), `AA Large` (≥ 3:1), or `Fail`.
- **Color-Vision Simulation:** Applies 3×3 RGB projection matrices for `deuteranopia`, `protanopia`, and `tritanopia` directly before luminance computation.
- **CSS Variable Export:** Copies clean `:root { --color-1: ...; }` tokens to the clipboard in one click.
- **Pure Testable Math Module:** Decouples luminance, contrast, and vision transforms inside `src/colorMath.js` for fast unit testing.

## Project Structure
```text
colorlab-wcag/
├── index.html
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── colorMath.js
│   ├── colorMath.test.js
│   └── style.css
└── .github/workflows/ci.yml
```

## Setup, Build & Tests
```bash
npm install
npm test        # Runs 3/3 Vitest unit tests
npm run build   # Builds production bundle into dist/
npm run dev     # Starts local Vite dev server
```

## Deployment Notes
Deployed on **Vercel Hobby (Free Tier)** as a static Vite React production build.

## License
MIT License — Copyright (c) 2026 Sathiyapriya S.
