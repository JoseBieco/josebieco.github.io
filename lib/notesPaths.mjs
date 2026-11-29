// Caminhos compartilhados entre o site (lib/notes.ts) e o script de cópia
// das imagens (scripts/sync-notes-assets.mjs), para os dois nunca divergirem.
import path from "node:path";

/** URL pública onde as imagens dos resumos ficam no site. */
export const NOTES_ASSETS_URL = "/notas-assets";

/** Pasta em public/ que recebe a cópia das imagens (gerada, não versionada). */
export const NOTES_ASSETS_PUBLIC_DIR = path.join("public", "notas-assets");

/** Pasta de origem dos resumos: NOTES_DIR ou content/notas. */
export function resolveNotesDir() {
  return path.resolve(process.cwd(), process.env.NOTES_DIR || "content/notas");
}
