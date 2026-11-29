import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "katex/dist/katex.min.css";
import { NoteArticlePage } from "@/components/NotesPages";
import { getAllNotes, getNote } from "@/lib/notes";

// Export estático: só existem as páginas geradas no build
export const dynamicParams = false;

export function generateStaticParams() {
  const notes = getAllNotes();
  // O export estático exige ao menos um parâmetro; sem notas, gera um 404
  return notes.length ? notes.map((n) => ({ slug: n.slug })) : [{ slug: "sem-resumos" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) return {};
  return {
    title: `${note.title} | José Eduardo Saroba Bieco`,
    description: note.summary,
    openGraph: { title: note.title, description: note.summary, type: "article", publishedTime: note.date },
  };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) notFound();
  return <NoteArticlePage note={note} />;
}
