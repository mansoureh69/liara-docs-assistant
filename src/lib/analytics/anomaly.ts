import type { PaymentAnalyticsSnapshot } from "@/types/analytics";
export interface PaymentAnomaly { severity: "info" | "warning"; fact: string; analysis: string; hypothesis: string }
export function detectAnomalies(snapshot: PaymentAnalyticsSnapshot): PaymentAnomaly[] {
  const failure = snapshot.comparisons.failureRate;
  if (failure.absoluteChange > 1) {
    const provider = [...snapshot.providers].sort((a, b) => b.failureRate - a.failureRate)[0];
    const reason = snapshot.failures[0];
    return [{ severity: "warning", fact: `Failure rate increased by ${failure.absoluteChange.toFixed(1)} percentage points.`, analysis: `${provider?.name ?? "No provider"} has the highest current failure rate${reason ? `; ${reason.reason} is the leading recorded failure reason` : ""}.`, hypothesis: "A provider or network issue may be contributing; investigate operational logs before drawing a conclusion." }];
  }
  return [{ severity: "info", fact: "No material payment anomaly crossed the current rule threshold.", analysis: "Success and failure rates remain close to the previous equivalent period.", hypothesis: "Continue monitoring as additional transactions arrive." }];
}
