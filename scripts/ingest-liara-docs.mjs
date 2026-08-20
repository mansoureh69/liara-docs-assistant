import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const source = process.argv[2] ?? ".cache-liara-docs/src/pages";
const output = process.argv[3] ?? "data/liara-docs.json";
const maxChars = 3_600;

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => entry.isDirectory() ? files(join(directory, entry.name)) : [join(directory, entry.name)]));
  return nested.flat().filter((file) => /\.mdx?$/.test(file));
}

function plainText(source) {
  return source.replace(/^---[\s\S]*?---/m, "").replace(/```[\s\S]*?```/g, "").replace(/<[^>]+>/g, " ").replace(/!?(?:\[[^\]]*\])?\([^)]*\)/g, " ").replace(/[#>*_`]/g, " ").replace(/\s+/g, " ").trim();
}

const documents = await Promise.all((await files(source)).map(async (file) => {
  const raw = await readFile(file, "utf8");
  const path = relative(source, file).split(sep).join("/").replace(/\.mdx?$/, "");
  const title = raw.match(/^title:\s*["']?(.+?)["']?\s*$/m)?.[1] ?? raw.match(/^#\s+(.+)$/m)?.[1] ?? path;
  const text = plainText(raw);
  const chunks = Array.from({ length: Math.ceil(text.length / maxChars) }, (_, index) => ({
    id: `${path}-${index + 1}`,
    title,
    section: index === 0 ? title : `${title} (${index + 1})`,
    path: `src/pages/${path}.mdx`,
    url: `https://docs.liara.ir/${path}/`,
    source_type: "official_docs",
    content: text.slice(index * maxChars, (index + 1) * maxChars),
  }));
  return chunks.filter((chunk) => chunk.content.length > 80);
}));

await mkdir(output.substring(0, output.lastIndexOf("/")), { recursive: true });
await writeFile(output, JSON.stringify(documents.flat(), null, 2));
console.log(`Wrote ${documents.flat().length} documentation chunks to ${output}`);
