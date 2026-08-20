import type { PaymentMethod, PaymentProvider } from "./payment";
export interface MetricComparison { current: number; previous: number; absoluteChange: number; percentageChange: number | null }
export interface PaymentSummary {
  totalVolume: number; successfulVolume: number; failedVolume: number; refundVolume: number;
  transactionCount: number; successRate: number; failureRate: number; averageTransactionValue: number;
}
export interface TrendPoint { date: string; volume: number; successful: number; failed: number; refunds: number; count: number; successRate: number }
export interface DimensionPerformance { name: PaymentMethod | PaymentProvider; volume: number; count: number; successRate: number; failureRate: number; averageValue: number; refundRate: number }
export interface FailureBreakdown { reason: string; count: number; volume: number; share: number }
export interface PaymentAnalyticsSnapshot {
  summary: PaymentSummary; previousSummary: PaymentSummary; comparisons: Record<keyof PaymentSummary, MetricComparison>;
  trends: TrendPoint[]; methods: DimensionPerformance[]; providers: DimensionPerformance[]; failures: FailureBreakdown[];
  countries: string[]; currentPeriod: { startDate: string; endDate: string }; previousPeriod: { startDate: string; endDate: string };
}
