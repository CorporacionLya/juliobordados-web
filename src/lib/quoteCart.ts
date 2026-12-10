export interface QuoteCartItem {
  slug: string;
  sku: string;
  title: string;
  quantity: number;
  minOrder: number;
  personalization?: string;
  image: string;
}

const STORAGE_KEY = 'juliobordados_quote_cart_v1';
export const CART_UPDATED_EVENT = 'juliobordados:cart-updated';

export function getQuoteCart(): QuoteCartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveQuoteCart(items: QuoteCartItem[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(CART_UPDATED_EVENT, { detail: items }));
}

export function addToQuoteCart(item: QuoteCartItem): QuoteCartItem[] {
  const cart = getQuoteCart();
  const existingIndex = cart.findIndex(
    (entry) =>
      entry.slug === item.slug &&
      (entry.personalization || '') === (item.personalization || '')
  );

  if (existingIndex >= 0) {
    cart[existingIndex].quantity += item.quantity;
  } else {
    cart.push(item);
  }

  saveQuoteCart(cart);
  return cart;
}

export function updateQuoteItemQty(index: number, quantity: number): QuoteCartItem[] {
  const cart = getQuoteCart();
  if (cart[index]) {
    cart[index].quantity = Math.max(1, quantity);
    saveQuoteCart(cart);
  }
  return cart;
}

export function removeQuoteItem(index: number): QuoteCartItem[] {
  const cart = getQuoteCart().filter((_, idx) => idx !== index);
  saveQuoteCart(cart);
  return cart;
}

export function clearQuoteCart(): void {
  saveQuoteCart([]);
}

export interface CustomerQuoteData {
  name: string;
  company: string;
  email: string;
  phone: string;
  notes?: string;
}

export function buildWhatsAppQuoteUrl(
  whatsappNumber: string,
  items: QuoteCartItem[],
  customer: CustomerQuoteData
): string {
  const lines = [
    '*NUEVA SOLICITUD DE COTIZACIÓN - JULIOBORDADOS*',
    '',
    `*Contacto:* ${customer.name}`,
    `*Empresa:* ${customer.company}`,
    `*Correo:* ${customer.email}`,
    `*Teléfono:* ${customer.phone}`,
    '',
    '*Productos / Servicios solicitados:*',
    ...items.map(
      (item, i) =>
        `${i + 1}. *${item.title}* (SKU: ${item.sku}) — Cantidad: *${item.quantity} uds.*${
          item.personalization ? ` | Acabado: ${item.personalization}` : ''
        }`
    ),
  ];

  if (customer.notes?.trim()) {
    lines.push('', `*Notas adicionales:* ${customer.notes.trim()}`);
  }

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${whatsappNumber}?text=${text}`;
}
