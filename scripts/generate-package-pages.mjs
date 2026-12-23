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
    " " + packageData.currency + ". ¿Me confirman disponibilidad, precio final y condiciones?"
  );

const render = packageData => {
  const url = "/paquetes/" + packageData.slug + "/";
  const priceDisplay = packageData.price + " " + packageData.currency;
  const priceStatus = packageData.quoteStatus === "pending_requote"
    ? "Cotización por actualizar"
    : "Tarifa de referencia";
  const priceFooter = (packageData.sourcePlatform || "Traveler Club") + " · verificado " + (packageData.verifiedDate || packageData.lastQuoteDate || "Por confirmar con el proveedor antes de reservar") + " · disponibilidad e inclusiones por confirmar";
  const description = packageData.name + ": " + packageData.nights + " para " +
    packageData.people + ", " + priceDisplay + ". " + packageData.destination +
    ". Consulta disponibilidad y condiciones con Traveler Club.";
  const oldPrice = packageData.oldPrice
    ? '<div class="old">Precio anterior <s>' + esc(packageData.oldPrice) + ' ' + esc(packageData.currency || "MXN") + '</s></div>'
    : "";
  const savingBadge = packageData.discount
    ? '<span class="saving">' + esc(packageData.discount) + ' de descuento publicado</span>'
    : "";
  const pending = "Por confirmar con el proveedor antes de reservar";
  const flight = packageData.packageType === "Crucero" ? packageData.name : (packageData.flight || packageData.packageType || pending);

  const values = {
    TITLE: esc(packageData.name + " · " + packageData.nights + " para " +
      packageData.people + " | Traveler Club"),
    DESCRIPTION: esc(description),
    CANONICAL: "https://traveler-club.com" + url,
    IMAGE: esc(packageData.image || ""),
    IMAGE_ALT: esc(packageData.imageAlt || ("Fotografía del paquete " + packageData.name)),
    PACKAGE_ID: esc(packageData.id),
    PACKAGE_TYPE: esc(packageData.packageType || pending),
    CURRENCY: esc(packageData.currency || "MXN"),
    PACKAGE_NAME: esc(packageData.name),
    DESTINATION: esc(packageData.destination),
    NIGHTS: esc(packageData.nights),
    PEOPLE: esc(packageData.people),
    ROOM: esc(packageData.room),
    DATES: esc(packageData.dates),
    STARS: esc(packageData.stars || "Hotel"),
    PRICE: esc(priceDisplay),
    PRICE_STATUS: esc(priceStatus),
    PRICE_FOOTER: esc(priceFooter),
    FLIGHT: esc(flight),
    KIDS: esc(String(packageData.kids || "").replace(/^Niños:\s*/i, "") ||
      "Condiciones para menores por confirmar"),
    NOTE: esc(packageData.note || pending),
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

const packages = data.packages.filter(packageData => packageData.active === true && packageData.sheetIndicator === "Activa");
if (!Array.isArray(packages) || packages.length < 1) {
  throw new Error("No hay paquetes válidos para generar.");
}
const slugs = new Set();
const ids = new Set();
for (const packageData of packages) {
  if (!packageData.slug || slugs.has(packageData.slug)) {
    throw new Error("Slug vacío o duplicado: " + packageData.slug);
  }
  if (!packageData.id || ids.has(packageData.id)) {
    throw new Error("ID vacío o duplicado: " + packageData.id);
  }
  slugs.add(packageData.slug);
  ids.add(packageData.id);
}

for (const packageData of packages) {
  const directory = "paquetes/" + packageData.slug;
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(directory + "/index.html", render(packageData));
}
console.log("Paquetes generados:", packages.length);
