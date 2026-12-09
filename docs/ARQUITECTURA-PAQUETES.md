# Arquitectura de paquetes de hotel + vuelo

## Objetivo

Crear landings independientes para paquetes de Riviera Maya de 3, 4 y 5 noches, alimentadas por una base maestra distinta a la de tours. Reutilizar el patrón técnico probado del catálogo de tours sin mezclar los registros ni alterar la landing piloto aprobada.

## Arquitectura acordada

1. **Base maestra de paquetes:** la nueva hoja/base que entregue el equipo será la única fuente de datos. No copiar manualmente información a cada landing.
2. **Sincronización:** un proceso idempotente actualiza la base de publicación. Una sincronización incompleta o inválida no debe borrar la última versión correcta.
3. **Machote único:** una plantilla comercial responsiva, orientada a conversión, que recibe los datos del paquete. No crear una plantilla por hotel ni por duración.
4. **Generador:** un endpoint resuelve cada paquete por un identificador estable y renderiza su landing individual.
5. **Catálogo de paquetes:** una página índice permite explorar y filtrar paquetes; cada resultado enlaza a su landing independiente.
6. **Sitemap y SEO:** solo paquetes autorizados para publicar se exponen en el índice y sitemap.
7. **Afiliados:** cada landing hereda el mismo botón Compartir y la misma atribución de afiliados. El código del afiliado debe sobrevivir al paso entre catálogo, landing y cotización.

## Separación respecto a tours

- La base de tours y sus rutas se conservan sin cambios funcionales.
- Los paquetes tienen su propio origen de datos, sincronización, consulta API, catálogo y generador.
- Se reutilizan patrones compartidos (normalización, escape HTML, componentes visuales, idioma, cotización y afiliados), no los registros ni los identificadores de tours.
- La ruta pública propuesta es `/paquetes/{slug}-{id}/`; el catálogo será `/paquetes/`. Se confirmará con la estructura real antes de implementarla.

## Datos que debe resolver la base fuente

La hoja recibida determinará los nombres definitivos de columnas. En el mapeo se identificarán, si existen: ID estable, estatus de publicación, nombre comercial, hotel y categoría, destino, duración (3/4/5 noches), aeropuerto de origen, fechas o vigencia, vuelos, equipaje, traslados, tipo de habitación, ocupación, precio y moneda, impuestos/cargos, inclusiones y exclusiones, condiciones, fotografías, idiomas y datos de cotización.

No se inventarán precios, disponibilidad, vuelos, restricciones ni condiciones que no estén en la fuente. Si un dato necesario no está disponible, se mostrará como pendiente de confirmación o se omitirá según su importancia comercial.

## Lecciones para no repetir los fallos del generador de tours

- **No confundir soporte con datos:** que el machote soporte traducciones no significa que el contenido esté traducido. Los campos localizados deben existir y tener contenido real en la base fuente.
- **No duplicar reglas por página:** corregir una sola plantilla compartida y comprobar varias fichas generadas, en lugar de editar landings individualmente.
- **No construir enlaces a partir de nombres solamente:** el catálogo debe consumir el índice de landings generado, con slug e ID estables. El nombre comercial puede cambiar; el ID no.
- **No dejar la navegación incompleta:** cada landing debe tener un enlace visible de regreso al catálogo de paquetes, y el catálogo debe enlazar a la landing correcta.
- **No publicar fichas incompletas:** validar ID único, estatus, datos mínimos, imagen y CTA antes de habilitar publicación.
- **No declarar despliegue por un commit:** distinguir validación del código en GitHub, sincronización de datos, despliegue de Pages y prueba real en producción.
- **Proteger lo aprobado:** no modificar la landing piloto ni el respaldo funcional de tours para implementar paquetes.

## Criterios de aceptación

- Una sincronización importa todos los paquetes válidos y conserva la versión anterior si falla.
- Los paquetes de 3, 4 y 5 noches se representan con el mismo machote y datos distintos.
- Cada paquete tiene URL independiente, contenido correcto y botón de cotización.
- Catálogo, filtros, navegación de regreso, idioma y compartir funcionan en móvil y escritorio.
- El enlace compartido conserva la atribución del afiliado al abrir el paquete y al iniciar la cotización.
- Sitemap e índice solo incluyen paquetes publicables.
- Se prueban al menos un paquete de cada duración con datos reales de la base recibida.

## Siguiente paso

Al recibir la hoja/base nueva, revisar encabezados y filas reales, acordar el mapeo de campos y después crear la migración, sincronizador, endpoint, machote, generador, catálogo y sitemap. No se fija un esquema definitivo antes de inspeccionar la fuente.
