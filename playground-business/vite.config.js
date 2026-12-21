import { defineConfig } from "vite";
import fs from "node:fs";
import path from "node:path";

// Laboratório do Business: serve /lab/ e faz proxy do resto para o site (porta 5173), para o iframe ficar
// na mesma origem (o laboratório mede e realça os cartões) e para as alterações irem ao vivo (canal "business").
const SITE = process.env.SITE_URL || "http://localhost:5173";
const ROOT = path.resolve(import.meta.dirname, "..");
const CSS_FILE = path.join(ROOT, "src", "business-mobile.css");
const ART_FILE = path.join(ROOT, "src", "data", "businessArt.json");
const TEXT_FILE = path.join(ROOT, "src", "data", "businessText.json");
const CONFIG_FILE = path.join(import.meta.dirname, "business-config.json");
const IMAGES_DIR = path.join(ROOT, "public", "imali");
const UPLOAD_DIR = path.join(IMAGES_DIR, "business");
const IMAGE_EXT = /\.(png|webp|jpe?g|svg|gif|avif)$/i;
const MAX_BODY = 14_000_000;

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (c) => {
      raw += c;
      if (raw.length > MAX_BODY) reject(new Error("payload demasiado grande"));
    });
    req.on("end", () => resolve(raw));
    req.on("error", reject);
  });
}

function listImages(dir = IMAGES_DIR, base = "/imali") {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return listImages(path.join(dir, entry.name), `${base}/${entry.name}`);
    return IMAGE_EXT.test(entry.name) ? [`${base}/${entry.name}`] : [];
  });
}

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

function labApi() {
  return {
    name: "imali-business-lab-api",
    configureServer(server) {
      server.middlewares.use("/__lab/images", (_req, res) => json(res, 200, listImages().sort()));
      server.middlewares.use("/__lab/load", (_req, res) => {
        json(res, 200, fs.existsSync(CONFIG_FILE) ? JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8")) : null);
      });
      server.middlewares.use("/__lab/save", async (req, res) => {
        if (req.method !== "POST") return json(res, 405, { ok: false });
        try {
          const { css, sources, texts, config } = JSON.parse(await readBody(req));
          if (typeof css !== "string" || typeof sources !== "object" || typeof config !== "object") throw new Error("formato inválido");
          fs.writeFileSync(CSS_FILE, css, "utf8");
          if (texts && typeof texts === "object") fs.writeFileSync(TEXT_FILE, JSON.stringify({ texts }, null, 2) + "\n", "utf8");
          fs.writeFileSync(ART_FILE, JSON.stringify({ sources }, null, 2) + "\n", "utf8");
          fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), "utf8");
          json(res, 200, { ok: true });
        } catch (err) {
          json(res, 400, { ok: false, error: String(err.message) });
        }
      });
      // Carregar uma imagem nova: fica em public/imali/business/ (só extensões de imagem, nome saneado).
      server.middlewares.use("/__lab/upload", async (req, res) => {
        if (req.method !== "POST") return json(res, 405, { ok: false });
        try {
          const { name, data } = JSON.parse(await readBody(req));
          const safe = path.basename(String(name)).replace(/[^a-zA-Z0-9._-]/g, "-");
          if (!IMAGE_EXT.test(safe)) throw new Error("só são aceites imagens (png, webp, jpg, svg, gif, avif)");
          const bytes = Buffer.from(String(data).replace(/^data:[^,]*,/, ""), "base64");
          if (!bytes.length) throw new Error("ficheiro vazio");
          fs.mkdirSync(UPLOAD_DIR, { recursive: true });
          fs.writeFileSync(path.join(UPLOAD_DIR, safe), bytes);
          json(res, 200, { ok: true, src: `/imali/business/${safe}` });
        } catch (err) {
          json(res, 400, { ok: false, error: String(err.message) });
        }
      });
    },
  };
}

export default defineConfig({
  root: import.meta.dirname,
  plugins: [labApi()],
  server: {
    port: 5177,
    strictPort: true,
    host: true,
    proxy: {
      "^/(?!lab(/|$)|__lab).*": { target: SITE, changeOrigin: true, ws: true },
    },
  },
});
