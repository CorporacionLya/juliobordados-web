import { useState } from 'react';
import { Check, ClipboardPlus } from 'lucide-react';
import { addToQuoteCart } from '../lib/quoteCart';

interface Props {
  slug: string;
  sku: string;
  title: string;
  minOrder: number;
  personalizations: string[];
  image: string;
}

export default function AddToQuoteButton({
  slug,
  sku,
  title,
  minOrder,
  personalizations,
  image,
}: Props) {
  const [quantity, setQuantity] = useState(minOrder);
  const [selectedPers, setSelectedPers] = useState(personalizations[0] || 'Bordado Computarizado');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToQuoteCart({
      slug,
      sku,
      title,
      quantity: Math.max(1, quantity),
      minOrder,
      personalization: selectedPers,
      image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Cantidad estimada (uds.)
          </label>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value) || minOrder)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
          />
          <p className="mt-1 text-[11px] text-slate-500">Mínimo sugerido: {minOrder} unidades</p>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Tipo de personalización
          </label>
          <select
            value={selectedPers}
            onChange={(e) => setSelectedPers(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            {personalizations.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#11223a] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1b3457]"
        >
          {added ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" />
              Agregado al carrito de cotización
            </>
          ) : (
            <>
              <ClipboardPlus className="h-4 w-4 text-[#cfa55b]" />
              Agregar a mi cotización
            </>
          )}
        </button>

        <a
          href="/cotizar"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
        >
          Ver carrito
        </a>
      </div>
    </div>
  );
}
