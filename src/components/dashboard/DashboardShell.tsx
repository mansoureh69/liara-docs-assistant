"use client";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import { AppBar, Avatar, Box, Container, Grid, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import { useMemo, useState } from "react";
import { buildSnapshot } from "@/lib/analytics/snapshot";
import type { PaymentFilters, PaymentTransaction } from "@/types/payment";
import { Sidebar } from "@/components/layout/Sidebar";
import { DashboardFilters } from "./DashboardFilters";
import { DashboardAssistant } from "./DashboardAssistant";
import { ExecutiveSummary } from "./ExecutiveSummary";
import { FailureAnalysis } from "./FailureAnalysis";
import { KpiCard } from "./KpiCard";
import { PaymentMethods } from "./PaymentMethods";
import { PaymentTrend } from "./PaymentTrend";
import { ProviderPerformance } from "./ProviderPerformance";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 1 });
const initialFilters: PaymentFilters = { startDate: "2026-07-21", endDate: "2026-08-19", status: "all", method: "all", provider: "all", currency: "all", country: "all" };
export function DashboardShell({ payments }: { payments: PaymentTransaction[] }) {
  const [filters, setFilters] = useState(initialFilters); const snapshot = useMemo(() => buildSnapshot(payments, filters), [payments, filters]); const s = snapshot.summary;
  const kpis = [
    ["Total volume", money.format(s.totalVolume), "totalVolume", "primary"], ["Successful", money.format(s.successfulVolume), "successfulVolume", "success"],
    ["Failed", money.format(s.failedVolume), "failedVolume", "error"], ["Refunds", money.format(s.refundVolume), "refundVolume", "warning"],
    ["Transactions", s.transactionCount.toLocaleString(), "transactionCount", "primary"], ["Success rate", `${s.successRate.toFixed(1)}%`, "successRate", "success"],
    ["Failure rate", `${s.failureRate.toFixed(1)}%`, "failureRate", "error"], ["Average value", money.format(s.averageTransactionValue), "averageTransactionValue", "primary"],
  ] as const;
  return <Box sx={{ minHeight: "100dvh", bgcolor: "background.default" }}><AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: "divider", zIndex: 1201 }}><Toolbar sx={{ minHeight: 72 }}><Stack direction="row" spacing={1.5} alignItems="center" sx={{ flexGrow: 1 }}><Avatar variant="rounded" sx={{ bgcolor: "primary.main" }}><AutoAwesomeOutlinedIcon /></Avatar><Box><Typography variant="h6" fontWeight={750}>Payment Analytics</Typography><Typography variant="caption" color="text.secondary">AI-powered financial operations</Typography></Box></Stack><IconButton><NotificationsNoneOutlinedIcon /></IconButton><Avatar sx={{ ml: 1, bgcolor: "#e9eeff", color: "primary.dark", fontSize: 13, fontWeight: 700 }}>AM</Avatar></Toolbar></AppBar>
    <Box sx={{ display: "flex" }}><Sidebar /><Box component="main" sx={{ flex: 1, minWidth: 0, py: 3 }}><Container maxWidth="xl"><Stack spacing={3}>
      <Box><Typography variant="h5">Payment performance overview</Typography><Typography color="text.secondary">Monitor volume, reliability, and operational risk across payment channels.</Typography></Box>
      <DashboardFilters value={filters} countries={snapshot.countries} onChange={setFilters} /><ExecutiveSummary snapshot={snapshot} />
      <Grid container spacing={2}>{kpis.map(([label, value, key, tone]) => <Grid key={key} size={{ xs: 12, sm: 6, md: 3 }}><KpiCard label={label} value={value} comparison={snapshot.comparisons[key]} tone={tone} /></Grid>)}</Grid>
      <PaymentTrend data={snapshot.trends} /><Grid container spacing={3}><Grid size={{ xs: 12, lg: 5 }}><PaymentMethods data={snapshot.methods} /></Grid><Grid size={{ xs: 12, lg: 7 }}><ProviderPerformance data={snapshot.providers} /></Grid></Grid>
      <FailureAnalysis data={snapshot.failures} /><DashboardAssistant />
    </Stack></Container></Box></Box>
  </Box>;
}
