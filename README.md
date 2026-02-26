# Job Notification App — Design System

Premium SaaS design system foundation. No product features; layout, tokens, and components only.

## Design philosophy

- **Calm, intentional, coherent, confident** — not flashy, playful, or hackathon-style
- No gradients, glassmorphism, neon colors, or animation noise
- **Colors:** Background `#F7F6F3`, text `#111111`, accent `#8B0000`, success (muted green), warning (muted amber) — max 4 in use
- **Typography:** Serif headings (Libre Baskerville), sans body (Source Sans 3), 16–18px, line-height 1.6–1.8, max text width 720px
- **Spacing:** 8px, 16px, 24px, 40px, 64px only
- **Transitions:** 150–200ms ease-in-out, no bounce or parallax

## Layout structure

Every page follows:

1. **Top Bar** — App name (left), Step X / Y (center), Status badge (right)
2. **Context Header** — Large serif headline + one-line subtext
3. **Primary Workspace (70%)** + **Secondary Panel (30%)**
4. **Proof Footer** — Checklist: UI Built, Logic Working, Test Passed, Deployed

## Usage

```js
import {
  Layout,
  TopBar,
  ContextHeader,
  PrimaryWorkspace,
  SecondaryPanel,
  ProofFooter,
  Button,
  Card,
  Input,
  CopyablePrompt,
  ErrorMessage,
  EmptyState,
} from './design-system'
```

Tokens: `src/design-system/tokens.js`  
Global CSS: `src/design-system/global.css`

## Run

```bash
npm install
npm run dev
```

Open the app to see the full layout and component showcase.
