export async function GET(req:Request){
 const u=new URL(req.url);const mode=u.searchParams.get('hub.mode');
 const token=u.searchParams.get('hub.verify_token');const challenge=u.searchParams.get('hub.challenge');
 if(mode==='subscribe'&&token&&process.env.WHATSAPP_VERIFY_TOKEN&&token===process.env.WHATSAPP_VERIFY_TOKEN)
  return new Response(challenge||'',{status:200});
 return new Response('Not connected yet: set WHATSAPP_VERIFY_TOKEN in Vercel',{status:403});
}
export async function POST(){
 if(!process.env.WHATSAPP_TOKEN||!process.env.NEXT_PUBLIC_SUPABASE_URL)
  return Response.json({ok:false,status:'Not connected yet'},{status:503});
 return Response.json({ok:true});
}
