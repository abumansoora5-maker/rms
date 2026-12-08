import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
async function payload(response: Response) { const text = await response.text(); try { return JSON.parse(text); } catch { throw new Error(`Apps Script returned HTML or invalid JSON (${response.status}).`); } }
export async function GET() {
  const url = process.env.GOOGLE_SCRIPT_URL; if (!url) return NextResponse.json({ success: false, error: 'GOOGLE_SCRIPT_URL is not configured.' }, { status: 500 });
  try { const response = await fetch(`${url}${url.includes('?') ? '&' : '?'}action=items`, { cache: 'no-store', redirect: 'follow' }); const data = await payload(response); if (!response.ok || data.success === false) return NextResponse.json({ success: false, error: data.error || data.message || 'Could not load items.' }, { status: 502 }); return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } }); }
  catch (error) { return NextResponse.json({ success: false, error: error instanceof Error ? error.message : 'Could not reach Apps Script.' }, { status: 502 }); }
}
