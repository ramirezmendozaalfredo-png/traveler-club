(() => {
  const root = document.getElementById("deals");
  if (!root) return;
  const pageSize = 10;
  let currentPage = 1;
  const money = (n,c="MXN") => new Intl.NumberFormat("es-MX", {style:"currency",currency:c,minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n || 0));
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const slug = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const modality = p => p.packageType==="Crucero" ? "cruise" : (p.flight ? "flight" : "hotel");
  const destination = p => /riviera|playa del carmen/i.test(p.destination || "") ? "riviera" : "cancun";
  const render = p => {
    const id=esc(p.id), name=esc(p.name), dest=destination(p), price=Number(p.priceAmount || 0);
    const url="/paquetes/"+encodeURIComponent(p.slug)+"/";
    const image=esc(p.image || "/hero.jpg");
    const fallback=String(p.id)==="29" ? "https://images.trvl-media.com/lodging/1000000/200000/197400/197382/ee15afce.jpg?impolicy=resizecrop&ra=fit&rw=800" : ["20","25","30","41"].includes(String(p.id)) ? "https://cdn.prod.website-files.com/67eecfbf00f0cadd257cba78/67eecfbf00f0cadd257cc2a6_Hero-Wide-CUN-Silver-Krystal-Cancun.jpg" : "";
    const dates=esc(p.dates || "Fechas por confirmar");
    const nights=esc(p.nights || "");
    const stars=esc(p.stars || "Hotel");
    const currency = String(p.sheetCurrency || p.currency || "MXN").toUpperCase();
    const people=String(p.people || "").trim();
    const dateLabel=dates==="Fechas por confirmar" ? dates : "Viaje "+dates;
    const meta=[nights,people,dateLabel,"Precio total · "+currency].filter(Boolean).join(" · ");
    return '<article class="deal" data-dest="'+dest+'" data-kind="'+modality(p)+'" data-name="'+slug(p.name)+'" data-price="'+price+'">'+
      '<div class="deal-photo"><a class="deal-photo-link" href="'+url+'" aria-label="Ver paquete '+id+'"><span>VER PAQUETE <b>↗</b></span></a><img src="'+image+'" alt="'+name+'" loading="lazy" referrerpolicy="no-referrer" data-fallback="'+esc(fallback)+'"><span class="deal-number">PAQUETE #'+id+'</span></div>'+
      '<div class="deal-content"><div class="body"><div class="kicker">Paquete #'+id+' · '+esc(p.destination || "Destino por confirmar")+' · '+stars+'</div><h3>'+name+'</h3>'+
      '<p class="meta">'+meta+'</p><div class="antes">Precio total: <b>'+money(price,currency)+'</b></div>'+
      '<p class="nota">Precio de la pestaña PAQUETES. Confirma disponibilidad e inclusiones.</p></div>'+
      '<a class="deal-cta" href="'+url+'">Ver paquete y cotizar <span>↗</span></a></div></article>';
  };
  const pagination=document.createElement("nav");
  pagination.className="pagination";
  pagination.setAttribute("aria-label","Paginación de paquetes");
  pagination.hidden=true;
  root.insertAdjacentElement("afterend",pagination);

  fetch("/data/packages.json?v=20261223-9",{cache:"no-store"})
    .then(r=>{if(!r.ok)throw new Error("No se pudo leer el catálogo");return r.json();})
    .then(data=>{
      const packages=(data.packages || []).filter(p=>p.active===true && p.sheetIndicator==="Activa" && Number(p.priceAmount)>0);
      packages.sort((a,b)=>Number(a.id)-Number(b.id));
      if(packages.length!==37)throw new Error("El catálogo debe contener exactamente 37 paquetes activos.");
      root.innerHTML=packages.map(render).join("");
      root.querySelectorAll(".deal-photo img[data-fallback]").forEach(img=>img.addEventListener("error",()=>{const next=img.dataset.fallback;if(next && img.src!==next){img.dataset.fallback="";img.src=next;}else{img.style.visibility="hidden";}}, {once:true}));
      const count=document.getElementById("count");
      const apply=()=>{
        const d=document.getElementById("destination")?.value || "all";
        const k=document.getElementById("modality")?.value || "all";
        const s=document.getElementById("sort")?.value || "default";
        const q=(document.getElementById("search")?.value || "").trim().toLowerCase();
        const cards=[...root.querySelectorAll(".deal")];
        let visible=cards.filter(c=>(d==="all"||c.dataset.dest===d)&&(k==="all"||c.dataset.kind===k)&&(!q||c.dataset.name.includes(q)));
        visible.sort((a,b)=>s==="price-asc"?Number(a.dataset.price)-Number(b.dataset.price):s==="price-desc"?Number(b.dataset.price)-Number(a.dataset.price):Number(a.dataset.price)-Number(b.dataset.price));
        visible.forEach(c=>root.appendChild(c));
        const total=visible.length;
        const pageCount=Math.ceil(total/pageSize);
        currentPage=Math.min(Math.max(currentPage,1),Math.max(pageCount,1));
        const start=(currentPage-1)*pageSize;
        const end=Math.min(start+pageSize,total);
        const pageCards=new Set(visible.slice(start,end));
        cards.forEach(c=>c.hidden=!pageCards.has(c));
        if(count)count.textContent=total ? "Mostrando "+(start+1)+"–"+end+" de "+total+" paquetes" : "0 paquetes encontrados";
        let empty=document.getElementById("empty-state");
        if(!total){
          if(!empty){empty=document.createElement("div");empty.id="empty-state";empty.className="empty";empty.textContent="No encontramos paquetes con esos filtros. Prueba otra búsqueda.";root.appendChild(empty);}
        } else if(empty) empty.remove();

        pagination.hidden=pageCount<=1;
        if(pageCount>1){
          let buttons='<div class="pagination-status">Página '+currentPage+' de '+pageCount+' · Mostrando '+(start+1)+'–'+end+' de '+total+' paquetes</div>';
          buttons+='<button type="button" data-page="'+(currentPage-1)+'" '+(currentPage===1?'disabled':'')+'>← Anterior</button>';
          for(let n=1;n<=pageCount;n++) buttons+='<button type="button" data-page="'+n+'" class="'+(n===currentPage?'current':'')+'" '+(n===currentPage?'aria-current="page"':'')+'>'+n+'</button>';
          buttons+='<button type="button" data-page="'+(currentPage+1)+'" '+(currentPage===pageCount?'disabled':'')+'>Siguiente →</button>';
          pagination.innerHTML=buttons;
        } else {
          pagination.innerHTML=total?'<div class="pagination-status">Mostrando '+total+' de '+total+' paquetes</div>':'';
        }
      };
      pagination.addEventListener("click",e=>{
        const button=e.target.closest("button[data-page]");
        if(!button||button.disabled)return;
        currentPage=Number(button.dataset.page);
        apply();
        document.getElementById("ofertas")?.scrollIntoView({behavior:"smooth",block:"start"});
      });
      ["destination","modality","sort"].forEach(id=>document.getElementById(id)?.addEventListener("change",()=>{currentPage=1;apply();}));
      document.getElementById("search")?.addEventListener("input",()=>{currentPage=1;apply();});
      apply();
    })
    .catch(err=>{root.innerHTML='<div class="empty">No pudimos cargar los paquetes en este momento. Intenta nuevamente o contáctanos por WhatsApp.</div>';pagination.hidden=true;console.error(err);});
})();