# AI Payment Management Dashboard

An enterprise payment analytics dashboard combining deterministic KPIs, comparisons, failure analysis, controlled AI tools, and a streaming assistant.

## Setup

```bash
npm install
copy .env.example .env.local
npm run dev
```

Set `AI_API_KEY` in `.env.local`. Optional settings are `AI_PROVIDER`, `AI_MODEL`, `AI_TEMPERATURE`, and `AI_MAX_TOKENS`. `AI_GATEWAY_API_KEY` remains supported as an alias.

The dashboard gets payment data through `PaymentService`, while the deterministic analytics layer calculates all metrics. The browser sends validated UI messages to `/api/chat`; the server reads credentials and streams an AI Gateway response grounded through Zod-validated payment tools.

To connect an ASP.NET Core backend later, implement `PaymentApiService` behind the existing `PaymentService` interface and configure `MANAGEMENT_API_URL` plus `MANAGEMENT_API_KEY`. Keep authorization and tenant checks in the application service; never give the model database or arbitrary HTTP access.
