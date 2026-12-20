# Durood Shareef Hub — درود شریف ہب

Next.js Urdu Durood platform. Real total **7,560,225** (2026-12-20 group export), target **3 billion** by Milad-un-Nabi, daily minimum **313**, default city **Quetta**.

## قدم بہ قدم / Step by step
1. **Supabase:** supabase.com پر مفت پروجیکٹ بنائیں → SQL Editor کھولیں → `supabase/migrations/001_core.sql` کا پورا متن چسپاں کر کے **Run** دبائیں۔
   Create a free Supabase project → SQL Editor → paste `supabase/migrations/001_core.sql` → Run.
2. **Vercel env vars:** `.env.example` میں لکھے نام Vercel → Project → Settings → Environment Variables میں ڈالیں۔ قیمتیں خود وہیں لکھیں، **چیٹ میں کبھی نہیں**۔
   Add every name from `.env.example` in Vercel settings; paste values there yourself, never in chat.
3. **Framework:** Vercel → Settings → Framework Preset → **Next.js** → Redeploy.
4. **جانچ / Check:** `/api/health` کھولیں — database "connected" آئے تو سپا بیس جڑ گیا؛ ورنہ صاف "Not connected yet" لکھا آئے گا۔ کوئی جعلی سبز نشان نہیں۔
5. **WhatsApp:** Meta developer app → WhatsApp product → مفت TEST نمبر → اپنا نمبر recipient شامل کریں → Webhook URL: `https://durood-hub-hw6s.vercel.app/api/whatsapp/webhook` اور وہی verify token جو Vercel میں `WHATSAPP_VERIFY_TOKEN` رکھا۔ پھر ٹیسٹ نمبر پر `313 درود شریف` بھیجیں۔
   Note: official WhatsApp API cannot read normal groups; people message the Business/test number directly.

## فائلیں / Files
- `supabase/migrations/001_core.sql` — tables, RLS, indexes, seed campaign (baseline 7,560,225, target 3,000,000,000)
- `.env.example` — all variable names (no secret values)
- `app/api/health/route.ts` — honest connection test
- `app/api/whatsapp/webhook/route.ts` — parser (Urdu/English/Roman, Urdu digits), duplicate protection, Supabase insert, Urdu reply
