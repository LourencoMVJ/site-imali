import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Em GitHub Pages o site vive em /site-imali/. Os caminhos absolutos escritos
// no código (/imali/..., /logos/..., /docs/...) precisam do prefixo da base.
const ASSET_PATH = /(["'`])\/(imali|logos|docs)\//g;

function prefixAssetPaths(base) {
  return {
    name: "prefix-asset-paths",
    enforce: "pre",
    transform(code, id) {
      if (base === "/" || !/\/src\/.*\.(jsx?|mjs|json)$/.test(id.replace(/\\/g, "/"))) return null;
      return code.replace(ASSET_PATH, `$1${base}$2/`);
    },
  };
}

// Ponte "ao vivo" com os laboratórios (só em dev, nunca entra no build):
// cada laboratório envia o que está a editar (por canal: "mobile", "business") e o servidor reencaminha-o
// para todos os browsers abertos no site.
function labLive() {
  const HEARTBEAT_MS = 15000;
  const channels = new Map(); // canal -> { data, ping }
  const readJson = (req) =>
    new Promise((resolve, reject) => {
      let raw = "";
      req.on("data", (c) => {
        raw += c;
        if (raw.length > 1_000_000) reject(new Error("payload demasiado grande"));
      });
      req.on("end", () => {
        try {
          resolve(JSON.parse(raw || "{}"));
        } catch (err) {
          reject(err);
        }
      });
      req.on("error", reject);
    });
  const channelOf = (value) => (typeof value === "string" && /^[a-z-]{1,20}$/.test(value) ? value : "mobile");
  return {
    name: "imali-lab-live",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__live/state", (_req, res) => {
        const live = {};
        for (const [channel, { data, ping }] of channels) {
          if (data && Date.now() - ping < HEARTBEAT_MS) live[channel] = data;
        }
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(live));
      });
      server.middlewares.use("/__live/push", async (req, res) => {
        try {
          const body = await readJson(req);
          const channel = channelOf(body.channel);
          const data = body.off ? null : body;
          channels.set(channel, { data, ping: Date.now() });
          server.ws.send({ type: "custom", event: "imali-live", data: { channel, payload: data } });
          res.setHeader("Content-Type", "application/json");
          res.end('{"ok":true}');
        } catch (err) {
          res.statusCode = 400;
          res.end(JSON.stringify({ ok: false, error: String(err.message) }));
        }
      });
      server.middlewares.use("/__live/ping", (req, res) => {
        const channel = channelOf(new URL(req.url, "http://x").searchParams.get("channel"));
        const entry = channels.get(channel);
        if (entry) entry.ping = Date.now();
        res.end('{"ok":true}');
      });
    },
  };
}

export default defineConfig(({ command }) => {
  const base = command === "build" ? process.env.SITE_BASE || "/" : "/";
  return {
    base,
    plugins: [prefixAssetPaths(base), react(), tailwindcss(), labLive()],
  };
});
