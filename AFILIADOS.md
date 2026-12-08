# Afiliados y códigos QR — Traveler Club

## Alta
Editar \`data/affiliates.json\` y agregar una entrada por afiliado:

\`\`\`json
{
  "affiliates": [
    { "id": "V001", "name": "Nombre Apellido", "active": true },
    { "id": "V002", "name": "Otro Nombre", "active": true }
  ]
}
\`\`\`

Los códigos deben ser únicos y no se deben reasignar. Para suspender un afiliado, usar \`"active": false\`. No colocar teléfonos ni correos en este archivo público; conservar esos datos en un registro privado.

## Entrega
Abrir \`https://traveler-club.com/afiliados/\`, elegir el nombre y copiar el enlace o guardar el QR. Cada persona puede usar el mismo QR para todos los tours y futuros paquetes.

## Atribución
El parámetro \`?v=V001\` identifica al afiliado. El sitio guarda la primera referencia durante 30 días, añade nombre y código al mensaje de cotización de WhatsApp y conserva el código en las recomendaciones compartidas. No usa WhatsApp API.

El evento de clic y el acto de compartir se registran en D1. Ejecutar una sola vez \`migrations/0003_create_affiliate_events.sql\` en Cloudflare D1 para activar esa bitácora. Una reservación pagada debe marcarse manualmente para autorizar comisión: el sitio no puede detectar por sí solo pagos ni el envío final de WhatsApp.
