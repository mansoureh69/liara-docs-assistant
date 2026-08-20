import { tool } from "ai";
import { z } from "zod";
import { products } from "@/lib/management/mock-data";
export const getTopProducts = tool({
  description: "Get top-selling mock products ranked by units sold.",
  inputSchema: z.object({ limit: z.number().int().min(1).max(10).default(5) }),
  execute: async ({ limit }) => ({ products: [...products].sort((a, b) => b.salesCount - a.salesCount).slice(0, limit), dataSource: "mock" as const }),
});
export const getInventory = tool({
  description: "Get mock inventory, optionally showing only products at or below a stock threshold.",
  inputSchema: z.object({ lowStockThreshold: z.number().int().min(0).max(1000).optional() }),
  execute: async ({ lowStockThreshold }) => ({ products: products.filter((product) => lowStockThreshold === undefined || product.stock <= lowStockThreshold), dataSource: "mock" as const }),
});
