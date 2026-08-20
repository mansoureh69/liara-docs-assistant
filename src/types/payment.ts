export const paymentStatuses = ["succeeded", "failed", "refunded", "pending"] as const;
export const paymentMethods = ["Credit Card", "Debit Card", "Bank Transfer", "Digital Wallet"] as const;
export const paymentProviders = ["Stripe", "Adyen", "PayPal"] as const;
export type PaymentStatus = (typeof paymentStatuses)[number];
export type PaymentMethod = (typeof paymentMethods)[number];
export type PaymentProvider = (typeof paymentProviders)[number];
export interface PaymentTransaction {
  id: string; orderId: string; customer: string; amount: number; currency: "USD";
  method: PaymentMethod; provider: PaymentProvider; status: PaymentStatus;
  transactionDate: string; settlementDate: string | null; refundAmount: number;
  failureReason: string | null; country: string; merchant: string; category: string;
}
export interface PaymentFilters {
  startDate: string; endDate: string; status: PaymentStatus | "all"; method: PaymentMethod | "all";
  provider: PaymentProvider | "all"; currency: "USD" | "all"; country: string | "all";
}
