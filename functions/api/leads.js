const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const rateBuckets = new Map();

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  const host = new URL(request.url).origin;
  if (origin && origin !== host) return json({ error: "Solicitud no permitida." }, 403);

  const ip = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() || "unknown";
  if (!allowRate(ip, RATE_MAX, RATE_WINDOW_MS)) return json({ error: "Demasiadas solicitudes. Intenta más tarde." }, 429);

  const contentType = (request.headers.get("Content-Type") || "").toLowerCase();
  if (!contentType.includes("application/json") &&
      !contentType.includes("application/x-www-form-urlencoded") &&
      !contentType.includes("multipart/form-data")) {
    return json({ error: "Tipo de solicitud no válido." }, 415);
  }

  let raw;
  try {
    raw = await readLimitedBody(request, MAX_BODY_BYTES);
  } catch {
    return json({ error: "Solicitud demasiado grande o inválida." }, 413);
  }

  let body;
  try {
    const replay = new Request(request.url, { method: "POST", headers: request.headers, body: raw });
    if (contentType.includes("application/x-www-form-urlencoded")) {
      body = Object.fromEntries(new URLSearchParams(raw));
      body.privacy_consent = body.privacy_consent === "true" || body.privacy_consent === "on";
      body.whatsapp_consent = body.whatsapp_consent === "true" || body.whatsapp_consent === "on";
    } else if (contentType.includes("multipart/form-data")) {
      body = Object.fromEntries((await replay.formData()).entries());
      body.privacy_consent = body.privacy_consent === "true" || body.privacy_consent === "on";
      body.whatsapp_consent = body.whatsapp_consent === "true" || body.whatsapp_consent === "on";
    } else {
      body = JSON.parse(raw);
    }
  } catch {
    return json({ error: "Solicitud inválida." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Solicitud inválida." }, 400);
  if (typeof body.website === "string" && body.website.length) return json({ ok: true });
  if (!env.SHEETS_WEBHOOK_URL || !(env.SHEETS_WEBHOOK_SECRET || env.SHEETS_WEBHOOK_SECRETS)) {
    console.error("Lead endpoint integration is not configured.");
    return json({ error: "No fue posible procesar la solicitud." }, 503);
  }

  const required = ["nombre", "email", "preferred_contact_method", "destino", "viajeros", "fecha_inicio", "fecha_fin"];
  for (const key of required) {
    if (typeof body[key] !== "string" || !body[key].trim()) return json({ error: "Revisa los campos obligatorios." }, 400);
  }
  const limits = { nombre: 120, email: 254, preferred_contact_method: 20, destino: 160, viajeros: 20, fecha_inicio: 10, fecha_fin: 10, whatsapp: 25, mensaje: 1500, id: 100 };
  for (const [key, max] of Object.entries(limits)) {
    if (body[key] !== undefined && (typeof body[key] !== "string" || body[key].length > max)) {
      return json({ error: "Uno o más campos tienen un formato inválido." }, 400);
    }
  }
  const email = body.email.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Revisa el correo electrónico." }, 400);

  const preferredContactMethod = clean(body.preferred_contact_method, 20);
  if (!["WhatsApp", "Correo", "Llamada"].includes(preferredContactMethod)) return json({ error: "Selecciona un medio de contacto válido." }, 400);
  const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
  if (!validDate(body.fecha_inicio) || !validDate(body.fecha_fin) || body.fecha_fin < body.fecha_inicio) {
    return json({ error: "Revisa las fechas del viaje." }, 400);
  }
  if (!(body.privacy_consent === true || body.privacy_consent === "true")) return json({ error: "Es necesario aceptar el aviso de privacidad." }, 400);
  if (body.whatsapp_consent !== undefined && ![true, false, "true", "false", "on", "off", ""].includes(body.whatsapp_consent)) {
    return json({ error: "Consentimiento inválido." }, 400);
  }
  if (body.whatsapp && !/^[+()\d\s.-]{7,25}$/.test(body.whatsapp)) return json({ error: "Revisa el número de WhatsApp." }, 400);
  if (body.id && !/^[A-Za-z0-9_-]{8,100}$/.test(body.id)) return json({ error: "Identificador de solicitud inválido." }, 400);

  const id = clean(body.id || crypto.randomUUID(), 100);
  const createdAt = new Date().toISOString();
  const nombre = clean(body.nombre, 120);
  const whatsapp = clean(body.whatsapp || "", 25);
  const destino = clean(body.destino, 160);
  const viajeros = clean(body.viajeros, 20);
  const fechaInicio = body.fecha_inicio;
  const fechaFin = body.fecha_fin;
  const mensaje = clean(body.mensaje || "", 1500);
  const lead = {
    id, created_at: createdAt, nombre, name: nombre, whatsapp, email,
    preferred_contact_method: preferredContactMethod, preferredContactMethod, contact_method: preferredContactMethod,
    destino, destination: destino, viajeros, travelers: viajeros,
    fecha_inicio: fechaInicio, start_date: fechaInicio, fecha_fin: fechaFin, end_date: fechaFin, return_date: fechaFin,
    mensaje, message: mensaje, privacy_consent: true,
    whatsapp_consent: body.whatsapp_consent === true || body.whatsapp_consent === "true" || body.whatsapp_consent === "on",
    preferred_contact_time: "", status: "Nuevo prospecto", email_status: "Pendiente",
    whatsapp_status: "No solicitado", source: "web-cotizar"
  };

  const secret = env.SHEETS_WEBHOOK_SECRET || env.SHEETS_WEBHOOK_SECRETS;
  try {
    const webhookUrl = new URL(env.SHEETS_WEBHOOK_URL);
    // Apps Script actual valida el token como parámetro. Se conserva por compatibilidad.
    // El header también se envía para permitir migrar el receptor sin exponerlo en URLs.
    webhookUrl.searchParams.set("token", secret);
    const sheetsResponse = await fetch(webhookUrl.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Webhook-Secret": secret },
      body: JSON.stringify(sanitizeSheetValues(lead)),
      redirect: "follow"
    });
    const responseText = await sheetsResponse.text();
    if (!sheetsResponse.ok) {
      console.error("Lead Sheets integration returned HTTP", sheetsResponse.status);
      return json({ error: "No fue posible confirmar el registro. Intenta más tarde." }, 502);
    }
    let sheetsResult;
    try { sheetsResult = JSON.parse(responseText); } catch {
      console.error("Lead Sheets integration returned an invalid response.");
      return json({ error: "No fue posible confirmar el registro. Intenta más tarde." }, 502);
    }
    if (!sheetsResult || sheetsResult.ok !== true || typeof sheetsResult.folio !== "string" ||
        !/^[A-Za-z0-9-]{1,80}$/.test(sheetsResult.folio) || (sheetsResult.id && sheetsResult.id !== id)) {
      console.error("Lead Sheets integration did not confirm the submission.");
      return json({ error: "No fue posible confirmar el registro. Intenta más tarde." }, 502);
    }
    const confirmation = { ok: true, id, folio: sheetsResult.folio, duplicate: sheetsResult.duplicate === true };
    if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
      const safeFolio = escapeHtml(sheetsResult.folio);
      return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Solicitud registrada | Traveler Club</title><body style="font-family:Arial,sans-serif;max-width:680px;margin:48px auto;padding:20px;color:#263445"><h1>¡Solicitud registrada!</h1><p>Tu solicitud quedó guardada correctamente en Traveler Club Solutions.</p><p><strong>Folio de confirmación: ${safeFolio}</strong></p><p>Medio preferido: ${escapeHtml(preferredContactMethod)}</p><p><a href="/cotizar/">Regresar a cotizar</a></p></body></html>`, {
        status: 201, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    return json(confirmation, 201);
  } catch (error) {
    console.error("Lead Sheets integration failed:", error?.name || "unknown error");
    return json({ error: "No fue posible confirmar el registro. Intenta más tarde." }, 502);
  }
}

async function readLimitedBody(request, maxBytes) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("missing body");
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) { await reader.cancel(); throw new Error("body too large"); }
    chunks.push(value);
  }
  const merged = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { merged.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder().decode(merged);
}
function allowRate(key, max, windowMs) {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now - bucket.start >= windowMs) {
    rateBuckets.set(key, { start: now, count: 1 });
    if (rateBuckets.size > 5000) for (const [k, v] of rateBuckets) if (now - v.start >= windowMs) rateBuckets.delete(k);
    return true;
  }
  if (bucket.count >= max) return false;
  bucket.count += 1;
  return true;
}
function clean(value, max) {
  return String(value).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}
function sanitizeSheetValues(value) {
  if (typeof value === "string") return /^(?:[ \t\r\n]*[=+\-@]|[=+\-@\t\r])/.test(value) ? "'" + value : value;
  if (Array.isArray(value)) return value.map(sanitizeSheetValues);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, sanitizeSheetValues(v)]));
  return value;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
