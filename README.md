# Strands-Typscript-React: CopilotKit docs QA (AWS Strands, TypeScript, React)

QA harness for https://docs.copilotkit.ai/strands-typescript (TypeScript tab only). Every reachable doc page has a route in a real Next.js app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
backend/        Strands agents over AG-UI (Node, npx tsx): main.ts 8111 (quickstart), showcase/ 8112 (Code-tab agents), pages/ 8113 (prose-snippet agents)
frontend/       Next.js app (3110), one route per doc page; Copilot Runtime at /api/copilotkit*
autorecorder/   clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. `backend/.env`: `OPENAI_API_KEY=...`; `frontend/.env.local`: `AGENT_URL=http://localhost:8112` (+ `CPK_INTELLIGENCE_API_KEY`, `OPENAI_TRANSCRIPTION_API_KEY`; see `.env.example`).
2. `cd backend && npm install`, `cd frontend && npm install`, then `bash start-all.sh`.
3. Open http://localhost:3110 (quickstart) or http://localhost:3110/<route>.
