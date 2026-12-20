export const dynamic = 'force-dynamic';
// Honest health check: tests Supabase REST only if env vars exist. Never fakes green.
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const services: Record<string, string> = {
    database: 'not_connected',
    auth: url && anon ? 'configured_not_tested' : 'not_connected',
    whatsapp: process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_ID ? 'configured_not_tested' : 'not_connected',
    email: process.env.RESEND_API_KEY ? 'configured_not_tested' : 'not_connected',
    ai: process.env.GEMINI_API_KEY ? 'configured_not_tested' : 'not_connected',
  };
  let databaseDetail = 'Not connected yet: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel';
  if (url && anon) {
    try {
      const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/campaigns?select=slug,target_count,baseline_count&limit=1`, {
        headers: { apikey: anon, Authorization: `Bearer ${anon}` },
        cache: 'no-store',
      });
      if (r.ok) { services.database = 'connected'; databaseDetail = 'Supabase REST responded OK'; }
      else { services.database = 'error'; databaseDetail = `Supabase REST HTTP ${r.status} (check keys / run supabase/migrations/001_core.sql)`; }
    } catch (e: any) { services.database = 'error'; databaseDetail = `Supabase fetch failed: ${e?.message || 'unknown'}`; }
  }
  return Response.json({ ok: services.database === 'connected', services, database: databaseDetail, time: new Date().toISOString() });
}
