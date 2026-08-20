"use client";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
export function TypingIndicator() { return <Stack direction="row" spacing={1.25} alignItems="center" sx={{ ml: { sm: 6.5 }, color: "text.secondary" }}><CircularProgress size={16} thickness={5} /><Typography variant="body2">Reviewing management data…</Typography><Box /></Stack>; }
