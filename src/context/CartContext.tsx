'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CART_KEY, mergeStock } from '@/lib/cart';
import type { CartItem, Item } from '@/lib/types';
type CartContextValue = { cart: CartItem[]; ready: boolean; count: number; subtotal: number; add: (item: Item, qty: number) => boolean; setQty: (id: string, qty: number) => void; remove: (id: string) => void; refreshStock: (items: Item[]) => void; clear: () => void };
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]); const [ready, setReady] = useState(false);
  useEffect(() => { try { const raw = localStorage.getItem(CART_KEY); if (raw) setCart(JSON.parse(raw)); } catch { localStorage.removeItem(CART_KEY); } setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart, ready]);
  const add = useCallback((item: Item, qty: number) => { const existing = cart.find((entry) => entry.dataId === item.dataId); const nextQty = (existing?.qty || 0) + qty; if (qty < 1 || nextQty > item.stock) return false; setCart(existing ? cart.map((entry) => entry.dataId === item.dataId ? { ...item, qty: nextQty } : entry) : [...cart, { ...item, qty }]); return true; }, [cart]);
  const setQty = useCallback((id: string, qty: number) => setCart((old) => qty < 1 ? old.filter((entry) => entry.dataId !== id) : old.map((entry) => entry.dataId === id ? { ...entry, qty: Math.min(entry.stock, qty) } : entry)), []);
  const remove = useCallback((id: string) => setCart((old) => old.filter((entry) => entry.dataId !== id)), []);
  const refreshStock = useCallback((items: Item[]) => setCart((old) => mergeStock(old, items)), []);
  const clear = useCallback(() => setCart([]), []);
  const value = useMemo(() => ({ cart, ready, count: cart.reduce((n, item) => n + item.qty, 0), subtotal: cart.reduce((n, item) => n + item.price * item.qty, 0), add, setQty, remove, refreshStock, clear }), [cart, ready, add, setQty, remove, refreshStock, clear]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const value = useContext(CartContext); if (!value) throw new Error('useCart must be used inside CartProvider'); return value; }
