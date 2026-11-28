#!/usr/bin/env node
/**
 * معاينة محلية لمخرجات البناء الثابت (مجلد out/) بنفس سلوك GitHub Pages:
 * يخدم الموقع تحت بادئة NEXT_PUBLIC_BASE_PATH تماماً كما سيُخدَم على
 * https://johntaylorjt8870-cell.github.io/Laboratories-Platform/
 *
 * الاستخدام:
 *   NEXT_PUBLIC_BASE_PATH=/Laboratories-Platform npm run build
 *   npm run preview
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(process.cwd(), "out");
const port = Number(process.env.PORT ?? 4173);
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

async function findFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const candidates = [clean, join(clean, "index.html"), `${clean}.html`];
  for (const candidate of candidates) {
    const filePath = join(root, candidate);
    if (!filePath.startsWith(root)) continue;
    try {
      const info = await stat(filePath);
      if (info.isFile()) return filePath;
    } catch {
      /* جرّب المرشّح التالي */
    }
  }
  return null;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
  let pathname = url.pathname;

  // الجذر → بادئة الموقع (كما تفعل GitHub Pages مع مشروع)
  if (basePath) {
    if (pathname === "/" || pathname === "") {
      res.writeHead(302, { Location: `${basePath}/` });
      return res.end();
    }
    if (!pathname.startsWith(`${basePath}/`) && pathname !== basePath) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end(`404 — الموقع يخدم تحت ${basePath}/\n`);
    }
    pathname = pathname.slice(basePath.length) || "/";
  }

  const filePath = await findFile(pathname);
  if (!filePath) {
    try {
      const html = await readFile(join(root, "404.html"));
      res.writeHead(404, { "Content-Type": MIME[".html"] });
      return res.end(html);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("404");
    }
  }

  const body = await readFile(filePath);
  res.writeHead(200, {
    "Content-Type": MIME[extname(filePath)] ?? "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  res.end(body);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`\nمعاينة ثابتة على: http://localhost:${port}${basePath}/\n`);
});
