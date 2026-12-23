const BASE = "https://traveler-club.com";
const PACKAGES_URL = BASE + "/data/packages.json";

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
  const nameKey = slug(name);
  if (id.toUpperCase() === "CA-016" || (nameKey.includes("cenote") && nameKey.includes("tortuga") && (nameKey.includes("beach") || nameKey.includes("club-de-playa")))) {
    return "/tours/cenote-turtles-beach-club/";
  }
  if (nameKey.includes("cenote") && (nameKey.includes("tortuga") || nameKey.includes("turtle"))) {
    return "/tours/turtle-cenotes/";
  }
  return "/tours/" + slug(name) + "-" + slug(id) + "/";
}

const FIXED_PACKAGE_PATHS = [
  "/paquetes/ventus-ha-marina-el-cid/",
  "/paquetes/ocean-riviera-paradise-all-inclusive-22/",
  "/paquetes/hotel-marina-el-cid-spa-beach-resort-all-inclusive-10/",
  "/paquetes/ava-resort-cancun-all-inclusive-19/",
  "/paquetes/ventus-ha-at-marina-el-cid-spa-beach-resort-13/",
  "/paquetes/hard-rock-hotel-riviera-maya-all-inclusive-6/",
  "/paquetes/wyndham-grand-cancun-all-inclusive-resort-villas-11/",
  "/paquetes/fiesta-americana-condesa-cancun-all-inclusive-28/",
  "/paquetes/grand-oasis-cancun-7/",
  "/paquetes/mahekal-beach-resort-spa-9/",
  "/paquetes/hotel-marina-el-cid-spa-beach-resort-all-inclusive-5/",
  "/paquetes/seadust-cancun-family-resort-27/",
  "/paquetes/oasis-palm-all-inclusive-8/",
  "/paquetes/grand-oasis-cancun-1/",
  "/paquetes/oasis-palm-all-inclusive-2/",
  "/paquetes/mahekal-beach-resort-spa-4/",
  "/paquetes/krystal-cancun-all-inclusive-20/",
  "/paquetes/krystal-cancun-all-inclusive-25/",
  "/paquetes/krystal-cancun-12/",
  "/paquetes/cyan-cancun-resort-spa-26/",
  "/paquetes/cyan-cancun-resort-spa-24/",
  "/paquetes/krystal-cancun-3/",
  "/paquetes/aquamarina-beach-hotel-14/",
  "/paquetes/wyndham-grand-cancun-all-inclusive-resort-villas-16/",
  "/paquetes/grand-sirenis-riviera-maya-resort-spa-all-inclusive-17/",
  "/paquetes/emporio-cancun-with-optional-all-inclusive-18/",
  "/paquetes/riu-palace-peninsula-all-inclusive-21/",
  "/paquetes/grand-riviera-princess-all-suites-resort-spa-all-inclusive-23/"
];

async function getActivePackagePaths() {
  const response = await fetch(PACKAGES_URL, {
    headers: { "Accept": "application/json" }
  });
  if (!response.ok) throw new Error("packages.json respondió HTTP " + response.status);
  const data = await response.json();
  if (!data || !Array.isArray(data.packages)) {
    throw new Error("packages.json no contiene un arreglo packages válido");
  }
  return data.packages
    .filter(item => item && item.active === true && clean(item.slug))
    .map(item => "/paquetes/" + slug(item.slug) + "/");
}

export async function onRequestGet({ env }) {
  const fixed = [
    "/", "/cotizar/", "/sobre-traveler-club-solutions/",
    "/riviera-maya/", "/viajes-internacionales/", "/tours/", "/paquetes/"
  ];

  if (!env.DB) {
    console.error("Dynamic sitemap error: D1 no está enlazada.");
    return new Response("No fue posible generar el sitemap.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }

  try {
    const result = await env.DB.prepare(
      "SELECT id, row_json, active, updated_at FROM tours WHERE active = 1 ORDER BY name COLLATE NOCASE, id"
    ).all();

    const tourPages = (result.results || []).flatMap(item => {
      let row;
      try { row = JSON.parse(item.row_json || "{}"); }
      catch (error) {
        console.error("Sitemap: row_json inválido para tour", item.id, error);
        return [];
      }
      const status = clean(row["Estatus"] || row.estatus).toLowerCase();
      if (status !== "publicar" || Number(item.active) !== 1) return [];
      return [{ path: landingPath(row, item.id), updated: clean(item.updated_at) }];
    });

    // El fallo del JSON de paquetes no debe impedir publicar el sitemap de tours y rutas fijas.
    let packagePaths = [];
    try {
      packagePaths = await getActivePackagePaths();
    } catch (error) {
      console.error("Sitemap: no se pudieron cargar los paquetes activos desde packages.json:", error);
    }

    const urls = new Map();
    for (const path of fixed) urls.set(path, "");
    for (const path of FIXED_PACKAGE_PATHS) urls.set(path, "");
    for (const page of tourPages) urls.set(page.path, page.updated);
    for (const path of packagePaths) urls.set(path, "");

    const body = [...urls.entries()].map(([path, updated]) =>
      "<url><loc>" + escXml(BASE + path) + "</loc>" +
      (updated ? "<lastmod>" + escXml(new Date(updated).toISOString().slice(0, 10)) + "</lastmod>" : "") +
      "<changefreq>weekly</changefreq><priority>" + (path.startsWith("/tours/") ? "0.8" : "0.9") + "</priority></url>"
    ).join("");

    return new Response('<?xml version="1.0" encoding="UTF-8"?>' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + body + '</urlset>', {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=900"
      }
    });
  } catch (error) {
    console.error("Dynamic sitemap error:", error);
    return new Response("No fue posible generar el sitemap.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }
}
