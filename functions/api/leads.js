export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  const host = new URL(request.url).origin;

  if (origin && origin !== host) {
    return json({ error: "Origen no permitido." }, 403);
  }

  if (!env.SHEETS_WEBHOOK_URL) {
    return json({ error: "El registro en Google Sheets no está configurado." }, 503);
  }

  const sheetsWebhookSecret =
    env.SHEETS_WEBHOOK_SECRET || env.SHEETS_WEBHOOK_SECRETS;

  if (!sheetsWebhookSecret) {
    return json({ error: "Falta configurar la clave de conexión con Google Sheets." }, 503);
  }

  const contentType = request.headers.get("Content-Type") || "";

  let body;
  try {
    if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    body = Object.fromEntries(formData.entries());
    body.privacy_consent = body.privacy_consent === "true" || body.privacy_consent === "on";
    body.whatsapp_consent = body.whatsapp_consent === "true" || body.whatsapp_consent === "on";
  } else {
    body = await request.json();
  }
  } catch {
    return json({ error: "Solicitud inválida." }, 400);
  }

  if (body.website) return json({ ok: true }); // honeypot anti-spam

  const required = [
    "nombre",
    "email",
    "preferred_contact_method",
    "destino",
    "viajeros",
    "fecha_inicio",
    "fecha_fin"
  ];

  for (const key of required) {
    if (typeof body[key] !== "string" || !body[key].trim()) {
      return json({ error: "Completa todos los campos obligatorios." }, 400);
    }
  }

  const email = body.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Revisa el correo electrónico." }, 400);
  }

  const preferredContactMethod = clean(body.preferred_contact_method, 20);
  if (!["WhatsApp", "Correo", "Llamada"].includes(preferredContactMethod)) {
    return json({ error: "Selecciona cómo prefieres recibir tu cotización." }, 400);
  }

  if (body.fecha_fin < body.fecha_inicio) {
    return json({ error: "La fecha de regreso no puede ser anterior a la fecha de inicio." }, 400);
  }

  if (!(body.privacy_consent === true || body.privacy_consent === "true")) {
    return json({ error: "Necesitamos tu aceptación del aviso de privacidad para atender la solicitud." }, 400);
  }

  // El formulario conserva este ID mientras el envío no sea confirmado.
  // Apps Script lo usa para reconocer reintentos y no duplicar filas.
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
    id,
    created_at: createdAt,

    // Se envían ambos nombres para compatibilidad con el Apps Script.
    nombre,
    name: nombre,
    whatsapp,
    email,
    preferred_contact_method: preferredContactMethod,
    preferredContactMethod,
    contact_method: preferredContactMethod,

    destino,
    destination: destino,
    viajeros,
    travelers: viajeros,
    fecha_inicio: fechaInicio,
    start_date: fechaInicio,
    fecha_fin: fechaFin,
    end_date: fechaFin,
    return_date: fechaFin,
    mensaje,
    message: mensaje,

    privacy_consent: true,
    whatsapp_consent: body.whatsapp_consent === true,
    preferred_contact_time: "",
    status: "Nuevo prospecto",
    email_status: "Pendiente",
    whatsapp_status: "No solicitado",
    source: "web-cotizar"
  };

  // Google Sheets es el registro principal y obligatorio.
  // No se consulta ni se escribe en D1.
  let sheetsResult;

  try {
    const webhookUrl = new URL(env.SHEETS_WEBHOOK_URL);
    webhookUrl.searchParams.set("token", sheetsWebhookSecret);

    const sheetsResponse = await fetch(webhookUrl.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      redirect: "follow"
    });

    const responseText = await sheetsResponse.text();

    if (!sheetsResponse.ok) {
      console.error(
        "Google Sheets HTTP error:",
        sheetsResponse.status,
        responseText.slice(0, 1000)
      );
      return json({ error: "No se pudo guardar el prospecto en Google Sheets." }, 502);
    }

    try {
      sheetsResult = JSON.parse(responseText);
    } catch {
      console.error("Google Sheets devolvió una respuesta no JSON:", responseText.slice(0, 1000));
      return json({ error: "Google Sheets no confirmó el registro." }, 502);
    }

    if (
      !sheetsResult ||
      sheetsResult.ok !== true ||
      !sheetsResult.folio ||
      (sheetsResult.id && sheetsResult.id !== id)
    ) {
      console.error("Google Sheets no confirmó el registro:", responseText.slice(0, 1000));
      return json({ error: "Google Sheets no confirmó el guardado. No se generó folio." }, 502);
    }
  } catch (error) {
    console.error("Google Sheets webhook failed:", error?.message || String(error));
    return json({
      error: "No fue posible conectar con Google Sheets. No se confirmó el registro."
    }, 502);
  }

  // Apps Script se encarga de las notificaciones de correo.
  // El éxito y el folio se devuelven únicamente tras la confirmación de Sheets.
  const confirmation = { ok: true, id, folio: sheetsResult.folio, duplicate: sheetsResult.duplicate === true };
  if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
    const safeFolio = String(sheetsResult.folio).replace(/[&<>]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);
    return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Solicitud registrada | Traveler Club</title><body style="font-family:Arial,sans-serif;max-width:680px;margin:48px auto;padding:20px;color:#263445"><h1>¡Solicitud registrada!</h1><p>Tu solicitud quedó guardada correctamente en Traveler Club Solutions.</p><p><strong>Folio de confirmación: ${safeFolio}</strong></p><p>Medio preferido: ${preferredContactMethod}</p><p><a href="/cotizar/">Regresar a cotizar</a></p></body></html>`, { status: 201, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
  }
  return json(confirmation, 201);
}

function clean(value, max) {
  return String(value)
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, max);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
