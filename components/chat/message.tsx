"use client";

import { Message as MessageType } from "@/types";
import { ModelResponseCard } from "./model-response-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessageProps {
  message: MessageType;
}

export function Message({ message }: MessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex gap-4 p-4 rounded-lg",
        isUser ? "bg-card/30" : "bg-transparent"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
          isUser
            ? "bg-primary/20 text-primary"
            : "bg-gradient-to-br from-primary/30 to-purple-500/30 text-primary"
        )}
      >
        {isUser ? (
          <User className="h-5 w-5" />
        ) : (
          <Bot className="h-5 w-5" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm">
            {isUser ? "You" : "The Council"}
          </span>
          <span className="text-xs text-muted-foreground">
            {message.timestamp.toLocaleTimeString()}
          </span>
        </div>

        {isUser ? (
          <p className="text-foreground whitespace-pre-wrap">{message.content}</p>
        ) : (
          <>
            {/* Model Responses Accordion */}
            {message.modelResponses && message.modelResponses.length > 0 && (
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="responses" className="border-border/50">
                  <AccordionTrigger className="text-sm text-muted-foreground hover:text-foreground py-2">
                    <div className="flex items-center gap-2">
                      <span>View Individual Responses</span>
                      <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                        {message.modelResponses.length} models
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      {message.modelResponses.map((response) => (
                        <ModelResponseCard
                          key={response.modelId}
                          response={response}
                          isExpanded={false}
                        />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            )}

            {/* Synthesis */}
            {message.synthesis && (
              <div className="glow-card rounded-xl p-4 mt-4">
                <div className="markdown-content whitespace-pre-wrap">
                  {message.synthesis}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
