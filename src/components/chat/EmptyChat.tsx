"use client";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import { Avatar, Box, Chip, Stack, Typography } from "@mui/material";
const suggestions = ["چطور یک برنامه Node.js را روی لیارا مستقر کنم؟", "خطای Build failed را از کجا بررسی کنم؟", "چطور متغیر محیطی تعریف کنم؟", "چگونه دامنه را به برنامه متصل کنم؟"];
export function EmptyChat({ onSelect }: { onSelect: (message: string) => void }) {
  return <Box sx={{ m: "auto", maxWidth: 650, textAlign: "center", px: 2, py: 5 }}>
    <Avatar sx={{ mx: "auto", mb: 2.5, width: 54, height: 54, bgcolor: "primary.light", color: "primary.main" }}><AutoAwesomeOutlinedIcon /></Avatar>
    <Typography variant="h5" gutterBottom>چطور می‌توانم کمکتان کنم؟</Typography>
    <Typography color="text.secondary" sx={{ mb: 3.5 }}>درباره استقرار، لاگ‌ها، دامنه، پایگاه‌داده و تنظیمات برنامه در لیارا بپرسید. پاسخ‌ها بر اساس مستندات رسمی ارائه می‌شوند.</Typography>
    <Stack direction="row" gap={1} justifyContent="center" flexWrap="wrap">{suggestions.map((text) => <Chip key={text} label={text} variant="outlined" onClick={() => onSelect(text)} sx={{ bgcolor: "background.paper", py: 2.25 }} />)}</Stack>
  </Box>;
}
