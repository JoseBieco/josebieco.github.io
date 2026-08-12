import type { Metadata } from "next";
import { inter } from "@/lib/theme";
import ThemeRegistry from "@/components/ThemeRegistry";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "José Eduardo Saroba Bieco | Pesquisador & Desenvolvedor de Software",
  description:
    "Portfólio de pesquisador e desenvolvedor especializado em otimização combinatória, machine learning e problemas inversos.",
  keywords: [
    "otimização combinatória",
    "machine learning",
    "problemas inversos",
    "pesquisador",
    "desenvolvedor",
    "algoritmos",
  ],
  authors: [{ name: "José Eduardo Saroba Bieco" }],
  openGraph: {
    title:
      "José Eduardo Saroba Bieco | Pesquisador & Desenvolvedor de Software",
    description:
      "Portfólio de pesquisador especializado em otimização combinatória, machine learning e problemas inversos.",
    type: "website",
  },
  icons: {
    icon: '/images/icon.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <body>
        <LanguageProvider>
          <ThemeRegistry>{children}</ThemeRegistry>
        </LanguageProvider>
      </body>
    </html>
  );
}
