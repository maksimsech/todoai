"use server";

import { processRequest, type ProcessResult } from "@/lib/core/ai-processor";
import { revalidatePath } from "next/cache";

export type ActionResult = {
  data: unknown;
  logs: ProcessResult["steps"];
};

async function executeAction(prompt: string): Promise<ActionResult> {
  const result = await processRequest(prompt);
  return {
    data: JSON.parse(result.text),
    logs: result.steps,
  };
}

export async function listTodos(): Promise<ActionResult> {
  return executeAction("List all TODO items.");
}

export async function getTodo(id: string): Promise<ActionResult> {
  return executeAction(`Get the TODO item with ID: ${id}`);
}

export async function createTodo(title: string, description: string): Promise<ActionResult> {
  const result = await executeAction(
    `Create a new TODO item with title: "${title}" and description: "${description}"`
  );
  revalidatePath("/");
  return result;
}

export async function updateTodo(
  id: string,
  title?: string,
  description?: string
): Promise<ActionResult> {
  let updateRequest = `Update the TODO item with ID: ${id}`;
  if (title !== undefined) {
    updateRequest += `, set title to: "${title}"`;
  }
  if (description !== undefined) {
    updateRequest += `, set description to: "${description}"`;
  }

  const result = await executeAction(updateRequest);
  revalidatePath("/");
  return result;
}

export async function deleteTodo(id: string): Promise<ActionResult> {
  const result = await executeAction(`Delete the TODO item with ID: ${id}`);
  revalidatePath("/");
  return result;
}

export async function recommendTodo(): Promise<ActionResult> {
  return executeAction(
    "Analyze all TODO items and recommend the single most important one I should focus on right now. Consider urgency, importance, and impact."
  );
}

export async function summarizeTodos(): Promise<ActionResult> {
  return executeAction(
    "Get all TODO items and provide a brief summary. Include total count, highlight any urgent items, and give an overall status of the task list."
  );
}

export async function prioritizeTodos(): Promise<ActionResult> {
  return executeAction(
    "Get all TODO items and return them ranked by priority from most to least important. For each item, include a brief reason why it has that priority level."
  );
}

export async function breakdownTodo(todoId: string): Promise<ActionResult> {
  return executeAction(
    `Get the TODO item with ID: ${todoId} and break it down into smaller, actionable subtasks. Return a list of suggested subtasks that would help complete the main todo.`
  );
}
