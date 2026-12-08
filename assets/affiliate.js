(() => {
  "use strict";
  const COOKIE = "tc_affiliate";
  const DAYS = 30;
  const clean = (v, n = 100) => String(v || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0,n);
  const getCookie = name => {
    const prefix = name + "=";
    const part = document.cookie.split("; ").find(x => x.startsWith(prefix));
    return part ? decodeURIComponent(part.slice(prefix.length)) : "";
  };
  const setCookie = id => { document.cookie = COOKIE+"="+encodeURIComponent(id)+"; Max-Age="+(DAYS*86400)+"; Path=/; SameSite=Lax; Secure"; };
  const agencyWa="529987216507";
  let affiliates=[], active=null, dialog, select, status;

  const validId = v => {
    const id=clean(v,24).toUpperCase();
    return /^[A-Z0-9-]{2,24}$/.test(id)?id:"";
  };
  const find = id => affiliates.find(a=>a.id===id)||null;
  function currentUrl(){
    const canonical=document.querySelector('link[rel="canonical"]');
    const u=new URL(canonical&&canonical.href?canonical.href:location.href,location.origin);
    u.search="";u.hash="";return u;
  }
  function tourName(){
    const h=document.querySelector("main h1, .hero h1");
    return clean(h?h.textContent:document.title,140);
  }
  function track(event){
    if(!active)return;
    fetch("/api/affiliate-events",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({affiliate_id:active.id,event,page_url:location.href.slice(0,500),tour_name:tourName()}),keepalive:true
    }).catch(()=>{});
  }
  function updateQuoteLinks(){
    document.querySelectorAll('a[href*="wa.me/'+agencyWa+'"]').forEach(link=>{
      try{
        const u=new URL(link.href,location.origin);
        const msg=u.searchParams.get("text")||"Hola Traveler Club, quiero información.";
        if(active&&!/Afiliado:\s*/i.test(msg)){
          u.searchParams.set("text",msg+"\nAfiliado: "+active.name+" ("+active.id+").");
          link.href=u.toString();
        }
      }catch(_){}
    });
  }
  function note(){
    document.querySelectorAll("[data-tc-affiliate-note]").forEach(el=>{
      if(active){el.textContent="Recomendado por "+active.name+" · "+active.id;el.hidden=false;}
      else el.hidden=true;
    });
  }
  function share(){
    if(!active){showDialog();return;}
    const url=currentUrl();url.searchParams.set("v",active.id);
    const message="Te comparto "+(tourName()||"esta experiencia")+" de Traveler Club Solutions. Puedes ver los detalles aquí: "+url.toString();
    track("recommend_share");
    window.open("https://wa.me/?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
  }
  function makeDialog(){
    if(dialog)return;
    dialog=document.createElement("dialog");dialog.className="tc-affiliate-dialog";
    dialog.innerHTML='<form method="dialog" class="tc-affiliate-card"><h2>Recomendar esta experiencia</h2><p>Selecciona tu nombre para identificar la recomendación y conservar tu atribución.</p><label for="tcAffiliateSelect">Afiliado</label><select id="tcAffiliateSelect"><option value="">Selecciona tu nombre</option></select><p class="tc-affiliate-status" id="tcAffiliateStatus" aria-live="polite"></p><div class="tc-affiliate-actions"><button type="button" class="tc-affiliate-cancel">Cancelar</button><button type="button" class="tc-affiliate-confirm">Compartir por WhatsApp</button></div></form>';
    document.body.appendChild(dialog);
    select=dialog.querySelector("#tcAffiliateSelect");status=dialog.querySelector("#tcAffiliateStatus");
    dialog.querySelector(".tc-affiliate-cancel").addEventListener("click",()=>dialog.close());
    dialog.querySelector(".tc-affiliate-confirm").addEventListener("click",()=>{
      const chosen=find(validId(select.value));
      if(!chosen){status.textContent=affiliates.length?"Selecciona tu nombre para continuar.":"El listado de afiliados todavía no está cargado.";return;}
      if(!active){active=chosen;setCookie(chosen.id);}
      updateQuoteLinks();note();dialog.close();share();
    });
  }
  function showDialog(){
    makeDialog();select.innerHTML='<option value="">Selecciona tu nombre</option>';
    affiliates.forEach(a=>{const o=document.createElement("option");o.value=a.id;o.textContent=a.name+" · "+a.id;select.appendChild(o);});
    status.textContent=affiliates.length?"Tu identificación viajará en el enlace y en la solicitud de cotización.":"El listado de afiliados todavía no está cargado. Contacta a Traveler Club para activar tu código.";
    select.disabled=affiliates.length===0;dialog.querySelector(".tc-affiliate-confirm").disabled=affiliates.length===0;
    if(active)select.value=active.id;
    if(dialog.showModal)dialog.showModal();else window.alert(status.textContent);
  }
  function bindButtons(){
    document.querySelectorAll("[data-tc-recommend]").forEach(button=>{
      if(button.dataset.tcBound==="1")return;
      button.dataset.tcBound="1";
      button.addEventListener("click",()=>active?share():showDialog());
    });
  }
  function styles(){
    if(document.getElementById("tc-affiliate-styles"))return;
    const s=document.createElement("style");s.id="tc-affiliate-styles";
    s.textContent='.tc-affiliate-dialog{border:0;border-radius:16px;padding:0;width:min(92vw,460px);box-shadow:0 18px 60px #102d4b40}.tc-affiliate-dialog::backdrop{background:#102d4b99}.tc-affiliate-card{padding:25px;font-family:Segoe UI,Arial,sans-serif;color:#203344}.tc-affiliate-card h2{margin:0 0 8px;color:#173b5e;font-size:24px}.tc-affiliate-card p{font-size:14px;line-height:1.5;color:#647789}.tc-affiliate-card label{display:block;font-size:13px;font-weight:800;margin:14px 0 6px}.tc-affiliate-card select{width:100%;padding:13px;border:1px solid #cbd7e0;border-radius:8px;background:#fff;font-size:15px}.tc-affiliate-status{min-height:20px}.tc-affiliate-actions{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}.tc-affiliate-actions button{border:0;border-radius:8px;padding:12px 15px;font-weight:800;cursor:pointer}.tc-affiliate-cancel{background:#edf2f5;color:#173b5e}.tc-affiliate-confirm{background:#19b963;color:#fff}.tc-affiliate-confirm:disabled{opacity:.45;cursor:not-allowed}';
    document.head.appendChild(s);
  }
  async function init(){
    let data={affiliates:[]};
    try{const response=await fetch("/data/affiliates.json",{cache:"no-store"});if(response.ok)data=await response.json();}catch(_){}
    affiliates=(Array.isArray(data.affiliates)?data.affiliates:[]).map(x=>({id:validId(x.id),name:clean(x.name,80),active:x.active!==false})).filter(x=>x.id&&x.name&&x.active);
    const params=new URLSearchParams(location.search),incoming=validId(params.get("v"));
    if(incoming&&!getCookie(COOKIE)&&find(incoming))setCookie(incoming);
    active=find(validId(getCookie(COOKIE)));
    if(params.has("v")){params.delete("v");const query=params.toString();history.replaceState({},"",location.pathname+(query?"?"+query:"")+location.hash);}
    styles();updateQuoteLinks();note();bindButtons();
    document.addEventListener("click",event=>{
      const link=event.target.closest('a[href*="wa.me/'+agencyWa+'"]');
      if(link&&active)track("quote_click");
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();