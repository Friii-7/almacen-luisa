export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

const CART_KEY = 'training-cart';

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent('cart-updated', { detail: items }));
}

export function addToCart(item: Omit<CartItem, 'qty'>, qty = 1): CartItem[] {
  const cart = getCart();
  const existing = cart.find((i) => i.id === item.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...item, qty });
  }
  saveCart(cart);
  return cart;
}

export function removeFromCart(id: string): CartItem[] {
  const cart = getCart().filter((i) => i.id !== id);
  saveCart(cart);
  return cart;
}

export function getCartCount(): number {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

export function formatCartWhatsApp(items: CartItem[]): string {
  const lines = items.map(
    (i) => `• ${i.name} x${i.qty} — ${new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(i.price * i.qty)}`
  );
  return `Hola, quiero hacer un pedido:\n\n${lines.join('\n')}`;
}
