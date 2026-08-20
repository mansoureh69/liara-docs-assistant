"use client";
import CloseIcon from "@mui/icons-material/Close";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import { Alert, Box, Dialog, DialogContent, DialogTitle, Divider, IconButton, Stack, TextField, Typography } from "@mui/material";

export interface PublicAISettings { provider: string; model: string; temperature: number; maxTokens: number; configured: boolean }
interface Props { open: boolean; onClose: () => void; settings: PublicAISettings }

export function AISettingsDialog({ open, onClose, settings }: Props) {
  return <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
    <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", py: 2.25 }}>
      <Box><Typography variant="h6" fontWeight={700}>AI configuration</Typography><Typography variant="body2" color="text.secondary">Read-only runtime settings</Typography></Box>
      <IconButton onClick={onClose} aria-label="Close settings"><CloseIcon /></IconButton>
    </DialogTitle>
    <Divider />
    <DialogContent><Stack spacing={2.5}>
      <Alert severity={settings.configured ? "success" : "warning"} icon={<KeyOutlinedIcon />}>
        API credentials are managed server-side. {settings.configured ? "A credential is configured." : "Add AI_API_KEY to .env.local."}
      </Alert>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField label="Provider" value={settings.provider} fullWidth slotProps={{ input: { readOnly: true } }} />
        <TextField label="Model" value={settings.model} fullWidth slotProps={{ input: { readOnly: true } }} />
      </Stack>
      <TextField label="API key" value={settings.configured ? "Configured securely on server" : "Not configured"} fullWidth type="password" slotProps={{ input: { readOnly: true } }} helperText="Secrets are never sent to this browser." />
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField label="Temperature" value={settings.temperature} fullWidth slotProps={{ input: { readOnly: true } }} />
        <TextField label="Max tokens" value={settings.maxTokens} fullWidth slotProps={{ input: { readOnly: true } }} />
      </Stack>
    </Stack></DialogContent>
  </Dialog>;
}
