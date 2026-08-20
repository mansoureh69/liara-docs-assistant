"use client";
import { Card, CardContent, Chip, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import type { FailureBreakdown } from "@/types/analytics";
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" });
export function FailureAnalysis({ data }: { data: FailureBreakdown[] }) {
  return <Card variant="outlined"><CardContent sx={{ p: 0 }}><Typography variant="h6" fontWeight={700} sx={{ px: 3, pt: 3 }}>Failure analysis</Typography><Typography variant="body2" color="text.secondary" sx={{ px: 3, pb: 1.5 }}>Recorded decline reasons for the selected period</Typography>
    <Table size="small"><TableHead><TableRow><TableCell>Failure reason</TableCell><TableCell align="right">Count</TableCell><TableCell align="right">Affected volume</TableCell><TableCell align="right">Share</TableCell></TableRow></TableHead><TableBody>{data.map((row) => <TableRow key={row.reason} hover><TableCell><Typography variant="body2" fontWeight={650}>{row.reason}</Typography></TableCell><TableCell align="right">{row.count}</TableCell><TableCell align="right">{money.format(row.volume)}</TableCell><TableCell align="right"><Chip label={`${row.share.toFixed(1)}%`} size="small" variant="outlined" /></TableCell></TableRow>)}{data.length === 0 && <TableRow><TableCell colSpan={4}><Typography color="text.secondary" align="center" py={2}>No failed payments match these filters.</Typography></TableCell></TableRow>}</TableBody></Table>
  </CardContent></Card>;
}
