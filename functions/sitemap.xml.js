const BASE = "https://traveler-club.com";
function clean(value) { return String(value ?? "").trim(); }
function slug(value) {
  return clean(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function escXml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function landingPath(row, fallbackId) {
  const name = clean(row["Nombre comercial del tour"] || row.Nombre || row.Tour || fallbackId);
  const id = clean(row["ID interno"] || row.ID || fallbackId);
  // Conserva las URLs editoriales de los dos pilotos que ya están enlazados desde el catálogo.
  const nameKey = slug(name);
  if (id.toUpperCase() === "CA-016" || (nameKey.includes("cenote") && nameKey.includes("tortuga") && (nameKey.includes("beach") || nameKey.includes("club-de-playa")))) {
    return "/tours/cenote-turtles-beach-club/";
  }
  if (nameKey.includes("cenote") && (nameKey.includes("tortuga") || nameKey.includes("turtle"))) {
    return "/tours/turtle-cenotes/";
  }
  return "/tours/" + slug(name) + "-" + slug(id) + "/";
}
export async function onRequestGet({ env }) {
  const fixed = [
    "/", "/cotizar/", "/sobre-traveler-club-solutions/",
    "/riviera-maya/", "/viajes-internacionales/", "/tours/", "/paquetes/"
  ];
  try {
    if (!env.DB) throw new Error("D1 no está enlazada.");
    const result = await env.DB.prepare(
      "SELECT id, row_json, active, updated_at FROM tours WHERE active = 1 ORDER BY name COLLATE NOCASE, id"
    ).all();
    const pages = (result.results || []).flatMap(item => {
      const row = JSON.parse(item.row_json || "{}");
      const status = clean(row["Estatus"] || row.estatus).toLowerCase();
      if (status !== "publicar" || Number(item.active) !== 1) return [];
      return [{ path: landingPath(row, item.id), updated: clean(item.updated_at) }];
    });
    const urls = new Map();
    for (const path of fixed) urls.set(path, "");
    for (const path of ["/paquetes/ventus-ha-marina-el-cid/","/paquetes/ocean-riviera-paradise-all-inclusive-22/","/paquetes/hotel-marina-el-cid-spa-beach-resort-all-inclusive-10/","/paquetes/ava-resort-cancun-all-inclusive-19/","/paquetes/ventus-ha-at-marina-el-cid-spa-beach-resort-13/","/paquetes/hard-rock-hotel-riviera-maya-all-inclusive-6/","/paquetes/wyndham-grand-cancun-all-inclusive-resort-villas-11/","/paquetes/fiesta-americana-condesa-cancun-all-inclusive-28/","/paquetes/grand-oasis-cancun-7/","/paquetes/mahekal-beach-resort-spa-9/","/paquetes/hotel-marina-el-cid-spa-beach-resort-all-inclusive-5/","/paquetes/seadust-cancun-family-resort-27/","/paquetes/oasis-palm-all-inclusive-8/","/paquetes/grand-oasis-cancun-1/","/paquetes/oasis-palm-all-inclusive-2/","/paquetes/mahekal-beach-resort-spa-4/","/paquetes/krystal-cancun-all-inclusive-20/","/paquetes/krystal-cancun-all-inclusive-25/","/paquetes/krystal-cancun-12/","/paquetes/cyan-cancun-resort-spa-26/","/paquetes/cyan-cancun-resort-spa-24/","/paquetes/krystal-cancun-3/","/paquetes/aquamarina-beach-hotel-14/","/paquetes/wyndham-grand-cancun-all-inclusive-resort-villas-16/","/paquetes/grand-sirenis-riviera-maya-resort-spa-all-inclusive-17/","/paquetes/emporio-cancun-with-optional-all-inclusive-18/","/paquetes/riu-palace-peninsula-all-inclusive-21/","/paquetes/grand-riviera-princess-all-suites-resort-spa-all-inclusive-23/"]) urls.set(path, "");
    for (const page of pages) urls.set(page.path, page.updated);
    const body = [...urls.entries()].map(([path, updated]) =>
      "<url><loc>" + escXml(BASE + path) + "</loc>" +
      (updated ? "<lastmod>" + escXml(new Date(updated).toISOString().slice(0, 10)) + "</lastmod>" : "") +
      "<changefreq>weekly</changefreq><priority>" + (path.startsWith("/tours/") ? "0.8" : "0.9") + "</priority></url>"
    ).join("");
    return new Response('<?xml version="1.0" encoding="UTF-8"?>' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + body + '</urlset>', {
      headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=900" }
    });
  } catch (error) {
    console.error("Dynamic sitemap error:", error);
    return new Response("No fue posible generar el sitemap.", {
      status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }
}
