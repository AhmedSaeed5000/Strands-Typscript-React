// Doc: https://docs.copilotkit.ai/strands-typescript/frontend-tools and /generative-ui/tool-based,
// step "Nothing to wire on the agent" (src/agent/agent.ts), verbatim below the ADDED lines.
import { createModel } from "../../showcase/src/agent/model-factory"; // ADDED: createModel is used but never imported or shown (stand-in: the quickstart model)
import { SYSTEM_PROMPT } from "./prompts"; // ADDED: the doc's prompts.ts (next step) is used without an import
import { Agent } from "@strands-agents/sdk";
import { StrandsAgent } from "@ag-ui/aws-strands";

const strandsAgent = new Agent({
  model: await createModel(),
  systemPrompt: SYSTEM_PROMPT,
  tools: [],
});

export const aguiAgent = new StrandsAgent({
  agent: strandsAgent,
  name: "chart_agent",
  description: "Renders charts from data.",
});
