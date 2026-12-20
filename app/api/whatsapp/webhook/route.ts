export const dynamic = 'force-dynamic';
// WhatsApp Cloud API webhook. Official API only: it cannot read normal WhatsApp groups.
// Duplicate protection: durood_entries.whatsapp_message_id is UNIQUE in 001_core.sql,
// and whatsapp_logs.message_id is UNIQUE; a repeated message id insert fails safely.

function normalizeDigits(s: string): string {
  const urdu = '۰۱۲۳۴۵۶۷۸۹', arabic = '٠١٢٣٤٥٦٧٨٩';
  return s.replace(/[۰-۹]/g, d => String(urdu.indexOf(d))).replace(/[٠-٩]/g, d => String(arabic.indexOf(d)));
}
function parseCount(text: string): number | null {
  const t = normalizeDigits(text || '').replace(/,/g, '');
  const m = t.match(/\d{1,8}/);
  if (m) { const n = parseInt(m[0], 10); if (n > 0 && n <= 10000000) return n; }
  const words: Record<string, number> = { 'سو':100,'ہزار':1000,'لاکھ':100000,'sau':100,'hazar':1000,'lakh':100000,'hundred':100,'thousand':1000 };
  for (const [w, v] of Object.entries(words)) if (t.toLowerCase().includes(w)) return v;
  return null;
}
const hasDurood = (t: string) => /درود|durood|darood|salawat|صلو/.test((t || '').toLowerCase());

export async function GET(req: Request) {
  const u = new URL(req.url);
  const mode = u.searchParams.get('hub.mode');
  const token = u.searchParams.get('hub.verify_token');
  const challenge = u.searchParams.get('hub.challenge');
  if (mode === 'subscribe' && token && process.env.WHATSAPP_VERIFY_TOKEN && token === process.env.WHATSAPP_VERIFY_TOKEN)
    return new Response(challenge || '', { status: 200 });
  return new Response('Not connected yet: set WHATSAPP_VERIFY_TOKEN in Vercel', { status: 403 });
}

export async function POST(req: Request) {
  const supaUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!process.env.WHATSAPP_TOKEN || !supaUrl || !service)
    return Response.json({ ok: false, status: 'Not connected yet', reply: 'ابھی جڑا ہوا نہیں ہے' }, { status: 503 });
  let body: any = {};
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: 'bad json' }, { status: 400 }); }
  const msg = body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  const text: string = msg?.text?.body || body?.text || '';
  const messageId: string | undefined = msg?.id || body?.message_id;
  const from: string = msg?.from || '';
  const last4 = from ? from.slice(-4) : null;
  const lower = text.trim().toLowerCase();
  if (['total','today','rank','help','stop','start','language'].includes(lower))
    return Response.json({ ok: true, command: lower, reply: 'جزاک اللہ! اپنا عدد بھیجیں، مثلاً: 313 درود شریف' });
  const count = parseCount(text);
  if (!count || (!hasDurood(text) && !/\d/.test(normalizeDigits(text))))
    return Response.json({ ok: false, status: 'not_parsed', reply: 'براہ کرم عدد لکھیں، مثلاً: 313 درود شریف' });
  const headers = { apikey: service, Authorization: `Bearer ${service}`, 'Content-Type': 'application/json', Prefer: 'return=representation' };
  const ins = await fetch(`${supaUrl.replace(/\/$/, '')}/rest/v1/durood_entries`, {
    method: 'POST', headers,
    body: JSON.stringify({ count, source: 'whatsapp', phone_last4: last4, whatsapp_message_id: messageId || null }),
  });
  if (ins.status === 409) return Response.json({ ok: true, duplicate: true, reply: 'یہ پیغام پہلے درج ہو چکا ہے۔ جزاک اللہ!' });
  if (!ins.ok) return Response.json({ ok: false, status: 'database_error', http: ins.status }, { status: 502 });
  await fetch(`${supaUrl.replace(/\/$/, '')}/rest/v1/whatsapp_logs`, {
    method: 'POST', headers: { ...headers, Prefer: 'resolution=ignore-duplicates' },
    body: JSON.stringify({ message_id: messageId || null, from_last4: last4, raw_text: text, parsed_count: count, status: 'saved' }),
  }).catch(() => null);
  return Response.json({ ok: true, saved: count, reply: `جزاک اللہ! آپ کے ${count} درود شریف درج ہو گئے۔ اللہ قبول فرمائے۔ اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ` });
}
