#!/usr/bin/env node
// Zero-dependency static server for the exported `out/` directory.
// Usage: node scripts/serve-out.mjs [port]

import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize, resolve, sep } from "node:path";

const root = resolve(process.cwd(), "out");
const port = Number(process.argv[2] || process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".wasm": "application/wasm",
};

function resolveFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const safe = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  const base = join(root, safe);
  if (base !== root && !base.startsWith(root + sep)) return null;

  const candidates = [];
  if (safe.endsWith("/")) candidates.push(join(base, "index.html"));
  else {
    candidates.push(base, `${base}.html`, join(base, "index.html"));
  }

  for (const candidate of candidates) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

const server = createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end("Method Not Allowed");
    return;
  }

  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const file = resolveFile(url.pathname);

  if (!file) {
    const notFound = join(root, "404.html");
    if (existsSync(notFound)) {
      res.writeHead(404, { "Content-Type": TYPES[".html"] });
      if (req.method === "HEAD") res.end();
      else createReadStream(notFound).pipe(res);
    } else {
      res.writeHead(404, { "Content-Type": TYPES[".txt"] });
      res.end("Not Found");
    }
    return;
  }

  const ext = extname(file).toLowerCase();
  const type = TYPES[ext] || "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": statSync(file).size,
    "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600",
  });
  if (req.method === "HEAD") res.end();
  else createReadStream(file).pipe(res);
});

if (!existsSync(root)) {
  console.error(`Missing ${root}. Run "npm run build" first.`);
  process.exit(1);
}

server.listen(port, host, () => {
  console.log(`Serving out/ at http://${host}:${port}`);
});
