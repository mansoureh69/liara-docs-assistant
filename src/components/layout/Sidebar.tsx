"use client";
import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import { Box, Divider, List, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
const items = [{ label: "Overview", icon: <AnalyticsOutlinedIcon /> }, { label: "Payments", icon: <CreditCardOutlinedIcon /> }, { label: "Failures", icon: <ErrorOutlineOutlinedIcon /> }, { label: "AI Assistant", icon: <SmartToyOutlinedIcon /> }];
export function Sidebar() { return <Box component="aside" sx={{ display: { xs: "none", lg: "block" }, width: 224, flexShrink: 0, borderRight: 1, borderColor: "divider", bgcolor: "background.paper", minHeight: "calc(100dvh - 72px)" }}><Box sx={{ p: 2 }}><Typography variant="overline" color="text.secondary" fontWeight={700}>Workspace</Typography><List>{items.map((item, index) => <ListItemButton key={item.label} selected={index === 0} sx={{ borderRadius: 2, mb: .5 }}><ListItemIcon sx={{ minWidth: 38 }}>{item.icon}</ListItemIcon><ListItemText primary={item.label} slotProps={{ primary: { fontSize: 14, fontWeight: index === 0 ? 700 : 500 } }} /></ListItemButton>)}</List><Divider sx={{ my: 1 }} /><ListItemButton href="/settings" sx={{ borderRadius: 2 }}><ListItemIcon sx={{ minWidth: 38 }}><SettingsOutlinedIcon /></ListItemIcon><ListItemText primary="Settings" /></ListItemButton></Box></Box>; }
