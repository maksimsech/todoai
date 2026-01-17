"use client";

import { useState, useCallback } from "react";
import { TodoForm } from "@/components/todo-form";
import { TodoList } from "@/components/todo-list";
import { RecommendCard } from "@/components/recommend-card";
import { SummaryCard } from "@/components/summary-card";
import { PriorityList } from "@/components/priority-list";
import { DevPanel, type LogEntry } from "@/components/dev-panel";
import type { ProcessResult } from "@/lib/core/ai-processor";

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  function handleRefresh() {
    setRefreshKey((k) => k + 1);
  }

  const addLog = useCallback((action: string, steps: ProcessResult["steps"]) => {
    setLogs((prev) => [
      { timestamp: new Date(), action, steps },
      ...prev.slice(0, 49),
    ]);
  }, []);

  function clearLogs() {
    setLogs([]);
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto py-8 px-4">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Todo AI</h1>
          <p className="text-muted-foreground mt-1">
            AI-powered todo management
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <TodoForm onCreated={handleRefresh} onLog={addLog} />
            <TodoList refreshKey={refreshKey} onLog={addLog} />
          </div>

          <div className="space-y-6">
            <RecommendCard onLog={addLog} />
            <SummaryCard onLog={addLog} />
            <PriorityList onLog={addLog} />
          </div>
        </div>

        <DevPanel logs={logs} onClear={clearLogs} />
      </div>
    </main>
  );
}
