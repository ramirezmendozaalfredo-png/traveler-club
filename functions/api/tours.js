export async function onRequest(context) {
  const source = "https://docs.google.com/spreadsheets/d/1tKtLz_vIVBbpQ6NQ3qe2QTHiP9cXkx8dPUOhvk6UwJQ/export?format=csv";
  try {
    const upstream = await fetch(source, { headers: { "Accept": "text/csv" }, cf: { cacheTtl: 60, cacheEverything: true } });
    if (!upstream.ok) {
      return new Response(JSON.stringify({ error: "Google Sheets respondió " + upstream.status }), {
        status: 502, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    const csv = await upstream.text();
    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Cache-Control": "public, max-age=60, s-maxage=60",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "No fue posible consultar Google Sheets", detail: String(error) }), {
      status: 502, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
    });
  }
}
