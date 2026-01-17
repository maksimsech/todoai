# Todo AI

A full-stack TODO app where **all domain logic is executed through AI model calls**. The application doesn't contain traditional business logic - instead, every operation (CRUD, recommendations, prioritization) is handled by an AI model that decides which database operations to perform.

**Created with Claude Opus 4.5**

## Architecture

```
React UI → Server Actions → AI Model (via OpenRouter) → MCP Tools → MongoDB
```

**Key concept**: The AI model receives natural language requests and uses MCP (Model Context Protocol) tools to interact with the database. The application code only provides:
- Generic database operations (list, get, create, update, delete)
- Tool definitions for the AI to call
- System prompt instructing the AI how to behave

All decision-making (what to create, how to prioritize, what's important) is delegated to the AI.

## Features

- Create, edit, delete todos
- AI Recommend - Get the most important todo
- AI Summarize - Get summary of all todos
- AI Prioritize - Rank todos by importance
- AI Breakdown - Split todo into subtasks
- Dev Panel - View AI reasoning and MCP tool calls

## Setup

```bash
npm install
```

Create `.env` file in root:
```
OPEN_ROUTER_API_KEY=your_key
MONGODB_URI=mongodb://localhost:27017/todoai
```

## Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## TODO

- [ ] Add authorization
- [ ] Add streaming responses for real-time AI output
- [ ] Add todo completion status (done/pending)
- [ ] Add due dates and reminders
- [ ] Implement caching for repeated AI queries
- [ ] Add error recovery UI for AI failures
- [ ] Support multiple workspaces/projects
