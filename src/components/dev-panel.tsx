"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Code, ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import type { ProcessResult } from "@/lib/core/ai-processor";

type LogEntry = {
  timestamp: Date;
  action: string;
  steps: ProcessResult["steps"];
};

interface DevPanelProps {
  logs: LogEntry[];
  onClear: () => void;
}

export function DevPanel({ logs, onClear }: DevPanelProps) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Card className="mt-6 border-dashed border-2 border-muted-foreground/30">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2 text-muted-foreground">
            <Code className="h-4 w-4" />
            Dev Panel - AI Logs
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="h-7 px-2"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="h-7 px-2"
            >
              {isOpen ? (
                <ChevronUp className="h-3 w-3" />
              ) : (
                <ChevronDown className="h-3 w-3" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      {isOpen && (
        <CardContent className="pt-2">
          {logs.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              No logs yet. Perform an action to see AI reasoning and tool calls.
            </p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {logs.map((log, i) => (
                <div
                  key={i}
                  className="border rounded-md p-2 text-xs bg-muted/30"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-[10px]">
                      {log.action}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">
                      {log.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setExpanded(expanded === i ? null : i)}
                    className="w-full justify-between h-6 text-[10px]"
                  >
                    <span>{log.steps.length} step(s)</span>
                    {expanded === i ? (
                      <ChevronUp className="h-3 w-3" />
                    ) : (
                      <ChevronDown className="h-3 w-3" />
                    )}
                  </Button>
                  {expanded === i && (
                    <div className="mt-2 space-y-2">
                      {log.steps.map((step, j) => (
                        <div key={j} className="pl-2 border-l-2 border-primary/30">
                          {step.reasoning && (
                            <div className="mb-1 bg-amber-500/10 rounded p-1.5">
                              <span className="text-amber-600 dark:text-amber-400 font-medium">Reasoning: </span>
                              <span className="font-mono text-[10px] break-all text-amber-700 dark:text-amber-300">
                                {step.reasoning.slice(0, 300)}
                                {step.reasoning.length > 300 && "..."}
                              </span>
                            </div>
                          )}
                          {step.text && (
                            <div className="mb-1">
                              <span className="text-muted-foreground">Response: </span>
                              <span className="font-mono text-[10px] break-all">
                                {step.text.slice(0, 200)}
                                {step.text.length > 200 && "..."}
                              </span>
                            </div>
                          )}
                          {step.toolCalls.map((tc, k) => (
                            <div key={k} className="bg-background rounded p-1.5 mt-1">
                              <div className="flex items-center gap-1 mb-1">
                                <Badge className="text-[9px] h-4">
                                  {tc.name}
                                </Badge>
                              </div>
                              <div className="font-mono text-[10px]">
                                <span className="text-muted-foreground">Input: </span>
                                <span className="break-all">
                                  {JSON.stringify(tc.input)}
                                </span>
                              </div>
                              <div className="font-mono text-[10px] mt-0.5">
                                <span className="text-muted-foreground">Output: </span>
                                <span className="break-all">
                                  {JSON.stringify(tc.output)?.slice(0, 150)}
                                  {JSON.stringify(tc.output)?.length > 150 && "..."}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}

export type { LogEntry };
