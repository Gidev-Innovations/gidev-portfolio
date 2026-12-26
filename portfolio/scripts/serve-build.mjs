/**
 * Serves build/client the way Cloudflare static assets does with
 * html_handling "drop-trailing-slash": /path resolves to /path/index.html,
 * /path/ redirects to /path, unknown paths get 404.html with a 404 status,
 * text is brotli/gzip compressed, and the "/*" rule in _headers is applied.
 * Listens on localhost only. Used by the
 * Playwright responsive spec and Lighthouse runs so they test the pre-rendered
 * HTML rather than the dev server.
 *
 *   node scripts/serve-build.mjs [port]
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync, gzipSync } from "node:zlib";

const root = fileURLToPath(new URL("../build/client", import.meta.url));
const port = Number(process.argv[2] ?? 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

/** Headers from the "/*" rule of the built _headers file. */
async function loadHeaders() {
  const lines = (await readFile(join(root, "_headers"), "utf8")).split(/\r?\n/);
  const headers = {};
  let active = false;
  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      active = line.trim() === "/*";
    } else if (active) {
      const colon = line.indexOf(":");
      headers[line.slice(0, colon).trim().toLowerCase()] = line.slice(colon + 1).trim();
    }
  }
  return headers;
}

const siteHeaders = await loadHeaders();

async function resolve(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null; // malformed escape such as /%
  }
  const clean = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  for (const candidate of [clean, join(clean, "index.html")]) {
    const file = join(root, candidate);
    if (file !== root && !file.startsWith(root + sep)) return null;
    try {
      if ((await stat(file)).isFile()) return file;
    } catch {
      // try the next candidate
    }
  }
  return null;
}

async function handle(req, res) {
  const [rawPath, query] = (req.url ?? "/").split("?");
  // Collapse leading slashes so a redirect can never point at another host.
  const pathname = rawPath.replace(/^[/\\]+/, "/");
  if (pathname.length > 1 && pathname.endsWith("/")) {
    res.writeHead(307, { location: pathname.slice(0, -1) + (query ? `?${query}` : "") });
    return res.end();
  }
  const file = await resolve(pathname);
  const status = file ? 200 : 404;
  const path = file ?? join(root, "404.html");
  const body = await readFile(path);
  const immutable = path.includes(`${join(root, "assets")}`);
  const type = types[extname(path)] ?? "application/octet-stream";
  const accept = String(req.headers["accept-encoding"] ?? "");
  const compressible = /^(text|application)\/|svg/.test(type);
  const encoding = !compressible ? null : accept.includes("br") ? "br" : accept.includes("gzip") ? "gzip" : null;
  res.writeHead(status, {
    ...siteHeaders,
    "content-type": type,
    "cache-control": immutable ? "public, max-age=31536000, immutable" : "no-cache",
    vary: "accept-encoding",
    ...(encoding && { "content-encoding": encoding }),
  });
  res.end(encoding === "br" ? brotliCompressSync(body) : encoding === "gzip" ? gzipSync(body) : body);
}

createServer((req, res) => {
  handle(req, res).catch((error) => {
    console.error(error);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
}).listen(port, "localhost", () => console.log(`Serving build/client on http://localhost:${port}`));
