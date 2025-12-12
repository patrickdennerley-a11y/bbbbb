import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { streamText, generateText } from "ai";
import { SYNTHESIS_SYSTEM_PROMPT } from "@/lib/models";

// Initialize providers
const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Perplexity uses OpenAI-compatible API
const perplexity = createOpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY,
  baseURL: "https://api.perplexity.ai",
});

// DeepSeek uses OpenAI-compatible API
const deepseek = createOpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: "https://api.deepseek.com",
});

// xAI Grok uses OpenAI-compatible API
const xai = createOpenAI({
  apiKey: process.env.XAI_API_KEY,
  baseURL: "https://api.x.ai/v1",
});

// Model configurations with their specific IDs
const MODEL_CONFIGS: Record<string, { provider: ReturnType<typeof createOpenAI> | ReturnType<typeof createGoogleGenerativeAI> | ReturnType<typeof createAnthropic>; modelId: string }> = {
  gemini: { provider: google, modelId: "gemini-1.5-pro" },
  gpt4: { provider: openai, modelId: "gpt-4o" },
  claude: { provider: anthropic, modelId: "claude-3-5-sonnet-20241022" },
  perplexity: { provider: perplexity, modelId: "llama-3.1-sonar-large-128k-online" },
  deepseek: { provider: deepseek, modelId: "deepseek-chat" },
  grok: { provider: xai, modelId: "grok-beta" },
};

// Friendly names for display
const MODEL_NAMES: Record<string, string> = {
  gemini: "Gemini 1.5 Pro",
  gpt4: "GPT-4o",
  claude: "Claude 3.5 Sonnet",
  perplexity: "Sonar Large",
  deepseek: "DeepSeek Chat",
  grok: "Grok Beta",
};

async function queryModel(
  modelId: string,
  prompt: string
): Promise<{ modelId: string; content: string; error?: string }> {
  const config = MODEL_CONFIGS[modelId];
  if (!config) {
    return { modelId, content: "", error: `Unknown model: ${modelId}` };
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await generateText({
      model: (config.provider as any)(config.modelId),
      prompt,
    });

    return { modelId, content: result.text };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error(`Error querying ${modelId}:`, errorMessage);
    return { modelId, content: "", error: errorMessage };
  }
}

export async function POST(request: Request) {
  try {
    const { prompt, selectedModels } = await request.json();

    if (!prompt || !selectedModels || selectedModels.length === 0) {
      return new Response(
        JSON.stringify({ error: "Prompt and at least one model are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Create a TransformStream for streaming the response
    const encoder = new TextEncoder();
    const stream = new TransformStream();
    const writer = stream.writable.getWriter();

    // Start processing in the background
    (async () => {
      try {
        // Send phase update: gathering responses
        await writer.write(
          encoder.encode(
            `data: ${JSON.stringify({ type: "phase", phase: "gathering" })}\n\n`
          )
        );

        // Query all selected models in parallel
        const modelPromises = selectedModels.map((modelId: string) =>
          queryModel(modelId, prompt).then(async (result) => {
            // Stream individual model responses as they complete
            await writer.write(
              encoder.encode(
                `data: ${JSON.stringify({
                  type: "model_response",
                  modelId: result.modelId,
                  modelName: MODEL_NAMES[result.modelId] || result.modelId,
                  content: result.content,
                  error: result.error,
                })}\n\n`
              )
            );
            return result;
          })
        );

        const results = await Promise.all(modelPromises);

        // Filter successful responses for synthesis
        const successfulResponses = results.filter((r) => !r.error && r.content);

        if (successfulResponses.length === 0) {
          await writer.write(
            encoder.encode(
              `data: ${JSON.stringify({
                type: "error",
                message: "No successful responses from any model",
              })}\n\n`
            )
          );
          await writer.close();
          return;
        }

        // Send phase update: synthesizing
        await writer.write(
          encoder.encode(
            `data: ${JSON.stringify({ type: "phase", phase: "synthesizing" })}\n\n`
          )
        );

        // Prepare the synthesis prompt
        const responsesForSynthesis = successfulResponses
          .map(
            (r) =>
              `### ${MODEL_NAMES[r.modelId] || r.modelId}\n${r.content}`
          )
          .join("\n\n---\n\n");

        const synthesisPrompt = `${SYNTHESIS_SYSTEM_PROMPT}

## User Query
${prompt}

## AI Agent Reports
${responsesForSynthesis}

## Your Synthesized Analysis`;

        // Stream the synthesis response
        const synthesisResult = streamText({
          model: google("gemini-1.5-pro"),
          prompt: synthesisPrompt,
        });

        // Stream synthesis chunks
        for await (const chunk of synthesisResult.textStream) {
          await writer.write(
            encoder.encode(
              `data: ${JSON.stringify({
                type: "synthesis_chunk",
                content: chunk,
              })}\n\n`
            )
          );
        }

        // Send completion
        await writer.write(
          encoder.encode(
            `data: ${JSON.stringify({ type: "phase", phase: "complete" })}\n\n`
          )
        );
      } catch (error) {
        console.error("Stream processing error:", error);
        await writer.write(
          encoder.encode(
            `data: ${JSON.stringify({
              type: "error",
              message: error instanceof Error ? error.message : "Unknown error",
            })}\n\n`
          )
        );
      } finally {
        await writer.close();
      }
    })();

    return new Response(stream.readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("API route error:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
