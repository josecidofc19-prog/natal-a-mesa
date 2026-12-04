"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { recipes, recipeImg, fmtT } from "@/lib/data";

export function useFavs() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem("nam-favs") || "[]"));
    } catch {}
  }, []);
  const toggle = (s: string) =>
    setFavs((f) => {
      const n = f.includes(s) ? f.filter((x) => x !== s) : [...f, s];
      localStorage.setItem("nam-favs", JSON.stringify(n));
      return n;
    });
  return { favs, toggle };
}

export default function Gallery() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Todas");
  const [time, setTime] = useState(0);
  const [onlyFav, setOnlyFav] = useState(false);
  const { favs, toggle } = useFavs();
  const cats = ["Todas", ...Array.from(new Set(recipes.map((r) => r.cat)))];

  useEffect(() => {
    const sync = () => {
      const c = new URLSearchParams(window.location.search).get("cat");
      if (c && cats.includes(c)) setCat(c);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const list = useMemo(
    () =>
      recipes.filter((r) => {
        const t = q.trim().toLowerCase();
        const hit =
          !t ||
          r.title.toLowerCase().includes(t) ||
          r.ings.some((i) => i.name.toLowerCase().includes(t));
        return (
          hit &&
          (cat === "Todas" || r.cat === cat) &&
          (!time || r.total <= time) &&
          (!onlyFav || favs.includes(r.slug))
        );
      }),
    [q, cat, time, onlyFav, favs]
  );

  return (
    <section id="receitas" className="wrap py-24 md:py-32 scroll-mt-20">
      <p className="label text-gold">9 receitas gratuitas em destaque</p>
      <h2 className="serif h-sec mt-4 max-w-3xl">
        Feitas para <em>compartilhar.</em>
      </h2>
      <div className="mt-10 grid gap-4 md:grid-cols-12 border-y border-ink/10 py-5">
        <label className="md:col-span-4 flex items-center gap-3 border-b border-ink/30 focus-within:border-wine min-h-[44px]">
          <span className="sr-only">Buscar por nome ou ingrediente</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Busque por nome ou ingrediente"
            className="bg-transparent w-full outline-none text-sm py-2"
          />
        </label>
        <div className="md:col-span-5 flex flex-wrap gap-2" role="group" aria-label="Categoria">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`min-h-[44px] px-3 text-xs border transition-colors ${
                cat === c ? "bg-ink text-surface border-ink" : "border-ink/20 hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="md:col-span-3 flex gap-2 items-center justify-end">
          <select
            aria-label="Tempo total"
            value={time}
            onChange={(e) => setTime(+e.target.value)}
            className="min-h-[44px] bg-transparent border border-ink/20 px-2 text-xs"
          >
            <option value={0}>Qualquer tempo</option>
            <option value={60}>Até 1h</option>
            <option value={120}>Até 2h</option>
          </select>
          <button
            aria-pressed={onlyFav}
            onClick={() => setOnlyFav(!onlyFav)}
            className={`min-h-[44px] px-3 text-xs border ${
              onlyFav ? "bg-wine text-surface border-wine" : "border-ink/20"
            }`}
          >
            Favoritas
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} receitas encontradas
      </p>
      {list.length === 0 && (
        <p className="py-20 text-muted">Nenhuma receita encontrada. Tente outro ingrediente.</p>
      )}
      <ul className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((r, i) => (
          <li key={r.slug} className={`group ${i % 3 === 1 ? "lg:mt-16" : ""}`}>
            <Link href={`/receita/${r.slug}`} className="block">
              <div className="relative aspect-[4/5] overflow-hidden bg-deep">
                <Image
                  src={recipeImg(r.slug)}
                  alt={r.title}
                  fill
                  sizes="(min-width:1024px) 30vw, 90vw"
                  className="object-cover card-img"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 label px-3 py-1.5 bg-surface text-ink">
                  Degustação gratuita
                </span>
              </div>
              <p className="label text-gold mt-5">{r.cat}</p>
              <h3 className="serif text-3xl leading-tight mt-2">{r.title}</h3>
              <p className="mt-2 text-sm text-muted line-clamp-2">{r.desc}</p>
              <p className="tnum text-sm text-muted mt-3">
                Ativo {fmtT(r.active)} · Total {fmtT(r.total)} · {r.diff}
              </p>
            </Link>
            <div className="flex items-center justify-between mt-4 border-t border-ink/10 pt-3">
              <Link
                href={`/receita/${r.slug}`}
                className="label underline underline-offset-8 decoration-gold min-h-[44px] flex items-center"
              >
                Ver receita
              </Link>
              <button
                onClick={() => toggle(r.slug)}
                aria-pressed={favs.includes(r.slug)}
                className="label min-h-[44px] px-2"
              >
                {favs.includes(r.slug) ? "Salva" : "Salvar"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
