import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import postcss from "postcss";
import tailwindcss from "tailwindcss";

const repo = process.cwd();
const demoDir = path.join(repo, "demo");
const outDir = path.join(demoDir, "dist");

fs.mkdirSync(outDir, { recursive: true });

await build({
  entryPoints: [path.join(demoDir, "main.tsx")],
  bundle: true,
  outfile: path.join(outDir, "main.js"),
  format: "esm",
  platform: "browser",
  target: ["es2020"],
  jsx: "automatic",
  loader: { ".tsx": "tsx", ".ts": "ts" },
  define: { "process.env.NODE_ENV": '"production"' },
  minify: true,
  sourcemap: false,
  logLevel: "info",
});

const inputCss = path.join(demoDir, "input.css");
const result = await postcss([
  tailwindcss({
    content: ["demo/**/*.{html,tsx}", "src/**/*.{ts,tsx}"],
    darkMode: "class",
    theme: { extend: {} },
  }),
]).process(fs.readFileSync(inputCss, "utf8"), { from: inputCss });

fs.writeFileSync(path.join(outDir, "demo.css"), result.css);

console.log("Démo compilée : demo/dist/main.js + demo/dist/demo.css");
