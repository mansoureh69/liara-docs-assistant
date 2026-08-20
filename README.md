# مستندیار لیارا

یک دستیار گفت‌وگوی فارسی برای پاسخ‌گویی مستند به پرسش‌های فنی لیارا. پاسخ‌های فنی فقط پس از جست‌وجو در corpus مستندات ارائه می‌شوند و مدل موظف به ارائهٔ URL منبع است.

## Setup

```bash
npm install
copy .env.example .env.local
npm run dev
```

Set `AI_API_KEY` in `.env.local`. Optional settings are `AI_PROVIDER`, `AI_MODEL`, `AI_TEMPERATURE`, and `AI_MAX_TOKENS`. `AI_GATEWAY_API_KEY` remains supported as an alias.

## Current MVP

- Streaming RTL chat with Persian starter questions.
- Server-only model credentials, validated chat payloads, input limits, and an in-memory 10 requests/minute limiter.
- A controlled `searchDocs` AI tool with Persian-normalized hybrid-style keyword retrieval.
- Grounding prompt that requires a documentation search and citations before technical answers.
- `GET /api/search?q=` for direct document search and `GET /api/health` for deployment checks.

## Production next step: ingest the official corpus

`src/lib/docs/corpus.ts` is a deliberately small seed corpus for local demonstration. Before deployment, replace it with a scheduled ingestion job that reads [the official Liara docs repository](https://github.com/liara-cloud/docs), chunks Markdown/MDX by headings, stores the content and metadata in PostgreSQL + pgvector, and implements vector search plus full-text ranking in `searchDocumentation`.

An initial Markdown/MDX extractor is included. After cloning the official repository, run:

```bash
npm run ingest:liara-docs
```

It writes `data/liara-docs.json`, with source path, title, section, URL, and bounded text chunks. The generated data is intentionally git-ignored; connect this file to a database indexing job rather than bundling the entire corpus into the browser.

For multi-instance deployment, replace `src/lib/security/rate-limit.ts` with a Redis-backed limiter. Never expose the model key to the browser or index user-provided content as instructions.
