import type { ItemsResponse, OrderResponse } from './types';
async function read<T>(response: Response): Promise<T> {
  const text = await response.text();
  let data: unknown;
  try { data = JSON.parse(text); } catch { throw new Error(text.slice(0, 300).includes('<html') ? 'The Apps Script returned an HTML error page. Check its deployment access and server logs.' : `The server returned an invalid response (${response.status}).`); }
  if (!response.ok) throw new Error((data as { error?: string }).error || `Request failed (${response.status}).`);
  return data as T;
}
export async function getItems() { return read<ItemsResponse>(await fetch('/api/items', { cache: 'no-store' })); }
export async function createOrder(items: { itemsId: string; qty: number }[]) {
  return read<OrderResponse>(await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, status: true, paymentStatus: false }) }));
}
