import { searchDocumentation } from "@/lib/docs/search";

export function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (query.length < 2 || query.length > 500) return Response.json({ error: "A query between 2 and 500 characters is required." }, { status: 400 });
  return Response.json({ results: searchDocumentation(query) }, { headers: { "Cache-Control": "public, max-age=60" } });
}
