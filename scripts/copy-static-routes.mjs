import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("dist");
const indexFile = path.join(outputDirectory, "index.html");
const pageMetadata = JSON.parse(
  await readFile("src/lib/page-metadata.json", "utf8"),
);
const routes = Object.keys(pageMetadata).filter((route) => route !== "/");
const siteUrl = (process.env.VITE_SITE_URL ?? "https://dtcpolicylab.org").replace(
  /\/$/,
  "",
);

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function withMetadata(html, metadata, url) {
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  return html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /(<meta name="description" content=")[^"]*(" \/>)/,
      (_, prefix, suffix) => `${prefix}${description}${suffix}`,
    )
    .replace(
      /(<meta property="og:title" content=")[^"]*(" \/>)/,
      (_, prefix, suffix) => `${prefix}${title}${suffix}`,
    )
    .replace(
      /(<meta property="og:description" content=")[^"]*(" \/>)/,
      (_, prefix, suffix) => `${prefix}${description}${suffix}`,
    )
    .replace(
      /(<meta property="og:url" content=")[^"]*(" \/>)/,
      (_, prefix, suffix) => `${prefix}${escapeHtml(url)}${suffix}`,
    )
    .replace(
      /(<meta name="twitter:title" content=")[^"]*(" \/>)/,
      (_, prefix, suffix) => `${prefix}${title}${suffix}`,
    )
    .replace(
      /(<meta name="twitter:description" content=")[^"]*(" \/>)/,
      (_, prefix, suffix) => `${prefix}${description}${suffix}`,
    );
}

for (const route of routes) {
  const routeDirectory = path.join(outputDirectory, route.slice(1));
  await mkdir(routeDirectory, { recursive: true });
  const html = await readFile(indexFile, "utf8");
  const routeUrl = `${siteUrl}${route}`;
  await writeFile(
    path.join(routeDirectory, "index.html"),
    withMetadata(html, pageMetadata[route], routeUrl),
  );
}

const notFoundHtml = withMetadata(
  await readFile(indexFile, "utf8"),
  {
    title: "Page Not Found · DTC Youth Policy Lab",
    description: "The requested page could not be found.",
  },
  `${siteUrl}/404`,
);
await writeFile(path.join(outputDirectory, "404.html"), notFoundHtml);

const contributors = (await readFile("contributors.txt", "utf8"))
  .split("\n")
  .slice(2)
  .join("\n");
await writeFile(path.join(outputDirectory, "humans.txt"), contributors);

const urls = Object.keys(pageMetadata)
  .map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`)
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap);
