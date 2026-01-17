import { generateText, stepCountIs } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { mcpTools } from "../mcp/tools";
import { SYSTEM_PROMPT } from "./system-prompt";

const openrouter = createOpenRouter({
  apiKey: process.env.OPEN_ROUTER_API_KEY,
});

const model = openrouter("openai/gpt-4o-mini");

export interface ToolCall {
  name: string;
  input: Record<string, unknown>;
  output: unknown;
}

export interface ProcessResult {
  text: string;
  steps: Array<{
    text: string;
    reasoning: string;
    toolCalls: ToolCall[];
  }>;
}

export async function processRequest(userRequest: string): Promise<ProcessResult> {
  const result = await generateText({
    model,
    system: SYSTEM_PROMPT,
    prompt: userRequest,
    tools: mcpTools,
    stopWhen: stepCountIs(10),
  });

  const steps = result.steps.map((step) => ({
    text: step.text || "",
    reasoning: step.reasoningText || "",
    toolCalls: (step.toolCalls || []).map((tc) => ({
      name: tc.toolName,
      input: (tc as { input?: Record<string, unknown> }).input || {},
      output: step.toolResults?.find((tr) => tr.toolCallId === tc.toolCallId)?.output,
    })),
  }));

  return {
    text: result.text,
    steps,
  };
}
