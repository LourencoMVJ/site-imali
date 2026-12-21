import { defineConfig } from "vite";
import fs from "node:fs";
import path from "node:path";

// Laboratório mobile: serve a página /lab/ e faz proxy de todo o resto para o site (porta 5173),
// para o iframe ficar na mesma origem e o laboratório poder injectar CSS e auditar o DOM.
const SITE = process.env.SITE_URL || "http://localhost:5173";
const ROOT = path.resolve(import.meta.dirname, "..");
const CSS_FILE = path.join(ROOT, "src", "mobile.css");
const TEXT_FILE = path.join(ROOT, "src", "mobile-text.json");
const CONFIG_FILE = path.join(import.meta.dirname, "mobile-config.json");

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (c) => {
      raw += c;
      if (raw.length > 1_000_000) reject(new Error("payload demasiado grande"));
    });
    req.on("end", () => resolve(raw));
    req.on("error", reject);
  });
}

function labApi() {
  return {
    name: "imali-mobile-lab-api",
    configureServer(server) {
      server.middlewares.use("/__lab/load", (_req, res) => {
        const config = fs.existsSync(CONFIG_FILE) ? fs.readFileSync(CONFIG_FILE, "utf8") : "null";
        res.setHeader("Content-Type", "application/json");
        res.end(config);
      });
      server.middlewares.use("/__lab/save", async (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          return res.end();
        }
        try {
          const { css, config, texts } = JSON.parse(await readBody(req));
          if (typeof css !== "string" || typeof config !== "object" || !Array.isArray(texts)) throw new Error("formato inválido");
          fs.writeFileSync(CSS_FILE, css, "utf8");
          fs.writeFileSync(TEXT_FILE, JSON.stringify(texts, null, 2) + "\n", "utf8");
          fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), "utf8");
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: true, file: "src/mobile.css + src/mobile-text.json" }));
        } catch (err) {
          res.statusCode = 400;
          res.end(JSON.stringify({ ok: false, error: String(err.message) }));
        }
      });
    },
  };
}

export default defineConfig({
  root: import.meta.dirname,
  plugins: [labApi()],
  server: {
    port: 5175,
    strictPort: true,
    host: true,
    proxy: {
      "^/(?!lab(/|$)|__lab).*": { target: SITE, changeOrigin: true, ws: true },
    },
  },
});
