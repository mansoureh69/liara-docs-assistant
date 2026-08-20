"use client";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import { Avatar, Box, Link, Paper, Stack, Typography } from "@mui/material";
import type { UIMessage } from "ai";

export function ChatMessage({ message }: { message: UIMessage }) {
  const isUser = message.role === "user";
  const text = message.parts.filter((part): part is Extract<typeof part, { type: "text" }> => part.type === "text").map((part) => part.text).join("\n");
  if (!text) return null;
  const urlPattern = /(https?:\/\/[^\s)]+)/g;
  const renderText = (value: string) => value.split(urlPattern).map((part, index) => /^https?:\/\//.test(part) ? <Link key={`${part}-${index}`} href={part} target="_blank" rel="noreferrer" color={isUser ? "inherit" : "primary"} sx={{ overflowWrap: "anywhere" }}>{part}</Link> : part);
  return <Stack direction={isUser ? "row-reverse" : "row"} spacing={1.5} alignItems="flex-start" sx={{ maxWidth: "86%", alignSelf: isUser ? "flex-end" : "flex-start" }}>
    <Avatar sx={{ width: 38, height: 38, bgcolor: isUser ? "#e9eeff" : "primary.main", color: isUser ? "primary.dark" : "white" }}>{isUser ? <PersonOutlineIcon fontSize="small" /> : <AutoAwesomeOutlinedIcon fontSize="small" />}</Avatar>
    <Box><Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.6, textAlign: isUser ? "right" : "left", fontWeight: 650 }}>{isUser ? "شما" : "مستندیار لیارا"}</Typography>
      <Paper elevation={0} sx={{ px: 2, py: 1.5, bgcolor: isUser ? "primary.main" : "background.paper", color: isUser ? "primary.contrastText" : "text.primary", border: isUser ? 0 : 1, borderColor: "divider", borderRadius: isUser ? "14px 4px 14px 14px" : "4px 14px 14px 14px" }}>
        <Typography component="div" variant="body1" sx={{ whiteSpace: "pre-wrap", lineHeight: 1.65 }}>{renderText(text)}</Typography>
      </Paper></Box>
  </Stack>;
}
