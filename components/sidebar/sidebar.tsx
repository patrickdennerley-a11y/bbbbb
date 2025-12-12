"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ModelSelector } from "./model-selector";
import { Users, Settings, Github } from "lucide-react";

export function Sidebar() {
  return (
    <div className="w-80 h-full border-r border-border bg-card/50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold gradient-text">The Council</h1>
            <p className="text-xs text-muted-foreground">
              Multi-Model Synthesis
            </p>
          </div>
        </div>
      </div>

      {/* Model Selection */}
      <ScrollArea className="flex-1 p-4">
        <ModelSelector />
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <Separator className="mb-4" />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </div>
          <a
            href="#"
            className="flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
