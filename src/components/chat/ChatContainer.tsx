"use client";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Alert, Box, Container, Paper, Stack } from "@mui/material";
import { useEffect, useMemo, useRef, useState } from "react";
import { Header } from "@/components/layout/Header";
import { AISettingsDialog, type PublicAISettings } from "@/components/settings/AISettingsDialog";
import { ChatInput } from "./ChatInput";
import { ChatMessage } from "./ChatMessage";
import { EmptyChat } from "./EmptyChat";
import { TypingIndicator } from "./TypingIndicator";

export function ChatContainer({ settings }: { settings: PublicAISettings }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);
  const { messages, sendMessage, status, error } = useChat({ transport });
  const busy = status === "submitted" || status === "streaming";
  const send = (text: string) => void sendMessage({ text });
  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, status]);

  return <Box sx={{ minHeight: "100dvh", display: "flex", flexDirection: "column", bgcolor: "background.default" }}>
    <Header configured={settings.configured} onOpenSettings={() => setSettingsOpen(true)} />
    <Container maxWidth="lg" sx={{ flex: 1, display: "flex", py: { xs: 0, sm: 3 }, px: { xs: 0, sm: 3 } }}>
      <Paper elevation={0} sx={{ flex: 1, minHeight: { xs: "calc(100dvh - 64px)", sm: 620 }, height: { sm: "calc(100dvh - 120px)" }, display: "flex", flexDirection: "column", overflow: "hidden", border: { xs: 0, sm: 1 }, borderColor: "divider", borderRadius: { xs: 0, sm: 3 }, boxShadow: { sm: "0 12px 36px rgba(26,39,70,.06)" } }}>
        <Box sx={{ flex: 1, overflowY: "auto", px: { xs: 2, sm: 4 }, py: 3, display: "flex", flexDirection: "column" }}>
          {messages.length === 0 ? <EmptyChat onSelect={send} /> : <Stack spacing={3}>{messages.map((message) => <ChatMessage key={message.id} message={message} />)}{busy && <TypingIndicator />}{error && <Alert severity="error">AI service is currently unavailable. Please check your connection and server configuration.</Alert>}<div ref={bottomRef} /></Stack>}
        </Box>
        <ChatInput disabled={busy} onSend={send} />
      </Paper>
    </Container>
    <AISettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} settings={settings} />
  </Box>;
}
