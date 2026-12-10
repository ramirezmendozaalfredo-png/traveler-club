import fs from "node:fs";

// El diseño y el contenido estructural viven en paquetes/_template.html.
// Este archivo solo prepara los datos de cada paquete y sustituye variables.
const data = JSON.parse(fs.readFileSync("data/packages.json", "utf8"));
const template = fs.readFileSync("paquetes/_template.html", "utf8");

const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

const whatsappUrl = packageData =>
  "https://wa.me/529987216507?text=" + encodeURIComponent(
    "Hola, quiero cotizar el paquete #" + packageData.id + " " + packageData.name +
    ": " + packageData.nights + ", fechas " + packageData.dates +
    ", para " + packageData.people + ", precio publicado " + packageData.price +
    " MXN. ¿Me confirman disponibilidad, precio final y condiciones?"
  );

const render = packageData => {
  const url = "/paquetes/" + packageData.slug + "/";
  const description = packageData.name + ": " + packageData.nights + " para " +
    packageData.people + ", " + packageData.price + " MXN. " +
    packageData.destination + ". Consulta disponibilidad y condiciones con Traveler Club.";
  const oldPrice = packageData.oldPrice
    ? '<div class="old">Precio anterior <s>' + esc(packageData.oldPrice) + ' MXN</s></div>'
    : "";
  const savingBadge = packageData.discount
    ? '<span class="saving">' + esc(packageData.discount) + ' de descuento publicado</span>'
    : "";
  const flight = packageData.flight ||
    "No indicado en esta oferta; consulta si deseas agregar vuelos.";

  const values = {
    TITLE: esc(packageData.name + " · " + packageData.nights + " para " +
      packageData.people + " | Traveler Club"),
    DESCRIPTION: esc(description),
    CANONICAL: "https://traveler-club.com" + url,
    IMAGE: esc(packageData.image),
    PACKAGE_ID: esc(packageData.id),
    PACKAGE_NAME: esc(packageData.name),
    DESTINATION: esc(packageData.destination),
    NIGHTS: esc(packageData.nights),
    PEOPLE: esc(packageData.people),
    ROOM: esc(packageData.room),
    DATES: esc(packageData.dates),
    STARS: esc(packageData.stars || "Hotel"),
    PRICE: esc(packageData.price),
    FLIGHT: esc(flight),
    KIDS: esc(String(packageData.kids || "").replace(/^Niños:\s*/i, "") ||
      "Condiciones para menores por confirmar"),
    NOTE: esc(packageData.note ||
      "Consulta con Traveler Club las condiciones vigentes de esta tarifa."),
    OLD_PRICE: oldPrice,
    SAVING_BADGE: savingBadge,
    WHATSAPP_URL: esc(whatsappUrl(packageData))
  };

  let html = template;
  for (const [key, value] of Object.entries(values)) {
    html = html.replaceAll("{{" + key + "}}", value);
  }
  if (/{{[A-Z_]+}}/.test(html)) {
    throw new Error("Hay variables sin resolver en el paquete #" + packageData.id);
  }
  return html;
};

const packages = data.packages;
if (!Array.isArray(packages) || packages.length !== 28) {
  throw new Error("Se esperaban exactamente 28 paquetes; no se generó ninguna página.");
}
const slugs = new Set();
for (const packageData of packages) {
  if (!packageData.slug || slugs.has(packageData.slug)) {
    throw new Error("Slug vacío o duplicado: " + packageData.slug);
  }
  slugs.add(packageData.slug);
}

for (const packageData of packages) {
  const directory = "paquetes/" + packageData.slug;
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(directory + "/index.html", render(packageData));
}
console.log("Paquetes generados:", packages.length);
