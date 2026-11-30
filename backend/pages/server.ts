// ADDED: serves the agents that the guide pages' own prose gives (as opposed to the Code-tab
// showcase agents in ../showcase). No page shows how to serve them; mounted like the quickstart's
// createStrandsApp, one path per agent. CHANGED: port 8113 (never 8000, QA-RULES §4).
import express from "express";
import { addPing, addStrandsExpressEndpoint } from "@ag-ui/aws-strands/server";
import { aguiAgent as chartAgent } from "./chart-agent/agent"; // frontend-tools, generative-ui/tool-based

const PORT = Number(process.env.PORT ?? 8113);
const app = express();
const bodyParser = express.json({ limit: "50mb" });
addStrandsExpressEndpoint(app, chartAgent, { path: "/chart-agent", bodyParser });
addPing(app, "/ping");
app.get("/", (_req, res) => {
  res.json({ status: "ok", mounts: ["/chart-agent"] });
});
app.listen(PORT, () => {
  console.log(`[pages] listening on http://localhost:${PORT}`);
});
