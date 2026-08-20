import { convertToModelMessages, createGateway, isStepCount, streamText, type UIMessage } from "ai";
import { z } from "zod";
import { getAIConfig } from "@/lib/ai/config";
import { MANAGEMENT_SYSTEM_PROMPT } from "@/lib/ai/system-prompt";
import { searchDocs } from "@/lib/ai/tools/search-docs";
import { enforceRateLimit } from "@/lib/security/rate-limit";
export const maxDuration = 30;
const textPartSchema = z.object({ type: z.literal("text"), text: z.string().max(8_000) }).loose();
const partSchema = z.union([textPartSchema, z.object({ type: z.string() }).loose()]);
const messageSchema = z.object({ id: z.string().min(1).max(200), role: z.enum(["user", "assistant", "system"]), parts: z.array(partSchema).max(50) }).loose();
const requestSchema = z.object({ messages: z.array(messageSchema).min(1).max(50) }).refine(
  ({ messages }) => messages.some((message) => message.role === "user" && message.parts.some((part) => part.type === "text" && "text" in part && typeof part.text === "string" && part.text.trim().length > 0)),
  "At least one non-empty user message is required",
);

export async function POST(request: Request) {
  try {
    const clientId = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
    const rateLimit = enforceRateLimit(clientId);
    if (!rateLimit.allowed) return Response.json({ error: "تعداد درخواست‌ها زیاد است. لطفاً یک دقیقه دیگر دوباره تلاش کنید." }, { status: 429, headers: { "Retry-After": String(Math.ceil((rateLimit.resetAt - Date.now()) / 1000)) } });
    const payload = requestSchema.safeParse(await request.json());
    if (!payload.success) return Response.json({ error: "The chat request is malformed." }, { status: 400 });
    const config = getAIConfig();
    const gateway = createGateway({ apiKey: config.AI_API_KEY ?? config.AI_GATEWAY_API_KEY });
    const result = streamText({
      model: gateway(config.AI_MODEL), system: MANAGEMENT_SYSTEM_PROMPT,
      messages: await convertToModelMessages(payload.data.messages as UIMessage[]),
      temperature: config.AI_TEMPERATURE, maxOutputTokens: config.AI_MAX_TOKENS,
      abortSignal: request.signal, stopWhen: isStepCount(4),
      tools: { searchDocs },
      onError: ({ error }) => console.error("AI streaming error", error),
    });
    return result.toUIMessageStreamResponse({ onError: () => "AI service is currently unavailable. Please check your configuration." });
  } catch (error) {
    console.error("Chat request failed", error);
    const missingConfiguration = error instanceof z.ZodError;
    return Response.json({ error: missingConfiguration ? "AI service is not configured. Add the server-side API key." : "AI service is currently unavailable. Please try again." }, { status: missingConfiguration ? 503 : 500 });
  }
}
