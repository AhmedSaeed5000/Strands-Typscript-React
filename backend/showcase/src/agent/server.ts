// ADDED: the Code tabs name `src/agent/server.ts` ("Dedicated backend agent mounted at
// /declarative-gen-ui (see src/agent/server.ts)") but no page shows it. This stand-in mounts
// the Code-tab agent factories (agent.ts, reasoning-agent.ts, interrupt-agent.ts) at the
// sub-paths the Code-tab Next.js routes call (`${AGENT_URL}/`, `${AGENT_URL}/interrupt/`, ...).
// CHANGED: port 8112 (the showcase's port 8000 is never used here, QA-RULES §4); the routes
// reach it through AGENT_URL=http://localhost:8112 in frontend/.env.local (their own override).
import express from "express";
import type { StrandsAgent } from "@ag-ui/aws-strands";
import { addPing, addStrandsExpressEndpoint } from "@ag-ui/aws-strands/server";
import {
  buildA2uiDynamicAgent,
  buildA2uiFixedSchemaAgent,
  buildByocHashbrownAgent,
  buildByocJsonRenderAgent,
  buildShowcaseAgent,
  buildVoiceAgent,
} from "./agent";
import { buildReasoningAgent, buildReasoningChainAgent } from "./reasoning-agent";
import { buildInterruptAgent } from "./interrupt-agent";

const PORT = Number(process.env.PORT ?? 8112);

const mounts: Array<[string, () => Promise<StrandsAgent>]> = [
  ["/", () => buildShowcaseAgent()],
  ["/interrupt", () => buildInterruptAgent()],
  ["/reasoning", () => buildReasoningAgent()],
  ["/reasoning-chain", () => buildReasoningChainAgent()],
  ["/declarative-gen-ui", () => buildA2uiDynamicAgent()],
  ["/a2ui-fixed-schema", () => buildA2uiFixedSchemaAgent()],
  ["/byoc-hashbrown", () => buildByocHashbrownAgent()],
  ["/byoc-json-render", () => buildByocJsonRenderAgent()],
  ["/voice", () => buildVoiceAgent()],
];

const app = express();
const bodyParser = express.json({ limit: "50mb" });
for (const [path, build] of mounts) {
  try {
    addStrandsExpressEndpoint(app, await build(), { path, bodyParser });
    console.log(`[showcase] mounted ${path}`);
  } catch (err) {
    console.error(`[showcase] FAILED ${path}:`, err);
  }
}
addPing(app, "/ping");
app.get("/", (_req, res) => {
  res.json({ status: "ok", mounts: mounts.map(([p]) => p) });
});
app.listen(PORT, () => {
  console.log(`[showcase] listening on http://localhost:${PORT}`);
});
