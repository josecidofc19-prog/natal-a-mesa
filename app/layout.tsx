import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "NATAL À MESA — Edição de Colecionador 2026",
  description: "42 receitas brasileiras testadas, cronograma de 48h e lista de compras inteligente para a sua ceia de Natal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-surface focus:p-3">Ir para o conteúdo</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="bg-ink text-surface/80 mt-0">
          <div className="wrap py-12 flex flex-col md:flex-row justify-between gap-6 text-sm">
            <span className="serif text-2xl text-surface">NATAL À MESA</span>
            <p>Uma publicação gastronômica independente. Zero anúncios.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
