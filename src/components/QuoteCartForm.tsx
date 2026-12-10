import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Mail, Trash2, CheckCircle2 } from 'lucide-react';
import {
  CART_UPDATED_EVENT,
  buildWhatsAppQuoteUrl,
  clearQuoteCart,
  getQuoteCart,
  removeQuoteItem,
  updateQuoteItemQty,
  type QuoteCartItem,
} from '../lib/quoteCart';

interface Props {
  whatsappNumber: string;
  turnstileSiteKey: string;
}

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

export default function QuoteCartForm({ whatsappNumber, turnstileSiteKey }: Props) {
  const [items, setItems] = useState<QuoteCartItem[]>([]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const turnstileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => setItems(getQuoteCart());
    sync();
    window.addEventListener(CART_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CART_UPDATED_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!turnstileRef.current) return;
    const interval = setInterval(() => {
      if (window.turnstile && turnstileRef.current) {
        clearInterval(interval);
        window.turnstile.render(turnstileRef.current, {
          sitekey: turnstileSiteKey,
          callback: (token: string) => setTurnstileToken(token),
        });
      }
    }, 300);
    return () => clearInterval(interval);
  }, [turnstileSiteKey]);

  const handleWhatsAppDirect = () => {
    if (!name.trim() || !phone.trim()) {
      setStatus('error');
      setFeedback('Por favor ingresa al menos tu nombre y teléfono antes de enviar por WhatsApp.');
      return;
    }
    const url = buildWhatsAppQuoteUrl(whatsappNumber, items, {
      name,
      company: company || 'No especificada',
      email: email || 'No especificado',
      phone,
      notes,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { name, company, email, phone, notes },
          items,
          turnstileToken,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'No se pudo enviar la cotización por correo.');
      }

      const waUrl = buildWhatsAppQuoteUrl(whatsappNumber, items, {
        name,
        company,
        email,
        phone,
        notes,
      });

      clearQuoteCart();
      setStatus('success');
      setFeedback(
        '¡Cotización enviada por correo! También puedes abrir el resumen en WhatsApp para atención inmediata.'
      );
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Error enviando correo. Puedes usar el botón directo de WhatsApp.'
      );
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 className="mt-4 text-xl font-bold text-slate-900">¡Solicitud recibida!</h2>
        <p className="mt-2 text-sm text-slate-700">{feedback}</p>
        <a
          href="/catalogo"
          className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Seguir explorando el catálogo
        </a>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <h2 className="text-lg font-bold text-slate-900">Tu carrito de cotización está vacío</h2>
        <p className="mt-2 text-sm text-slate-600">
          Explora nuestro catálogo B2B o el servicio de bordado por volumen para armar tu solicitud.
        </p>
        <a
          href="/catalogo"
          className="mt-5 inline-block rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
        >
          Ir al Catálogo
        </a>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Lista de productos */}
      <div className="space-y-4 lg:col-span-7">
        <h2 className="text-lg font-bold text-slate-900">
          Ítems seleccionados ({items.length})
        </h2>
        {items.map((item, idx) => (
          <div
            key={`${item.slug}-${idx}`}
            className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-20 w-24 rounded-lg bg-slate-50 object-contain p-1"
            />
            <div className="flex-1">
              <span className="text-[11px] font-semibold text-slate-400">SKU: {item.sku}</span>
              <h3 className="font-bold text-slate-900">
                <a href={`/catalogo/${item.slug}`} className="hover:text-blue-700">
                  {item.title}
                </a>
              </h3>
              {item.personalization && (
                <p className="text-xs text-slate-600">Personalización: {item.personalization}</p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div>
                <label className="block text-[10px] font-semibold uppercase text-slate-500">
                  Cant. (uds)
                </label>
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => updateQuoteItemQty(idx, Number(e.target.value) || 1)}
                  className="w-24 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-semibold"
                />
              </div>
              <button
                type="button"
                onClick={() => removeQuoteItem(idx)}
                aria-label="Eliminar producto"
                className="mt-4 rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Formulario de datos */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
      >
        <h2 className="text-lg font-bold text-slate-900">Tus datos para cotizar</h2>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Nombre y Apellido *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Carlos Mendoza"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Empresa / RUC *
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Ej. Constructora Andina S.A.C."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Correo corporativo *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="compras@empresa.com"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Teléfono / WhatsApp *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="999 888 777"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Detalles adicionales (colores, tallas, fecha requerida, si envías prendas para bordado)
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ej. Necesitamos entrega para el 20 del mes, bordado en pecho izquierdo a 3 colores."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div ref={turnstileRef} className="min-h-[65px]" />

        {status === 'error' && (
          <p className="rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700">{feedback}</p>
        )}

        <div className="space-y-2.5 pt-2">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800 disabled:opacity-60"
          >
            <Mail className="h-4 w-4" />
            {status === 'submitting' ? 'Enviando...' : 'Enviar por Correo y WhatsApp'}
          </button>

          <button
            type="button"
            onClick={handleWhatsAppDirect}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            Enviar solo por WhatsApp ahora
          </button>
        </div>
      </form>
    </div>
  );
}
