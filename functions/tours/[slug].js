const BASE = "https://traveler-club.com";
const WA = "https://wa.me/529987216507?text=";
const clean = v => String(v ?? "").trim();
function pick(row, ...keys) {
  for (const k of keys) { const v = clean(row?.[k]); if (v) return v; }
  return "";
}
function slug(v) {
  return clean(v).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}
function imageUrl(v) {
  const u = clean(v);
  if (!u || u.includes("drive.google.com/drive/folders")) return "";
  const m = u.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
  const id = m?.[1] || (u.includes("drive.google.com") ? u.match(/[?&]id=([^&#]+)/)?.[1] : "");
  if (id) return "https://drive.google.com/thumbnail?id=" + encodeURIComponent(id) + "&sz=w1200";
  return /^https?:\/\//i.test(u) ? u : "";
}
function items(value) {
  return clean(value).split(/\r?\n|[•;|]+/).map(x => x.replace(/^\s*[-–—]\s*/, "").trim()).filter(Boolean);
}
function tcNorm(s){return clean(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();}
function tcLocalized(row,bases,lang){
 if(lang==="es")return "";
 const code=lang.toUpperCase(),names={en:["English","Inglés","Ingles"],fr:["French","Francés","Francais"],pt:["Portuguese","Portugués","Portugues"],de:["German","Alemán","Aleman"],ru:["Russian","Ruso"],pl:["Polish","Polaco"],ko:["Korean","Coreano"]};
 const candidates=[];
 for(const b of bases){
  candidates.push(b+" "+code,b+" ("+code+")",code+" "+b,b+" "+lang,b+" ("+lang+")",b+" - "+code,code+" - "+b,b+"_"+code);
  for(const n of (names[lang]||[]))candidates.push(b+" "+n,b+" ("+n+")",n+" "+b,b+" - "+n);
 }
 const en={"Descripción corta para vendedores":["Short description","Short description for sellers"],"Descripción corta":["Short description"],"Descripción":["Description"],"Descripción completa":["Full description","Long description"],"Descripción larga":["Long description","Full description"],"Incluye":["Includes","What's included"],"Qué incluye":["Includes","What's included"],"No incluye":["Excludes","Not included"],"Política de cancelación":["Cancellation policy"],"Itinerario":["Itinerary","Stops","Activities"],"Requisitos":["Requirements","Restrictions","Recommendations"],"Nombre comercial del tour":["Tour name","Commercial tour name"],"Duración":["Duration"],"Edad mínima":["Minimum age","Age requirement"],"Destino / zona":["Destination","Location"],"Titular de beneficio":["Benefit headline","Main benefit"]};
 for(const b of bases)for(const e of (en[b]||[]))candidates.push(e+" "+code,e+" ("+code+")",code+" "+e);
 const headers=new Map(Object.keys(row||{}).map(k=>[tcNorm(k),k]));
 for(const c of candidates){const k=headers.get(tcNorm(c));if(k&&clean(row[k]))return clean(row[k]);}
 return "";
}
function tcPack(row,bases,value,list){const out={es:list?items(value):clean(value)};for(const l of ["en","fr","pt","de","ru","pl","ko"]){const v=tcLocalized(row,bases,l);if(v)out[l]=list?items(v):v;}return out;}
function isPublishable(row) {
  const status = clean(pick(row, "Estatus", "estatus")).toLowerCase();
  if (status) return status === "publicar";
  const active = clean(pick(row, "Activo (Sí/No)", "Activo", "activo"));
  return !active || /^(s[ií]|si|yes|true|1)$/i.test(active);
}
function pageSlug(row, fallbackId) {
  const name = pick(row, "Nombre comercial del tour", "Nombre", "Tour") || fallbackId;
  const id = pick(row, "ID interno", "ID") || fallbackId;
  return slug(name) + "-" + slug(id);
}
function listHtml(values) {
  return values.length ? '<ul class="checklist">' + values.map(x => '<li>' + esc(x) + '</li>').join("") + '</ul>' :
    '<p class="muted">Consulta los detalles y condiciones al solicitar tu cotización.</p>';
}
const TOUR_OVERRIDES = [
  {
    match: name => name.includes("clearboat bajo el mar de cozumel"),
    fields: {
      "Foto principal": "https://images.trvl-media.com/localexpert/3867771/02d8658b-f36b-4835-8238-f6f0ddd11ff8.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Foto secundaria": "https://images.trvl-media.com/localexpert/3867771/1b38f82f-5f6e-4f46-9dcd-78d72387289e.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Video (enlace)": "https://www.youtube.com/watch?v=YgZAT3QGGhE",
      "Titular de beneficio": "Descubre el mundo submarino de Cozumel a bordo de una embarcación transparente",
      "Descripción corta para vendedores": "Navega en una embarcación transparente por la costa de Cozumel y contempla barcos hundidos, corales y peces tropicales. El recorrido incluye una parada para snorkel en los arrecifes artificiales Lego.",
      "Descripción completa": "Una experiencia para descubrir Cozumel desde una embarcación totalmente transparente. Durante el recorrido podrás observar barcos hundidos, corales y peces tropicales; al final, la ruta se dirige a los arrecifes artificiales Lego, donde se realiza una parada para practicar snorkel. La operación, horarios y condiciones se confirman con el proveedor.",
      "Título SEO": "Clearboat Bajo el Mar de Cozumel | Lancha transparente y snorkel",
      "Descripción SEO": "Descubre el fondo marino de Cozumel en el Clearboat Bajo el Mar: navegación en embarcación transparente y parada de snorkel en los arrecifes Lego. Cotiza con Traveler Club.",
      "CTA principal": "Cotizar Clearboat en Cozumel"
    }
  },
  {
    match: name => name.includes("clearboat colores de cancun") || name.includes("clearboat colores de cancún"),
    fields: {
      "Foto principal": "https://images.trvl-media.com/localexpert/52437054/1cb030fc-8adf-4f6d-9ed6-6b9c893d1031.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Foto secundaria": "https://images.trvl-media.com/localexpert/52437054/0f59d51e-40ed-4e37-b95e-16d6c81378a7.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Video (enlace)": "https://www.youtube.com/watch?v=IPqnLsNVwI0",
      "Titular de beneficio": "Explora la Laguna Nichupté y el Caribe desde un barco 100% transparente",
      "Descripción corta para vendedores": "Navega desde la Laguna Nichupté hacia el mar Caribe en una embarcación transparente. Durante el recorrido podrás observar manglares y vida marina, como peces, tortugas y otras especies.",
      "Descripción completa": "Vive Cancún desde una embarcación 100% transparente. El recorrido comienza en la Laguna Nichupté, una reserva natural rodeada de manglares, y continúa hacia el mar Caribe y un arrecife. La experiencia permite apreciar el paisaje y observar la vida marina bajo la embarcación. El avistamiento de fauna no está garantizado y la operación depende de las condiciones del mar.",
      "Título SEO": "Clearboat Colores de Cancún | Paseo en barco transparente",
      "Descripción SEO": "Recorre la Laguna Nichupté y el mar Caribe en el Clearboat Colores de Cancún. Observa manglares y vida marina desde una embarcación transparente. Solicita tu cotización.",
      "CTA principal": "Cotizar Clearboat en Cancún"
    }
  },
  {
    match: name => name.includes("clearboat tour la isla") || name.includes("clearboat la isla"),
    fields: {
      "Foto principal": "https://images.trvl-media.com/localexpert/52303660/4c915792-6f62-4f22-a3e2-361d453fd936.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Foto secundaria": "https://images.trvl-media.com/localexpert/52303660/ec33407c-dc8c-44c1-9340-fc0a23789b56.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Video (enlace)": "https://www.youtube.com/watch?v=XEEZYXYj6W0",
      "Titular de beneficio": "Descubre los arrecifes y la vida marina de Isla Mujeres desde una lancha transparente",
      "Descripción corta para vendedores": "Recorre las aguas de Isla Mujeres a bordo de una embarcación transparente y observa la vida marina y los arrecifes La Cadenita y El Farito. La ficha del operador también describe una parada fotográfica en Playa Norte; confirma el itinerario vigente al reservar.",
      "Descripción completa": "Conoce Isla Mujeres desde una embarcación transparente que permite observar el mundo submarino sin necesidad de sumergirte. La experiencia descrita por el operador incluye navegación para observar peces y corales en los arrecifes La Cadenita y El Farito. Algunos itinerarios del operador incluyen una parada en Playa Norte; confirma con Traveler Club el recorrido, duración y servicios vigentes antes de reservar.",
      "Título SEO": "Clearboat Tour La Isla en Isla Mujeres | Lancha transparente",
      "Descripción SEO": "Explora las aguas de Isla Mujeres en el Clearboat Tour La Isla. Observa peces y corales desde una lancha transparente y solicita información con Traveler Club.",
      "CTA principal": "Cotizar Clearboat en Isla Mujeres"
    }
  }
];
function applyTourOverrides(row) {
  const name = tcNorm(row["Nombre comercial del tour"] || row.Nombre || row.Tour || "");
  const override = TOUR_OVERRIDES.find(item => item.match(name));
  if (!override) return row;
  const next = { ...row };
  for (const [key, value] of Object.entries(override.fields)) {
    if (value || !String(next[key] || "").trim()) next[key] = value;
  }
  // Marca las imágenes aprobadas como fuente exclusiva: la galería no debe
  // volver a incorporar flyers antiguos de otras columnas de la hoja.
  next._tcApprovedPhotoOverride = true;
  return next;
}



function tcTourDefaults(row) {
  const name = String(row["Nombre comercial del tour"] || row.Nombre || row.Tour || "").trim();
  const category = String(row.categoria || row.Categoría || row.Categoria || "").trim();
  const destination = String(row["Destino / zona"] || row.Destino || row.Zona || "").trim();
  const n = (name + " " + category).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let type = "experiencia";
  if (/clearboat|barco transparente|lancha transparente/.test(n)) type = "clearboat";
  else if (/delfin|dolphin|manati|lobo marino|sea lion/.test(n)) type = "vida marina";
  else if (/chichen|ek balam|coba|tulum|ruinas|zona arqueologica|maya/.test(n)) type = "arqueologia maya";
  else if (/cenote|snorkel|buceo|submarin|arrecife|yal ku/.test(n)) type = "naturaleza y agua";
  else if (/catamaran|velero|yate|sailing|sunset|columbus|pleasure/.test(n)) type = "navegacion";
  else if (/coco bongo|fiesta|nightclub|show|espectaculo/.test(n)) type = "entretenimiento";
  else if (/atv|cuatrimoto|jungle tour|zipline|tirolesa|aventura/.test(n)) type = "aventura";
  else if (/holbox|contoy|sian ka.?an|isla mujeres|cozumel/.test(n)) type = "isla y naturaleza";
  const place = destination || "Cancún y Riviera Maya";
  const headline = {
    clearboat: "Descubre el Caribe desde una embarcación transparente",
    "vida marina": "Vive un encuentro con la vida marina del Caribe",
    "arqueologia maya": "Explora la historia y el legado de la cultura maya",
    "naturaleza y agua": "Conecta con los paisajes naturales del Caribe mexicano",
    navegacion: "Disfruta el Caribe desde el mar",
    entretenimiento: "Añade una noche de entretenimiento a tu viaje",
    aventura: "Prepárate para una experiencia llena de aventura",
    "isla y naturaleza": "Descubre paisajes y rincones del Caribe mexicano",
    experiencia: "Descubre una experiencia en el Caribe mexicano"
  }[type];
  const short = name + " es una experiencia de " + type + (destination ? " en " + destination : " en " + place) + ". Consulta con Traveler Club los detalles, horarios, disponibilidad y condiciones vigentes del proveedor antes de reservar.";
  const full = "Conoce " + name + " en " + place + ". " + headline + ". La experiencia, sus actividades, duración, servicios incluidos, restricciones y operación pueden variar según el proveedor y la fecha. Solicita a Traveler Club la información vigente y confirma todos los detalles antes de realizar tu reserva.";
  const seoTitle = name + " | " + type + " en " + place + " | Traveler Club";
  const seoDescription = "Conoce " + name + (destination ? " en " + destination : " en Cancún y Riviera Maya") + ". Solicita información, disponibilidad y cotización personalizada con Traveler Club.";
  // Fotografías editoriales de respaldo por destino/actividad. Se usan solo cuando la hoja no aporta una foto.
  const visual = (() => {
    const photos = {
      chichen: "https://upload.wikimedia.org/wikipedia/commons/d/d4/El_Castillo%2C_Chichen_Itza.jpg",
      tulum: "https://upload.wikimedia.org/wikipedia/commons/0/05/Tulum-ruins.jpg",
      cenote: "https://upload.wikimedia.org/wikipedia/commons/7/78/Cenote_Zacil-Ha.jpg",
      garrafon: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Panorama_del_parque_Garraf%C3%B3n_visto_desde_afuera._Isla_Mujeres%2C_Quintana_Roo._M%C3%A9xico._01.JPG",
      isla: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Isla_Mujeres_Beach.jpg",
      cancun: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Cancun_beach.jpg",
      dolphin: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Cozumel_Delphin.JPG",
      whale: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Whale_shark_at_Isla_Mujeres.jpg",
      boat: "https://upload.wikimedia.org/wikipedia/commons/a/ae/My_Boat_for_the_trip_to_Isla_Contoy_-_Bombola_at_Isla_Mujeres_QR_2020.jpg",
      sian: "https://upload.wikimedia.org/wikipedia/commons/b/be/M%C3%A9xico_-_Sian_Ka%27an%2C_Mangles_2.JPG",
      coco: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Coco_Bongo_Canc%C3%BAn_%285544194170%29.jpg"
    };
    let pair = [photos.cancun, photos.isla];
    if (/chichen|chichen itza|chichenitza|ek balam|coba|maya|zona arqueologica|ruinas/.test(n)) pair = [photos.chichen, photos.tulum];
    else if (/tulum/.test(n)) pair = [photos.tulum, photos.chichen];
    else if (/cenote|cenotes|caverna|rio subterraneo|rio secreto/.test(n)) pair = [photos.cenote, photos.tulum];
    else if (/garrafon/.test(n)) pair = [photos.garrafon, photos.isla];
    else if (/coco bongo|nightclub|discoteca|show nocturno/.test(n)) pair = [photos.coco, photos.cancun];
    else if (/tiburon ballena|ballena/.test(n)) pair = [photos.whale, photos.isla];
    else if (/delfin|dolphin|manati|lobo marino/.test(n)) pair = [photos.dolphin, photos.isla];
    else if (/sian ka.?an/.test(n)) pair = [photos.sian, photos.boat];
    else if (/atv|cuatrimoto|zipline|tirolesa|aventura/.test(n)) pair = [photos.garrafon, photos.cenote];
    else if (/holbox|contoy|cozumel|el cielo|catamaran|yate|velero|lancha|barco|navegacion|isla mujeres|snorkel|buceo|arrecife/.test(n)) pair = [photos.boat, photos.isla];
    else if (/cultural|historia|arqueologia/.test(n)) pair = [photos.chichen, photos.tulum];
    const searchTerm = [name, destination || "Cancún y Riviera Maya", "experiencia tour"].filter(Boolean).join(" ");
    let video = "https://www.youtube.com/results?search_query=" + encodeURIComponent(searchTerm);
    if (/chichen|chichen itza|chichenitza/.test(n)) video = "https://www.youtube.com/watch?v=I7DQpY_X0LE";
    else if (/tulum/.test(n)) video = "https://www.youtube.com/watch?v=3i29qrnYTPI";
    else if (/cenote|cenotes/.test(n)) video = "https://www.youtube.com/watch?v=Y3DX49-EcAQ";
    return { primary: pair[0], secondary: pair[1], video };
  })();
  const defaults = {
    "Foto principal": visual.primary,
    "Foto secundaria": visual.secondary,
    "Foto terciaria": visual.primary,
    "Foto de respaldo": visual.primary,
    "Video (enlace)": visual.video,
    "Titular de beneficio": headline,
    "Descripción corta para vendedores": short,
    "Descripción corta": short,
    "Descripción completa": full,
    "Título SEO": seoTitle,
    "Descripción SEO": seoDescription,
    "CTA principal": "Cotizar " + name + " por WhatsApp"
  };
  const out = { ...row };
  for (const [key, value] of Object.entries(defaults)) {
    if (!String(out[key] || "").trim()) out[key] = value;
  }
  return out;
}

function render(row, id) {
  const name = pick(row, "Nombre comercial del tour", "Nombre", "Tour") || "Experiencia en el Caribe Mexicano";
  const category = pick(row, "Categoría", "Categoria", "categoría") || "Experiencias";
  const destination = pick(row, "Destino / zona", "Destino", "Ubicación");
  const short = pick(row, "Descripción corta para vendedores", "Descripción corta", "Descripción") ||
    "Descubre esta experiencia del Caribe Mexicano con atención personalizada de Traveler Club.";
  const full = pick(row, "Descripción completa", "Descripción larga", "Itinerario", "Detalle del tour");
  const duration = pick(row, "Duración", "Duracion", "Duración del tour");
  const adult = pick(row, "Precio público adulto", "Precio adulto", "Precio");
  const child = pick(row, "Precio público niño", "Precio niño", "Precio menor");
  const currency = pick(row, "Moneda", "Divisa") || "USD";
  const unit = pick(row, "Unidad de cobro", "Unidad") || "por persona";
  // Recupera fotografías desde cualquier columna cuyo encabezado identifique una imagen.
  // Así el generador no depende de que la hoja use un único nombre exacto para la columna.
  const photoHeader = /(foto|fotograf|imagen|image|photo|galer[ií]a)/i;
  const photoCandidates = [];
  const addPhoto = value => {
    for (const candidate of items(value)) {
      const url = imageUrl(candidate);
      if (url && !photoCandidates.includes(url)) photoCandidates.push(url);
    }
  };
  // Primero respeta los campos estándar y después detecta encabezados alternativos.
  addPhoto(pick(row, "Foto principal", "Imagen", "URL imagen", "Fotografía"));
  addPhoto(pick(row, "Foto secundaria", "Imagen 2", "Foto 2"));
  addPhoto(pick(row, "Foto terciaria", "Imagen 3", "Foto 3"));
  addPhoto(pick(row, "Fotos (enlace)", "Galería de fotos", "Galeria de fotos"));
  for (const [header, value] of Object.entries(row || {})) {
    if (photoHeader.test(header)) addPhoto(value);
  }
  // Si hay un override fotográfico aprobado, usa exclusivamente esas fotos.
  // Para cualquier otro tour, descarta miniaturas de Drive usadas como flyers;
  // nunca las reutilices como hero, galería ni og:image.
  const isDriveFlyer = url => /drive\.google\.com\/(?:thumbnail|uc|open|file\/d)/i.test(clean(url));
  const approvedPhotos = row._tcApprovedPhotoOverride
    ? [row["Foto principal"], row["Foto secundaria"], row["Foto terciaria"], row["Fotos (enlace)"]]
        .flatMap(value => items(value).map(imageUrl).filter(Boolean))
    : [];
  const photos = (row._tcApprovedPhotoOverride
    ? approvedPhotos
    : photoCandidates.filter(url => !isDriveFlyer(url))).slice(0, 7);
  // Mantiene una imagen segura al final de la cadena de respaldo, incluso si una URL de la hoja está rota.
  const fallbackPhoto = imageUrl(row["Foto de respaldo"]);
  if (fallbackPhoto && !photos.includes(fallbackPhoto)) photos.push(fallbackPhoto);

  let includes = items(pick(row, "Incluye", "Qué incluye", "Que incluye", "Servicios incluidos"));
  const excludes = items(pick(row, "No incluye", "No incluido", "No incluído"));
  const itinerary = items(pick(row, "Itinerario", "Paradas", "Actividades"));
  const requirements = items(pick(row, "Requisitos", "Restricciones", "Recomendaciones"));
  const video = pick(row, "Video (enlace)", "Video", "URL video");
  const provider = pick(row, "Proveedor");
  const isPilot = clean(id).toUpperCase() === "CA-016" || slug(name).includes("cenote-turtles-beach-club");
  const seoTitle = pick(row, "Título SEO", "Titulo SEO") || (name + " | Traveler Club Solutions");
  const seoDescription = pick(row, "Descripción SEO", "Descripcion SEO", "Meta description") || short.slice(0,155);
  const ctaText = pick(row, "CTA principal", "CTA", "Llamado a la acción") || "Cotizar por WhatsApp";
  const heroTitle = isPilot ? "Descubre un cenote maya, observa tortugas en Akumal y relájate frente al Caribe." :
    (pick(row, "Titular de beneficio", "Titular comercial", "Titular para landing", "Beneficio principal") || name);
  const cancellationPolicy = pick(row, "Política de cancelación", "Politica de cancelacion", "Condiciones de cancelación", "Condiciones de cancelacion") ||
    "Las condiciones de cambios, cancelación y reembolso dependen del operador. Solicita la política específica por escrito antes de realizar el pago.";
  const priceBreakdown = isPilot
    ? "Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador."
    : pick(row, "Desglose de precio", "Notas de precio", "Cuota adicional", "Condiciones de precio");
  const age = isPilot ? "Edad mínima: 6 años · Altura mínima: 120 cm" : pick(row, "Edad mínima", "Edad", "Restricción de edad");
  const operation = isPilot ? "Salidas desde Cancún y Riviera Maya. El punto y horario de recogida se confirman según el hotel." :
    pick(row, "Zona de operación", "Punto de salida", "Salida", "Punto de encuentro");
  const durationLabel = isPilot ? "4½ horas de actividades + traslados" : duration;
  const fitYes = isPilot ? "Te gusta nadar, descubrir paisajes naturales, practicar snorkel y combinar aventura con descanso en la playa." : pick(row, "Ideal para", "Para quién es", "Perfil ideal");
  const fitNo = isPilot ? "No es la mejor opción para personas con movilidad reducida o que no se sientan cómodas en el agua. Consulta condiciones de salud y seguridad con el operador." : pick(row, "No recomendado para", "No es para", "Restricciones");
  const tcContent=isPilot?{}:{
    name:tcPack(row,["Nombre comercial del tour","Nombre","Tour"],name,false),
    hero:tcPack(row,["Titular de beneficio","Titular comercial","Titular para landing","Beneficio principal"],heroTitle,false),
    category:tcPack(row,["Categoría","Categoria"],category,false),
    destination:tcPack(row,["Destino / zona","Destino","Ubicación"],destination,false),
    short:tcPack(row,["Descripción corta para vendedores","Descripción corta","Descripción"],short,false),
    full:tcPack(row,["Descripción completa","Descripción larga","Itinerario","Detalle del tour"],full,false),
    duration:tcPack(row,["Duración","Duracion","Duración del tour"],durationLabel,false),
    unit:tcPack(row,["Unidad de cobro","Unidad"],unit,false),
    operationAge:tcPack(row,["Requisitos y operación","Punto de salida","Zona de operación"],[operation,age].filter(Boolean),true),
    age:tcPack(row,["Edad mínima","Edad","Restricción de edad"],age,false),
    operation:tcPack(row,["Zona de operación","Punto de salida","Salida","Punto de encuentro"],operation,false),
    fitYes:tcPack(row,["Ideal para","Para quién es","Perfil ideal"],fitYes,false),
    fitNo:tcPack(row,["No recomendado para","No es para","Restricciones"],fitNo,false),
    priceBreakdown:tcPack(row,["Desglose de precio","Notas de precio","Cuota adicional","Condiciones de precio"],priceBreakdown,false),
    includes:tcPack(row,["Incluye","Qué incluye","Que incluye","Servicios incluidos"],includes,true),
    excludes:tcPack(row,["No incluye","No incluido","No incluído"],excludes,true),
    cancellation:tcPack(row,["Política de cancelación","Politica de cancelacion","Condiciones de cancelación"],cancellationPolicy,false),
    itinerary:tcPack(row,["Itinerario","Paradas","Actividades"],itinerary,true),
    requirements:tcPack(row,["Requisitos","Restricciones","Recomendaciones"],requirements,true)
  };
  const tcAttr=k=>Object.keys(tcContent[k]||{}).some(l=>l!=="es")?' data-tc-i18n-field="'+k+'" data-no-translate':"";
  const tcScript='<script>window.__TC_TOUR_CONTENT__='+JSON.stringify(tcContent).replace(/</g,"\\u003c")+';window.addEventListener("tc:language-change",function(e){var l=e.detail&&e.detail.language||"es",d=window.__TC_TOUR_CONTENT__||{};document.querySelectorAll("[data-tc-i18n-field]").forEach(function(el){var p=d[el.getAttribute("data-tc-i18n-field")]||{},v=p[l]??p.es;if(v===undefined)return;if(Array.isArray(v)){if(el.getAttribute("data-tc-i18n-list")==="story"){el.replaceChildren();v.forEach(function(x,i){var card=document.createElement("article");card.className="story-card";var step=document.createElement("span");step.className="step";step.textContent=String(i+1).padStart(2,"0");var p=document.createElement("p");p.textContent=x;card.append(step,p);el.appendChild(card);});}else{var ul=document.createElement("ul");v.forEach(function(x){var li=document.createElement("li");li.textContent=x;ul.appendChild(li);});el.replaceChildren(ul);}}else el.textContent=String(v);});});</script>';
  // En el piloto, los importes se muestran en un único bloque de precio validado; evita duplicados o cifras antiguas provenientes de la columna Incluye del Sheet.
  if (isPilot) includes = includes.filter(item => !/(US\$|MXN|precio|cuota|\$\s*\d)/i.test(item));
  // Fotografías aprobadas del piloto: se usan cuando la ficha proviene de D1.
  if (isPilot) {
    photos.splice(0, photos.length,
      "https://cdn.sanity.io/images/atvntylo/production/512296e1d4d749868f98e2b42749042005eac7da-1080x1630.webp?auto=format&fit=clip&q=70&w=1500",
      "https://cdn.sanity.io/images/atvntylo/production/2869edb87dc86ec8873948f610cb11a25fc2e92e-1080x1630.webp?auto=format&fit=clip&q=70&w=900",
      "https://cdn.sanity.io/images/atvntylo/production/be52c17b3aa11a01637adc12bdfd8054d9bdab29-1080x1630.webp?auto=format&fit=clip&q=70&w=900"
    );
  }
  const heroPhoto = photos[0] || "";
  const adultPrice = isPilot ? "US$179 total" : (adult ? currency + " " + adult + " " + unit : "");
  const childPrice = isPilot ? "US$159 total" : (child ? "Niño: " + currency + " " + child + " " + unit : "");
  const canonical = BASE + "/tours/" + pageSlug(row, id) + "/";
  const waText = "Hola Traveler Club, quiero información y cotizar " + name +
    (destination ? " en " + destination : "") + ". Fecha: ____. Adultos: ____. Niños: ____. Hotel: ____.";
  const wa = WA + encodeURIComponent(waText);
  // El fondo visual no depende de que el servidor externo de fotografías responda.
  // Si una imagen del proveedor falla, la landing conserva su diseño y todo el contenido.
  const heroStyle = "position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(90deg,#102d4bed 0%,#102d4bbf 55%,#102d4b38 100%)";
  const facts = [durationLabel, destination, age].filter(Boolean);
  const factHtml = [durationLabel ? '<span' + tcAttr("duration") + '>' + esc(durationLabel) + '</span>' : '',
    destination ? '<span' + tcAttr("destination") + '>' + esc(destination) + '</span>' : '',
    age ? '<span' + tcAttr("age") + '>' + esc(age) + '</span>' : ''].join("");
  const gallery = photos.length ? '<div class="gallery">' + photos.map((p,i) =>
    '<img src="' + esc(p) + '" alt="' + esc(name) + ' · imagen ' + (i+1) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="display:block;width:100%;height:100%;object-fit:cover" onerror="this.remove()">').join("") + '</div>' : "";
  const itinerarySection = itinerary.length ? '<section class="section"><span class="kicker">Así se vive</span><h2>Momentos de tu experiencia</h2><div class="story-grid"' + tcAttr("itinerary") + ' data-tc-i18n-list="story">' + itinerary.map((step,i) => '<article class="story-card"><span class="step">' + String(i+1).padStart(2,"0") + '</span><p>' + esc(step) + '</p></article>').join("") + '</div></section>' : "";
  const detailSection = full ? '<section class="section"><span class="kicker">Conoce la experiencia</span><h2>Una experiencia para recordar</h2><p class="lead"' + tcAttr("full") + '>' + esc(full) + '</p></section>' : "";
  const fitSection = (fitYes || fitNo) ? '<section class="section"><span class="kicker">Antes de elegir</span><h2>¿Esta experiencia es para ti?</h2><div class="fit-grid">' + (fitYes ? '<article class="panel"><h3>Te va a encantar si…</h3><p' + tcAttr("fitYes") + '>' + esc(fitYes) + '</p></article>' : '') + (fitNo ? '<article class="panel"><h3>Ten en cuenta si…</h3><p' + tcAttr("fitNo") + '>' + esc(fitNo) + '</p></article>' : '') + '</div></section>' : "";
  const includeSection = '<section class="section included"><div class="panel"><span class="kicker">Tu experiencia</span><h2>¿Qué incluye?</h2><div' + tcAttr("includes") + '>' + listHtml(includes) + '</div></div>' +
    '<div class="panel"><span class="kicker">Antes de reservar</span><h2>Información importante</h2>' +
    (excludes.length ? '<h3>No incluye</h3><div' + tcAttr("excludes") + '>' + listHtml(excludes) + '</div>' : '<p class="muted">Los servicios no mencionados como incluidos deben confirmarse antes de reservar.</p>') +
    ((age || operation || requirements.length) ? '<h3>Requisitos y operación</h3><div' + tcAttr("operationAge") + '>' + listHtml([operation, age].filter(Boolean)) + '</div><div' + tcAttr("requirements") + '>' + listHtml(requirements) + '</div>' : '') +
    (priceBreakdown ? '<div class="notice"' + tcAttr("priceBreakdown") + '>' + esc(priceBreakdown) + '</div>' : '') +
    '<div class="notice"><strong>Política de cambios y cancelación:</strong> ' + '<span' + tcAttr("cancellation") + '>' + esc(cancellationPolicy) + '</span></div></div></section>';
  const priceDisplay = (adultPrice || childPrice) ? '<div class="price-strip">' +
    (adultPrice ? '<div class="price-main">' + esc(adultPrice) + '<small>' + (isPilot ? "precio total por adulto" : esc(unit)) + '</small></div>' : '') +
    (childPrice ? '<div class="price-child">' + esc(childPrice) + '</div>' : '') + '</div>' : '';
  const faq = [
    ["¿Cuánto dura la experiencia?", durationLabel ? esc(durationLabel) + (isPilot ? ". El tiempo de traslado depende de la ubicación del hotel." : "") : "La duración se confirma al solicitar disponibilidad."],
    ["¿Desde dónde sale?", operation ? esc(operation) : "Confirma tu hotel o punto de encuentro para revisar la zona de operación."],
    ["¿Qué incluye el precio?", includes.length ? "La experiencia contempla: " + esc(includes.join(", ")) + "." : "Solicita el detalle de servicios incluidos antes de confirmar tu reserva."],
    ["¿Hay requisitos de edad o condición física?", [age, ...requirements].filter(Boolean).length ? esc([age, ...requirements].filter(Boolean).join(". ")) : "Consulta los requisitos específicos de esta actividad antes de reservar."],
    ["¿Cómo confirmo disponibilidad?", "Envíanos por WhatsApp la fecha de viaje, el hotel y el número de adultos y menores. Te confirmaremos tarifa, disponibilidad y condiciones vigentes."],
    ["¿Cuál es la política de cambios o cancelación?", cancellationPolicy]
  ];
  if (isPilot) {
    faq[0][1] = "Las actividades duran aproximadamente 4½ horas, más los traslados desde y hacia tu hotel.";
    faq[2][1] = "Transporte redondo, guía bilingüe, equipo de snorkel, chaleco, snack, agua y almuerzo en beach club.";
    faq.push(["¿Se garantiza el avistamiento de tortugas?", "No. Son animales silvestres y los avistamientos no se pueden garantizar. La actividad debe realizarse respetando las indicaciones del guía y sin tocar, alimentar ni perseguir a las tortugas."]);
    faq.push(["¿Cuál es el precio total?", "Adulto: US$179 total (US$169 + cuota US$10). Niño de 6 a 11 años: US$159 total (US$149 + cuota US$10). La cuota de US$10 por persona se entrega directamente al operador."]);
  }
  const faqHtml = '<section class="section faq"><span class="kicker">Resolvemos tus dudas</span><h2>Preguntas frecuentes</h2>' +
    faq.map(([q,a]) => '<details><summary>' + esc(q) + '</summary><p>' + a + '</p></details>').join("") + '</section>';
  const videoLabel = video.includes("youtube.com/results?search_query=") ? "Ver videos relacionados en YouTube ↗" : "Ver video de la experiencia ↗";
  const videoHtml = /^https?:\/\//i.test(video) ? '<p><a class="btn secondary" href="' + esc(video) + '" target="_blank" rel="noopener">' + videoLabel + '</a></p>' : "";
  return '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(seoTitle) + '</title><meta name="description" content="' + esc(seoDescription.slice(0,155)) + '">' +
    '<meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="' + esc(canonical) + '">' +
    '<meta property="og:type" content="product"><meta property="og:locale" content="es_MX"><meta property="og:site_name" content="Traveler Club Solutions">' +
    '<meta property="og:title" content="' + esc(name) + '"><meta property="og:description" content="' + esc(short.slice(0,200)) + '">' +
    '<meta property="og:url" content="' + esc(canonical) + '">' + (heroPhoto ? '<meta property="og:image" content="' + esc(heroPhoto) + '">' : '') +
    '<link rel="icon" href="/traveler-club-solutions.png?v=3"><style>' +
    ':root{--navy:#173b5e;--green:#19b963;--ink:#203344;--muted:#647789;--bg:#f4f7f8;--line:#e3eaf0}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font-family:Segoe UI,Arial,sans-serif}a{color:inherit}button{font:inherit;cursor:pointer}.hero-actions,.cta-actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.recommend{background:#fff;color:var(--navy);border:1px solid #d6e1e8}.affiliate-note{font-size:12px!important;color:#e5f4eb!important;margin:9px 0 0!important}.sticky .recommend{width:50%;padding:14px 8px;font-size:13px}' +
    'header{background:#fff;padding:10px 5%;display:flex;align-items:center;justify-content:space-between;gap:18px;box-shadow:0 3px 16px #18344f12;position:sticky;top:0;z-index:1000}.logo img{height:52px;max-width:190px;object-fit:contain}.nav{display:flex;gap:20px;flex-wrap:wrap}.nav a{color:var(--navy);font-size:13px;font-weight:700;text-decoration:none}' +
    '.header-actions{display:flex;align-items:center;gap:8px;flex:0 0 auto}.header-actions a,.header-actions button{display:inline-flex;align-items:center;justify-content:center;min-height:38px;padding:9px 14px;border-radius:22px;font:800 12px/1.2 Segoe UI,Arial,sans-serif;text-decoration:none;white-space:nowrap;cursor:pointer}.header-quote{background:#20c765;color:#fff;border:1px solid #20c765}.header-recommend{background:#1e3a5f;color:#fff;border:1px solid #1e3a5f}@media(max-width:900px){header{flex-wrap:wrap}.header-actions{margin-left:auto}}@media(max-width:520px){.header-actions{width:100%;justify-content:center}.header-actions a,.header-actions button{flex:1;max-width:190px}}.hero{position:relative;isolation:isolate;overflow:hidden;background-position:center;background-size:cover;' + heroStyle + ';min-height:590px;display:flex;align-items:center;color:#fff;padding:65px 5%}.hero-bg{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;object-position:center;z-index:0;pointer-events:none;opacity:1;visibility:visible}.inner{position:relative;z-index:1;max-width:1180px;width:100%;margin:auto}.eyebrow,.kicker{font-size:11px;font-weight:900;letter-spacing:1.7px;color:#bdebd1;text-transform:uppercase}.hero h1{font-size:clamp(38px,6vw,66px);line-height:1.02;max-width:780px;margin:15px 0}.hero p{max-width:680px;font-size:18px;line-height:1.6;color:#f0f6fa}.facts{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}.facts span{background:#ffffff20;border:1px solid #ffffff65;border-radius:30px;padding:9px 13px;font-size:13px;font-weight:700}' +
    '.btn{display:inline-flex;align-items:center;justify-content:center;padding:15px 22px;border-radius:9px;text-decoration:none;font-size:14px;font-weight:800}.primary{background:var(--green);color:#fff}.secondary{background:#fff;border:1px solid var(--line);color:var(--navy)}.price-strip{display:flex;align-items:center;gap:15px;flex-wrap:wrap;margin:20px 0}.price-main{font-size:29px;font-weight:900}.price-main small{display:block;font-size:12px;color:#e6f0f5}.price-child{font-size:15px;font-weight:800}.price-note{font-size:12px;color:#e6f0f5;max-width:700px}.trust{display:flex;gap:12px;flex-wrap:wrap;margin-top:16px;font-size:12px;font-weight:700}' +
    'main{max-width:1120px;margin:0 auto;padding:34px 22px 75px}.back{display:inline-block;margin:0 0 22px;color:var(--navy);font-size:13px;font-weight:800;text-decoration:none}.section{margin:0 0 48px}.section h2{font-size:clamp(25px,3.5vw,36px);line-height:1.15;color:var(--navy);margin:8px 0 12px}.section h3{color:var(--navy);font-size:18px;margin:20px 0 10px}.section p,.muted{font-size:15px;line-height:1.75;color:#536779;white-space:pre-line}.lead{max-width:850px}.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin-top:22px}.gallery img{width:100%;height:230px;object-fit:cover;border-radius:13px}.included{display:grid;grid-template-columns:1.1fr .9fr;gap:20px;align-items:start}.story-grid,.fit-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:20px}.story-card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:19px}.story-card .step{color:#d77d2d;font-size:12px;font-weight:900;letter-spacing:1px}.story-card p{font-size:14px;line-height:1.6;color:#536779}.fit-grid{grid-template-columns:repeat(2,1fr)}.panel{background:#fff;border:1px solid var(--line);border-radius:14px;padding:23px;box-shadow:0 5px 18px #17334d0b}.checklist{list-style:none;padding:0;margin:14px 0;display:grid;gap:11px}.checklist li{position:relative;padding-left:27px;font-size:14px;line-height:1.5;color:#536779}.checklist li:before{content:"✓";position:absolute;left:0;color:#159d59;font-weight:900;font-size:17px}.notice{background:#fff7eb;border:1px solid #f3dfc3;border-radius:12px;padding:16px;color:#74522c;font-size:13px;line-height:1.6;margin-top:16px}.faq details{background:#fff;border:1px solid var(--line);border-radius:10px;padding:16px 18px;margin:9px 0}.faq summary{font-weight:800;color:var(--navy);cursor:pointer}.faq details p{font-size:14px;line-height:1.65;color:var(--muted);margin:12px 0 0}.cta{background:linear-gradient(120deg,#123653,#28627a);border-radius:17px;padding:34px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:24px}.cta h2{color:#fff;margin:0 0 9px}.cta p{color:#e4edf3;line-height:1.55;margin:0;max-width:620px;font-size:14px}footer{background:var(--navy);color:#dce5ed;text-align:center;padding:28px 20px;font-size:13px}footer a{color:#fff;font-weight:700;text-decoration:none}.sticky{display:none}' +
    '@media(max-width:760px){.hero{min-height:560px;padding:52px 6%}.hero p{font-size:16px}.gallery{grid-template-columns:1fr 1fr}.gallery img{height:155px}.included{grid-template-columns:1fr}.story-grid{grid-template-columns:1fr}.fit-grid{grid-template-columns:1fr}.cta{flex-direction:column;align-items:flex-start}.cta .btn{width:100%}}@media(max-width:520px){body{padding-bottom:65px}header{padding:10px 5%;flex-direction:column;gap:9px}.nav{justify-content:center;gap:14px}.hero{min-height:570px}.hero h1{font-size:42px}main{padding:25px 15px 55px}.panel{padding:19px}.gallery{gap:8px}.gallery img{height:125px}.cta{padding:25px}.cta-actions .btn{flex:1}.sticky{display:flex;position:fixed;z-index:10;bottom:0;left:0;right:0;background:#fff;padding:9px 12px;box-shadow:0 -4px 18px #17334d20;gap:8px}.sticky a{width:50%;background:#19b963;color:#fff;text-align:center;border-radius:9px;padding:14px;font-weight:900;text-decoration:none;font-size:14px}}' +
    '</style></head><body><header><a class="logo" href="/"><img src="/traveler-club-solutions.png" alt="Traveler Club Solutions"></a><nav class="nav"><a href="/">Inicio</a><a href="/tours/">Todos los tours</a><a href="/riviera-maya/">Riviera Maya</a><a href="/#contacto">Contacto</a></nav><div class="header-actions"><a class="header-quote" data-tc-quote href="' + esc(wa) + '" target="_blank" rel="noopener">' + esc(ctaText) + '</a><button class="header-recommend" type="button" data-tc-recommend>Compartir</button></div></header>' +
    '<section class="hero">' + (heroPhoto ? '<img class="hero-bg" src="' + esc(heroPhoto) + '" data-fallbacks="' + esc(JSON.stringify(photos.slice(1))) + '" alt="" aria-hidden="true" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" onerror="(function(img){var list=[];try{list=JSON.parse(img.dataset.fallbacks||\'[]\')}catch(e){}var next=list.shift();if(next){img.dataset.fallbacks=JSON.stringify(list);img.src=next}else{img.remove()}})(this)">' : '') + '<div class="inner"><span class="eyebrow"><span' + tcAttr("category") + '>' + esc(category) + '</span>' + (destination ? ' · <span' + tcAttr("destination") + '>' + esc(destination) + '</span>' : '') + '</span><h1' + tcAttr("hero") + '>' + esc(heroTitle) + '</h1><p' + tcAttr("short") + '>' + esc(short) + '</p><div class="facts">' + factHtml + '</div>' +
    priceDisplay + (priceBreakdown ? '<p class="price-note"' + tcAttr("priceBreakdown") + '>' + esc(priceBreakdown) + '</p>' : '') + '<div class="hero-actions"><a class="btn primary" data-tc-quote href="' + esc(wa) + '" target="_blank" rel="noopener">' + esc(ctaText) + ' →</a><button class="btn recommend" type="button" data-tc-recommend>Compartir</button></div><p class="affiliate-note" data-tc-affiliate-note hidden></p><div class="trust"><span>✓ Atención personalizada</span><span>✓ Confirmación antes de reservar</span></div></div></section><main><a class="back" href="/tours/">← Volver a todos los tours</a>' +
    detailSection + (gallery ? '<section class="section"><h2>Imagina tu próximo día en el Caribe</h2>' + gallery + '</section>' : '') +
    itinerarySection + includeSection + fitSection + videoHtml + faqHtml +
    '<section class="cta"><div><span class="eyebrow">TRAVELER CLUB SOLUTIONS</span><h2>¿Listo para vivir esta experiencia?</h2><p>Envíanos tu fecha, hotel y número de viajeros. Te confirmamos tarifa, disponibilidad y condiciones antes de reservar.</p></div><div class="cta-actions"><a class="btn primary" data-tc-quote href="' + esc(wa) + '" target="_blank" rel="noopener">' + esc(ctaText) + ' →</a><button class="btn recommend" type="button" data-tc-recommend>Compartir</button></div></section></main><div class="sticky"><a data-tc-quote href="' + esc(wa) + '">Cotizar' + (adultPrice ? ' · ' + esc(adultPrice) : '') + '</a><button class="btn recommend" type="button" data-tc-recommend>Compartir</button></div>' +
    tcScript +
    '<div id="tc-site-footer"></div><script src="/assets/language.js?v=20261209-13" defer></script><script src="/assets/site-footer.js" defer></script><script src="/assets/affiliate.js" defer></script></body></html>';
}
export async function onRequestGet(context) {
  const { env, params } = context;
  const requested = slug(clean(params?.slug));
  // El piloto tiene una landing estática editorial. Evita que el renderizador D1
  // intercepte esta URL y muestre la plantilla antigua; deja pasar al asset de Pages.
  if (!requested || requested === "index" || requested === "index.html" || requested === "turtle-cenotes" || requested === "cenote-turtles-beach-club" || requested === "cenote-turtles-beach-club-v2") return context.next();
  if (!env.DB) return new Response("D1 no está enlazada.", { status: 503 });
  try {
    const result = await env.DB.prepare("SELECT id, row_json FROM tours WHERE active = 1").all();
    const entries = (result.results || []).map(item => {
      const row = tcTourDefaults(applyTourOverrides(JSON.parse(item.row_json || "{}")));
      const id = clean(item.id);
      const name = pick(row, "Nombre comercial del tour", "Nombre", "Tour") || id;
      const rowId = pick(row, "ID interno", "ID") || id;
      const keys = new Set([pageSlug(row, id), slug(name) + "-" + slug(rowId), slug(name)]);
      return { row, id, key: pageSlug(row, id), keys, nameKey: slug(name) };
    }).filter(item => isPublishable(item.row));
    // Acepta tanto la URL oficial con ID como la URL corta que ya se compartió para el piloto.
    const exactMatch = entries.find(item => item.keys.has(requested));
    const aliasMatches = entries.filter(item => item.nameKey === requested);
    const match = exactMatch || (aliasMatches.length === 1 ? aliasMatches[0] : null);
    if (!match) return new Response("Experiencia no encontrada.", { status: 404 });
    return new Response(render(match.row, match.id), {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store, no-cache, max-age=0, must-revalidate", "CDN-Cache-Control": "no-store", "Cloudflare-CDN-Cache-Control": "no-store", "X-Robots-Tag": "index, follow" }
    });
  } catch (error) {
    console.error("Landing render error:", error);
    return new Response("No fue posible generar esta página. Intenta más tarde.", { status: 500 });
  }
}
