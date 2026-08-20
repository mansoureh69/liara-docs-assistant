"use client";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { AppBar, Avatar, Box, Button, Chip, Stack, Toolbar, Typography } from "@mui/material";

export function Header({ configured, onOpenSettings }: { configured: boolean; onOpenSettings: () => void }) {
  return <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
    <Toolbar sx={{ minHeight: { xs: 64, sm: 72 }, px: { xs: 2, sm: 3 } }}>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ flexGrow: 1 }}>
        <Avatar variant="rounded" sx={{ bgcolor: "primary.main", width: 38, height: 38 }}><AutoAwesomeOutlinedIcon fontSize="small" /></Avatar>
        <Box><Typography variant="h6" fontWeight={750} lineHeight={1.15}>مستندیار لیارا</Typography><Typography variant="caption" color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>پاسخ‌های مستند برای توسعه‌دهندگان</Typography></Box>
      </Stack>
      <Stack direction="row" spacing={1} alignItems="center">
        <Chip size="small" color={configured ? "success" : "default"} variant="outlined" label={configured ? "دستیار آماده است" : "نیازمند تنظیم"} sx={{ display: { xs: "none", sm: "flex" }, fontWeight: 650, bgcolor: configured ? "#f0faf6" : "transparent" }} />
        <Button onClick={onOpenSettings} color="inherit" startIcon={<SettingsOutlinedIcon />} sx={{ minWidth: { xs: 40, sm: "auto" }, px: { xs: 1, sm: 1.5 } }}><Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>تنظیمات</Box></Button>
        <Avatar sx={{ width: 34, height: 34, bgcolor: "#e9eeff", color: "primary.dark", fontSize: 13, fontWeight: 700 }}>ل</Avatar>
      </Stack>
    </Toolbar>
  </AppBar>;
}
