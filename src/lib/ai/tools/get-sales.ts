import { tool } from "ai";
import { z } from "zod";
import { sales } from "@/lib/management/mock-data";
export const getSales = tool({
  description: "Get mock sales totals and daily results for an inclusive date range.",
  inputSchema: z.object({ startDate: z.string().date(), endDate: z.string().date() }),
  execute: async ({ startDate, endDate }) => {
    const rows = sales.filter((sale) => sale.date >= startDate && sale.date <= endDate);
    return { period: { startDate, endDate }, revenue: rows.reduce((sum, sale) => sum + sale.revenue, 0), orderCount: rows.reduce((sum, sale) => sum + sale.orderCount, 0), daily: rows, currency: "USD", dataSource: "mock" };
  },
});
