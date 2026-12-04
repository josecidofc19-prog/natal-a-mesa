import { NextResponse } from "next/server";

const BREVO_API = "https://api.brevo.com/v3";

function resolveApiKey(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (trimmed.startsWith("xkeysib-")) return trimmed;
  try {
    const decoded = JSON.parse(Buffer.from(trimmed, "base64").toString("utf8"));
    return typeof decoded?.api_key === "string" ? decoded.api_key : null;
  } catch {
    return trimmed;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const method = body?.method === "cartao" ? "Cartão" : "Pix";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Informe um e-mail válido." }, { status: 400 });
    }

    const apiKey = resolveApiKey(process.env.BREVO_API_KEY);
    if (!apiKey) {
      return NextResponse.json({ error: "Chave BREVO_API_KEY não configurada." }, { status: 500 });
    }

    const headers = {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim() || "noreply@natalamesa.com.br";

    const mailRes = await fetch(`${BREVO_API}/smtp/email`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        sender: { name: "NATAL À MESA", email: senderEmail },
        to: [{ email }],
        subject: "Seu acesso à Edição Completa — NATAL À MESA 2026",
        htmlContent: `
          <div style="background:#F7F1E7;padding:40px 24px;font-family:Georgia,serif;color:#161A18;">
            <div style="max-width:560px;margin:0 auto;background:#FFFCF7;border:1px solid #C6A46A;padding:36px;">
              <p style="font-family:sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#9A7B46;margin:0 0 12px;">
                Edição de Colecionador · Natal 2026
              </p>
              <h1 style="font-size:28px;font-weight:400;margin:0 0 16px;">Seu acesso está liberado.</h1>
              <p style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#555C58;margin:0 0 24px;">
                Registramos seu pedido (${method} · R$ 9,99). As 42 receitas da Edição Completa 2026 e o Modo Cozinha já estão disponíveis para você no portal.
              </p>
              <a href="https://natal-a-mesa-three.vercel.app/#receitas"
                 style="display:inline-block;background:#772C35;color:#FFFCF7;text-decoration:none;font-family:sans-serif;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;padding:14px 24px;">
                Abrir receitas da Edição 2026
              </a>
            </div>
          </div>
        `,
      }),
    });

    if (!mailRes.ok) {
      const errBody = await mailRes.json().catch(() => ({}));
      const msg =
        mailRes.status === 401
          ? "Brevo bloqueou o envio por IP não autorizado. Desative o bloqueio de IP em app.brevo.com/security/authorised_ips."
          : mailRes.status === 429
            ? "Limite de envios da Brevo atingido no momento. Tente novamente em instantes."
            : errBody?.message || "Falha ao enviar o e-mail pela Brevo.";
      return NextResponse.json({ error: msg }, { status: mailRes.status });
    }

    return NextResponse.json({ ok: true, emailSent: true });
  } catch {
    return NextResponse.json({ error: "Erro ao processar solicitação." }, { status: 500 });
  }
}
