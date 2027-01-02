// Contenido editorial persistente: se aplica al leer D1 y no depende de Google Sheets.
function tcNorm(value) {
  return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
const TOUR_OVERRIDES = [
  {
    match: name => name.includes("clearboat bajo el mar de cozumel"),
    fields: {
      "Foto principal": "https://images.trvl-media.com/localexpert/3867771/02d8658b-f36b-4835-8238-f6f0ddd11ff8.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Foto secundaria": "https://images.trvl-media.com/localexpert/3867771/1b38f82f-5f6e-4f46-9dcd-78d72387289e.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Video (enlace)": "https://www.youtube.com/watch?v=YgZAT3QGGhE",
      "Titular de beneficio": "Descubre el mundo submarino de Cozumel a bordo de una embarcación transparente",
      "Descripción corta para vendedores": "Navega en una embarcación transparente por la costa de Cozumel y contempla barcos hundidos, corales y peces tropicales. El recorrido incluye una parada para snorkel en los arrecifes artificiales Lego.",
      "Descripción completa": "Una experiencia para descubrir Cozumel desde una embarcación totalmente transparente. Durante el recorrido podrás observar barcos hundidos, corales y peces tropicales; al final, la ruta se dirige a los arrecifes artificiales Lego, donde se realiza una parada para practicar snorkel. La operación, horarios y condiciones se confirman con el proveedor.",
      "Título SEO": "Clearboat Bajo el Mar de Cozumel | Lancha transparente y snorkel",
      "Descripción SEO": "Descubre el fondo marino de Cozumel en el Clearboat Bajo el Mar: navegación en embarcación transparente y parada de snorkel en los arrecifes Lego. Cotiza con Traveler Club.",
      "CTA principal": "Cotizar Clearboat en Cozumel"
    }
  },
  {
    match: name => name.includes("clearboat colores de cancun") || name.includes("clearboat colores de cancún"),
    fields: {
      "Foto principal": "https://images.trvl-media.com/localexpert/52437054/1cb030fc-8adf-4f6d-9ed6-6b9c893d1031.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Foto secundaria": "https://images.trvl-media.com/localexpert/52437054/0f59d51e-40ed-4e37-b95e-16d6c81378a7.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Video (enlace)": "https://www.youtube.com/watch?v=IPqnLsNVwI0",
      "Titular de beneficio": "Explora la Laguna Nichupté y el Caribe desde un barco 100% transparente",
      "Descripción corta para vendedores": "Navega desde la Laguna Nichupté hacia el mar Caribe en una embarcación transparente. Durante el recorrido podrás observar manglares y vida marina, como peces, tortugas y otras especies.",
      "Descripción completa": "Vive Cancún desde una embarcación 100% transparente. El recorrido comienza en la Laguna Nichupté, una reserva natural rodeada de manglares, y continúa hacia el mar Caribe y un arrecife. La experiencia permite apreciar el paisaje y observar la vida marina bajo la embarcación. El avistamiento de fauna no está garantizado y la operación depende de las condiciones del mar.",
      "Título SEO": "Clearboat Colores de Cancún | Paseo en barco transparente",
      "Descripción SEO": "Recorre la Laguna Nichupté y el mar Caribe en el Clearboat Colores de Cancún. Observa manglares y vida marina desde una embarcación transparente. Solicita tu cotización.",
      "CTA principal": "Cotizar Clearboat en Cancún"
    }
  },
  {
    match: name => name.includes("clearboat tour la isla") || name.includes("clearboat la isla"),
    fields: {
      "Foto principal": "https://images.trvl-media.com/localexpert/52303660/4c915792-6f62-4f22-a3e2-361d453fd936.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Foto secundaria": "https://images.trvl-media.com/localexpert/52303660/ec33407c-dc8c-44c1-9340-fc0a23789b56.jpg?impolicy=resizecrop&rh=565&rw=1005",
      "Video (enlace)": "https://www.youtube.com/watch?v=XEEZYXYj6W0",
      "Titular de beneficio": "Descubre los arrecifes y la vida marina de Isla Mujeres desde una lancha transparente",
      "Descripción corta para vendedores": "Recorre las aguas de Isla Mujeres a bordo de una embarcación transparente y observa la vida marina y los arrecifes La Cadenita y El Farito. La ficha del operador también describe una parada fotográfica en Playa Norte; confirma el itinerario vigente al reservar.",
      "Descripción completa": "Conoce Isla Mujeres desde una embarcación transparente que permite observar el mundo submarino sin necesidad de sumergirte. La experiencia descrita por el operador incluye navegación para observar peces y corales en los arrecifes La Cadenita y El Farito. Algunos itinerarios del operador incluyen una parada en Playa Norte; confirma con Traveler Club el recorrido, duración y servicios vigentes antes de reservar.",
      "Título SEO": "Clearboat Tour La Isla en Isla Mujeres | Lancha transparente",
      "Descripción SEO": "Explora las aguas de Isla Mujeres en el Clearboat Tour La Isla. Observa peces y corales desde una lancha transparente y solicita información con Traveler Club.",
      "CTA principal": "Cotizar Clearboat en Isla Mujeres"
    }
  }
];

function tcTourDefaults(row) {
  const out = { ...row };
  const pending = "Por confirmar con el proveedor antes de reservar";
  for (const [key, value] of Object.entries(out)) {
    if (/nota.*intern|intern.*nota|uso interno|observaciones internas|comentario interno/i.test(key)) { delete out[key]; continue; }
    if (typeof value === "string") {
      // Retira únicamente el marcador "POR CONFIRMAR"; conserva cualquier otro dato de la celda.
      out[key] = value
        .replace(/\\bpor\\s+confirmar(?:\\s+con\\s+el\\s+proveedor(?:\\s+antes\\s+de\\s+reservar)?)?\\b/gi, "")
        .replace(/\\s{2,}/g, " ")
        .replace(/^\\s*[,;|·–—-]+\\s*|\\s*[,;|·–—-]+\\s*$/g, "")
        .trim();
    }
  }
  return out;
}

function applyTourOverrides(row) {
  const name = tcNorm(row["Nombre comercial del tour"] || row.Nombre || row.Tour || "");
  const override = TOUR_OVERRIDES.find(item => item.match(name));
  if (!override) return row;
  const next = { ...row };
  for (const [key, value] of Object.entries(override.fields)) {
    if (value || !String(next[key] || "").trim()) next[key] = value;
  }
  return next;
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
      const source = tcTourDefaults(applyTourOverrides({ ...JSON.parse(item.row_json), categoria: String(item.category || "").trim() }));
      return publicTour(source);
    });
    return json({ ok: true, rows, count: rows.length, synced_at: meta?.synced_at || null });
  } catch (error) {
    console.error("Tours catalog read failed:", error?.name || "unknown error");
    return json({ error: "Catálogo temporalmente no disponible." }, 500);
  }
}
