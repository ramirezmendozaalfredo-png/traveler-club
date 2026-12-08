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
function pageSlug(row, fallbackId) {
  const name = pick(row, "Nombre comercial del tour", "Nombre", "Tour") || fallbackId;
  const id = pick(row, "ID interno", "ID") || fallbackId;
  return slug(name) + "-" + slug(id);
}
function render(row, id) {
  const name = pick(row, "Nombre comercial del tour", "Nombre", "Tour") || "Experiencia en el Caribe Mexicano";
  const category = pick(row, "Categoría", "Categoria", "categoría") || "Experiencias";
  const destination = pick(row, "Destino / zona", "Destino", "Ubicación");
  const short = pick(row, "Descripción corta para vendedores", "Descripción corta", "Descripción") ||
    "Descubre esta experiencia del Caribe Mexicano con atención personalizada de Traveler Club.";
  const full = pick(row, "Descripción completa", "Descripción larga", "Itinerario");
  const duration = pick(row, "Duración", "Duracion", "Duración del tour");
  const adult = pick(row, "Precio público adulto", "Precio adulto", "Precio");
  const child = pick(row, "Precio público niño", "Precio niño", "Precio menor");
  const currency = pick(row, "Moneda", "Divisa") || "MXN";
  const unit = pick(row, "Unidad de cobro", "Unidad") || "por persona";
  const photo = imageUrl(pick(row, "Fotos (enlace)", "Foto principal", "Imagen", "URL imagen", "Fotografía"));
  const photo2 = imageUrl(pick(row, "Foto secundaria", "Fotos 2", "Imagen 2"));
  const photo3 = imageUrl(pick(row, "Foto terciaria", "Fotos 3", "Imagen 3"));
  const includes = pick(row, "Incluye", "Qué incluye", "Que incluye", "Servicios incluidos");
  const excludes = pick(row, "No incluye", "No incluido", "No incluído");
  const video = pick(row, "Video (enlace)", "Video", "URL video");
  const canonical = BASE + "/tours/" + pageSlug(row, id) + "/";
  const wa = WA + encodeURIComponent("Hola Traveler Club, quiero información y cotizar " + name +
    (destination ? " en " + destination : "") + ". Mi fecha es: ____. Hotel: ____. Viajeros: ____.");
  const heroBg = photo
    ? 'background-image:linear-gradient(90deg,#102d4bed 0%,#102d4bbf 65%,#102d4b55 100%),url("' + esc(photo) + '")'
    : "background-image:linear-gradient(125deg,#102d4b,#1e5275)";
  const facts = [duration ? "◷ " + duration : "", destination ? "📍 " + destination : ""].filter(Boolean)
    .map(x => "<span>" + esc(x) + "</span>").join("");
  const price = adult ? '<div class="price"><strong>' + esc(currency) + " " + esc(adult) +
    '</strong><small> ' + esc(unit) + '</small></div>' : "";
  const childPrice = child ? '<p class="child">Tarifa niño: ' + esc(currency) + " " + esc(child) + "</p>" : "";
  const photos = [photo, photo2, photo3].filter(Boolean);
  const gallery = photos.length ? '<section class="section"><span class="kicker">Conoce la experiencia</span><h2>Imagina tu próximo día en el Caribe</h2><div class="gallery">' +
    photos.map((p, i) => '<img src="' + esc(p) + '" alt="' + esc(name) + ' - fotografía ' + (i + 1) + '" loading="lazy">').join("") +
    "</div></section>" : "";
  const detail = full ? '<section class="section"><span class="kicker">Detalles del tour</span><h2>Disfruta cada momento</h2><p>' + esc(full) + "</p></section>" : "";
  const included = includes ? '<section class="section panel"><span class="kicker">Tu experiencia</span><h2>¿Qué incluye?</h2><p>' + esc(includes) + "</p></section>" : "";
  const notIncluded = excludes ? '<section class="section panel"><h2>Considera antes de reservar</h2><p>' + esc(excludes) + "</p></section>" : "";
  const videoLink = /^https?:\/\//i.test(video) ? '<p><a class="btn secondary" href="' + esc(video) + '" target="_blank" rel="noopener">Ver video de la experiencia ↗</a></p>' : "";
  const provider = pick(row, "Proveedor");
  const providerNote = provider ? '<p class="provider">Operado por ' + esc(provider) + '. Consulta disponibilidad y condiciones vigentes.</p>' : "";
  return '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>" + esc(name) + " | Traveler Club Solutions</title><meta name=\"description\" content=\"" + esc(short.slice(0,155)) + '">' +
    '<meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="' + esc(canonical) + '">' +
    '<meta property="og:type" content="product"><meta property="og:locale" content="es_MX"><meta property="og:site_name" content="Traveler Club Solutions">' +
    '<meta property="og:title" content="' + esc(name) + '"><meta property="og:description" content="' + esc(short.slice(0,200)) + '">' +
    '<meta property="og:url" content="' + esc(canonical) + '">' + (photo ? '<meta property="og:image" content="' + esc(photo) + '">' : "") +
    '<link rel="icon" href="/traveler-club-solutions.png?v=3"><style>' +
    ':root{--navy:#173b5e;--green:#19b963;--ink:#203344;--muted:#647789;--bg:#f4f7f8;--line:#e3eaf0}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:Segoe UI,Arial,sans-serif}a{color:inherit}' +
    'header{background:#fff;padding:10px 5%;display:flex;align-items:center;justify-content:space-between;gap:18px;box-shadow:0 3px 16px #18344f12}.logo img{height:52px;max-width:190px;object-fit:contain}.nav{display:flex;gap:20px;flex-wrap:wrap}.nav a{color:var(--navy);font-size:13px;font-weight:700;text-decoration:none}' +
    '.hero{background-position:center;background-size:cover;' + heroBg + ';min-height:540px;display:flex;align-items:center;color:#fff;padding:65px 5%}.inner{max-width:1180px;width:100%;margin:auto}.eyebrow,.kicker{font-size:11px;font-weight:900;letter-spacing:1.7px;color:#bdebd1;text-transform:uppercase}.hero h1{font-size:clamp(38px,6vw,66px);line-height:1.02;max-width:780px;margin:15px 0}.hero p{max-width:680px;font-size:18px;line-height:1.6;color:#f0f6fa}.facts{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}.facts span{background:#ffffff20;border:1px solid #ffffff65;border-radius:30px;padding:9px 13px;font-size:13px;font-weight:700}' +
    '.btn{display:inline-flex;align-items:center;justify-content:center;padding:15px 22px;border-radius:9px;text-decoration:none;font-size:14px;font-weight:800}.primary{background:var(--green);color:white}.secondary{background:#fff;border:1px solid var(--line);color:var(--navy)}.price{display:flex;align-items:baseline;gap:6px;margin:20px 0 8px;color:#fff}.price strong{font-size:29px}.price small,.child,.provider{font-size:13px;color:#e6f0f5}' +
    'main{max-width:1120px;margin:0 auto;padding:34px 22px 75px}.back{display:inline-block;margin:0 0 22px;color:var(--navy);font-size:13px;font-weight:800;text-decoration:none}.section{margin:0 0 42px}.section h2{font-size:clamp(25px,3.5vw,36px);line-height:1.15;color:var(--navy);margin:8px 0 12px}.section p{font-size:15px;line-height:1.75;color:#536779;white-space:pre-line}.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin-top:22px}.gallery img{width:100%;height:240px;object-fit:cover;border-radius:13px;display:block}.panel{background:#fff;border:1px solid var(--line);border-radius:14px;padding:23px}.cta{background:linear-gradient(120deg,#123653,#28627a);border-radius:17px;padding:34px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:24px}.cta h2{color:#fff;margin:0 0 9px}.cta p{color:#e4edf3;line-height:1.55;margin:0;max-width:620px;font-size:14px}footer{background:var(--navy);color:#dce5ed;text-align:center;padding:28px 20px;font-size:13px}footer a{color:#fff;font-weight:700;text-decoration:none}' +
    '@media(max-width:760px){.hero{min-height:500px;padding:52px 6%}.hero p{font-size:16px}.gallery{grid-template-columns:1fr 1fr}.gallery img{height:160px}.cta{flex-direction:column;align-items:flex-start}.cta .btn{width:100%}}@media(max-width:520px){header{padding:10px 5%;flex-direction:column;gap:9px}.nav{justify-content:center;gap:14px}.hero{min-height:520px}.hero h1{font-size:42px}main{padding:25px 15px 55px}.panel{padding:19px}.gallery{gap:8px}.gallery img{height:125px}.cta{padding:25px}}' +
    '</style></head><body><header><a class="logo" href="/"><img src="/traveler-club-solutions.png" alt="Traveler Club Solutions"></a><nav class="nav"><a href="/">Inicio</a><a href="/tours/">Todos los tours</a><a href="/riviera-maya/">Riviera Maya</a><a href="/#contacto">Contacto</a></nav></header>' +
    '<section class="hero"><div class="inner"><span class="eyebrow">' + esc(category) + (destination ? " · " + esc(destination) : "") + '</span><h1>' + esc(name) + '</h1><p>' + esc(short) + '</p><div class="facts">' + facts + '</div>' +
    price + childPrice + '<a class="btn primary" href="' + esc(wa) + '" target="_blank" rel="noopener">Cotizar por WhatsApp →</a>' + providerNote + '</div></section><main><a class="back" href="/tours/">← Volver a todos los tours</a>' +
    detail + gallery + included + notIncluded + videoLink +
    '<section class="cta"><div><span class="eyebrow">TRAVELER CLUB SOLUTIONS</span><h2>¿Listo para vivir esta experiencia?</h2><p>Envíanos tu fecha, hotel y número de viajeros. Te confirmamos tarifa, disponibilidad y condiciones antes de reservar.</p></div><a class="btn primary" href="' + esc(wa) + '" target="_blank" rel="noopener">Solicitar cotización →</a></section></main>' +
    '<footer><p><strong>Traveler Club Solutions</strong> · Experiencias locales en Cancún y Riviera Maya.</p><p><a href="/tours/">Explorar más tours</a> · <a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a></p><p>© ' + new Date().getFullYear() + ' Traveler Club Solutions</p></footer></body></html>';
}
export async function onRequestGet({ env, params }) {
  if (!env.DB) return new Response("D1 no está enlazada.", { status: 503 });
  const requested = clean(params?.slug);
  if (!requested) return new Response("Página no encontrada.", { status: 404 });
  try {
    const result = await env.DB.prepare("SELECT id, row_json FROM tours WHERE active = 1").all();
    const match = (result.results || []).map(item => {
      const row = JSON.parse(item.row_json || "{}");
      return { row, id: clean(item.id), key: pageSlug(row, item.id) };
    }).find(item => item.key === requested);
    if (!match) return new Response("Experiencia no encontrada.", { status: 404 });
    return new Response(render(match.row, match.id), {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=900", "X-Robots-Tag": "index, follow" }
    });
  } catch (error) {
    console.error("Landing render error:", error);
    return new Response("No fue posible generar esta página. Intenta más tarde.", { status: 500 });
  }
}
