"use client";

import { ModelResponse } from "@/types";
import { AI_MODELS } from "@/lib/models";
import {
  Sparkles,
  Brain,
  Cpu,
  Search,
  Layers,
  Zap,
  AlertCircle,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Brain,
  Cpu,
  Search,
  Layers,
  Zap,
};

interface ModelResponseCardProps {
  response: ModelResponse;
  isExpanded?: boolean;
}

export function ModelResponseCard({
  response,
  isExpanded = false,
}: ModelResponseCardProps) {
  const modelConfig = AI_MODELS.find((m) => m.id === response.modelId);
  const Icon = modelConfig ? iconMap[modelConfig.icon] || Cpu : Cpu;
  const color = modelConfig?.color || "#888888";

  const getStatusIcon = () => {
    switch (response.status) {
      case "pending":
      case "streaming":
        return <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />;
      case "complete":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <div
      className={cn(
        "rounded-lg border transition-all duration-200",
        response.status === "error"
          ? "border-red-500/30 bg-red-500/5"
          : "border-border bg-card/50"
      )}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between p-3 border-b border-border/50"
        style={{ borderLeftColor: color, borderLeftWidth: "3px" }}
      >
        <div className="flex items-center gap-2">
          <div
            className="p-1.5 rounded-md"
            style={{ backgroundColor: `${color}20` }}
          >
            <Icon className="h-3.5 w-3.5" style={{ color }} />
          </div>
          <span className="text-sm font-medium">{response.modelName}</span>
        </div>
        {getStatusIcon()}
      </div>

      {/* Content */}
      <div className={cn("p-3", !isExpanded && "max-h-32 overflow-hidden")}>
        {response.error ? (
          <p className="text-sm text-red-400">{response.error}</p>
        ) : response.content ? (
          <div className="text-sm text-muted-foreground whitespace-pre-wrap markdown-content">
            {isExpanded ? response.content : `${response.content.slice(0, 200)}${response.content.length > 200 ? "..." : ""}`}
          </div>
        ) : (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Awaiting response...</span>
          </div>
        )}
      </div>

      {/* Gradient fade for truncated content */}
      {!isExpanded && response.content && response.content.length > 200 && (
        <div className="h-8 -mt-8 bg-gradient-to-t from-card/80 to-transparent pointer-events-none relative z-10" />
      )}
    </div>
  );
}
