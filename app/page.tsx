import Image from "next/image";
import Link from "next/link";
import {
  categories,
  FREE_RECIPES_COUNT,
  img,
  TOTAL_CATALOG_COUNT,
} from "@/lib/data";
import { ClipImage, Reveal } from "@/components/Motion";
import Gallery from "@/components/Gallery";
import EditorialUnlockBanner from "@/components/EditorialUnlockBanner";
import CheckoutButton from "@/components/CheckoutButton";

const editorialTimeline = [
  {
    moment: "23 de dezembro",
    title: "A base silenciosa",
    desc: "Dessalgar carnes, preparar sobremesas geladas e adiantar os ingredientes para liberar o dia seguinte.",
  },
  {
    moment: "Manhã do dia 24",
    title: "Cozinha em ordem",
    desc: "Preparar acompanhamentos, organizar a cozinha e adiantar as receitas que ganham sabor com descanso.",
  },
  {
    moment: "Duas horas antes",
    title: "Tempo de mesa",
    desc: "Finalizar assados, aquecer acompanhamentos e organizar a mesa antes de os primeiros convidados chegarem.",
  },
];

const editionBenefits = [
  "42 receitas testadas à perfeição na cozinha brasileira.",
  "PDF editorial diagramado pronto para imprimir ou ler no tablet.",
  "Cronograma de preparação de 48 horas (23 e 24 de dezembro).",
  "Modo Cozinha sem distrações, com quantidades inline em cada passo.",
  "Lista de compras automática por corredor na ficha de cada receita.",
  "Acesso vitalício sem assinatura nem mensalidade.",
  "Pagamento único de R$ 9,99 com liberação após confirmação.",
];

const testimonials = [
  [
    "Fiz o peru pela primeira vez e a pele ficou exatamente como na foto. O cronograma salvou meu dia 24.",
    "Marina T., Belo Horizonte",
  ],
  [
    "Gosto de abrir e já ver os ingredientes. Sem história de três parágrafos. Imprimi as fichas.",
    "Rogério A., Curitiba",
  ],
  [
    "O modo cozinha no celular, com a quantidade em cada passo, é o que eu queria há anos.",
    "Cláudia F., Recife",
  ],
];

