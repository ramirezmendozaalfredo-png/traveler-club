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
  const akumalPage=location.pathname.indexOf("/tours/cenote-turtles-beach-club")===0;
  const UI={
    es:{title:"Compartir esta experiencia",intro:"Selecciona tu nombre para identificar quién comparte esta experiencia y conservar tu atribución.",affiliate:"Afiliado",select:"Selecciona tu nombre",cancel:"Cancelar",share:"Compartir por WhatsApp",choose:"Selecciona tu nombre para continuar.",notLoaded:"El listado de afiliados todavía no está cargado.",identified:"Tu identificación viajará en el enlace y en la solicitud de cotización.",contact:"Contacta a Traveler Club para activar tu código.",recommended:"Recomendado por",affiliateTag:"Afiliado:",shareIntro:"Te comparto",shareTail:"de Traveler Club Solutions. Puedes ver los detalles aquí:",quote:"Hola, quiero reservar Cenote, Tortugas y Beach Club en Akumal. Fecha: ____. Adultos: ____. Niños de 6 a 11: ____. Hotel: ____."},
    en:{title:"Recommend this experience",intro:"Select your name to identify the recommendation and keep your referral attribution.",affiliate:"Affiliate",select:"Select your name",cancel:"Cancel",share:"Share on WhatsApp",choose:"Select your name to continue.",notLoaded:"The affiliate list has not loaded yet.",identified:"Your referral ID will be included in the link and quote request.",contact:"Contact Traveler Club to activate your code.",recommended:"Recommended by",affiliateTag:"Affiliate:",shareIntro:"I'm sharing",shareTail:"from Traveler Club Solutions. View the details here:",quote:"Hello, I'd like to book Cenote, Turtles & Beach Club in Akumal. Date: ____. Adults: ____. Children aged 6–11: ____. Hotel: ____."},
    fr:{title:"Recommander cette expérience",intro:"Sélectionnez votre nom pour identifier la recommandation et conserver votre attribution.",affiliate:"Partenaire",select:"Sélectionnez votre nom",cancel:"Annuler",share:"Partager sur WhatsApp",choose:"Sélectionnez votre nom pour continuer.",notLoaded:"La liste des partenaires n'est pas encore chargée.",identified:"Votre identifiant sera inclus dans le lien et la demande de devis.",contact:"Contactez Traveler Club pour activer votre code.",recommended:"Recommandé par",affiliateTag:"Partenaire :",shareIntro:"Je vous recommande",shareTail:"de Traveler Club Solutions. Consultez les détails ici :",quote:"Bonjour, je souhaite réserver l'expérience Cénote, tortues et Beach Club à Akumal. Date : ____. Adultes : ____. Enfants de 6 à 11 ans : ____. Hôtel : ____."},
    pt:{title:"Recomendar esta experiência",intro:"Selecione seu nome para identificar a recomendação e manter sua atribuição.",affiliate:"Afiliado",select:"Selecione seu nome",cancel:"Cancelar",share:"Compartilhar pelo WhatsApp",choose:"Selecione seu nome para continuar.",notLoaded:"A lista de afiliados ainda não foi carregada.",identified:"Seu código será incluído no link e no pedido de orçamento.",contact:"Entre em contato com a Traveler Club para ativar seu código.",recommended:"Recomendado por",affiliateTag:"Afiliado:",shareIntro:"Estou compartilhando",shareTail:"da Traveler Club Solutions. Veja os detalhes aqui:",quote:"Olá, quero reservar Cenote, tartarugas e Beach Club em Akumal. Data: ____. Adultos: ____. Crianças de 6 a 11 anos: ____. Hotel: ____."},
    ru:{title:"Рекомендовать эту экскурсию",intro:"Выберите своё имя, чтобы указать рекомендацию и сохранить привязку к партнёру.",affiliate:"Партнёр",select:"Выберите своё имя",cancel:"Отмена",share:"Поделиться в WhatsApp",choose:"Выберите своё имя, чтобы продолжить.",notLoaded:"Список партнёров ещё не загружен.",identified:"Ваш код будет добавлен в ссылку и запрос цены.",contact:"Свяжитесь с Traveler Club, чтобы активировать код.",recommended:"Рекомендовано партнёром",affiliateTag:"Партнёр:",shareIntro:"Делюсь с вами",shareTail:"от Traveler Club Solutions. Подробности здесь:",quote:"Здравствуйте, хочу забронировать сенот, черепах и пляжный клуб в Акумале. Дата: ____. Взрослые: ____. Дети 6–11 лет: ____. Отель: ____."},
    pl:{title:"Poleć tę wycieczkę",intro:"Wybierz swoje imię i nazwisko, aby oznaczyć polecenie i zachować przypisanie.",affiliate:"Partner",select:"Wybierz swoje imię i nazwisko",cancel:"Anuluj",share:"Udostępnij przez WhatsApp",choose:"Wybierz swoje imię i nazwisko, aby kontynuować.",notLoaded:"Lista partnerów nie została jeszcze załadowana.",identified:"Twój kod zostanie dodany do linku i zapytania o wycenę.",contact:"Skontaktuj się z Traveler Club, aby aktywować kod.",recommended:"Poleca",affiliateTag:"Partner:",shareIntro:"Polecam",shareTail:"od Traveler Club Solutions. Szczegóły znajdziesz tutaj:",quote:"Dzień dobry, chcę zarezerwować cenote, żółwie i Beach Club w Akumal. Data: ____. Dorośli: ____. Dzieci w wieku 6–11 lat: ____. Hotel: ____."},
    ko:{title:"이 체험 추천하기",intro:"추천인을 확인하고 추천 기록을 유지하려면 이름을 선택하세요.",affiliate:"제휴 파트너",select:"이름을 선택하세요",cancel:"취소",share:"WhatsApp으로 공유",choose:"계속하려면 이름을 선택하세요.",notLoaded:"제휴 파트너 목록을 아직 불러오지 못했습니다.",identified:"추천 코드가 링크와 견적 요청에 포함됩니다.",contact:"코드를 활성화하려면 Traveler Club에 문의하세요.",recommended:"추천인",affiliateTag:"제휴 파트너:",shareIntro:"이 체험을 공유합니다:",shareTail:"Traveler Club Solutions의 상품입니다. 자세한 내용은 여기에서 확인하세요:",quote:"안녕하세요. 아쿠말 세노테, 바다거북 및 비치 클럽 투어를 예약하고 싶습니다. 날짜: ____. 성인: ____. 6~11세 어린이: ____. 호텔: ____."},
    de:{title:"Dieses Erlebnis empfehlen",intro:"Wählen Sie Ihren Namen, damit die Empfehlung zugeordnet und Ihre Vermittlung gespeichert wird.",affiliate:"Partner",select:"Wählen Sie Ihren Namen",cancel:"Abbrechen",share:"Über WhatsApp teilen",choose:"Wählen Sie Ihren Namen, um fortzufahren.",notLoaded:"Die Partnerliste wurde noch nicht geladen.",identified:"Ihre Kennung wird dem Link und der Angebotsanfrage hinzugefügt.",contact:"Kontaktieren Sie Traveler Club, um Ihren Code zu aktivieren.",recommended:"Empfohlen von",affiliateTag:"Partner:",shareIntro:"Ich empfehle",shareTail:"von Traveler Club Solutions. Hier finden Sie die Details:",quote:"Hallo, ich möchte Cenote, Schildkröten und Beach Club in Akumal buchen. Datum: ____. Erwachsene: ____. Kinder von 6 bis 11 Jahren: ____. Hotel: ____."}
  };
  const tr=key=>(UI[document.documentElement.lang]||UI.es)[key]||UI.es[key]||key;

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
        let msg=akumalPage?tr("quote"):(u.searchParams.get("text")||"Hola Traveler Club, quiero información.");
        if(active&&!msg.includes("("+active.id+")."))msg+="\n"+tr("affiliateTag")+" "+active.name+" ("+active.id+").";
        u.searchParams.set("text",msg);link.href=u.toString();
      }catch(_){}
    });
  }
  function note(){
    document.querySelectorAll("[data-tc-affiliate-note]").forEach(el=>{
      if(active){el.textContent=tr("recommended")+" "+active.name+" · "+active.id;el.hidden=false;}
      else el.hidden=true;
    });
  }
  function share(){
    if(!active){showDialog();return;}
    const url=currentUrl();url.searchParams.set("v",active.id);
    const message=tr("shareIntro")+" "+(tourName()||"this experience")+" "+tr("shareTail")+" "+url.toString();
    track("recommend_share");
    window.open("https://wa.me/?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
  }
  function makeDialog(){
    if(dialog)return;
    dialog=document.createElement("dialog");dialog.className="tc-affiliate-dialog";
    dialog.innerHTML='<form method="dialog" class="tc-affiliate-card"><h2>'+tr("title")+'</h2><p>'+tr("intro")+'</p><label for="tcAffiliateSelect">'+tr("affiliate")+'</label><select id="tcAffiliateSelect"><option value="">'+tr("select")+'</option></select><p class="tc-affiliate-status" id="tcAffiliateStatus" aria-live="polite"></p><div class="tc-affiliate-actions"><button type="button" class="tc-affiliate-cancel">'+tr("cancel")+'</button><button type="button" class="tc-affiliate-confirm">'+tr("share")+'</button></div></form>';
    document.body.appendChild(dialog);
    select=dialog.querySelector("#tcAffiliateSelect");status=dialog.querySelector("#tcAffiliateStatus");
    dialog.querySelector(".tc-affiliate-cancel").addEventListener("click",()=>dialog.close());
    dialog.querySelector(".tc-affiliate-confirm").addEventListener("click",()=>{
      const chosen=find(validId(select.value));
      if(!chosen){status.textContent=affiliates.length?tr("choose"):tr("notLoaded");return;}
      if(!active){active=chosen;setCookie(chosen.id);}
      updateQuoteLinks();note();dialog.close();share();
    });
  }
  function showDialog(){
    makeDialog();select.innerHTML='<option value="">'+tr("select")+'</option>';
    affiliates.forEach(a=>{const o=document.createElement("option");o.value=a.id;o.textContent=a.name+" · "+a.id;select.appendChild(o);});
    status.textContent=affiliates.length?tr("identified"):tr("notLoaded")+" "+tr("contact");
    select.disabled=affiliates.length===0;dialog.querySelector(".tc-affiliate-confirm").disabled=affiliates.length===0;
    if(active)select.value=active.id;
    if(dialog.showModal)dialog.showModal();else window.alert(status.textContent);
  }
  function bindButtons(){
    // Delegación: el catálogo crea botones de compartir después de cargar D1.
    // Un listener en document también atiende botones insertados dinámicamente.
    if(document.documentElement.dataset.tcAffiliateDelegated==="1")return;
    document.documentElement.dataset.tcAffiliateDelegated="1";
    document.addEventListener("click",event=>{
      const button=event.target&&event.target.closest?event.target.closest("[data-tc-recommend]"):null;
      if(!button)return;
      event.preventDefault();
      active?share():showDialog();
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
    const languageSelect=document.getElementById("tcLanguageSelect");
    if(languageSelect)languageSelect.addEventListener("change",()=>{updateQuoteLinks();note();});
    document.addEventListener("click",event=>{
      const link=event.target.closest('a[href*="wa.me/'+agencyWa+'"]');
      if(link&&active)track("quote_click");
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();