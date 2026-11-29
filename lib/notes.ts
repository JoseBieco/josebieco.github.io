import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { NOTES_ASSETS_URL, resolveNotesDir } from "./notesPaths.mjs";

/**
 * Resumos escritos em Markdown.
 *
 * Origem: a pasta em NOTES_DIR (no deploy, o workflow faz checkout do
 * repositório de notas nela) ou, por padrão, `content/notas` deste projeto.
 *
 * Dois formatos, que podem conviver:
 *   meu-resumo.md                → /notas/meu-resumo
 *   meu-resumo/index.md (+ imagens ao lado) → /notas/meu-resumo
 *
 * Imagens com caminho relativo (`![alt](figura.png)`) são copiadas para o site
 * por scripts/sync-notes-assets.mjs, e aqui o caminho é reescrito.
 * Ignorados: README.md e nomes que começam com `_` ou `.`.
 * Rascunhos (`draft: true`) só aparecem em desenvolvimento.
 */

export interface NoteMeta {
  slug: string;
  title: string;
  date: string; // ISO (AAAA-MM-DD)
  summary: string;
  tags: string[];
  lang?: string;
  readingMinutes: number;
  draft: boolean;
}

export interface Note extends NoteMeta {
  html: string;
}

const NOTES_DIR = resolveNotesDir();
const SHOW_DRAFTS = process.env.NODE_ENV !== "production";

interface Entry {
  slug: string;
  file: string; // caminho absoluto do .md
}

const skip = (name: string) => name.startsWith("_") || name.startsWith(".") || name.toLowerCase() === "readme.md";
const toSlug = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // sem acentos na URL
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");

function listEntries(): Entry[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  const entries: Entry[] = [];
  for (const d of fs.readdirSync(NOTES_DIR, { withFileTypes: true })) {
    if (skip(d.name) || d.name === "node_modules") continue;
    if (d.isFile() && d.name.toLowerCase().endsWith(".md")) {
      entries.push({ slug: toSlug(d.name.replace(/\.md$/i, "")), file: path.join(NOTES_DIR, d.name) });
    } else if (d.isDirectory()) {
      const index = path.join(NOTES_DIR, d.name, "index.md");
      if (fs.existsSync(index)) entries.push({ slug: toSlug(d.name), file: index });
    }
  }
  return entries;
}

function toIsoDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  return "1970-01-01";
}

function parseEntry(entry: Entry): { meta: NoteMeta; body: string } {
  const { data, content } = matter(fs.readFileSync(entry.file, "utf-8"));
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    meta: {
      slug: entry.slug,
      title: typeof data.title === "string" ? data.title : entry.slug,
      date: toIsoDate(data.date),
      summary: typeof data.summary === "string" ? data.summary : "",
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      lang: typeof data.lang === "string" ? data.lang : undefined,
      readingMinutes: Math.max(1, Math.round(words / 200)),
      draft: data.draft === true,
    },
    body: content,
  };
}

/* ------------------------------------------------------------------ */
/* Imagens: caminhos relativos → /notas-assets/..., e figuras com legenda */
/* ------------------------------------------------------------------ */

interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
}

const isRelative = (src: string) => !/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(src);

/** Plugin rehype: reescreve src relativos e transforma imagens com título em <figure>. */
function rehypeNoteAssets(noteFile: string) {
  const noteDir = path.dirname(noteFile);
  const rewrite = (src: string) => {
    if (!isRelative(src)) return src;
    const abs = path.resolve(noteDir, decodeURI(src));
    const rel = path.relative(NOTES_DIR, abs);
    if (rel.startsWith("..") || path.isAbsolute(rel)) return src; // fora da pasta de notas
    return `${NOTES_ASSETS_URL}/${rel.split(path.sep).map(encodeURIComponent).join("/")}`;
  };

  const visit = (node: HastNode) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      if (child.type === "element" && child.tagName === "img" && child.properties) {
        child.properties.src = rewrite(String(child.properties.src ?? ""));
        child.properties.loading = "lazy";
      }
      if (child.type === "element" && (child.tagName === "a") && child.properties?.href) {
        // Links para arquivos ao lado do resumo (ex.: PDF) também são copiados
        const href = String(child.properties.href);
        if (isRelative(href) && /\.(pdf|png|jpe?g|gif|webp|svg|avif)$/i.test(href)) {
          child.properties.href = rewrite(href);
        }
      }
      // Parágrafo só com uma imagem que tem título → figura com legenda
      if (child.type === "element" && child.tagName === "p") {
        const kids = (child.children ?? []).filter((k) => !(k.type === "text" && !k.value?.trim()));
        const img = kids[0];
        if (kids.length === 1 && img.type === "element" && img.tagName === "img" && img.properties?.title) {
          const caption = String(img.properties.title);
          img.properties.src = rewrite(String(img.properties.src ?? ""));
          img.properties.loading = "lazy";
          delete img.properties.title;
          return {
            type: "element",
            tagName: "figure",
            properties: {},
            children: [img, { type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: caption }] }],
          };
        }
      }
      visit(child);
      return child;
    });
  };

  return () => (tree: HastNode) => visit(tree);
}

/** Todas as notas publicáveis, da mais recente para a mais antiga. */
export function getAllNotes(): NoteMeta[] {
  return listEntries()
    .map((e) => parseEntry(e).meta)
    .filter((n) => SHOW_DRAFTS || !n.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getNote(slug: string): Promise<Note | null> {
  const entry = listEntries().find((e) => e.slug === slug);
  if (!entry) return null;
  const { meta, body } = parseEntry(entry);
  if (meta.draft && !SHOW_DRAFTS) return null;

  const html = String(
    await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkMath)
      .use(remarkRehype)
      .use(rehypeNoteAssets(entry.file))
      .use(rehypeSlug)
      .use(rehypeKatex)
      .use(rehypeStringify)
      .process(body),
  );
  return { ...meta, html };
}
