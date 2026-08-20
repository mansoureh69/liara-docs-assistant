"use client";
import { Box, Card, CardContent, LinearProgress, Stack, Typography } from "@mui/material";
import type { DimensionPerformance } from "@/types/analytics";
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" });
export function PaymentMethods({ data }: { data: DimensionPerformance[] }) {
  const max = Math.max(...data.map((row) => row.volume), 1);
  return <Card variant="outlined" sx={{ height: "100%" }}><CardContent sx={{ p: 3 }}><Typography variant="h6" fontWeight={700}>Payment methods</Typography><Typography variant="body2" color="text.secondary" mb={2.5}>Volume and authorization quality</Typography>
    <Stack spacing={2.2}>{data.map((row) => <Box key={row.name}><Stack direction="row" justifyContent="space-between" mb={.8}><Box><Typography variant="body2" fontWeight={650}>{row.name}</Typography><Typography variant="caption" color="text.secondary">{row.count} transactions</Typography></Box><Box textAlign="right"><Typography variant="body2" fontWeight={700}>{money.format(row.volume)}</Typography><Typography variant="caption" color="success.main">{row.successRate.toFixed(1)}% success</Typography></Box></Stack><LinearProgress variant="determinate" value={row.volume / max * 100} sx={{ height: 7, borderRadius: 4, bgcolor: "#edf0f6" }} /></Box>)}</Stack>
  </CardContent></Card>;
}
