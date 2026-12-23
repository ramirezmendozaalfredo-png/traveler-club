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
  const name = String(row["Nombre comercial del tour"] || row.Nombre || row.Tour || "").trim();
  const category = String(row.categoria || row.Categoría || row.Categoria || "").trim();
  const destination = String(row["Destino / zona"] || row.Destino || row.Zona || "").trim();
  const n = (name + " " + category).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let type = "experiencia";
  if (/clearboat|barco transparente|lancha transparente/.test(n)) type = "clearboat";
  else if (/delfin|dolphin|manati|lobo marino|sea lion/.test(n)) type = "vida marina";
  else if (/chichen|ek balam|coba|tulum|ruinas|zona arqueologica|maya/.test(n)) type = "arqueologia maya";
  else if (/cenote|snorkel|buceo|submarin|arrecife|yal ku/.test(n)) type = "naturaleza y agua";
  else if (/catamaran|velero|yate|sailing|sunset|columbus|pleasure/.test(n)) type = "navegacion";
  else if (/coco bongo|fiesta|nightclub|show|espectaculo/.test(n)) type = "entretenimiento";
  else if (/atv|cuatrimoto|jungle tour|zipline|tirolesa|aventura/.test(n)) type = "aventura";
  else if (/holbox|contoy|sian ka.?an|isla mujeres|cozumel/.test(n)) type = "isla y naturaleza";
  const place = destination || "Cancún y Riviera Maya";
  const headline = {
    clearboat: "Descubre el Caribe desde una embarcación transparente",
    "vida marina": "Vive un encuentro con la vida marina del Caribe",
    "arqueologia maya": "Explora la historia y el legado de la cultura maya",
    "naturaleza y agua": "Conecta con los paisajes naturales del Caribe mexicano",
    navegacion: "Disfruta el Caribe desde el mar",
    entretenimiento: "Añade una noche de entretenimiento a tu viaje",
    aventura: "Prepárate para una experiencia llena de aventura",
    "isla y naturaleza": "Descubre paisajes y rincones del Caribe mexicano",
    experiencia: "Descubre una experiencia en el Caribe mexicano"
  }[type];
  const short = name + " es una experiencia de " + type + (destination ? " en " + destination : " en " + place) + ". Consulta con Traveler Club los detalles, horarios, disponibilidad y condiciones vigentes del proveedor antes de reservar.";
  const full = "Conoce " + name + " en " + place + ". " + headline + ". La experiencia, sus actividades, duración, servicios incluidos, restricciones y operación pueden variar según el proveedor y la fecha. Solicita a Traveler Club la información vigente y confirma todos los detalles antes de realizar tu reserva.";
  const seoTitle = name + " | " + type + " en " + place + " | Traveler Club";
  const seoDescription = "Conoce " + name + (destination ? " en " + destination : " en Cancún y Riviera Maya") + ". Solicita información, disponibilidad y cotización personalizada con Traveler Club.";
  // Fotografías editoriales de respaldo por destino/actividad. Se usan solo cuando la hoja no aporta una foto.
  const visual = (() => {
    const photos = {
      chichen: "https://upload.wikimedia.org/wikipedia/commons/d/d4/El_Castillo%2C_Chichen_Itza.jpg",
      tulum: "https://upload.wikimedia.org/wikipedia/commons/0/05/Tulum-ruins.jpg",
      cenote: "https://upload.wikimedia.org/wikipedia/commons/7/78/Cenote_Zacil-Ha.jpg",
      garrafon: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Panorama_del_parque_Garraf%C3%B3n_visto_desde_afuera._Isla_Mujeres%2C_Quintana_Roo._M%C3%A9xico._01.JPG",
      isla: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Isla_Mujeres_Beach.jpg",
      cancun: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Cancun_beach.jpg",
      dolphin: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Cozumel_Delphin.JPG",
      whale: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Whale_shark_at_Isla_Mujeres.jpg",
      boat: "https://upload.wikimedia.org/wikipedia/commons/a/ae/My_Boat_for_the_trip_to_Isla_Contoy_-_Bombola_at_Isla_Mujeres_QR_2020.jpg",
      sian: "https://upload.wikimedia.org/wikipedia/commons/b/be/M%C3%A9xico_-_Sian_Ka%27an%2C_Mangles_2.JPG",
      coco: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Coco_Bongo_Canc%C3%BAn_%285544194170%29.jpg"
    };
    let pair = [photos.cancun, photos.isla];
    if (/chichen|chichen itza|chichenitza|ek balam|coba|maya|zona arqueologica|ruinas/.test(n)) pair = [photos.chichen, photos.tulum];
    else if (/tulum/.test(n)) pair = [photos.tulum, photos.chichen];
    else if (/cenote|cenotes|caverna|rio subterraneo|rio secreto/.test(n)) pair = [photos.cenote, photos.tulum];
    else if (/garrafon/.test(n)) pair = [photos.garrafon, photos.isla];
    else if (/coco bongo|nightclub|discoteca|show nocturno/.test(n)) pair = [photos.coco, photos.cancun];
    else if (/tiburon ballena|ballena/.test(n)) pair = [photos.whale, photos.isla];
    else if (/delfin|dolphin|manati|lobo marino/.test(n)) pair = [photos.dolphin, photos.isla];
    else if (/sian ka.?an/.test(n)) pair = [photos.sian, photos.boat];
    else if (/atv|cuatrimoto|zipline|tirolesa|aventura/.test(n)) pair = [photos.garrafon, photos.cenote];
    else if (/holbox|contoy|cozumel|el cielo|catamaran|yate|velero|lancha|barco|navegacion|isla mujeres|snorkel|buceo|arrecife/.test(n)) pair = [photos.boat, photos.isla];
    else if (/cultural|historia|arqueologia/.test(n)) pair = [photos.chichen, photos.tulum];
    const searchTerm = [name, destination || "Cancún y Riviera Maya", "experiencia tour"].filter(Boolean).join(" ");
    let video = "https://www.youtube.com/results?search_query=" + encodeURIComponent(searchTerm);
    if (/chichen|chichen itza|chichenitza/.test(n)) video = "https://www.youtube.com/watch?v=I7DQpY_X0LE";
    else if (/tulum/.test(n)) video = "https://www.youtube.com/watch?v=3i29qrnYTPI";
    else if (/cenote|cenotes/.test(n)) video = "https://www.youtube.com/watch?v=Y3DX49-EcAQ";
    return { primary: pair[0], secondary: pair[1], video };
  })();
  const defaults = {
    "Foto principal": visual.primary,
    "Foto secundaria": visual.secondary,
    "Foto terciaria": visual.primary,
    "Foto de respaldo": visual.primary,
    "Video (enlace)": visual.video,
    "Titular de beneficio": headline,
    "Descripción corta para vendedores": short,
    "Descripción corta": short,
    "Descripción completa": full,
    "Título SEO": seoTitle,
    "Descripción SEO": seoDescription,
    "CTA principal": "Cotizar " + name + " por WhatsApp"
  };
  const out = { ...row };
  for (const [key, value] of Object.entries(defaults)) {
    if (!String(out[key] || "").trim()) out[key] = value;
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
    const rows = (result.results || []).map(item => tcTourDefaults(applyTourOverrides({ ...JSON.parse(item.row_json), id: String(item.id || ""), categoria: String(item.category || "").trim() })));
    return json({ ok: true, rows, count: rows.length, synced_at: meta?.synced_at || null });
  } catch (error) {
    console.error("Tours D1 read error:", error);
    return json({ error: "No se pudo consultar el catálogo en D1.", detail: String(error?.message || error) }, 500);
  }
}
