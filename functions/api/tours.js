// Contenido editorial persistente: se aplica al leer D1 y no depende de Google Sheets.
function tcTourDefaults(row) {
  const out = { ...row };
  for (const [key, value] of Object.entries(out)) {
    if (/nota.*intern|intern.*nota|uso interno|observaciones internas|comentario interno/i.test(key)) { delete out[key]; continue; }
    if (typeof value === "string") {
      // Retira únicamente el marcador "POR CONFIRMAR"; conserva cualquier otro dato de la celda.
      out[key] = value
        .replace(/\bpor\s+confirmar(?:\s+con\s+el\s+proveedor(?:\s+antes\s+de\s+reservar)?)?\b/gi, "")
        .replace(/\s{2,}/g, " ")
        .replace(/^\s*[,;|·–—-]+\s*|\s*[,;|·–—-]+\s*$/g, "")
        .trim();
    }
  }
  return out;
}

// Allowlist explícita: cualquier columna nueva del Sheet/D1 queda privada por defecto.
const PUBLIC_TOUR_FIELDS = new Set([
  "slug", "nombrecomercialdeltour", "nombre", "tour", "categoria", "destinozona", "destino",
  "descripcioncortaparavendedores", "descripcioncorta", "descripcioncompleta", "descripcion",
  "duracion", "duraciondelrecorrido", "preciopublicoadulto", "preciopublicomenor", "preciopublico",
  "precio", "moneda", "unidaddecobro", "fotoprincipal", "fotosecundaria", "fotosenlace",
  "imagen", "imagenprincipal", "image", "imagealt", "videoenlace", "videourl", "video",
  "titulardebeneficio", "tituloseo", "descripcionseo",
  "ctaprincipal", "incluye", "queincluye", "noincluye", "recomendaciones", "restricciones",
  "puntodeencuentro", "horario", "idiomas", "edadminima", "politicadecancelacion",
  "cancellationpolicy", "restriccionesrequisitos", "preguntasfrecuentes", "faq", "gallery", "galeria",
  "tipoexperiencia", "ubicacion", "puntodesalida",
  "contactopublico", "whatsapppublico"
]);
function sanitizePublicValue(value) {
  if (Array.isArray(value)) return value.map(sanitizePublicValue);
  if (value && typeof value === "object") {
    const nestedPublicFields = new Set([
      "question", "answer", "pregunta", "respuesta", "q", "a", "title", "text",
      "url", "src", "alt", "name", "label", "value", "duration", "time",
      "day", "included", "notincluded", "description", "descripcion"
    ]);
    return Object.fromEntries(Object.entries(value).filter(([key]) => {
      const normalized = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/gi, "").toLowerCase();
      return nestedPublicFields.has(normalized);
    }).map(([key, nested]) => [key, sanitizePublicValue(nested)]));
  }
  return value;
}
function publicTour(row) {
  const result = {};
  for (const [key, value] of Object.entries(row)) {
    const normalized = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/gi, "").toLowerCase();
    if (PUBLIC_TOUR_FIELDS.has(normalized)) result[key] = sanitizePublicValue(value);
  }
  return result;
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
  });
}

export async function onRequestGet({ env }) {
  if (!env.DB) {
    console.error("Tours database binding is unavailable.");
    return json({ error: "Catálogo temporalmente no disponible." }, 503);
  }
  try {
    const result = await env.DB.prepare("SELECT id, row_json, category FROM tours WHERE active = 1 ORDER BY name COLLATE NOCASE, id").all();
    const meta = await env.DB.prepare("SELECT synced_at FROM tours_sync WHERE id = 1").first();
    const rows = (result.results || []).map(item => {
      const source = tcTourDefaults({ ...JSON.parse(item.row_json), categoria: String(item.category || "").trim() });
      return publicTour(source);
    });
    return json({ ok: true, rows, count: rows.length, synced_at: meta?.synced_at || null });
  } catch (error) {
    console.error("Tours catalog read failed:", error?.name || "unknown error");
    return json({ error: "Catálogo temporalmente no disponible." }, 500);
  }
}
