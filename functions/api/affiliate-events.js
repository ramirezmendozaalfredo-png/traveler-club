const MAX_BODY_BYTES = 4 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 30;
const rateBuckets = new Map();

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  const host = new URL(request.url).origin;
  if (origin && origin !== host) return json({ error: "Solicitud no permitida." }, 403);
  const ip = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() || "unknown";
  if (!allowRate(ip, RATE_MAX, RATE_WINDOW_MS)) return json({ error: "Demasiadas solicitudes. Intenta más tarde." }, 429);
  if (!env.DB) { console.error("Affiliate event storage is not configured."); return json({ error: "No fue posible procesar el evento." }, 503); }
  if (!(request.headers.get("Content-Type") || "").toLowerCase().includes("application/json")) return json({ error: "Tipo de solicitud no válido." }, 415);
  let raw;
  try { raw = await readLimitedBody(request, MAX_BODY_BYTES); } catch { return json({ error: "Solicitud demasiado grande o inválida." }, 413); }
  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: "Solicitud inválida." }, 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Solicitud inválida." }, 400);
  if (Object.keys(body).some(key => !["affiliate_id", "event", "page_url", "tour_name"].includes(key))) return json({ error: "Solicitud inválida." }, 400);
  if (typeof body.affiliate_id !== "string" || body.affiliate_id.length > 24 ||
      typeof body.event !== "string" || body.event.length > 32 ||
      (body.page_url !== undefined && (typeof body.page_url !== "string" || body.page_url.length > 500)) ||
      (body.tour_name !== undefined && (typeof body.tour_name !== "string" || body.tour_name.length > 140))) return json({ error: "Uno o más campos tienen un formato inválido." }, 400);
  const affiliateId = body.affiliate_id.trim().toUpperCase();
  const event = body.event.trim();
  if (!/^[A-Z0-9-]{2,24}$/.test(affiliateId)) return json({ error: "Código de afiliado inválido." }, 400);
  if (!["quote_click", "recommend_share"].includes(event)) return json({ error: "Evento inválido." }, 400);
  const pageUrl = clean(body.page_url || "", 500);
  if (pageUrl && !isSafePageUrl(pageUrl, host)) return json({ error: "Dirección de página inválida." }, 400);
  const tourName = clean(body.tour_name || "", 140);
  try {
    await env.DB.prepare("INSERT INTO affiliate_events (id, created_at, affiliate_id, event, page_url, tour_name) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(crypto.randomUUID(), new Date().toISOString(), affiliateId, event, pageUrl, tourName).run();
    return json({ ok: true });
  } catch (error) {
    console.error("Affiliate event insert failed:", error?.name || "unknown error");
    return json({ error: "No fue posible registrar el evento." }, 500);
  }
}
async function readLimitedBody(request, maxBytes) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("missing body");
  const chunks = []; let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) { await reader.cancel(); throw new Error("body too large"); }
    chunks.push(value);
  }
  const merged = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { merged.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder().decode(merged);
}
function allowRate(key, max, windowMs) {
  const now = Date.now(), bucket = rateBuckets.get(key);
  if (!bucket || now - bucket.start >= windowMs) {
    rateBuckets.set(key, { start: now, count: 1 });
    if (rateBuckets.size > 5000) for (const [k, v] of rateBuckets) if (now - v.start >= windowMs) rateBuckets.delete(k);
    return true;
  }
  if (bucket.count >= max) return false;
  bucket.count += 1; return true;
}
function clean(value, max) { return String(value).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max); }
function isSafePageUrl(value, host) {
  try { const url = new URL(value); return url.protocol === "https:" && (url.origin === host || url.hostname === "traveler-club.com" || url.hostname.endsWith(".traveler-club.com")); }
  catch { return false; }
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}