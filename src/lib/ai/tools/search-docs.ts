import { tool } from "ai";
import { z } from "zod";
import { searchDocumentation } from "@/lib/docs/search";

export const searchDocs = tool({
  description: "Searches the approved Liara documentation corpus. Use this before answering any question about Liara services, deployment, configuration, domains, logs, or databases.",
  inputSchema: z.object({
    query: z.string().min(2).max(500).describe("A concise search query in the user's language"),
    topK: z.number().int().min(1).max(6).default(4),
  }),
  execute: async ({ query, topK }) => searchDocumentation(query, topK).map(({ id, title, section, url, product, content }) => ({ id, title, section, url, product, content })),
});
