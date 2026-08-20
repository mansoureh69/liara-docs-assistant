import type { MetricComparison, PaymentSummary } from "@/types/analytics";
export function compareMetric(current: number, previous: number): MetricComparison {
  const absoluteChange = current - previous;
  return { current, previous, absoluteChange, percentageChange: previous === 0 ? null : absoluteChange / previous * 100 };
}
export function compareSummaries(current: PaymentSummary, previous: PaymentSummary): Record<keyof PaymentSummary, MetricComparison> {
  return Object.fromEntries(Object.keys(current).map((key) => [key, compareMetric(current[key as keyof PaymentSummary], previous[key as keyof PaymentSummary])])) as Record<keyof PaymentSummary, MetricComparison>;
}
export function previousEquivalentPeriod(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00Z`); const end = new Date(`${endDate}T00:00:00Z`);
  const duration = end.getTime() - start.getTime() + 86400000;
  const previousEnd = new Date(start.getTime() - 86400000); const previousStart = new Date(previousEnd.getTime() - duration + 86400000);
  return { startDate: previousStart.toISOString().slice(0, 10), endDate: previousEnd.toISOString().slice(0, 10) };
}
