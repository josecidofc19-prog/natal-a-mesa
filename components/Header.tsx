"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  ["Início", "/#inicio"],
  ["Receitas", "/#receitas"],
  ["Categorias", "/#categorias"],
  ["Dicas para a ceia", "/#dicas"],
  ["Edição completa", "/#edicao"],
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const home = path === "/";

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const dark = home && !solid;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 border-b ${
        dark
          ? "border-transparent text-surface"
          : "bg-canvas/95 backdrop-blur border-ink/10 text-ink"
      }`}
    >
      <div className="wrap h-16 md:h-20 flex items-center justify-between gap-4">
        <Link href="/" className="serif text-xl md:text-2xl tracking-[0.08em] whitespace-nowrap">
          NATAL À MESA
        </Link>
        <nav aria-label="Principal" className="hidden lg:flex gap-7 text-sm">
          {navLinks.map(([l, h]) => (
            <Link key={l} href={h} className="hover:opacity-70 transition-opacity py-2 whitespace-nowrap">
              {l}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/#receitas"
            aria-label="Buscar receitas"
            className="min-h-[44px] min-w-[44px] grid place-items-center hover:opacity-70"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </Link>
          <Link
            href="/#edicao"
            className={`hidden md:inline-flex btn border whitespace-nowrap ${
              dark
                ? "border-surface/70 hover:bg-surface hover:text-ink"
                : "border-ink hover:bg-ink hover:text-surface"
            }`}
          >
            Garantir acesso
          </Link>
          <button
            className="lg:hidden min-h-[44px] min-w-[44px] grid place-items-center"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 8h18M3 16h18" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Menu móvel" className="lg:hidden bg-canvas text-ink border-t border-ink/10 wrap py-4 flex flex-col">
          {navLinks.map(([l, h]) => (
            <Link key={l} href={h} onClick={() => setOpen(false)} className="min-h-[44px] flex items-center serif text-2xl">
              {l}
            </Link>
          ))}
          <Link href="/#edicao" onClick={() => setOpen(false)} className="btn btn-wine mt-3">
            Garantir acesso
          </Link>
        </nav>
      )}
    </header>
  );
}