export default function Home() {
  return (
    <>
      <section id="inicio" className="hero relative h-[100svh] min-h-[640px] text-surface flex items-end">
        <Image
          src={img("hero")}
          alt="Mesa de Natal com peru dourado, velas baixas e ramos de alecrim"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent md:bg-gradient-to-r md:from-ink/80 md:via-ink/30 md:to-transparent" />
        <div className="wrap relative pb-24 md:pb-28 w-full">
          <Reveal>
            <p className="label text-goldl">Edição de colecionador • Natal 2026</p>
            <h1 className="serif h-hero mt-5 max-w-4xl">
              Um Natal para saborear <em>sem improviso.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-surface/90">
              Receitas brasileiras testadas à perfeição, cronograma de preparo e lista de compras inteligente para uma ceia memorável.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link href="#receitas" className="btn btn-wine">
                Explorar receitas gratuitas
              </Link>
              <Link href="#edicao" className="btn btn-ghost">
                Conhecer a edição completa
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 label text-surface/80" aria-hidden>
          Role
          <span className="block w-px h-10 bg-goldl" />
        </div>
      </section>

      <section className="wrap py-24 md:py-36">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-7 relative">
            <ClipImage className="aspect-[4/5]">
              <Image
                src={img("method-table")}
                alt="Mesa de Natal posta, vista de cima"
                fill
                sizes="60vw"
                className="object-cover"
                loading="lazy"
              />
            </ClipImage>
            <ClipImage className="hidden md:block absolute -right-16 -bottom-16 w-2/5 aspect-square border-8 border-canvas">
              <Image
                src={img("method-detail")}
                alt="Manteiga de ervas sendo espalhada"
                fill
                sizes="25vw"
                className="object-cover"
                loading="lazy"
              />
            </ClipImage>
          </div>
          <div className="md:col-span-5 md:pt-24">
            <Reveal>
              <p className="label text-gold">O espírito e o método</p>
              <h2 className="serif h-sec mt-4">
                Testadas na cozinha. <em>Pensadas para a sua mesa.</em>
              </h2>
              <p className="mt-6 text-muted leading-relaxed">
                Zero anúncios. Zero textos intermináveis antes dos ingredientes. Medidas em gramas e xícaras, e técnica clara para não errar o ponto no dia 24. Cada receita foi preparada ao menos três vezes antes de chegar até você.
              </p>
            </Reveal>
          </div>
        </div>
        <dl className="grid md:grid-cols-3 mt-28 md:mt-36 border-y border-ink/12 divide-y md:divide-y-0 md:divide-x divide-ink/10">
          {[
            ["42", "Receitas testadas"],
            ["48h", "Cronograma da ceia"],
            ["Web + PDF", "Acesso imprimível"],
          ].map(([n, l]) => (
            <div key={l} className="py-10 md:px-10 first:md:pl-0">
              <dt className="serif text-6xl tnum">{n}</dt>
              <dd className="label text-muted mt-3">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="categorias" className="wrap pb-24 md:pb-32 scroll-mt-20">
        <p className="label text-gold">Encontre sua inspiração</p>
        <h2 className="serif h-sec mt-4 mb-12">Categorias</h2>
        <div className="grid md:grid-cols-12 gap-4 md:auto-rows-auto">
          {categories.map((c) => (
            <Link
              key={c.name}
              href={`/?cat=${encodeURIComponent(c.name)}#receitas`}
              className={`group relative overflow-hidden bg-deep ${c.span} ${c.h} flex items-end`}
            >
              <Image
                src={img(c.img)}
                alt=""
                fill
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover card-img"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <div className="relative p-6 md:p-8 text-surface">
                <h3 className="serif text-3xl md:text-4xl leading-tight">{c.name}</h3>
                <p className="label text-goldl mt-2 reveal-count">{c.count} receitas</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Gallery />

      <section id="dicas" className="bg-surface border-y border-ink/10 py-24 md:py-32 scroll-mt-20">
        <div className="wrap">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <p className="label text-gold">Dicas para a ceia • Ritmo de 48h</p>
              <h2 className="serif h-sec mt-4">
                Uma ceia especial começa <em>antes do dia 24.</em>
              </h2>
            </div>
            <p className="lg:col-span-5 text-muted leading-relaxed">
              Dividir o trabalho entre a véspera e a manhã da ceia evita correrias na cozinha e garante que os pratos cheguem quentes à mesa.
            </p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 border-t border-ink/15 divide-y md:divide-y-0 md:divide-x divide-ink/15">
            {editorialTimeline.map((item, idx) => (
              <article key={item.moment} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0">
                <p className="label text-gold">
                  {String(idx + 1).padStart(2, "0")} · {item.moment}
                </p>
                <h3 className="serif text-3xl mt-3">{item.title}</h3>
                <p className="mt-4 text-muted leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EditorialUnlockBanner
        visibleCount={FREE_RECIPES_COUNT}
        totalCount={TOTAL_CATALOG_COUNT}
        priceLabel="R$ 9,99"
      />

      <section id="edicao" className="on-deep bg-deep text-surface py-24 md:py-36 scroll-mt-20">
        <div className="wrap">
          <p className="label text-goldl">Edição completa • Acesso imediato</p>
          <h2 className="serif h-sec mt-4 max-w-4xl">
            A edição inteira de Natal na sua cozinha <em>por R$ 9,99.</em>
          </h2>
          <div className="h-px bg-goldl/60 my-12" />
          <div className="grid md:grid-cols-2 gap-14 md:gap-24 items-center">
            <div className="relative aspect-[5/4]">
              <div className="absolute left-0 top-0 w-3/5 aspect-[3/4] bg-surface text-ink p-6 flex flex-col justify-between -rotate-2">
                <span className="label text-gold">Edição 2026</span>
                <span className="serif text-4xl leading-none">
                  Natal
                  <br />à Mesa
                </span>
                <span className="text-xs text-muted">42 receitas · PDF</span>
              </div>
              <div className="absolute right-0 bottom-0 w-2/5 aspect-[9/17] border border-goldl/70 bg-ink p-3">
                <div className="relative h-full overflow-hidden">
                  <Image
                    src={img("peru")}
                    alt="Modo Cozinha no celular"
                    fill
                    sizes="20vw"
                    className="object-cover opacity-70"
                    loading="lazy"
                  />
                  <p className="absolute bottom-2 left-2 right-2 serif text-lg">200 g de manteiga</p>
                </div>
              </div>
            </div>
            <div>
              <ul className="divide-y divide-goldl/30 border-y border-goldl/30">
                {editionBenefits.map((t) => (
                  <li key={t} className="py-3.5 text-surface/95">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-8">
                <span className="serif text-6xl tnum">R$ 9,99</span>{" "}
                <span className="text-surface/80 ml-2">pagamento único</span>
              </p>
              <p className="text-surface/80 text-sm mt-1">
                Sem assinatura • Sem mensalidade • Acesso após confirmação do pagamento
              </p>
              <CheckoutButton />
              <p className="text-sm text-surface/80 mt-3">Pix ou cartão • Garantia de 7 dias</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <p className="label text-gold">Curadoria</p>
            <p className="serif text-2xl mt-4 leading-snug">
              Receitas desenvolvidas e testadas pela equipe de cozinha da NATAL À MESA, com chefs de cozinha doméstica brasileira. Cada ficha passa por três provas antes de ser publicada.
            </p>
          </div>
          <div className="md:col-span-8 grid md:grid-cols-3 gap-8">
            {testimonials.map(([t, a]) => (
              <figure key={a} className="border-t border-ink/20 pt-5">
                <blockquote className="text-muted leading-relaxed">“{t}”</blockquote>
                <figcaption className="label mt-4">{a}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
