import HomeClient from "@/components/HomeClient";
import { getAllNotes } from "@/lib/notes";

// Componente de servidor: lê os resumos no build e entrega à página (cliente)
export default function Home() {
  return <HomeClient notes={getAllNotes()} />;
}
