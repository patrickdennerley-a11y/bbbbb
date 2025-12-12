"use client";

import { Sparkles, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SynthesisPanelProps {
  synthesis: string;
  isStreaming: boolean;
  phase: "idle" | "gathering" | "synthesizing" | "complete";
}

export function SynthesisPanel({
  synthesis,
  isStreaming,
  phase,
}: SynthesisPanelProps) {
  if (phase === "idle") return null;

  return (
    <div className="glow-card rounded-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-4 border-b border-primary/20">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/20 animate-glow">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold gradient-text">Synthesized Insight</h3>
            <p className="text-xs text-muted-foreground">
              {phase === "gathering" && "Gathering responses from AI models..."}
              {phase === "synthesizing" && "Analyzing and synthesizing insights..."}
              {phase === "complete" && "Analysis complete"}
            </p>
          </div>
          {(phase === "gathering" || phase === "synthesizing") && (
            <Loader2 className="h-5 w-5 animate-spin text-primary ml-auto" />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {phase === "gathering" && !synthesis && (
          <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-full bg-primary/30 animate-pulse"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
            <p className="text-sm">Querying AI models in parallel...</p>
          </div>
        )}

        {phase === "synthesizing" && !synthesis && (
          <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
            <div className="relative mb-4">
              <Sparkles className="h-8 w-8 text-primary animate-pulse" />
              <div className="absolute inset-0 h-8 w-8 text-primary blur-md opacity-50">
                <Sparkles className="h-8 w-8" />
              </div>
            </div>
            <p className="text-sm">Synthesizing collective intelligence...</p>
          </div>
        )}

        {synthesis && (
          <div
            className={cn(
              "prose prose-invert max-w-none text-sm markdown-content",
              isStreaming && "typing-cursor"
            )}
          >
            {synthesis.split("\n").map((line, i) => (
              <p key={i} className="mb-2 last:mb-0">
                {line}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
