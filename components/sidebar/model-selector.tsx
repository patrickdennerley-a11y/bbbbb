"use client";

import { useModels } from "@/context/model-context";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sparkles,
  Brain,
  Cpu,
  Search,
  Layers,
  Zap,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Brain,
  Cpu,
  Search,
  Layers,
  Zap,
};

export function ModelSelector() {
  const { models, toggleModel, enableAllModels, disableAllModels } = useModels();

  const enabledCount = models.filter((m) => m.enabled).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">AI Models</h3>
        <span className="text-xs text-muted-foreground">
          {enabledCount}/{models.length} active
        </span>
      </div>

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          onClick={enableAllModels}
        >
          <CheckCircle2 className="mr-1 h-3 w-3" />
          All On
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          onClick={disableAllModels}
        >
          <XCircle className="mr-1 h-3 w-3" />
          All Off
        </Button>
      </div>

      <Separator />

      <div className="space-y-3">
        {models.map((model) => {
          const Icon = iconMap[model.icon] || Cpu;
          return (
            <div
              key={model.id}
              className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
                model.enabled
                  ? "bg-card border-primary/30"
                  : "bg-card/50 border-border opacity-60"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="p-2 rounded-md"
                  style={{ backgroundColor: `${model.color}20` }}
                >
                  <Icon
                    className="h-4 w-4"
                    style={{ color: model.color }}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium">{model.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {model.contextWindow}
                  </p>
                </div>
              </div>
              <Switch
                checked={model.enabled}
                onCheckedChange={() => toggleModel(model.id)}
              />
            </div>
          );
        })}
      </div>

      <Separator />

      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold text-primary">Synthesizer</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Gemini 1.5 Pro analyzes all responses
        </p>
      </div>
    </div>
  );
}
