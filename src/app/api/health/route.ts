export function GET() {
  return Response.json({ status: "ok", service: "liara-docs-assistant", timestamp: new Date().toISOString() });
}
