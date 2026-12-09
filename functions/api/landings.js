function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
function slug(value) {
  return String(value ?? "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function landingPath(row, id) {
  const name = String(row["Nombre comercial del tour"] || row.Nombre || id);
  // Conserva las URLs editoriales de los dos pilotos enlazados desde el catálogo.
  const internalId = String(row["ID interno"] || row.ID || id).trim().toUpperCase();
  const nameKey = slug(name);
  if (internalId === "CA-016" || (nameKey.includes("cenote") && nameKey.includes("tortuga") && (nameKey.includes("beach") || nameKey.includes("club-de-playa")))) {
    return "/tours/cenote-turtles-beach-club/";
  }
  if (nameKey.includes("cenote") && (nameKey.includes("tortuga") || nameKey.includes("turtle"))) {
    return "/tours/turtle-cenotes/";
  }
  return "/tours/" + slug(name) + "-" + slug(id) + "/";
}
export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: "D1 no está enlazada." }, 503);
  try {
    const result = await env.DB.prepare("SELECT id, row_json, active FROM tours ORDER BY name COLLATE NOCASE, id").all();
    const allRows = result.results || [];
    const pages = allRows.flatMap(item => {
      const row = JSON.parse(item.row_json || "{}");
      const status = String(row["Estatus"] || row["estatus"] || "").trim().toLowerCase();
      const activeFlag = String(row["Activo (Sí/No)"] || row["Activo"] || row["activo"] || "").trim();
      const publishable = status ? status === "publicar" : (!activeFlag || /^(s[ií]|si|yes|true|1)$/i.test(activeFlag));
      if (!publishable || Number(item.active) !== 1) return [];
      const name = String(row["Nombre comercial del tour"] || row.Nombre || item.id);
      const id = String(row["ID interno"] || row.ID || item.id);
      return [{ id, name, status, url: landingPath(row, id) }];
    });
    const meta = await env.DB.prepare("SELECT synced_at, row_count FROM tours_sync WHERE id = 1").first();
    return json({
      ok: true,
      source: "Cloudflare D1 / tours",
      synced_at: meta?.synced_at || null,
      total_records: allRows.length,
      published_records: pages.length,
      active_tours: pages.length,
      dynamic_landing_pages_available: pages.length,
      pages
    });
  } catch (error) {
    console.error("Landing index error:", error);
    return json({ error: "No se pudo construir el índice de páginas.", detail: String(error?.message || error) }, 500);
  }
}
