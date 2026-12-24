import { createServer } from "node:http";
import fs from "node:fs";
export const server = createServer((req, res) => {
  const file = req.url.split("?")[0].slice(1) || "index.html";
  if (!/^[\w.-]+\.[a-z0-9]+$/.test(file) || !fs.existsSync("dist/" + file)) {
    res.writeHead(404);
    return res.end();
  }
  res.setHeader(
    "Content-Type",
    {
      html: "text/html",
      js: "text/javascript",
      css: "text/css",
      avif: "image/avif",
      webp: "image/webp",
      jpg: "image/jpeg",
      svg: "image/svg+xml",
      woff2: "font/woff2",
      pdf: "application/pdf",
    }[file.split(".").pop()] || "text/plain",
  );
  res.end(fs.readFileSync("dist/" + file));
}).listen(Number(process.env.PORT || 4174), "127.0.0.1");
