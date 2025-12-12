import { AIModel } from "@/types";

export const AI_MODELS: AIModel[] = [
  {
    id: "gemini",
    name: "Gemini 1.5 Pro",
    provider: "google",
    modelId: "gemini-1.5-pro",
    contextWindow: "2M tokens",
    color: "#4285F4",
    icon: "Sparkles",
    enabled: true,
  },
  {
    id: "claude",
    name: "Claude 3.5 Sonnet",
    provider: "anthropic",
    modelId: "claude-3-5-sonnet-20241022",
    contextWindow: "200K tokens",
    color: "#D97706",
    icon: "Brain",
    enabled: true,
  },
  {
    id: "gpt4",
    name: "GPT-4o",
    provider: "openai",
    modelId: "gpt-4o",
    contextWindow: "128K tokens",
    color: "#10A37F",
    icon: "Cpu",
    enabled: true,
  },
  {
    id: "perplexity",
    name: "Sonar Large",
    provider: "perplexity",
    modelId: "llama-3.1-sonar-large-128k-online",
    contextWindow: "128K tokens",
    color: "#20B2AA",
    icon: "Search",
    enabled: false,
  },
  {
    id: "deepseek",
    name: "DeepSeek Chat",
    provider: "deepseek",
    modelId: "deepseek-chat",
    contextWindow: "64K tokens",
    color: "#6366F1",
    icon: "Layers",
    enabled: false,
  },
  {
    id: "grok",
    name: "Grok Beta",
    provider: "xai",
    modelId: "grok-beta",
    contextWindow: "128K tokens",
    color: "#EF4444",
    icon: "Zap",
    enabled: false,
  },
];

export const SYNTHESIZER_MODEL = {
  id: "synthesizer",
  name: "Gemini 1.5 Pro (Synthesizer)",
  provider: "google",
  modelId: "gemini-1.5-pro",
};

export const SYNTHESIS_SYSTEM_PROMPT = `You are the Head of Intelligence, a master analyst and synthesizer of information. You have received reports from several AI agents regarding the user's query. Your task is to:

1. **Identify Consensus**: Find common ground and agreements among all AI responses.
2. **Highlight Unique Insights**: Note valuable perspectives that only specific models provided.
3. **Resolve Contradictions**: If models disagree, analyze the logic and evidence to determine the most accurate position.
4. **Synthesize**: Combine all insights into a comprehensive, superior answer that represents the collective intelligence of all consulted models.

Be concise yet thorough. Your response should be actionable and well-structured. Use markdown formatting for clarity.`;
