#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the doc agents will fail"
# backend/.env: read by `npx tsx --env-file=.env ...` (start-all.sh); the Strands OpenAIModel reads OPENAI_API_KEY.
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > backend/.env
# frontend/.env.local: AGENT_URL is the Code-tab routes' own override (doc default http://localhost:8000);
# here it points at the showcase agent server (backend/showcase, harness port 8112).
printf 'AGENT_URL=http://localhost:8112\n' > frontend/.env.local
# The quickstart runtime reads CPK_INTELLIGENCE_API_KEY (Threads pages need a valid one, QA-RULES §9a).
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env.local; fi
# Voice page transcription key (doc: OPENAI_TRANSCRIPTION_API_KEY), same OpenAI key.
printf 'OPENAI_TRANSCRIPTION_API_KEY=%s\n' "${OPENAI_API_KEY:-}" >> frontend/.env.local
