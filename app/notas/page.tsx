import type { Metadata } from "next";
import { NotesIndexPage } from "@/components/NotesPages";
import { getAllNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Resumos | José Eduardo Saroba Bieco",
  description: "Anotações sobre artigos, métodos e aulas em otimização, machine learning e problemas inversos.",
};

export default function NotesIndex() {
  return <NotesIndexPage notes={getAllNotes()} />;
}
