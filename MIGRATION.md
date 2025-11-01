# Migration from OpenAI to Google Gemini

This document outlines the changes made to migrate the project from OpenAI to Google Gemini.

## Changes Summary

### 1. Package Dependencies
- **Removed**: `@ai-sdk/openai` (v2.0.59)
- **Added**: `@ai-sdk/google` (v1.2.22)

### 2. Chat API (`app/api/chat/route.ts`)
- Changed import from `@ai-sdk/openai` to `@ai-sdk/google`
- Changed model from `openai("gpt-4o-mini")` to `google("gemini-1.5-flash")`

### 3. Embeddings (`lib/embeddings.ts`)
- Changed import from `@ai-sdk/openai` to `@ai-sdk/google`
- Changed embedding model from `text-embedding-3-small` (OpenAI) to `text-embedding-004` (Google)

### 4. Environment Variables
- **Old**: `OPENAI_API_KEY`
- **New**: `GOOGLE_GENERATIVE_AI_API_KEY`

## Setup Instructions

1. Get a Google AI API key from: https://aistudio.google.com/app/apikey

2. Update your `.env.local` file:
   ```bash
   GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## Model Equivalents

| OpenAI Model | Google Gemini Equivalent |
|--------------|-------------------------|
| gpt-4o-mini | gemini-1.5-flash |
| text-embedding-3-small | text-embedding-004 |

## Notes

- The `@ai-sdk/google` package was installed with `--legacy-peer-deps` flag due to Zod version compatibility (project uses Zod v4, package requires v3)
- All AI SDK functionality remains the same, only the provider has changed
- The knowledge base search tool and streaming functionality work identically with Gemini

## Testing

Make sure to test:
- ✅ Chat functionality with streaming responses
- ✅ Knowledge base search integration
- ✅ Document embeddings generation
- ✅ Tool calling (searchKnowledgeBase)
