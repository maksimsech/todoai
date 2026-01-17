"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { summarizeTodos } from "@/app/actions/todo-actions";
import { FileText, Loader2 } from "lucide-react";
import type { ProcessResult } from "@/lib/core/ai-processor";

interface Summary {
  total: number;
  urgent: Array<{ title: string }>;
  status: string;
}

interface SummaryCardProps {
  onLog: (action: string, steps: ProcessResult["steps"]) => void;
}

export function SummaryCard({ onLog }: SummaryCardProps) {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);

  async function handleSummarize() {
    setLoading(true);
    const result = await summarizeTodos();
    onLog("summarizeTodos", result.logs);
    const data = result.data as { summary?: Summary };
    setSummary(data.summary || null);
    setFetched(true);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Summary
          </CardTitle>
          <Button size="sm" onClick={handleSummarize} disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            {fetched ? "Refresh" : "Summarize"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {!fetched ? (
          <p className="text-sm text-muted-foreground">
            Click to get AI summary of all your todos.
          </p>
        ) : summary ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{summary.total} todos</Badge>
              {summary.urgent && summary.urgent.length > 0 && (
                <Badge variant="destructive">
                  {summary.urgent.length} urgent
                </Badge>
              )}
            </div>
            <p className="text-sm">{summary.status}</p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No summary available.</p>
        )}
      </CardContent>
    </Card>
  );
}
