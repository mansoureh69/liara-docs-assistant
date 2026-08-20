import { tool } from "ai";
import { z } from "zod";
import { orders } from "@/lib/management/mock-data";
export const getOrders = tool({
  description: "List mock orders, optionally filtered by order status.",
  inputSchema: z.object({ status: z.enum(["pending", "processing", "completed", "cancelled"]).optional(), limit: z.number().int().min(1).max(20).default(10) }),
  execute: async ({ status, limit }) => ({ orders: orders.filter((order) => !status || order.status === status).slice(0, limit), dataSource: "mock" as const }),
});
