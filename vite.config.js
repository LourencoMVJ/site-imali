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
      if (base === "/" || !/\/src\/.*\.(jsx?|mjs)$/.test(id.replace(/\\/g, "/"))) return null;
      return code.replace(ASSET_PATH, `$1${base}$2/`);
    },
  };
}

export default defineConfig(({ command }) => {
  const base = command === "build" ? process.env.SITE_BASE || "/" : "/";
  return {
    base,
    plugins: [prefixAssetPaths(base), react(), tailwindcss()],
  };
});
