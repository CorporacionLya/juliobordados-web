import { useEffect, useState } from 'react';
import { ClipboardList } from 'lucide-react';
import { CART_UPDATED_EVENT, getQuoteCart } from '../lib/quoteCart';

export default function QuoteCartBadge() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      const items = getQuoteCart();
      setCount(items.length);
    };
    sync();
    window.addEventListener(CART_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return (
    <a
      href="/cotizar"
      className="relative inline-flex items-center gap-2 rounded-lg bg-[#11223a] px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1b3457]"
      aria-label={`Ver carrito de cotización (${count} ítems)`}
    >
      <ClipboardList className="h-4 w-4 text-[#cfa55b]" />
      <span>Cotizar</span>
      {count > 0 && (
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#b8893a] px-1.5 text-xs font-bold text-white">
          {count}
        </span>
      )}
    </a>
  );
}
