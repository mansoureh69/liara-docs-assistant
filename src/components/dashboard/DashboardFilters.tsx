"use client";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { Button, MenuItem, Paper, Stack, TextField } from "@mui/material";
import type { PaymentFilters } from "@/types/payment";
const datePresets = [{ label: "Last 7 days", days: 7 }, { label: "Last 30 days", days: 30 }, { label: "Last 90 days", days: 90 }];
export function DashboardFilters({ value, countries, onChange }: { value: PaymentFilters; countries: string[]; onChange: (filters: PaymentFilters) => void }) {
  const set = <K extends keyof PaymentFilters>(key: K, next: PaymentFilters[K]) => onChange({ ...value, [key]: next });
  const setPreset = (days: number) => { const end = new Date("2026-08-19T00:00:00Z"); const start = new Date(end); start.setUTCDate(end.getUTCDate() - days + 1); onChange({ ...value, startDate: start.toISOString().slice(0, 10), endDate: end.toISOString().slice(0, 10) }); };
  return <Paper variant="outlined" sx={{ p: 1.5 }}><Stack direction={{ xs: "column", md: "row" }} spacing={1.25}>
    <TextField select size="small" label="Date range" value="custom" sx={{ minWidth: 150 }}>{datePresets.map((preset) => <MenuItem key={preset.days} value={preset.days} onClick={() => setPreset(preset.days)}>{preset.label}</MenuItem>)}<MenuItem value="custom">Custom range</MenuItem></TextField>
    <TextField size="small" type="date" label="From" value={value.startDate} onChange={(event) => set("startDate", event.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
    <TextField size="small" type="date" label="To" value={value.endDate} onChange={(event) => set("endDate", event.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
    <TextField select size="small" label="Provider" value={value.provider} onChange={(event) => set("provider", event.target.value as PaymentFilters["provider"])} sx={{ minWidth: 125 }}><MenuItem value="all">All</MenuItem>{["Stripe", "Adyen", "PayPal"].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
    <TextField select size="small" label="Method" value={value.method} onChange={(event) => set("method", event.target.value as PaymentFilters["method"])} sx={{ minWidth: 145 }}><MenuItem value="all">All</MenuItem>{["Credit Card", "Debit Card", "Bank Transfer", "Digital Wallet"].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
    <TextField select size="small" label="Status" value={value.status} onChange={(event) => set("status", event.target.value as PaymentFilters["status"])} sx={{ minWidth: 115 }}><MenuItem value="all">All</MenuItem>{["succeeded", "failed", "refunded", "pending"].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
    <TextField select size="small" label="Country" value={value.country} onChange={(event) => set("country", event.target.value)} sx={{ minWidth: 140 }}><MenuItem value="all">All</MenuItem>{countries.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
    <Button variant="contained" startIcon={<FilterAltOutlinedIcon />} sx={{ whiteSpace: "nowrap" }}>Applied</Button>
  </Stack></Paper>;
}
