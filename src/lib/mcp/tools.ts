import { tool } from "ai";
import { z } from "zod";
import * as repository from "../repository/repository";

export const listTool = tool({
  description: "List all documents in a collection",
  inputSchema: z.object({
    collection: z.string().describe("The collection name"),
  }),
  execute: async ({ collection }) => {
    const items = await repository.list(collection);
    return { items };
  },
});

export const getTool = tool({
  description: "Get a single document by ID",
  inputSchema: z.object({
    collection: z.string().describe("The collection name"),
    id: z.string().describe("The document ID"),
  }),
  execute: async ({ collection, id }) => {
    const item = await repository.getById(collection, id);
    if (!item) {
      return { error: "Document not found", item: null };
    }
    return { item };
  },
});

export const createTool = tool({
  description: "Create a new document in a collection",
  inputSchema: z.object({
    collection: z.string().describe("The collection name"),
    data: z.record(z.string(), z.unknown()).describe("The document data"),
  }),
  execute: async ({ collection, data }) => {
    const item = await repository.create(collection, data);
    return { item };
  },
});

export const updateTool = tool({
  description: "Update an existing document",
  inputSchema: z.object({
    collection: z.string().describe("The collection name"),
    id: z.string().describe("The document ID"),
    data: z.record(z.string(), z.unknown()).describe("The fields to update"),
  }),
  execute: async ({ collection, id, data }) => {
    const item = await repository.update(collection, id, data);
    if (!item) {
      return { error: "Document not found", item: null };
    }
    return { item };
  },
});

export const deleteTool = tool({
  description: "Delete a document by ID",
  inputSchema: z.object({
    collection: z.string().describe("The collection name"),
    id: z.string().describe("The document ID"),
  }),
  execute: async ({ collection, id }) => {
    const success = await repository.remove(collection, id);
    if (!success) {
      return { error: "Document not found or could not be deleted", success: false };
    }
    return { success: true };
  },
});

export const mcpTools = {
  list: listTool,
  get: getTool,
  create: createTool,
  update: updateTool,
  delete: deleteTool,
};
