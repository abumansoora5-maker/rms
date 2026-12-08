import type { CartItem, Item } from './types';
export const CART_KEY = 'roast_crumb_cart_v1';
export function mergeStock(cart: CartItem[], items: Item[]) {
  const byId = new Map(items.map((item) => [item.dataId, item]));
  return cart.flatMap((entry) => { const latest = byId.get(entry.dataId); if (!latest || latest.stock < 1) return []; return [{ ...latest, qty: Math.min(entry.qty, latest.stock) }]; });
}
