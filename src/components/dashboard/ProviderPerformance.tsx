"use client";
import { Card, CardContent, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import type { DimensionPerformance } from "@/types/analytics";
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" });
export function ProviderPerformance({ data }: { data: DimensionPerformance[] }) {
  const best = [...data].sort((a, b) => b.successRate - a.successRate)[0]?.name;
  return <Card variant="outlined" sx={{ height: "100%" }}><CardContent sx={{ p: 0 }}><Typography variant="h6" fontWeight={700} sx={{ px: 3, pt: 3 }}>Provider performance</Typography><Typography variant="body2" color="text.secondary" sx={{ px: 3, pb: 1.5 }}>Compare quality, scale, and refund exposure</Typography>
    <TableContainer><Table size="small"><TableHead><TableRow><TableCell>Provider</TableCell><TableCell align="right">Volume</TableCell><TableCell align="right">Success</TableCell><TableCell align="right">Failure</TableCell><TableCell align="right">Refund</TableCell></TableRow></TableHead><TableBody>{data.map((row) => <TableRow key={row.name} hover><TableCell><Typography variant="body2" fontWeight={650}>{row.name} {row.name === best && <Chip label="Best rate" color="success" size="small" sx={{ ml: .5 }} />}</Typography></TableCell><TableCell align="right">{money.format(row.volume)}</TableCell><TableCell align="right">{row.successRate.toFixed(1)}%</TableCell><TableCell align="right">{row.failureRate.toFixed(1)}%</TableCell><TableCell align="right">{row.refundRate.toFixed(1)}%</TableCell></TableRow>)}</TableBody></Table></TableContainer>
  </CardContent></Card>;
}
