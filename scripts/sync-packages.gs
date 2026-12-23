/**
 * Traveler Club — sincronización independiente PAQUETES -> GitHub Pages/Cloudflare Pages.
 * Fuente: hoja "Catalogo de tours y proveedores", pestaña PAQUETES (gid 235778633).
 * No usa D1, no llama al endpoint de tours y no modifica el formulario.
 *
 * Configuración única en Apps Script > Configuración del proyecto > Propiedades del script:
 *   GITHUB_TOKEN = token fine-grained con Contents: Read and write para traveler-club.
 * Después ejecutar syncPackagesToSite() y autorizar Google Sheets/UrlFetch.
 */
const PACKAGE_SYNC = {
  spreadsheetId: "1tKtLz_vIVBbpQ6NQ3qe2QTHiP9cXkx8dPUOhvk6UwJQ",
  sheetId: 235778633,
  repo: "ramirezmendozaalfredo-png/traveler-club",
  branch: "main",
  dataPath: "data/packages.json"
};

function syncPackagesToSite() {
  const token = PropertiesService.getScriptProperties().getProperty("GITHUB_TOKEN");
  if (!token) throw new Error("Falta la propiedad GITHUB_TOKEN en las propiedades del script.");
  const sheet = SpreadsheetApp.openById(PACKAGE_SYNC.spreadsheetId).getSheets()
    .find(s => s.getSheetId() === PACKAGE_SYNC.sheetId);
  if (!sheet) throw new Error("No se encontró la pestaña PAQUETES con gid " + PACKAGE_SYNC.sheetId);
  const values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) throw new Error("PAQUETES no contiene filas de datos.");
  const active = values.slice(1).filter(row => String(row[18] || "").trim().toLowerCase() === "activa");
  const ids = active.map(row => String(row[0] || "").trim()).sort((a,b)=>Number(a)-Number(b));
  const expected = Array.from({length:13},(_,i)=>String(i+19));
  if (JSON.stringify(ids) !== JSON.stringify(expected)) {
    throw new Error("Se esperaban activos #19–#31. Encontrados: " + ids.join(", "));
  }

  const api = "https://api.github.com/repos/" + PACKAGE_SYNC.repo + "/contents/" + PACKAGE_SYNC.dataPath;
  const headers = {Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"};
  const currentResponse = UrlFetchApp.fetch(api+"?ref="+PACKAGE_SYNC.branch,{headers:headers,muteHttpExceptions:true});
  if (currentResponse.getResponseCode() !== 200) throw new Error("No se pudo leer data/packages.json: "+currentResponse.getContentText());
  const current = JSON.parse(currentResponse.getContentText());
  const previous = JSON.parse(Utilities.newBlob(Utilities.base64Decode(current.content.replace(/\n/g,""))).getDataAsString("UTF-8"));
  const byId = Object.fromEntries((previous.packages || []).map(p=>[String(p.id),p]));
  const packages = active.map(row => {
    const id=String(row[0]).trim(), old=byId[id] || {};
    const amount=Number(String(row[6]||"").replace(/[^0-9.-]/g,""));
    const currency=String(row[10]||"MXN").trim().toUpperCase();
    if (!amount || currency !== "MXN") throw new Error("Precio o moneda inválidos en paquete #"+id);
    const start=String(row[14]||"").trim(), end=String(row[15]||"").trim();
    const dates=start && end ? start+"–"+end : (old.dates || "Fechas por confirmar");
    return Object.assign({},old,{
      id:id, name:String(row[1]||"").trim(), destination:String(row[2]||"").trim(),
      stars:String(row[3]||"").trim(), room:String(row[4]||"").trim(),
      nights:String(row[5]||"").trim(), price:"$"+amount.toLocaleString("en-US")+".00",
      priceAmount:amount, currency:currency, oldPrice:String(row[8]||"").trim(),
      saving:String(row[9]||"").trim(), sourcePlatform:String(row[11]||"").trim(),
      packageType:String(row[12]||"").trim(), originCity:String(row[13]||"").trim(),
      dates:dates, promotion:String(row[16]||"").trim(), kids:String(row[17]||"").trim(),
      sheetIndicator:"Activa", active:true, sheetNotes:String(row[19]||"").trim(),
      quoteStatus:"sheet_active",
      meta:[String(row[5]||"").trim(),dates,String(row[12]||"").trim()].filter(Boolean).join(" · ")
    });
  });
  const payload={source:"Google Sheets · PAQUETES · sincronizado desde Apps Script",activeCount:packages.length,activeIds:expected,packages:packages};
  const content=Utilities.base64Encode(Utilities.newBlob(JSON.stringify(payload,null,2)+"\n","application/json").getBytes());
  const body={message:"Sync PAQUETES desde Google Sheets (13 activos)",content:content,sha:current.sha,branch:PACKAGE_SYNC.branch};
  const response=UrlFetchApp.fetch(api,{method:"put",contentType:"application/json",headers:headers,payload:JSON.stringify(body),muteHttpExceptions:true});
  if (response.getResponseCode() < 200 || response.getResponseCode() >= 300) throw new Error("GitHub rechazó la sincronización: "+response.getContentText());
  const result=JSON.parse(response.getContentText());
  Logger.log("PAQUETES sincronizados: "+packages.length+" | commit "+result.commit.sha);
  return {count:packages.length,ids:expected,commit:result.commit.sha};
}
