#!/usr/bin/env bash
# HARNESS: starts Strands-Typscript-React on its harness ports (QA-RULES §4: never 3000/8000).
#   8111 quickstart agent (backend/main.ts; doc port 8000, doc command `npx tsx main.ts`)
#        CHANGED: `--env-file=.env` added: the doc says `export OPENAI_API_KEY=...` and never loads a .env.
#   8112 showcase agent server (backend/showcase: the Code-tab agents, mounted as the Code-tab routes expect)
#   8113 page agents the guide pages' own prose gives (backend/pages)
#   3110 Next.js frontend; Copilot Runtime at /api/copilotkit (AGENT_URL in frontend/.env.local)
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && npx tsx --env-file=.env main.ts > ../logs/backend-8111.log 2>&1) &
# ── PAGE AGENTS: one line per page backend (ports 8112-8113)
(cd backend && npx tsx --env-file=.env showcase/src/agent/server.ts > ../logs/backend-8112.log 2>&1) &  # Code-tab showcase agents
(cd backend && npx tsx --env-file=.env pages/server.ts > ../logs/backend-8113.log 2>&1) &  # prose-snippet page agents
# ── END PAGE AGENTS
(cd frontend && npm run dev > ../logs/frontend-3110.log 2>&1) &
wait
