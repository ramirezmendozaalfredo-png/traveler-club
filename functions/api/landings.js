function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
function slug(value) {
  return String(value ?? "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: "D1 no está enlazada." }, 503);
  try {
    const result = await env.DB.prepare("SELECT id, row_json FROM tours WHERE active = 1 ORDER BY name COLLATE NOCASE, id").all();
    const pages = (result.results || []).map(item => {
      const row = JSON.parse(item.row_json || "{}");
      const name = String(row["Nombre comercial del tour"] || row.Nombre || item.id);
      const id = String(row["ID interno"] || row.ID || item.id);
      return { id, name, url: "/tours/" + slug(name) + "-" + slug(id) + "/" };
    });
    const meta = await env.DB.prepare("SELECT synced_at, row_count FROM tours_sync WHERE id = 1").first();
    return json({ ok: true, source: "Cloudflare D1 / tours", synced_at: meta?.synced_at || null,
      active_tours: pages.length, dynamic_landing_pages_available: pages.length, pages });
  } catch (error) {
    console.error("Landing index error:", error);
    return json({ error: "No se pudo construir el índice de páginas.", detail: String(error?.message || error) }, 500);
  }
}
