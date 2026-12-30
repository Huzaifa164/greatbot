import { createOpenRouter } from "@openrouter/ai-sdk-provider";

// Connect to OpenRouter LLM provider
export function getLanguageModel() {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
        console.log("OPENROUTER_API_KEY Not Providing");
    }

    const baseURL = process.env.OPENROUTER_BASE_URL;
    const openRouter = createOpenRouter({ apiKey, ...(baseURL ? { baseURL } : {}) });

    return openRouter(process.env.OPENROUTER_MODEL_NAME);
}