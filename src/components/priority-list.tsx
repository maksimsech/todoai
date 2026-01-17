"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { prioritizeTodos } from "@/app/actions/todo-actions";
import { ArrowUpDown, Loader2 } from "lucide-react";
import type { Todo } from "@/lib/types";
import type { ProcessResult } from "@/lib/core/ai-processor";

interface PrioritizedItem {
  item: Todo;
  reason: string;
}

interface PriorityListProps {
  onLog: (action: string, steps: ProcessResult["steps"]) => void;
}

export function PriorityList({ onLog }: PriorityListProps) {
  const [items, setItems] = useState<PrioritizedItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);

  async function handlePrioritize() {
    setLoading(true);
    const result = await prioritizeTodos();
    onLog("prioritizeTodos", result.logs);
    const data = result.data as { prioritized?: PrioritizedItem[] };
    setItems(data.prioritized || []);
    setFetched(true);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <ArrowUpDown className="h-5 w-5" />
            Priority Ranking
          </CardTitle>
          <Button size="sm" onClick={handlePrioritize} disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            {fetched ? "Refresh" : "Prioritize"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {!fetched ? (
          <p className="text-sm text-muted-foreground">
            Click to get AI-ranked priority list of your todos.
          </p>
        ) : items.length > 0 ? (
          <div className="space-y-3">
            {items.map((entry, index) => (
              <div key={entry.item.id} className="flex items-start gap-3">
                <Badge
                  variant={index === 0 ? "default" : "secondary"}
                  className="shrink-0 mt-0.5"
                >
                  #{index + 1}
                </Badge>
                <div className="min-w-0">
                  <p className="font-medium truncate">{entry.item.title}</p>
                  <p className="text-xs text-muted-foreground">{entry.reason}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No todos to prioritize.</p>
        )}
      </CardContent>
    </Card>
  );
}
