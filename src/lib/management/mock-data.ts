import type { Customer, Order, Product, Sale } from "@/types/management";
export const orders: readonly Order[] = [
  { id: "ORD-1048", customer: "Northstar Foods", amount: 4280, status: "pending", createdAt: "2026-08-19T08:20:00Z" },
  { id: "ORD-1047", customer: "Acme Retail", amount: 1850, status: "processing", createdAt: "2026-08-19T07:10:00Z" },
  { id: "ORD-1046", customer: "Blue Harbor", amount: 3120, status: "completed", createdAt: "2026-08-18T15:30:00Z" },
  { id: "ORD-1045", customer: "Nova Works", amount: 940, status: "cancelled", createdAt: "2026-08-18T11:45:00Z" },
  { id: "ORD-1044", customer: "Summit Group", amount: 2675, status: "completed", createdAt: "2026-08-17T09:00:00Z" },
];
export const products: readonly Product[] = [
  { id: "PRD-01", name: "Executive Desk", category: "Office", price: 1250, stock: 18, salesCount: 64 },
  { id: "PRD-02", name: "Ergonomic Chair", category: "Office", price: 620, stock: 42, salesCount: 118 },
  { id: "PRD-03", name: "Meeting Display", category: "Technology", price: 2100, stock: 7, salesCount: 35 },
  { id: "PRD-04", name: "Desk Lamp", category: "Office", price: 145, stock: 86, salesCount: 142 },
  { id: "PRD-05", name: "Conference Camera", category: "Technology", price: 890, stock: 4, salesCount: 51 },
];
export const customers: readonly Customer[] = [
  { id: "CUS-01", name: "Northstar Foods", segment: "Enterprise", lifetimeValue: 48200 },
  { id: "CUS-02", name: "Acme Retail", segment: "SMB", lifetimeValue: 22600 },
  { id: "CUS-03", name: "Blue Harbor", segment: "Enterprise", lifetimeValue: 71400 },
  { id: "CUS-04", name: "Nova Works", segment: "SMB", lifetimeValue: 15400 },
];
export const sales: readonly Sale[] = [
  { date: "2026-08-13", revenue: 7620, orderCount: 8 }, { date: "2026-08-14", revenue: 8940, orderCount: 11 },
  { date: "2026-08-15", revenue: 6850, orderCount: 7 }, { date: "2026-08-16", revenue: 9280, orderCount: 12 },
  { date: "2026-08-17", revenue: 10340, orderCount: 14 }, { date: "2026-08-18", revenue: 12180, orderCount: 16 },
  { date: "2026-08-19", revenue: 6130, orderCount: 9 },
];
