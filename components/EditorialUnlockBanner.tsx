"use client";

export interface EditorialUnlockBannerProps {
  visibleCount: number;
  totalCount: number;
  priceLabel: string;
  onUnlockClick?: () => void;
}

export default function EditorialUnlockBanner({
  visibleCount,
  totalCount,
  priceLabel,
  onUnlockClick,
}: EditorialUnlockBannerProps) {
  const remainingCount = Math.max(0, totalCount - visibleCount);

  const handleClick = () => {
    if (onUnlockClick) {
      onUnlockClick();
      return;
    }
    document.getElementById("edicao")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="wrap py-12 md:py-16" aria-labelledby="unlock-banner-title">
      <div className="bg-surface border border-gold/60 p-8 md:p-14 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8">
          <p className="label text-gold">Edição Completa • Natal 2026</p>
          <h2 id="unlock-banner-title" className="serif text-3xl md:text-5xl leading-tight mt-4">
            Você está vendo {visibleCount} destaques. As outras{" "}
            <em className="italic">{remainingCount} receitas completas</em> estão prontas na sua cozinha.
          </h2>
          <p className="mt-4 text-muted text-base md:text-lg leading-relaxed max-w-2xl">
            Inclui entradas, drinques festivos, ceia econômica, PDF diagramado para impressão e cronograma reverso de 48h.
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-col lg:items-end justify-center gap-3">
          <button type="button" onClick={handleClick} className="btn btn-wine w-full lg:w-auto">
            Desbloquear {remainingCount} receitas por {priceLabel}
          </button>
          <p className="text-xs text-muted tracking-wide lg:text-right">
            Acesso imediato • Pix ou cartão • Sem mensalidade
          </p>
        </div>
      </div>
    </section>
  );
}
