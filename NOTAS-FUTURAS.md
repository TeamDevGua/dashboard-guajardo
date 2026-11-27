# Dashboard Super Guajardo — Cambios futuros (pendientes)

Nota personal del proyecto. Aquí se anotan las mejoras planeadas para retomar después.

## Promociones — catálogo grande (PRIORITARIO)

La parte de Promociones trabajará con todos los productos de la base de datos, pero **nunca imprimirá el catálogo completo**.

1. **Paginador clásico — 50 productos por página**
   - Flujo: `< Anterior · Página X de Y · Siguiente >` + salto a primera/última página.
   - El mock de productos crecerá a ~150+ registros para probar la paginación.

2. **Buscador global de productos**
   - Campo arriba del catálogo (por nombre al inicio; luego SKU / código de barras).
   - Busca en **todos** los productos de la BD, **ignora la paginación** y muestra resultados directo.
   - Botón "Limpiar" para volver a la vista paginada.

3. **Tipo de descuento: precio promocional (rebaja fija)**
   - El personal ingresa el **precio rebajado** directo: ej. un cereal cuesta `$100` → en el dashboard lo cambia a `$70`.
   - En vivo se muestra: precio original `$100` → ahorro `$30` → queda en `$70`.
   - El toggle de % que ya existe se mantiene como modo alternativo (precio fijo o %), pero el flujo principal es precio rebajado.
   - Los productos con promo se marcan "En promoción".

4. **Storefront / página principal del ecommerce (`StorePreview.vue`)**
   - Los productos con precio promocional muestran: precio original tachado + precio nuevo + badge "En promoción".
   - El badge de promos y la temporada ya funcionan; solo se conecta con el precio nuevo.

5. **Forma de la API (cuando se conecte)**
   - `GET /productos?pagina=1&limite=50&q=cereal` → `{ productos, totalRegistros }`.
   - El paginador consume `totalRegistros`; el buscador usa `q`. Hoy se simula sobre el mock.

## Duda pendiente
- ¿El mock de productos se queda con ropa urbana o se cambian los ejemplos a artículos tipo súper (cereal, leche, arroz)?