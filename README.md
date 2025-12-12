# The Council - Multi-Model AI Synthesis

A Next.js 14 application that queries multiple top-tier AI models simultaneously and uses a "Synthesizer Model" to analyze their responses, extract key insights, and generate a comprehensive master response.

## Features

- **Multi-Model Querying**: Query multiple AI models in parallel
- **Intelligent Synthesis**: Gemini 1.5 Pro analyzes all responses to identify consensus, unique insights, and resolve contradictions
- **Sleek Dark UI**: Futuristic "Mission Control" aesthetic with shadcn/ui components
- **Real-time Streaming**: Watch model responses arrive and synthesis happen in real-time
- **Model Selection**: Toggle which models to consult via the sidebar

## Supported Models

| Model | Provider | Context Window |
|-------|----------|----------------|
| Gemini 1.5 Pro | Google | 2M tokens |
| Claude 3.5 Sonnet | Anthropic | 200K tokens |
| GPT-4o | OpenAI | 128K tokens |
| Sonar Large | Perplexity | 128K tokens |
| DeepSeek Chat | DeepSeek | 64K tokens |
| Grok Beta | xAI | 128K tokens |

## Tech Stack

- **Framework**: Next.js 14 (App Router), TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Icons**: Lucide React
- **AI Handling**: Vercel AI SDK (`ai`, `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/anthropic`)
- **State Management**: React Hooks / Context

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file and add your API keys:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your API keys:

```env
# Required for synthesis
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key

# Model providers (add keys for models you want to use)
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
PERPLEXITY_API_KEY=your_perplexity_api_key
DEEPSEEK_API_KEY=your_deepseek_api_key
XAI_API_KEY=your_xai_api_key
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

```
├── app/
│   ├── api/chat/route.ts    # API route for parallel model queries & synthesis
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Main page component
│   └── globals.css          # Global styles with dark theme
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── chat/                # Chat interface components
│   │   ├── chat-interface.tsx
│   │   ├── message.tsx
│   │   ├── model-response-card.tsx
│   │   └── synthesis-panel.tsx
│   └── sidebar/             # Sidebar & model selection
│       ├── sidebar.tsx
│       └── model-selector.tsx
├── context/
│   └── model-context.tsx    # Model selection state
├── hooks/
│   └── use-council-chat.ts  # Chat functionality hook
├── lib/
│   ├── models.ts            # Model configurations
│   └── utils.ts             # Utility functions
└── types/
    └── index.ts             # TypeScript type definitions
```

## How It Works

1. **User Input**: User sends a prompt via the chat interface
2. **Parallel Dispatch**: The API route sends the prompt to all selected models simultaneously
3. **Response Collection**: Individual model responses stream back as they complete
4. **Synthesis**: Once all responses are collected, Gemini 1.5 Pro analyzes them using a specialized synthesis prompt
5. **Master Response**: The synthesized insight is streamed back to the user

### The Synthesis Prompt

The synthesizer (Gemini 1.5 Pro) acts as "Head of Intelligence" and:
- Identifies consensus among AI responses
- Highlights unique insights from specific models
- Resolves contradictions with logical analysis
- Synthesizes a comprehensive, superior answer

## API Providers

To use each model, you'll need API keys from:

- **Google AI**: [aistudio.google.com](https://aistudio.google.com/app/apikey)
- **OpenAI**: [platform.openai.com](https://platform.openai.com/api-keys)
- **Anthropic**: [console.anthropic.com](https://console.anthropic.com/)
- **Perplexity**: [perplexity.ai/settings/api](https://www.perplexity.ai/settings/api)
- **DeepSeek**: [platform.deepseek.com](https://platform.deepseek.com/)
- **xAI**: [console.x.ai](https://console.x.ai/)

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Remember to configure your environment variables in the Vercel dashboard.

## License

MIT
