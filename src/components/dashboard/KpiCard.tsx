"use client";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import type { MetricComparison } from "@/types/analytics";
export function KpiCard({ label, value, comparison, tone = "primary" }: { label: string; value: string; comparison: MetricComparison; tone?: "primary" | "success" | "error" | "warning" }) {
  const up = comparison.absoluteChange >= 0; const change = comparison.percentageChange;
  return <Card variant="outlined" sx={{ height: "100%", borderColor: "divider", boxShadow: "0 5px 18px rgba(24,39,75,.04)" }}><CardContent sx={{ p: 2.5 }}>
    <Stack direction="row" justifyContent="space-between" alignItems="flex-start"><Typography variant="body2" color="text.secondary" fontWeight={650}>{label}</Typography><Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: `${tone}.main`, mt: .5 }} /></Stack>
    <Typography variant="h5" sx={{ mt: 1.2, mb: 1, fontVariantNumeric: "tabular-nums" }}>{value}</Typography>
    <Stack direction="row" spacing={1} alignItems="center"><Chip size="small" color={up ? "success" : "error"} variant="outlined" icon={up ? <ArrowUpwardRoundedIcon /> : <ArrowDownwardRoundedIcon />} label={change === null ? "New" : `${Math.abs(change).toFixed(1)}%`} /><Typography variant="caption" color="text.secondary">vs previous period</Typography></Stack>
  </CardContent></Card>;
}
