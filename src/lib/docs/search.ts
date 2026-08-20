import { documentationCorpus, type DocumentationChunk } from "./corpus";

const normalize = (value: string) => value
  .toLowerCase()
  .replace(/[يى]/g, "ی")
  .replace(/ك/g, "ک")
  .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
  .replace(/[\u200c\s]+/g, " ")
  .trim();

export function searchDocumentation(query: string, limit = 4): DocumentationChunk[] {
  const terms = normalize(query).split(" ").filter((term) => term.length > 1);
  if (!terms.length) return [];

  return documentationCorpus
    .map((chunk) => {
      const haystack = normalize(`${chunk.title} ${chunk.section} ${chunk.content}`);
      const score = terms.reduce((total, term) => total + (haystack.includes(term) ? 1 : 0), 0);
      return { chunk, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.min(limit, 6))
    .map(({ chunk }) => chunk);
}
