"use client";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import { Alert, Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import { detectAnomalies } from "@/lib/analytics/anomaly";
import type { PaymentAnalyticsSnapshot } from "@/types/analytics";
export function ExecutiveSummary({ snapshot }: { snapshot: PaymentAnalyticsSnapshot }) {
  const volume = snapshot.comparisons.totalVolume; const success = snapshot.comparisons.successRate; const anomaly = detectAnomalies(snapshot)[0];
  return <Card sx={{ bgcolor: "#172554", color: "white", boxShadow: "0 14px 32px rgba(23,37,84,.18)" }}><CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
    <Stack direction={{ xs: "column", md: "row" }} spacing={3} justifyContent="space-between"><Box sx={{ maxWidth: 760 }}><Stack direction="row" spacing={1} alignItems="center" mb={1.5}><AutoAwesomeOutlinedIcon fontSize="small" /><Typography variant="h6" fontWeight={700}>Executive summary</Typography><Chip label="Deterministic analytics" size="small" sx={{ bgcolor: "rgba(255,255,255,.12)", color: "white" }} /></Stack>
      <Typography sx={{ color: "#dbe4ff", lineHeight: 1.75 }}>Payment volume {volume.absoluteChange >= 0 ? "increased" : "decreased"} by <strong>{Math.abs(volume.percentageChange ?? 0).toFixed(1)}%</strong> versus the previous equivalent period. Success rate moved from <strong>{snapshot.previousSummary.successRate.toFixed(1)}%</strong> to <strong>{snapshot.summary.successRate.toFixed(1)}%</strong> ({success.absoluteChange >= 0 ? "+" : ""}{success.absoluteChange.toFixed(1)} pp).</Typography></Box>
      <Alert severity={anomaly.severity} icon={<WarningAmberRoundedIcon />} sx={{ minWidth: { md: 320 }, maxWidth: { md: 390 }, bgcolor: "rgba(255,255,255,.95)" }}><strong>{anomaly.fact}</strong><br />{anomaly.analysis}</Alert></Stack>
  </CardContent></Card>;
}
