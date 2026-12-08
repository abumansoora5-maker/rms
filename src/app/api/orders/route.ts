import { NextRequest, NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
async function parse(response: Response) { const text = await response.text(); try { return JSON.parse(text); } catch { throw new Error(`Apps Script returned HTML or invalid JSON (${response.status}).`); } }
export async function GET() {
  const url = process.env.GOOGLE_SCRIPT_URL; if (!url) return NextResponse.json({ success: false, error: 'GOOGLE_SCRIPT_URL is not configured.' }, { status: 500 });
  try { const response = await fetch(`${url}${url.includes('?') ? '&' : '?'}action=orders`, { cache: 'no-store', redirect: 'follow' }); const data = await parse(response); if (!response.ok || data.success === false) return NextResponse.json({ success: false, error: data.error || data.message || 'Could not load orders.' }, { status: 502 }); return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } }); }
  catch (error) { return NextResponse.json({ success: false, error: error instanceof Error ? error.message : 'Could not reach Apps Script.' }, { status: 502 }); }
}
export async function POST(request: NextRequest) {
  const url = process.env.GOOGLE_SCRIPT_URL; if (!url) return NextResponse.json({ success: false, error: 'GOOGLE_SCRIPT_URL is not configured.' }, { status: 500 });
  let body: unknown; try { body = await request.json(); } catch { return NextResponse.json({ success: false, error: 'Request body must be valid JSON.' }, { status: 400 }); }
  const input = body as { items?: { itemsId?: string; qty?: number }[] };
  if (!Array.isArray(input.items) || input.items.length === 0 || input.items.some((item) => !item.itemsId || !Number.isInteger(item.qty) || (item.qty || 0) < 1)) return NextResponse.json({ success: false, error: 'Add at least one item with a valid quantity.' }, { status: 400 });
  try {
    // GAS ContentService redirects its response after doPost has run. Fetch follows that response redirect;
    // the POST body is sent once to the deployed endpoint and is never replayed to the redirect target.
    const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8', Accept: 'application/json' }, body: JSON.stringify({ items: input.items, status: true, paymentStatus: false }), redirect: 'follow', cache: 'no-store' });
    const data = await parse(response); const orderId = data.orderId || data.dataOrderId || data.order?.orderId || data['dataOrder id'];
    if (!response.ok || data.success === false || !orderId) return NextResponse.json({ success: false, error: data.error || data.message || 'Apps Script did not confirm the order or return its generated Order ID.' }, { status: 502 });
    return NextResponse.json({ ...data, success: true, orderId }, { status: 201 });
  } catch (error) { return NextResponse.json({ success: false, error: error instanceof Error ? error.message : 'Could not submit order to Apps Script.' }, { status: 502 }); }
}
