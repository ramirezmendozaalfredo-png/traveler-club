export async function onRequestPost({ request, env }) {
  const origin=request.headers.get("Origin"),host=new URL(request.url).origin;
  if(origin&&origin!==host)return json({error:"Origen no permitido."},403);
  if(!env.DB)return json({error:"D1 no está enlazada."},503);
  let body;try{body=await request.json();}catch{return json({error:"JSON inválido."},400);}
  const affiliateId=String(body.affiliate_id||"").trim().toUpperCase(),event=String(body.event||"").trim();
  if(!/^[A-Z0-9-]{2,24}$/.test(affiliateId))return json({error:"Código de afiliado inválido."},400);
  if(!["quote_click","recommend_share"].includes(event))return json({error:"Evento inválido."},400);
  const clean=(v,n)=>String(v||"").replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,n);
  try{
    await env.DB.prepare("INSERT INTO affiliate_events (id, created_at, affiliate_id, event, page_url, tour_name) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(crypto.randomUUID(),new Date().toISOString(),affiliateId,event,clean(body.page_url,500),clean(body.tour_name,140)).run();
    return json({ok:true});
  }catch(error){console.error("Affiliate event could not be saved:",error);return json({error:"No se pudo registrar el evento de afiliado."},500);}
}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});}