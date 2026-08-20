"use client";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import { Box, Button, CircularProgress, Paper, TextField, Typography } from "@mui/material";
import { useState, type FormEvent, type KeyboardEvent } from "react";

interface Props { disabled: boolean; onSend: (message: string) => void }
export function ChatInput({ disabled, onSend }: Props) {
  const [input, setInput] = useState("");
  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    const message = input.trim();
    if (!message || disabled) return;
    onSend(message); setInput("");
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); submit(); }
  };
  return <Box component="form" onSubmit={submit} sx={{ p: { xs: 1.5, sm: 2.5 }, borderTop: 1, borderColor: "divider", bgcolor: "background.paper" }}>
    <Paper variant="outlined" sx={{ display: "flex", alignItems: "flex-end", gap: 1, p: 1, pl: 1.75, maxWidth: 960, mx: "auto", borderColor: "#d7ddea", "&:focus-within": { borderColor: "primary.main", boxShadow: "0 0 0 3px rgba(49,87,213,.09)" } }}>
      <TextField value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={onKeyDown} placeholder="سؤال خود درباره لیارا را بنویسید…" multiline minRows={1} maxRows={5} fullWidth variant="standard" disabled={disabled} slotProps={{ input: { disableUnderline: true }, htmlInput: { "aria-label": "پیام گفتگو" } }} />
      <Button type="submit" variant="contained" disabled={disabled || !input.trim()} endIcon={disabled ? undefined : <SendRoundedIcon />} sx={{ minWidth: { xs: 48, sm: 96 }, height: 42 }}>
        {disabled ? <CircularProgress size={20} color="inherit" /> : <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>ارسال</Box>}
      </Button>
    </Paper>
    <Typography variant="caption" color="text.secondary" align="center" display="block" mt={1}>Enter برای ارسال · Shift + Enter برای خط جدید</Typography>
  </Box>;
}
