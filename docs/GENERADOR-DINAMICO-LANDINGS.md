# Generador dinámico de landing pages de tours

## Fuente maestra y regla de publicación

- Google Sheets sigue siendo la fuente maestra del catálogo.
- Apps Script sincroniza todos los registros a Cloudflare D1.
- Solo se genera y expone una landing cuando el campo `Estatus` tiene exactamente el valor `publicar` (sin distinguir mayúsculas/minúsculas).
- Los registros con cualquier otro estatus permanecen en D1, pero no reciben una landing pública ni se incluyen en el sitemap.
- La bandera `active = 1` de D1 y el valor de `Estatus` se validan juntos como protección adicional.

## Componentes

- `functions/tours/[slug].js`: renderiza la landing individual al solicitar `/tours/{nombre}-{id}/`.
- `functions/api/landings.js`: devuelve el índice de páginas publicables, conteo total y conteo publicado.
- `functions/api/tours.js`: entrega el catálogo que consume la página `/tours/`.
- `functions/sitemap.xml.js`: construye el sitemap con las páginas estáticas principales y todas las landings cuyo estatus es `publicar`.
- `scripts/sync-tours.gs` y `functions/api/tours-sync.js`: mantienen D1 sincronizada desde Google Sheets.

## Validación

- Índice de landings: `https://traveler-club.com/api/landings`
- Sitemap: `https://traveler-club.com/sitemap.xml`
- Catálogo: `https://traveler-club.com/api/tours`

El campo `published_records` del índice indica cuántas landings están habilitadas. El objetivo de publicación comunicado para el catálogo actual es 123 registros con estatus `publicar`; el valor definitivo se toma del conteo en D1 después de la sincronización más reciente.
