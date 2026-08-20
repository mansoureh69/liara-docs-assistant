"use client";
import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import type { TrendPoint } from "@/types/analytics";
export function PaymentTrend({ data }: { data: TrendPoint[] }) {
  const width = 900, height = 220, pad = 18; const max = Math.max(...data.map((point) => point.volume), 1);
  const points = data.map((point, index) => `${pad + index * (width - pad * 2) / Math.max(data.length - 1, 1)},${height - pad - point.volume / max * (height - pad * 2)}`).join(" ");
  const area = `${pad},${height - pad} ${points} ${width - pad},${height - pad}`;
  return <Card variant="outlined"><CardContent sx={{ p: { xs: 2, sm: 3 } }}>
    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}><Box><Typography variant="h6" fontWeight={700}>Payment volume trend</Typography><Typography variant="body2" color="text.secondary">Daily processed volume for the selected period</Typography></Box><Chip label={`${data.length} days`} size="small" /></Stack>
    <Box sx={{ width: "100%", height: 240, overflow: "hidden" }}><svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" preserveAspectRatio="none" role="img" aria-label="Payment volume trend chart">
      {[.25, .5, .75, 1].map((line) => <line key={line} x1={pad} y1={height - pad - line * (height - pad * 2)} x2={width - pad} y2={height - pad - line * (height - pad * 2)} stroke="#e8ecf3" strokeWidth="1" />)}
      <polygon points={area} fill="rgba(49,87,213,.11)" /><polyline points={points} fill="none" stroke="#3157d5" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
    </svg></Box>
  </CardContent></Card>;
}
