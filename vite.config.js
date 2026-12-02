import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

function serveStaticPages() {
  const attach = (server) => {
    server.middlewares.use((req, res, next) => {
      const urlPath = (req.url || "").split("?")[0];
      if (!urlPath || path.extname(urlPath)) return next();
      const cleanPath = urlPath.replace(/^\/+|\/+$/g, "");
      if (!cleanPath) return next();
      const filePath = path.resolve(process.cwd(), "public", cleanPath, "index.html");
      if (!fs.existsSync(filePath)) return next();
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(fs.readFileSync(filePath, "utf-8"));
    });
  };

  return {
    name: "serve-static-pages",
    configureServer: attach,
    configurePreviewServer: attach,
  };
}

export default defineConfig({
  plugins: [serveStaticPages()],
  base: "./",
  build: {
    target: "es2022",
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1500,
  },
});
