export interface AIModel {
  id: string;
  name: string;
  provider: string;
  modelId: string;
  contextWindow: string;
  color: string;
  icon: string;
  enabled: boolean;
}

export interface ModelResponse {
  modelId: string;
  modelName: string;
  content: string;
  status: "pending" | "streaming" | "complete" | "error";
  error?: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  modelResponses?: ModelResponse[];
  synthesis?: string;
  isStreaming?: boolean;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  selectedModels: string[];
}

export interface StreamingState {
  modelResponses: Record<string, ModelResponse>;
  synthesis: string;
  phase: "idle" | "gathering" | "synthesizing" | "complete";
}
