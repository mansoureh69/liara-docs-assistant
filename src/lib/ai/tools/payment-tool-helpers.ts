import { buildSnapshot } from "@/lib/analytics/snapshot";
import { paymentService } from "@/lib/payments/mock-service";
import type { PaymentFilters } from "@/types/payment";
export const defaultToolFilters: PaymentFilters = { startDate: "2026-07-21", endDate: "2026-08-19", status: "all", method: "all", provider: "all", currency: "all", country: "all" };
export async function paymentSnapshot(startDate: string, endDate: string) { const payments = await paymentService.getPayments(); return buildSnapshot(payments, { ...defaultToolFilters, startDate, endDate }); }
