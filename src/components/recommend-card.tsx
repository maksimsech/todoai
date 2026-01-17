"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { recommendTodo } from "@/app/actions/todo-actions";
import { Star, Loader2 } from "lucide-react";
import type { Todo } from "@/lib/types";
import type { ProcessResult } from "@/lib/core/ai-processor";

interface RecommendCardProps {
  onLog: (action: string, steps: ProcessResult["steps"]) => void;
}

export function RecommendCard({ onLog }: RecommendCardProps) {
  const [todo, setTodo] = useState<Todo | null>(null);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);

  async function handleRecommend() {
    setLoading(true);
    const result = await recommendTodo();
    onLog("recommendTodo", result.logs);
    const data = result.data as { item?: Todo; reason?: string };
    setTodo(data.item || null);
    setReason(data.reason || "");
    setFetched(true);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Star className="h-5 w-5" />
            Recommended
          </CardTitle>
          <Button size="sm" onClick={handleRecommend} disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            {fetched ? "Refresh" : "Get Recommendation"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {!fetched ? (
          <p className="text-sm text-muted-foreground">
            Click to get AI recommendation for your most important todo.
          </p>
        ) : todo ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge>Priority</Badge>
              <span className="font-medium">{todo.title}</span>
            </div>
            {todo.description && (
              <p className="text-sm text-muted-foreground">{todo.description}</p>
            )}
            {reason && (
              <p className="text-sm italic text-muted-foreground border-l-2 pl-3 mt-2">
                {reason}
              </p>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No todos to recommend.</p>
        )}
      </CardContent>
    </Card>
  );
}
