"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createTodo } from "@/app/actions/todo-actions";
import { Plus, Loader2 } from "lucide-react";
import type { ProcessResult } from "@/lib/core/ai-processor";

interface TodoFormProps {
  onCreated: () => void;
  onLog: (action: string, steps: ProcessResult["steps"]) => void;
}

export function TodoForm({ onCreated, onLog }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    const result = await createTodo(title, description);
    onLog("createTodo", result.logs);
    setTitle("");
    setDescription("");
    setLoading(false);
    onCreated();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Add New Todo</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Todo title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />
          <Textarea
            placeholder="Description (optional)..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            rows={2}
          />
          <Button type="submit" disabled={loading || !title.trim()}>
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            Add Todo
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
