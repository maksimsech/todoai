"use client";

import { use, useState, useTransition, useCallback, useEffect, useRef, Suspense } from "react";
import { TodoItem } from "./todo-item";
import { Skeleton } from "@/components/ui/skeleton";
import { listTodos, type ActionResult } from "@/app/actions/todo-actions";
import type { Todo } from "@/lib/types";
import type { ProcessResult } from "@/lib/core/ai-processor";

interface TodoListProps {
  refreshKey: number;
  onLog: (action: string, steps: ProcessResult["steps"]) => void;
}

function TodoListContent({
  promise,
  onLog,
  onRefresh,
}: {
  promise: Promise<ActionResult>;
  onLog: (action: string, steps: ProcessResult["steps"]) => void;
  onRefresh: () => void;
}) {
  const result = use(promise);
  const loggedRef = useRef<Promise<ActionResult> | null>(null);

  useEffect(() => {
    if (loggedRef.current !== promise) {
      onLog("listTodos", result.logs);
      loggedRef.current = promise;
    }
  }, [result, onLog, promise]);

  const data = result.data as { items?: Todo[] };
  const todos = data.items || [];

  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No todos yet. Add one above!
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onUpdate={onRefresh} onLog={onLog} />
      ))}
    </div>
  );
}

function TodoListSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <Skeleton key={i} className="h-20 w-full" />
      ))}
    </div>
  );
}

export function TodoList({ refreshKey, onLog }: TodoListProps) {
  const [isPending, startTransition] = useTransition();
  const [promise, setPromise] = useState<Promise<ActionResult> | null>(null);
  const prevRefreshKey = useRef(refreshKey);
  const initialized = useRef(false);

  const refresh = useCallback(() => {
    startTransition(() => {
      setPromise(listTodos());
    });
  }, []);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      refresh();
    }
  }, [refresh]);

  useEffect(() => {
    if (prevRefreshKey.current !== refreshKey) {
      prevRefreshKey.current = refreshKey;
      refresh();
    }
  }, [refreshKey, refresh]);

  if (!promise || isPending) {
    return <TodoListSkeleton />;
  }

  return (
    <Suspense fallback={<TodoListSkeleton />}>
      <TodoListContent promise={promise} onLog={onLog} onRefresh={refresh} />
    </Suspense>
  );
}
