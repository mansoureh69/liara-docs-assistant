"use client";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Alert, Avatar, Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import { useEffect, useMemo, useRef } from "react";
import { ChatInput } from "@/components/chat/ChatInput";
import { ChatMessage } from "@/components/chat/ChatMessage";
const prompts = ["Executive summary", "Compare this month", "Why are failures changing?", "Best provider by success rate"];
export function DashboardAssistant() {
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []); const { messages, sendMessage, status, error } = useChat({ transport });
  const endRef = useRef<HTMLDivElement>(null); const busy = status === "submitted" || status === "streaming"; const send = (text: string) => void sendMessage({ text });
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, status]);
  return <Card variant="outlined"><CardContent sx={{ p: 0 }}><Stack direction="row" alignItems="center" spacing={1.25} sx={{ p: 2.5, borderBottom: 1, borderColor: "divider" }}><Avatar sx={{ width: 38, height: 38, bgcolor: "primary.main" }}><AutoAwesomeOutlinedIcon fontSize="small" /></Avatar><Box><Typography variant="h6" fontWeight={700}>AI management assistant</Typography><Typography variant="caption" color="text.secondary">Grounded in controlled payment analytics tools</Typography></Box></Stack>
    <Box sx={{ minHeight: 210, maxHeight: 420, overflowY: "auto", p: 2.5, bgcolor: "#fafbfe" }}>{messages.length === 0 ? <Box><Typography color="text.secondary" mb={2}>Ask about payment performance, comparisons, providers, refunds, or failures.</Typography><Stack direction="row" gap={1} flexWrap="wrap">{prompts.map((prompt) => <Chip key={prompt} label={prompt} onClick={() => send(prompt)} variant="outlined" sx={{ bgcolor: "white" }} />)}</Stack></Box> : <Stack spacing={2}>{messages.map((message) => <ChatMessage key={message.id} message={message} />)}{error && <Alert severity="error">The AI service is unavailable. Check its server-side configuration.</Alert>}<div ref={endRef} /></Stack>}</Box>
    <ChatInput disabled={busy} onSend={send} />
  </CardContent></Card>;
}
