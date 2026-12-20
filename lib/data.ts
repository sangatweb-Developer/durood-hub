export const totals={grand:7560225,today:6652,month:2024517,target:3000000000};
export const leaders=[['...4152',990000],['...1584',983100],['...8950',971000],['ذوالفقار طارقی',551957]];
export const cities:Record<string,[number,number]>={کوئٹہ:[30.18,66.99],گوادر:[25.12,62.32],تربت:[26,63.05],خضدار:[27.8,66.61],سبی:[29.54,67.88],ژوب:[31.34,69.45],لورالائی:[30.37,68.6],چمن:[30.92,66.45],نوشکی:[29.55,66.02],پنجگور:[26.97,64.1],حب:[25.03,66.88],مستونگ:[29.8,66.85],قلات:[29.02,66.59]};
export const connected={database:!!process.env.NEXT_PUBLIC_SUPABASE_URL,auth:!!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,whatsapp:!!process.env.WHATSAPP_TOKEN,ai:!!(process.env.GEMINI_API_KEY||process.env.GROQ_API_KEY),email:!!process.env.RESEND_API_KEY};
