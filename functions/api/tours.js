function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Access-Control-Allow-Origin": "*" }
  });
}

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: "D1 no está enlazada al proyecto." }, 503);
  try {
    const result = await env.DB.prepare("SELECT id, row_json, category FROM tours WHERE active = 1 ORDER BY name COLLATE NOCASE, id").all();
    const meta = await env.DB.prepare("SELECT synced_at, row_count FROM tours_sync WHERE id = 1").first();
    const rows = (result.results || []).map(item => ({ ...JSON.parse(item.row_json), id: String(item.id || ""), categoria: String(item.category || "").trim() }));
    return json({ ok: true, rows, count: rows.length, synced_at: meta?.synced_at || null });
  } catch (error) {
    console.error("Tours D1 read error:", error);
    return json({ error: "No se pudo consultar el catálogo en D1.", detail: String(error?.message || error) }, 500);
  }
}
