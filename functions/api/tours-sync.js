function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: "D1 no está enlazada al proyecto." }, 503);
  const expected = env.TOURS_SYNC_SECRET;
  const supplied = request.headers.get("Authorization") || "";
  if (!expected) return json({ error: "Falta configurar TOURS_SYNC_SECRET en este entorno de Cloudflare.", code: "TOURS_SYNC_SECRET_MISSING" }, 401);
  if (supplied !== "Bearer " + expected) return json({ error: "El secreto enviado por Apps Script no coincide con el configurado en Cloudflare.", code: "TOURS_SYNC_SECRET_MISMATCH" }, 401);

  let body;
  try { body = await request.json(); } catch { return json({ error: "JSON inválido." }, 400); }
  if (!Array.isArray(body.headers) || !Array.isArray(body.rows) || !body.headers.length || !body.rows.length) {
    return json({ error: "El catálogo está vacío o no contiene encabezados. No se modificó D1." }, 400);
  }
  if (body.rows.length > 2000) return json({ error: "El lote supera el máximo de 2,000 tours." }, 413);

  const headers = body.headers.map(h => String(h || "").trim());
  const idHeader = headers.find(h => /^id interno$/i.test(h)) || headers[0];
  const categoryHeader = headers.find(h => /^categor[ií]a$/i.test(h));
  const nameHeader = headers.find(h => /^nombre comercial del tour$/i.test(h)) || headers.find(h => /^nombre comercial/i.test(h));
  const destinationHeader = headers.find(h => /^destino \/ zona$/i.test(h));
  const statusHeader = headers.find(h => /^estatus$/i.test(h));
  if (!statusHeader) return json({ error: "No se encontró la columna Estatus. Verifica que el encabezado de la columna B sea exactamente Estatus. No se modificó D1." }, 400);
  const seen = new Set();
  const normalized = [];

  for (const source of body.rows) {
    const row = {};
    for (const header of headers) row[header] = String(source?.[header] ?? "").trim();
    const id = row[idHeader];
    if (!id) return json({ error: "Hay una fila sin ID interno. No se modificó D1." }, 400);
    if (seen.has(id)) return json({ error: "ID interno duplicado: " + id + ". No se modificó D1." }, 400);
    seen.add(id);
    const statusValue = String(row[statusHeader] || "").trim().toLowerCase();
    const allowedStatuses = ["publicar", "incompleto", "pendiente", "descontinuado"];
    if (!allowedStatuses.includes(statusValue)) {
      return json({ error: "Estatus no válido para el tour " + id + ": \"" + (row[statusHeader] || "(vacío)") + "\". Usa publicar, incompleto, pendiente o descontinuado. No se modificó D1." }, 400);
    }
    const active = statusValue === "publicar";
    normalized.push({
      id,
      row_json: JSON.stringify(row),
      active: active ? 1 : 0,
      category: categoryHeader ? row[categoryHeader] : "",
      name: nameHeader ? row[nameHeader] : id,
      destination: destinationHeader ? row[destinationHeader] : ""
    });
  }

  const syncedAt = new Date().toISOString();
  try {
    const statements = [env.DB.prepare("DELETE FROM tours")];
    for (const item of normalized) {
      statements.push(env.DB.prepare(
        "INSERT INTO tours (id, row_json, active, category, name, destination, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).bind(item.id, item.row_json, item.active, item.category, item.name, item.destination, syncedAt));
    }
    statements.push(env.DB.prepare(
      "INSERT INTO tours_sync (id, synced_at, row_count) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET synced_at = excluded.synced_at, row_count = excluded.row_count"
    ).bind(syncedAt, normalized.length));
    await env.DB.batch(statements);
    return json({ ok: true, count: normalized.length, synced_at: syncedAt });
  } catch (error) {
    console.error("Tours D1 sync error:", error);
    return json({ error: "Falló la sincronización; revisa la configuración de D1.", detail: String(error?.message || error) }, 500);
  }
}
