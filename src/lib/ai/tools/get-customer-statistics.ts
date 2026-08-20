import { tool } from "ai";
import { z } from "zod";
import { customers } from "@/lib/management/mock-data";
export const getCustomerStatistics = tool({
  description: "Get aggregate statistics for mock customers.",
  inputSchema: z.object({ segment: z.enum(["Enterprise", "SMB", "Consumer"]).optional() }),
  execute: async ({ segment }) => {
    const selected = customers.filter((customer) => !segment || customer.segment === segment);
    return { customerCount: selected.length, totalLifetimeValue: selected.reduce((sum, customer) => sum + customer.lifetimeValue, 0), segment: segment ?? "All", currency: "USD", dataSource: "mock" as const };
  },
});
