export type OrderStatus = "pending" | "processing" | "completed" | "cancelled";
export interface Order { id: string; customer: string; amount: number; status: OrderStatus; createdAt: string }
export interface Product { id: string; name: string; category: string; price: number; stock: number; salesCount: number }
export interface Customer { id: string; name: string; segment: "Enterprise" | "SMB" | "Consumer"; lifetimeValue: number }
export interface Sale { date: string; revenue: number; orderCount: number }
