import { compareSummaries, previousEquivalentPeriod } from "./comparison";
import { buildFailures, buildPerformance, buildTrends, calculateSummary } from "./metrics";
import type { PaymentAnalyticsSnapshot } from "@/types/analytics";
import type { PaymentFilters, PaymentTransaction } from "@/types/payment";

export function filterPayments(payments: PaymentTransaction[], filters: PaymentFilters) {
  return payments.filter((payment) => { const date = payment.transactionDate.slice(0, 10); return date >= filters.startDate && date <= filters.endDate && (filters.status === "all" || payment.status === filters.status) && (filters.method === "all" || payment.method === filters.method) && (filters.provider === "all" || payment.provider === filters.provider) && (filters.currency === "all" || payment.currency === filters.currency) && (filters.country === "all" || payment.country === filters.country); });
}
export function buildSnapshot(payments: PaymentTransaction[], filters: PaymentFilters): PaymentAnalyticsSnapshot {
  const current = filterPayments(payments, filters); const previousPeriod = previousEquivalentPeriod(filters.startDate, filters.endDate);
  const previous = filterPayments(payments, { ...filters, ...previousPeriod });
  const summary = calculateSummary(current); const previousSummary = calculateSummary(previous);
  return { summary, previousSummary, comparisons: compareSummaries(summary, previousSummary), trends: buildTrends(current), methods: buildPerformance(current, "method"), providers: buildPerformance(current, "provider"), failures: buildFailures(current), countries: [...new Set(payments.map((payment) => payment.country))].sort(), currentPeriod: { startDate: filters.startDate, endDate: filters.endDate }, previousPeriod };
}
