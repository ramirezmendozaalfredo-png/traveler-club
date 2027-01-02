/**
 * Traveler Club Solutions — sincronización gratuita Google Sheets -> Cloudflare D1.
 * Configura los dos valores de CONFIG antes de ejecutar setupDailyTourSync().
 */
const TOUR_SYNC_CONFIG = {
  spreadsheetId: "1tKtLz_vIVBbpQ6NQ3qe2QTHiP9cXkx8dPUOhvk6UwJQ",
  sheetName: "Hoja 1",
  endpoint: "https://traveler-club.com/api/tours-sync",
  secret: "PEGA_AQUI_EL_MISMO_SECRETO_CONFIGURADO_EN_CLOUDFLARE"
};

function syncToursToD1() {
  if (!TOUR_SYNC_CONFIG.secret || TOUR_SYNC_CONFIG.secret.indexOf("PEGA_AQUI") === 0) {
    throw new Error("Primero configura el secreto compartido en este archivo y en Cloudflare.");
  }
  const sheet = SpreadsheetApp.openById(TOUR_SYNC_CONFIG.spreadsheetId).getSheetByName(TOUR_SYNC_CONFIG.sheetName);
  if (!sheet) throw new Error("No se encontró la pestaña: " + TOUR_SYNC_CONFIG.sheetName);
  const values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) throw new Error("La hoja no tiene filas de catálogo. No se envió nada.");
  const headers = values[0].map(v => String(v).trim());
  // La columna O se conserva en el objeto de cada fila y se envía íntegra a D1.
  const restrictionsHeader = headers.find(h => /^restricciones\\s*\\/\\s*requisitos$/i.test(h)) ||
    headers.find(h => /^(restricciones|requisitos)$/i.test(h));
  if (!restrictionsHeader) throw new Error("No se encontró la columna O: Restricciones/requisitos. No se envió nada.");
  const rows = values.slice(1)
    .filter(row => row.some(value => String(value).trim() !== ""))
    .map(row => Object.fromEntries(headers.map((header, i) => [header, String(row[i] || "").trim()])));
  if (!headers[0] || !rows.length) throw new Error("No hay encabezados o tours para sincronizar.");

  const response = UrlFetchApp.fetch(TOUR_SYNC_CONFIG.endpoint, {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: "Bearer " + TOUR_SYNC_CONFIG.secret },
    payload: JSON.stringify({ headers: headers, rows: rows }),
    muteHttpExceptions: true
  });
  const code = response.getResponseCode();
  const text = response.getContentText();
  if (code < 200 || code >= 300) throw new Error("Cloudflare respondió " + code + ": " + text);
  const result = JSON.parse(text);
  if (!result.ok) throw new Error("La sincronización no fue confirmada: " + text);
  console.log("Tours sincronizados: " + result.count + " | " + result.synced_at);
  return result;
}

function setupDailyTourSync() {
  ScriptApp.getProjectTriggers()
    .filter(trigger => trigger.getHandlerFunction() === "syncToursToD1")
    .forEach(trigger => ScriptApp.deleteTrigger(trigger));
  ScriptApp.newTrigger("syncToursToD1").timeBased().everyDays(1).atHour(3).create();
  syncToursToD1();
}
