// Copia as imagens (e PDFs) dos resumos para public/notas-assets, mantendo a
// estrutura de pastas, para o export estático publicá-las junto com o site.
// Roda antes do `npm run dev` / `npm run build` e no workflow de deploy.
import fs from "node:fs";
import path from "node:path";
import { NOTES_ASSETS_PUBLIC_DIR, resolveNotesDir } from "../lib/notesPaths.mjs";

const ASSET = /\.(png|jpe?g|gif|webp|svg|avif|pdf)$/i;
const src = resolveNotesDir();
const dest = path.resolve(process.cwd(), NOTES_ASSETS_PUBLIC_DIR);

fs.rmSync(dest, { recursive: true, force: true });

let copied = 0;
function walk(dir) {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    if (d.name.startsWith(".") || d.name.startsWith("_") || d.name === "node_modules") continue;
    const from = path.join(dir, d.name);
    if (d.isDirectory()) walk(from);
    else if (ASSET.test(d.name)) {
      const to = path.join(dest, path.relative(src, from));
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
      copied++;
    }
  }
}

if (fs.existsSync(src)) walk(src);
console.log(`[resumos] ${copied} arquivo(s) copiado(s) de ${path.relative(process.cwd(), src) || "."} para ${NOTES_ASSETS_PUBLIC_DIR}`);
