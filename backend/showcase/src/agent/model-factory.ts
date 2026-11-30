// ADDED: `./model-factory` is imported by the Code-tab agents (agent.ts, tools.ts,
// reasoning-agent.ts, interrupt-agent.ts) but no doc page shows it. Stand-in: the
// quickstart's model (OpenAIModel, OPENAI_API_KEY, "gpt-6-luna"), with the options the
// Code-tab callers pass (openaiApi, reasoning, openaiModelId).
import { OpenAIModel } from "@strands-agents/sdk/models/openai";

/** ADDED: header value tools.ts sends as `x-aimock-context` (the showcase's test mock). */
export const AIMOCK_CONTEXT = "strands-typescript";

export interface CreateModelOptions {
  openaiApi?: "chat" | "responses";
  reasoning?: boolean;
  openaiModelId?: string;
}

export async function createModel(options: CreateModelOptions = {}): Promise<OpenAIModel> {
  const apiKey = process.env.OPENAI_API_KEY ?? "";
  const modelId = options.openaiModelId ?? "gpt-6-luna";
  if (options.openaiApi === "chat") {
    return new OpenAIModel({ api: "chat", apiKey, modelId });
  }
  return new OpenAIModel({
    apiKey,
    modelId,
    ...(options.reasoning ? { params: { reasoning: { summary: "auto" } } } : {}),
  });
}
