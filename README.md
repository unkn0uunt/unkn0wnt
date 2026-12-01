# UNKN0WN T

Private alpha frontend for an engineering learning workspace.

## Run locally

Requires Node.js 20.19+ and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/`).

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Current scope

`src/data/challenges.ts` exports three static example challenges. `src/App.tsx` renders the dashboard, challenge previews, and a progress placeholder. There is no challenge detail view, submission, grading, attempt storage, or backend yet. The displayed attempt count is a static zero, not a saved learner record.
