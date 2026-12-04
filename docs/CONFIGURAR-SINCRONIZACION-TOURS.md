# Activar sincronización gratuita del catálogo de tours

La arquitectura usa Google Sheets como fuente maestra, Google Apps Script para sincronizar y Cloudflare D1 para servir el catálogo. No requiere TinyFish, servicios de pago ni una API de terceros.

## 1. Cloudflare: preparar D1

1. Abre el proyecto Pages de `traveler-club.com` en Cloudflare.
2. Confirma que el binding D1 existente se llama exactamente `DB` (el endpoint de prospectos ya utiliza ese nombre).
3. En la base D1 vinculada, abre la consola SQL y ejecuta el contenido completo de `migrations/0002_create_tours.sql`.
4. En Pages > Settings > Variables and Secrets, agrega para Production la variable secreta `TOURS_SYNC_SECRET`. Usa una contraseña larga aleatoria. No la publiques ni la envíes por WhatsApp.

## 2. Google Sheets: instalar la sincronización

1. Abre la hoja **Catalogo de tours y proveedores**.
2. Entra a Extensiones > Apps Script.
3. Sustituye el contenido del editor por el archivo `scripts/sync-tours.gs` de este repositorio.
4. En `TOUR_SYNC_CONFIG.secret`, pega exactamente el mismo secreto configurado en Cloudflare.
5. Confirma que la pestaña se llama `Hoja 1`; si cambió, actualiza `sheetName`.
6. Guarda y ejecuta una vez `setupDailyTourSync`. Google solicitará autorización para leer la hoja y conectarse a traveler-club.com.

Esa función crea el disparador diario (aproximadamente a las 03:00, hora del proyecto de Apps Script) y ejecuta una primera sincronización inmediatamente. Para sincronizar manualmente más adelante, ejecuta `syncToursToD1`.

## 3. Validar

- Abre `https://traveler-club.com/api/tours`. Debe responder JSON con `ok: true`, `count` y `rows`.
- Abre `https://traveler-club.com/tours/`. Debe mostrar los tours de D1 y conservar filtros y catálogo por categorías.
- La tabla de control `tours_sync` guarda fecha y número de filas sincronizadas.

## Protección de datos

El endpoint de sincronización exige el secreto Bearer. Si el archivo de Google Sheets está vacío, no tiene encabezados, contiene filas sin ID interno o IDs duplicados, la sincronización se rechaza y no sustituye el catálogo válido que ya está en D1.
