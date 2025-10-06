import { streamText, UIMessage, convertToModelMessages } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { createDifyProvider } from "dify-ai-provider";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

const difyProvider = createDifyProvider({
  baseURL: process.env.DIFY_BASE_URL,
});

export async function POST(req: Request) {
  const {
    messages,
  }: {
    messages: UIMessage[];
  } = await req.json();


  const result = streamText({
    model: openrouter("meta-llama/llama-3.3-70b-instruct"),
    // model: difyProvider(process.env.DIFY_MODEL_ID!, {
    //     responseMode: "streaming",
    //     apiKey: process.env.DIFY_API_KEY,
    //   }),
    messages: convertToModelMessages(messages),
    system:
      "You are a helpful assistant that can answer questions and help with tasks",
  });

  // send sources and reasoning back to the client
  return result.toUIMessageStreamResponse({
    sendSources: true,
    sendReasoning: true,
  });
}
