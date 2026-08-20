import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import { Alert, Button, Card, CardContent, Container, Divider, Stack, Typography } from "@mui/material";
import { getPublicAIConfig } from "@/lib/ai/config";
export default function SettingsPage() {
  const settings = getPublicAIConfig();
  return <Container maxWidth="sm" sx={{ py: 6 }}><Stack spacing={3}>
    <Button href="/" startIcon={<ArrowBackIcon />} sx={{ alignSelf: "flex-start" }}>Back to chat</Button>
    <Card variant="outlined"><CardContent sx={{ p: 4 }}><Stack spacing={2.5}>
      <Typography variant="h5">AI configuration</Typography><Alert severity={settings.configured ? "success" : "warning"} icon={<KeyOutlinedIcon />}>API credentials are managed server-side.</Alert><Divider />
      <Stack spacing={1}><Typography><strong>Provider:</strong> {settings.provider}</Typography><Typography><strong>Model:</strong> {settings.model}</Typography><Typography><strong>Temperature:</strong> {settings.temperature}</Typography><Typography><strong>Max tokens:</strong> {settings.maxTokens}</Typography><Typography><strong>API key:</strong> {settings.configured ? "Configured" : "Not configured"}</Typography></Stack>
    </Stack></CardContent></Card>
  </Stack></Container>;
}
