(() => {
  const root = document.getElementById("deals");
  if (!root) return;
  const money = (n,c="MXN") => new Intl.NumberFormat("es-MX", {style:"currency",currency:c,minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n || 0));
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const slug = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const modality = p => p.packageType==="Crucero" ? "cruise" : (p.flight ? "flight" : "hotel");
  const destination = p => /riviera|playa del carmen/i.test(p.destination || "") ? "riviera" : "cancun";
  const render = p => {
    const id=esc(p.id), name=esc(p.name), dest=destination(p), price=Number(p.priceAmount || 0);
    const url="/paquetes/"+encodeURIComponent(p.slug)+"/";
    const image=esc(p.image || "/hero.jpg");
    const dates=esc(p.dates || "Fechas por confirmar");
    const nights=esc(p.nights || "");
    const stars=esc(p.stars || "Hotel");
    const currency = String(p.sheetCurrency || p.currency || "MXN").toUpperCase();
    const meta=[nights,"Viaje "+dates,"Precio total · "+currency].filter(Boolean).join(" · ");
    return '<article class="deal" data-dest="'+dest+'" data-kind="'+modality(p)+'" data-name="'+slug(p.name)+'" data-price="'+price+'">'+
      '<div class="deal-photo"><a class="deal-photo-link" href="'+url+'" aria-label="Ver paquete '+id+'"><span>VER PAQUETE <b>↗</b></span></a><img src="'+image+'" alt="'+name+'" loading="lazy"><span class="deal-number">PAQUETE #'+id+'</span></div>'+
      '<div class="deal-content"><div class="body"><div class="kicker">Paquete #'+id+' · '+esc(p.destination || "Destino por confirmar")+' · '+stars+'</div><h3>'+name+'</h3>'+
      '<p class="meta">'+meta+'</p><div class="antes">Precio total: <b>'+money(price,currency)+'</b></div>'+
      '<p class="nota">Precio de la pestaña PAQUETES. Confirma disponibilidad e inclusiones.</p></div>'+
      '<a class="deal-cta" href="'+url+'">Ver paquete y cotizar <span>↗</span></a></div></article>';
  };
  fetch("/data/packages.json?v=20261222-3",{cache:"no-store"})
    .then(r=>{if(!r.ok)throw new Error("No se pudo leer el catálogo");return r.json();})
    .then(data=>{
      const packages=(data.packages || []).filter(p=>p.active===true && p.sheetIndicator==="Activa" && Number(p.priceAmount)>0);
      packages.sort((a,b)=>Number(a.id)-Number(b.id));
      if(packages.length!==35)throw new Error("El catálogo debe contener exactamente 35 paquetes activos.");
      root.innerHTML=packages.map(render).join("");
      const count=document.getElementById("count");
      if(count)count.textContent=packages.length+" de "+packages.length+" paquetes";
      const apply=()=>{
        const d=document.getElementById("destination")?.value || "all";
        const k=document.getElementById("modality")?.value || "all";
        const s=document.getElementById("sort")?.value || "default";
        const q=(document.getElementById("search")?.value || "").trim().toLowerCase();
        const cards=[...root.querySelectorAll(".deal")];
        let visible=cards.filter(c=>(d==="all"||c.dataset.dest===d)&&(k==="all"||c.dataset.kind===k)&&(!q||c.dataset.name.includes(q)));
        visible.sort((a,b)=>s==="price-asc"?Number(a.dataset.price)-Number(b.dataset.price):s==="price-desc"?Number(b.dataset.price)-Number(a.dataset.price):Number(a.dataset.price)-Number(b.dataset.price));
        cards.forEach(c=>c.hidden=!visible.includes(c));
        if(count)count.textContent=visible.length+" de "+packages.length+" paquetes";
        let empty=document.getElementById("empty-state");
        if(!visible.length){if(!empty){empty=document.createElement("div");empty.id="empty-state";empty.className="empty";empty.textContent="No encontramos paquetes con esos filtros. Prueba otra búsqueda.";root.appendChild(empty);}}
        else if(empty)empty.remove();
      };
      ["destination","modality","sort"].forEach(id=>document.getElementById(id)?.addEventListener("change",apply));
      document.getElementById("search")?.addEventListener("input",apply);
      apply();
    })
    .catch(err=>{root.innerHTML='<div class="empty">No pudimos cargar los paquetes en este momento. Intenta nuevamente o contáctanos por WhatsApp.</div>';console.error(err);});
})();