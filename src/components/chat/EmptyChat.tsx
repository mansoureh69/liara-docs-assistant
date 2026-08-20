"use client";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import { Avatar, Box, Chip, Stack, Typography } from "@mui/material";
const suggestions = ["How are sales this week?", "Show the top 5 products", "Which orders are pending?", "What inventory is running low?"];
export function EmptyChat({ onSelect }: { onSelect: (message: string) => void }) {
  return <Box sx={{ m: "auto", maxWidth: 650, textAlign: "center", px: 2, py: 5 }}>
    <Avatar sx={{ mx: "auto", mb: 2.5, width: 54, height: 54, bgcolor: "primary.light", color: "primary.main" }}><AutoAwesomeOutlinedIcon /></Avatar>
    <Typography variant="h5" gutterBottom>What would you like to understand?</Typography>
    <Typography color="text.secondary" sx={{ mb: 3.5 }}>Ask about sales, orders, products, customers, or inventory. Phase 1 answers use controlled mock management data.</Typography>
    <Stack direction="row" gap={1} justifyContent="center" flexWrap="wrap">{suggestions.map((text) => <Chip key={text} label={text} variant="outlined" onClick={() => onSelect(text)} sx={{ bgcolor: "background.paper", py: 2.25 }} />)}</Stack>
  </Box>;
}
