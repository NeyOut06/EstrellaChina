import { readFile, writeFile } from "node:fs/promises";
import { legalMetadata, legalPaths } from "../src/data/legalRoutes.ts";

const dist = new URL("../dist/", import.meta.url);
const home = await readFile(new URL("index.html", dist), "utf8");
const origin = "https://estrellachina.pages.dev";

function htmlAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

const publicUrls = [origin + "/"];
for (const [route, path] of Object.entries(legalPaths)) {
  const meta = legalMetadata[route];
  const title = htmlAttribute(`${meta.title} · Chifa Estrella China`);
  const description = htmlAttribute(meta.description);
  const url = origin + path;
  const html = home
    .replace(/<title>[^<]+<\/title>/, `<title>${title}</title>`)
    .replace(/(name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(property="og:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/\s*<script type="application\/ld\+json">[^<]*<\/script>/, "")
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><main><h1>${htmlAttribute(meta.title)}</h1><p>${description}</p><a href="/">Volver a la carta</a></main></noscript>`);

  await writeFile(new URL(`${path.slice(1)}.html`, dist), html);
  publicUrls.push(url);
}

const urls = publicUrls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
await writeFile(new URL("sitemap.xml", dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
