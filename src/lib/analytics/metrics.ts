import type { DimensionPerformance, FailureBreakdown, PaymentSummary, TrendPoint } from "@/types/analytics";
import type { PaymentTransaction } from "@/types/payment";

const percent = (value: number) => Math.round(value * 100) / 100;
export function calculateSummary(payments: PaymentTransaction[]): PaymentSummary {
  const totalVolume = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const succeeded = payments.filter((payment) => payment.status === "succeeded");
  const failed = payments.filter((payment) => payment.status === "failed");
  return {
    totalVolume, successfulVolume: succeeded.reduce((sum, payment) => sum + payment.amount, 0),
    failedVolume: failed.reduce((sum, payment) => sum + payment.amount, 0), refundVolume: payments.reduce((sum, payment) => sum + payment.refundAmount, 0),
    transactionCount: payments.length, successRate: payments.length ? percent(succeeded.length / payments.length * 100) : 0,
    failureRate: payments.length ? percent(failed.length / payments.length * 100) : 0, averageTransactionValue: payments.length ? totalVolume / payments.length : 0,
  };
}

export function buildTrends(payments: PaymentTransaction[]): TrendPoint[] {
  const days = new Map<string, PaymentTransaction[]>();
  payments.forEach((payment) => { const key = payment.transactionDate.slice(0, 10); days.set(key, [...(days.get(key) ?? []), payment]); });
  return [...days.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([date, rows]) => {
    const summary = calculateSummary(rows);
    return { date, volume: summary.totalVolume, successful: summary.successfulVolume, failed: summary.failedVolume, refunds: summary.refundVolume, count: summary.transactionCount, successRate: summary.successRate };
  });
}

export function buildPerformance(payments: PaymentTransaction[], field: "method" | "provider"): DimensionPerformance[] {
  const groups = new Map<string, PaymentTransaction[]>();
  payments.forEach((payment) => { const key = payment[field]; groups.set(key, [...(groups.get(key) ?? []), payment]); });
  return [...groups.entries()].map(([name, rows]) => {
    const summary = calculateSummary(rows);
    return { name: name as DimensionPerformance["name"], volume: summary.totalVolume, count: rows.length, successRate: summary.successRate, failureRate: summary.failureRate, averageValue: summary.averageTransactionValue, refundRate: summary.totalVolume ? percent(summary.refundVolume / summary.totalVolume * 100) : 0 };
  }).sort((a, b) => b.volume - a.volume);
}

export function buildFailures(payments: PaymentTransaction[]): FailureBreakdown[] {
  const failed = payments.filter((payment) => payment.status === "failed");
  const groups = new Map<string, PaymentTransaction[]>();
  failed.forEach((payment) => { const key = payment.failureReason ?? "Unknown"; groups.set(key, [...(groups.get(key) ?? []), payment]); });
  return [...groups.entries()].map(([reason, rows]) => ({ reason, count: rows.length, volume: rows.reduce((sum, row) => sum + row.amount, 0), share: failed.length ? percent(rows.length / failed.length * 100) : 0 })).sort((a, b) => b.count - a.count);
}
