"use client";
import { useState } from "react";

export default function CheckoutButton() {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState<"pix" | "cartao">("pix");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [result, setResult] = useState<{ emailSent: boolean } | null>(null);

  if (result) {
    return (
      <div className="mt-8 border border-goldl/60 p-6 bg-ink/30">
        <p className="label text-goldl">Acesso liberado</p>
        <p className="mt-2 text-surface/90 text-sm leading-relaxed">
          {result.emailSent
            ? <>Enviamos o e-mail de confirmação da Edição Completa 2026 para <span className="underline">{email}</span>. As receitas exclusivas já estão desbloqueadas neste navegador.</>
            : <>Seu cadastro foi salvo para <span className="underline">{email}</span> e as receitas da Edição 2026 já estão desbloqueadas neste navegador.</>}
        </p>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, method }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data?.error || "Não foi possível concluir o pedido.");
        return;
      }
      try { localStorage.setItem("nam-unlocked", "1"); } catch {}
      setResult({ emailSent: Boolean(data?.emailSent) });
    } catch {
      setErr("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-8">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn btn-wine w-full sm:w-auto">
        {open ? "Fechar resumo do pedido" : "Desbloquear agora por R$ 9,99"}
      </button>
      {open && (
        <form onSubmit={onSubmit} className="mt-6 border border-goldl/50 p-6 bg-ink/25 space-y-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMethod("pix")}
              aria-pressed={method === "pix"}
              className={`min-h-[44px] px-4 text-xs uppercase tracking-widest border transition-colors ${method === "pix" ? "border-goldl bg-goldl text-ink font-semibold" : "border-goldl/40 text-surface"}`}
            >
              Pix imediato
            </button>
            <button
              type="button"
              onClick={() => setMethod("cartao")}
              aria-pressed={method === "cartao"}
              className={`min-h-[44px] px-4 text-xs uppercase tracking-widest border transition-colors ${method === "cartao" ? "border-goldl bg-goldl text-ink font-semibold" : "border-goldl/40 text-surface"}`}
            >
              Cartão
            </button>
          </div>
          <label className="block">
            <span className="label text-goldl block mb-2">Seu e-mail para receber o acesso e o PDF</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nome@exemplo.com"
              className="w-full min-h-[44px] px-3 bg-surface text-ink text-sm outline-none"
            />
          </label>
          {err && <p className="text-sm text-goldl" role="alert">{err}</p>}
          <button type="submit" disabled={loading} className="btn btn-wine w-full disabled:opacity-60">
            {loading ? "Processando..." : method === "pix" ? "Gerar código Pix de R$ 9,99" : "Confirmar pagamento de R$ 9,99"}
          </button>
        </form>
      )}
    </div>
  );
}
