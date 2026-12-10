interface Env {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  QUOTE_TO_EMAIL?: string;
  QUOTE_FROM_EMAIL?: string;
}

interface QuotePayload {
  customer?: {
    name?: string;
    company?: string;
    email?: string;
    phone?: string;
    notes?: string;
  };
  items?: Array<{
    sku: string;
    title: string;
    quantity: number;
    personalization?: string;
  }>;
  turnstileToken?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  try {
    const body = (await request.json()) as QuotePayload;
    const rawCustomer = body.customer;
    const rawItems = body.items;

    const name = cleanText(rawCustomer?.name, 120);
    const company = cleanText(rawCustomer?.company, 150);
    const email = cleanText(rawCustomer?.email, 160);
    const phone = cleanText(rawCustomer?.phone, 40);
    const notes = cleanText(rawCustomer?.notes, 1000);

    if (!name || !email || !EMAIL_REGEX.test(email) || !phone || !Array.isArray(rawItems) || rawItems.length === 0) {
      return Response.json(
        { ok: false, message: 'Verifica los datos obligatorios, el correo válido y los productos.' },
        { status: 400 }
      );
    }

    if (rawItems.length > 50) {
      return Response.json(
        { ok: false, message: 'Máximo 50 ítems por solicitud.' },
        { status: 400 }
      );
    }

    const items = rawItems.map((item) => ({
      sku: cleanText(item.sku, 40),
      title: cleanText(item.title, 160),
      quantity: Math.min(Math.max(1, Number(item.quantity) || 1), 1000000),
      personalization: cleanText(item.personalization, 80),
    }));

    // 1. Verificar Cloudflare Turnstile (si está configurado TURNSTILE_SECRET_KEY)
    if (env.TURNSTILE_SECRET_KEY) {
      if (!body.turnstileToken) {
        return Response.json(
          { ok: false, message: 'Completa la verificación anti-spam.' },
          { status: 400 }
        );
      }

      const verifyRes = await fetch(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: body.turnstileToken,
          }),
        }
      );

      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData.success) {
        return Response.json(
          { ok: false, message: 'Verificación Turnstile inválida. Intenta nuevamente.' },
          { status: 403 }
        );
      }
    }

    // 2. Enviar correo transaccional vía Resend con contenido escapado
    if (env.RESEND_API_KEY && env.QUOTE_TO_EMAIL) {
      const itemsHtml = items
        .map(
          (item) =>
            `<li><strong>${escapeHtml(item.title)}</strong> (SKU: ${escapeHtml(item.sku)}) — Cantidad: <strong>${item.quantity}</strong>${
              item.personalization ? ` | Acabado: ${escapeHtml(item.personalization)}` : ''
            }</li>`
        )
        .join('');

      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.QUOTE_FROM_EMAIL || 'JulioBordados Web <cotizaciones@juliobordados.com>',
          to: [env.QUOTE_TO_EMAIL],
          reply_to: email,
          subject: `Nueva Cotización B2B: ${company || name}`,
          html: `
            <h2>Nueva Solicitud de Cotización - JulioBordados</h2>
            <p><strong>Contacto:</strong> ${escapeHtml(name)}</p>
            <p><strong>Empresa / RUC:</strong> ${escapeHtml(company || '-')}</p>
            <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
            <p><strong>Teléfono / WhatsApp:</strong> ${escapeHtml(phone)}</p>
            <h3>Productos / Servicios:</h3>
            <ul>${itemsHtml}</ul>
            ${notes ? `<p><strong>Notas:</strong> ${escapeHtml(notes).replaceAll('\n', '<br>')}</p>` : ''}
          `,
        }),
      });

      if (!emailRes.ok) {
        return Response.json(
          { ok: false, message: 'No se pudo enviar el correo en este momento.' },
          { status: 502 }
        );
      }
    }

    return Response.json({ ok: true, message: 'Cotización registrada correctamente.' });
  } catch {
    return Response.json(
      { ok: false, message: 'Error procesando la solicitud.' },
      { status: 500 }
    );
  }
};
