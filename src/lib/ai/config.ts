import "server-only";
import { z } from "zod";
const configSchema = z.object({
  AI_API_KEY: z.string().min(12).optional(),
  AI_GATEWAY_API_KEY: z.string().min(12).optional(),
  AI_PROVIDER: z.literal("gateway").default("gateway"),
  AI_MODEL: z.string().min(1).default("openai/gpt-5-mini"),
  AI_TEMPERATURE: z.coerce.number().min(0).max(2).default(0.2),
  AI_MAX_TOKENS: z.coerce.number().int().min(64).max(8192).default(1200),
  MANAGEMENT_API_URL: z.url().optional(),
  MANAGEMENT_API_KEY: z.string().min(12).optional(),
}).refine((value) => {
  const key = value.AI_API_KEY ?? value.AI_GATEWAY_API_KEY;
  return Boolean(key && key !== "your-api-key");
}, "A valid AI_API_KEY or AI_GATEWAY_API_KEY is required");
export type AIConfig = z.infer<typeof configSchema>;
export function getAIConfig(): AIConfig { return configSchema.parse(process.env); }
export function getPublicAIConfig() {
  const result = configSchema.safeParse(process.env);
  return { provider: process.env.AI_PROVIDER ?? "gateway", model: process.env.AI_MODEL ?? "openai/gpt-5-mini", temperature: Number(process.env.AI_TEMPERATURE ?? 0.2), maxTokens: Number(process.env.AI_MAX_TOKENS ?? 1200), configured: result.success };
}
