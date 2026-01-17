"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { updateTodo, deleteTodo, breakdownTodo } from "@/app/actions/todo-actions";
import { Pencil, Trash2, ListTree, Loader2 } from "lucide-react";
import type { Todo } from "@/lib/types";
import type { ProcessResult } from "@/lib/core/ai-processor";

interface TodoItemProps {
  todo: Todo;
  onUpdate: () => void;
  onLog: (action: string, steps: ProcessResult["steps"]) => void;
}

export function TodoItem({ todo, onUpdate, onLog }: TodoItemProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);
  const [subtasks, setSubtasks] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleUpdate() {
    setLoading(true);
    const result = await updateTodo(todo.id, title, description);
    onLog("updateTodo", result.logs);
    setEditOpen(false);
    setLoading(false);
    onUpdate();
  }

  async function handleDelete() {
    setDeleting(true);
    const result = await deleteTodo(todo.id);
    onLog("deleteTodo", result.logs);
    setDeleting(false);
    onUpdate();
  }

  async function handleBreakdown() {
    setLoading(true);
    setBreakdownOpen(true);
    const result = await breakdownTodo(todo.id);
    onLog("breakdownTodo", result.logs);
    const data = result.data as { subtasks?: string[] };
    setSubtasks(data.subtasks || []);
    setLoading(false);
  }

  return (
    <>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-medium truncate">{todo.title}</h3>
              {todo.description && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {todo.description}
                </p>
              )}
            </div>
            <div className="flex gap-1 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBreakdown}
                disabled={loading}
              >
                <ListTree className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setEditOpen(true)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Todo</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <Textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={breakdownOpen} onOpenChange={setBreakdownOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Breakdown: {todo.title}</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : subtasks.length > 0 ? (
              <ul className="space-y-2">
                {subtasks.map((task, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-muted-foreground">{i + 1}.</span>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">No subtasks generated.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
