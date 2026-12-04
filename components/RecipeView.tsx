"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Recipe, fmtT } from "@/lib/data";
import {
  AISLE_ORDER,
  consolidateShoppingList,
  formatPtBrAmount,
  scaleIngredientQuantity,
} from "@/lib/shopping";
import { useFavs } from "./Gallery";

function Timer({ min }: { min: number }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (left === null || left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const f = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  return (
    <button onClick={() => setLeft(left === null ? min * 60 : null)} className="btn btn-line mt-3 tnum">
      {left === null ? `Iniciar timer ${min} min` : left <= 0 ? "Tempo! Toque para zerar" : `${f(left)} · parar`}
    </button>
  );
}

const GUEST_STEPS = [4, 6, 8, 10, 12];

export default function RecipeView({ r, image }: { r: Recipe; image: string }) {
  const [guests, setGuests] = useState(r.baseServings);
  const [cook, setCook] = useState(false);
  const [done, setDone] = useState<number[]>([]);
  const [have, setHave] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const { favs, toggle } = useFavs();
  const [unlocked, setUnlocked] = useState(r.free);

  useEffect(() => {
    try {
      if (!r.free && localStorage.getItem("nam-unlocked") === "1") setUnlocked(true);
    } catch {}
  }, [r.free]);

  const scaledLabel = (i: number) => {
    const ing = r.ings[i];
    const scaled = scaleIngredientQuantity(ing, guests, r.baseServings);
    return `${formatPtBrAmount(scaled, ing.unit)} ${ing.name.toLowerCase()}`;
  };

  const shoppingItems = useMemo(
    () =>
      consolidateShoppingList(
        [
          {
            id: r.slug,
            title: r.title,
            slot: r.role,
            baseServings: r.baseServings,
            ingredients: r.ings,
          },
        ],
        guests
      ),
    [r, guests]
  );

  const copyShoppingList = async () => {
    const txt = AISLE_ORDER.map((aisle) => {
      const items = shoppingItems.filter((item) => item.aisle === aisle && !have.includes(item.key));
      if (!items.length) return "";
      return `${aisle.toUpperCase()}\n${items.map((item) => `- ${item.formattedAmount} ${item.name}`).join("\n")}`;
    })
      .filter(Boolean)
      .join("\n\n");
    await navigator.clipboard?.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const idx = GUEST_STEPS.indexOf(guests);
  const meta: [string, string][] = [
    ["Tempo ativo", fmtT(r.active)],
    ["Tempo total", fmtT(r.total)],
    ["Rendimento", `${guests} porções`],
    ["Dificuldade", r.diff],
    ["Na véspera", r.ahead ? "Sim" : "Não"],
  ];

  return (
    <article className={cook ? "bg-surface min-h-screen" : ""}>
      {!cook && (
        <div className="relative h-[70svh] min-h-[460px] text-surface flex items-end">
          <Image src={image} alt={r.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
          <div className="wrap relative pb-12 w-full">
            <Link href="/#receitas" className="label text-goldl">
              ← Receitas
            </Link>
            <p className="label mt-6 text-surface/90">
              {r.cat} · {r.free ? "Degustação gratuita" : "Edição 2026"}
            </p>
            <h1 className="serif h-sec mt-3 max-w-4xl">{r.title}</h1>
          </div>
        </div>
      )}
      <div className={`wrap ${cook ? "pt-28 max-w-3xl" : "pt-12"} pb-24`}>
        {!cook && <p className="text-xl text-muted max-w-2xl leading-relaxed">{r.desc}</p>}
        <dl className={`grid grid-cols-2 md:grid-cols-5 gap-px bg-ink/10 border border-ink/10 mt-8 ${cook ? "hidden" : ""}`}>
          {meta.map(([k, v]) => (
            <div key={k} className="bg-canvas p-4">
              <dt className="label text-muted">{k}</dt>
              <dd className="serif text-2xl tnum mt-1">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-3 mt-8 no-print">
          <div className="flex items-center border border-ink/30">
            <button
              aria-label="Menos convidados"
              className="min-h-[44px] min-w-[44px]"
              onClick={() => setGuests(GUEST_STEPS[Math.max(0, (idx === -1 ? 2 : idx) - 1)])}
            >
              −
            </button>
            <span className="tnum px-3 text-sm" aria-live="polite">
              {guests} pessoas
            </span>
            <button
              aria-label="Mais convidados"
              className="min-h-[44px] min-w-[44px]"
              onClick={() => setGuests(GUEST_STEPS[Math.min(GUEST_STEPS.length - 1, (idx === -1 ? 2 : idx) + 1)])}
            >
              +
            </button>
          </div>
          {unlocked && (
            <button onClick={() => setCook(!cook)} aria-pressed={cook} className={`btn ${cook ? "btn-wine" : "btn-line"}`}>
              Modo Cozinha {cook ? "ativo" : ""}
            </button>
          )}
          <button onClick={() => window.print()} className="btn btn-line">
            Imprimir ficha
          </button>
          <button onClick={() => toggle(r.slug)} aria-pressed={favs.includes(r.slug)} className="btn btn-line">
            {favs.includes(r.slug) ? "Nos favoritos" : "Salvar nos favoritos"}
          </button>
        </div>

        <div className={`grid gap-14 mt-14 ${cook ? "" : "lg:grid-cols-12"}`}>
          {!cook && (
            <section className="lg:col-span-5 space-y-10" aria-labelledby="ing">
              <div>
                <h2 id="ing" className="serif text-4xl">
                  Ingredientes
                </h2>
                <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                  {r.ings.map((ing, i) => {
                    const scaled = scaleIngredientQuantity(ing, guests, r.baseServings);
                    return (
                      <li key={ing.id}>
                        <label className="flex gap-3 items-center min-h-[44px] py-2 cursor-pointer">
                          <input type="checkbox" className="accent-[#772C35] w-5 h-5" />
                          <span className="tnum">
                            <b className="font-semibold">{formatPtBrAmount(scaled, ing.unit)}</b> {ing.name}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="border border-ink/15 bg-surface p-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
                  <h3 className="label text-gold">Lista de compras · {guests} pessoas</h3>
                  <button type="button" onClick={copyShoppingList} className="label underline underline-offset-4 no-print">
                    {copied ? "Copiada" : "Copiar lista"}
                  </button>
                </div>
                <div className="mt-4 space-y-4">
                  {AISLE_ORDER.map((aisle) => {
                    const items = shoppingItems.filter((item) => item.aisle === aisle);
                    if (!items.length) return null;
                    return (
                      <div key={aisle}>
                        <p className="serif text-lg border-b border-ink/10 pb-1">{aisle}</p>
                        <ul className="mt-1">
                          {items.map((item) => (
                            <li key={item.key}>
                              <label className="flex gap-3 items-center min-h-[36px] text-sm cursor-pointer">
                                <input
                                  type="checkbox"
                                  className="accent-[#772C35]"
                                  checked={have.includes(item.key)}
                                  onChange={() =>
                                    setHave(
                                      have.includes(item.key)
                                        ? have.filter((x) => x !== item.key)
                                        : [...have, item.key]
                                    )
                                  }
                                />
                                <span className={have.includes(item.key) ? "line-through text-muted" : ""}>
                                  <span className="tnum font-medium">{item.formattedAmount}</span> {item.name}
                                </span>
                              </label>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>

              <aside className="border border-gold/60 bg-surface p-6">
                <p className="label text-gold">Nota do chef · Por que funciona</p>
                <p className="mt-3 leading-relaxed">{r.why}</p>
              </aside>
            </section>
          )}
          <section className={cook ? "" : "lg:col-span-7"} aria-labelledby="prep">
            <h2 id="prep" className="serif text-4xl">
              Modo de preparo
            </h2>
            {unlocked ? (
              <ol className="mt-6 space-y-8">
                {r.steps.map((s, i) => (
                  <li key={i} className="grid grid-cols-[3rem_1fr] gap-3">
                    <button
                      aria-label={`Marcar passo ${i + 1}`}
                      onClick={() => setDone(done.includes(i) ? done.filter((x) => x !== i) : [...done, i])}
                      className="serif text-4xl text-gold text-left tnum min-h-[44px]"
                    >
                      {i + 1}
                    </button>
                    <div className={done.includes(i) ? "opacity-40" : ""}>
                      <p className={`leading-relaxed ${cook ? "text-2xl" : "text-lg"}`}>{s.t}</p>
                      {cook && s.use.length > 0 && (
                        <ul className="mt-3 text-base text-wine tnum border-l-2 border-gold pl-4">
                          {s.use.map((u) => (
                            <li key={u}>{scaledLabel(u)}</li>
                          ))}
                        </ul>
                      )}
                      {s.min && <Timer min={s.min} />}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mt-6 border border-ink p-8 md:p-10 bg-surface">
                <p className="label text-gold">Edição 2026</p>
                <h3 className="serif text-4xl mt-3 leading-tight">O modo de preparo completo está na edição.</h3>
                <p className="mt-4 text-muted leading-relaxed">
                  Você já vê a introdução e a lista de ingredientes. Desbloqueie o passo a passo, o Modo Cozinha com
                  quantidades em cada etapa e o PDF editorial, por pagamento único de R$ 9,99.
                </p>
                <Link href="/#edicao" className="btn btn-wine mt-6">
                  Conhecer a edição completa
                </Link>
                <p className="text-sm text-muted mt-3">Liberação imediata no Pix · Garantia de 7 dias</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </article>
  );
}
