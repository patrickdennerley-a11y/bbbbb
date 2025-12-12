"use client";

import { useState, useRef, useEffect } from "react";
import { useCouncilChat } from "@/hooks/use-council-chat";
import { useModels } from "@/context/model-context";
import { Message } from "./message";
import { ModelResponseCard } from "./model-response-card";
import { SynthesisPanel } from "./synthesis-panel";
import { Button } from "@/components/ui/button";
import { Send, Loader2, StopCircle, Trash2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChatInterface() {
  const [input, setInput] = useState("");
  const { messages, isLoading, streamingState, sendMessage, cancelRequest, clearMessages } =
    useCouncilChat();
  const { selectedModels, getEnabledModels } = useModels();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingState]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        200
      )}px`;
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || selectedModels.length === 0) return;
    sendMessage(input, selectedModels);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const enabledModels = getEnabledModels();

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b border-border bg-card/30 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold">Mission Control</h2>
              <p className="text-xs text-muted-foreground">
                {enabledModels.length} model{enabledModels.length !== 1 ? "s" : ""} active
              </p>
            </div>
          </div>
          {messages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearMessages}
              className="text-muted-foreground hover:text-foreground"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear Chat
            </Button>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.length === 0 && !isLoading && (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                <Sparkles className="h-12 w-12 text-primary" />
              </div>
              <div className="absolute inset-0 w-24 h-24 rounded-full bg-primary/10 animate-ping" />
            </div>
            <h2 className="text-2xl font-bold gradient-text mb-2">
              Welcome to The Council
            </h2>
            <p className="text-muted-foreground max-w-md mb-6">
              Query multiple AI models simultaneously and receive a synthesized
              insight combining their collective intelligence.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-lg">
              {enabledModels.slice(0, 6).map((model) => (
                <div
                  key={model.id}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card/50 border border-border text-sm"
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: model.color }}
                  />
                  <span className="text-muted-foreground truncate">
                    {model.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Existing Messages */}
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}

        {/* Streaming State */}
        {isLoading && (
          <div className="space-y-4">
            {/* Show model responses as they come in */}
            {Object.keys(streamingState.modelResponses).length > 0 && (
              <div className="p-4 rounded-lg bg-card/30">
                <div className="flex items-center gap-2 mb-4">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span className="text-sm text-muted-foreground">
                    Gathering responses...
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {Object.values(streamingState.modelResponses).map((response) => (
                    <ModelResponseCard key={response.modelId} response={response} />
                  ))}
                </div>
              </div>
            )}

            {/* Synthesis Panel */}
            <SynthesisPanel
              synthesis={streamingState.synthesis}
              isStreaming={streamingState.phase === "synthesizing"}
              phase={streamingState.phase}
            />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="flex-shrink-0 border-t border-border bg-card/30 p-4">
        <form onSubmit={handleSubmit} className="space-y-3">
          {selectedModels.length === 0 && (
            <div className="flex items-center gap-2 text-sm text-amber-500 bg-amber-500/10 rounded-lg p-3">
              <Sparkles className="h-4 w-4" />
              <span>Please enable at least one model from the sidebar</span>
            </div>
          )}

          <div className="flex gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask The Council anything..."
                className={cn(
                  "w-full resize-none rounded-xl border border-border bg-background px-4 py-3 pr-12",
                  "text-sm placeholder:text-muted-foreground",
                  "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary",
                  "disabled:cursor-not-allowed disabled:opacity-50",
                  "min-h-[50px] max-h-[200px]"
                )}
                disabled={isLoading || selectedModels.length === 0}
                rows={1}
              />
              <div className="absolute right-3 bottom-3 text-xs text-muted-foreground">
                {input.length > 0 && `${input.length} chars`}
              </div>
            </div>

            {isLoading ? (
              <Button
                type="button"
                onClick={cancelRequest}
                variant="destructive"
                size="icon"
                className="h-[50px] w-[50px] rounded-xl"
              >
                <StopCircle className="h-5 w-5" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={!input.trim() || selectedModels.length === 0}
                size="icon"
                className="h-[50px] w-[50px] rounded-xl"
              >
                <Send className="h-5 w-5" />
              </Button>
            )}
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Press Enter to send, Shift+Enter for new line
          </p>
        </form>
      </div>
    </div>
  );
}
