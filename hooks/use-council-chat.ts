"use client";

import { useState, useCallback, useRef } from "react";
import { Message, ModelResponse, StreamingState } from "@/types";

export function useCouncilChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingState, setStreamingState] = useState<StreamingState>({
    modelResponses: {},
    synthesis: "",
    phase: "idle",
  });
  const abortControllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(
    async (content: string, selectedModels: string[]) => {
      if (!content.trim() || selectedModels.length === 0) return;

      // Cancel any existing request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: content.trim(),
        timestamp: new Date(),
      };

      const assistantMessageId = crypto.randomUUID();

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setStreamingState({
        modelResponses: {},
        synthesis: "",
        phase: "gathering",
      });

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: content,
            selectedModels,
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error("No response body");
        }

        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));

                switch (data.type) {
                  case "phase":
                    setStreamingState((prev) => ({
                      ...prev,
                      phase: data.phase,
                    }));
                    break;

                  case "model_response":
                    setStreamingState((prev) => ({
                      ...prev,
                      modelResponses: {
                        ...prev.modelResponses,
                        [data.modelId]: {
                          modelId: data.modelId,
                          modelName: data.modelName,
                          content: data.content,
                          status: data.error ? "error" : "complete",
                          error: data.error,
                        } as ModelResponse,
                      },
                    }));
                    break;

                  case "synthesis_chunk":
                    setStreamingState((prev) => ({
                      ...prev,
                      synthesis: prev.synthesis + data.content,
                    }));
                    break;

                  case "error":
                    console.error("Stream error:", data.message);
                    break;
                }
              } catch {
                // Skip invalid JSON
              }
            }
          }
        }

        // Create the final assistant message
        setStreamingState((prev) => {
          const finalMessage: Message = {
            id: assistantMessageId,
            role: "assistant",
            content: prev.synthesis,
            timestamp: new Date(),
            modelResponses: Object.values(prev.modelResponses),
            synthesis: prev.synthesis,
          };

          setMessages((msgs) => [...msgs, finalMessage]);
          return { ...prev, phase: "complete" };
        });
      } catch (error) {
        if ((error as Error).name === "AbortError") {
          console.log("Request cancelled");
        } else {
          console.error("Error sending message:", error);
          setStreamingState((prev) => ({
            ...prev,
            phase: "idle",
          }));
        }
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsLoading(false);
      setStreamingState((prev) => ({ ...prev, phase: "idle" }));
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setStreamingState({
      modelResponses: {},
      synthesis: "",
      phase: "idle",
    });
  }, []);

  return {
    messages,
    isLoading,
    streamingState,
    sendMessage,
    cancelRequest,
    clearMessages,
  };
}
