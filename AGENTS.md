# Guía para agentes IA — Panel de administración Super Guajardo

> Documento de referencia rápido. Para el detalle de la API, ver
> `Front-Ecommerce/api-ecommerce` (el backend que sirve a este panel y a la
> tienda en línea).

---

## Stack

Vue 3 (`<script setup>`, JavaScript, sin TypeScript) + Vite + Pinia + Tailwind CSS.
El backend es una API PHP en `Front-Ecommerce/api-ecommerce`; el panel la
consume por el proxy `/api` de Vite (ver `vite.config.js` y `.env`).

---

## Temporadas (la parte importante)

La sección **Temporadas** (`src/views/seasons/Seasons.vue`) deja que el
administrador decida qué temporadas se muestran en la tienda en línea.

### El modelo de datos

- Las temporadas viven en la tabla `seasons` de la base.
- La columna `status` (BIT) es **1/0** y significa **"publicada en la tienda"**.
- **Pueden estar publicadas VARIAS a la vez** (por ejemplo Día de Muertos +
  Navidad). No es un flag de "temporada única".
- Consecuencia: `status` también filtra el catálogo público de productos de
  temporada (`v_productos_temporada` tiene `WHERE s.status = 1`), así que
  despublicar una temporada saca sus productos del grid de la tienda. Hoy solo
  hay un producto de temporada en la base, así que el impacto es mínimo.

### Los endpoints

| Endpoint | Quién lo usa | Para qué |
|---|---|---|
| `GET /active-seasons` | la tienda | Temporadas publicadas (`status = 1`). **Público.** |
| `GET /dashboard/seasons` | este panel | Todas las temporadas, con su estado. |
| `PUT /dashboard/seasons/activate` | este panel | Publica exactamente los slugs del body y apaga los demás. |

`PUT /dashboard/seasons/activate` es **atómico** (va en una transacción): si
algún slug no existe, no se publica ninguna, y el panel recibe un 404 con la
lista de los slugs que no existen.

### El store (`src/stores/season.js`)

- `published` — slugs que están publicados ahora mismo (lo que dice la API).
- `draft` — slugs marcados en esta sesión, sin guardar.
- `isDirty` — ¿hay cambios respecto a lo publicado?
- `focusedSlug` — la temporada que se ve en la vista previa.
- `save()` — llama a la API y, si va bien, actualiza `published`.

**El estado NO vive en localStorage.** Antes sí, y por eso la tienda nunca
veía lo que el administrador guardaba: `localStorage` es del navegador de
quien está en el panel, y la tienda corre en otro navegador y en otro equipo.
Para que una app refleje a la otra, el dato tiene que estar en la base.

### La vista previa es REAL (`src/components/seasons/StorePreview.vue`)

El preview monta el **mismo componente** `SeasonalBackground` que usa la
tienda en línea, no una imitación ni una imagen. `src/components/season/` es
una **copia 1:1** de `ecommerce/src/components/season/`.

> ⚠️ **Si cambias la carpeta `season/` del panel, cámbiala también en el
> ecommerce.** Los dos son proyectos separados (dos repos, dos builds) y no
> pueden importarse entre sí. La única pieza que el panel tiene como copia
> independiente es `useSeasonStyle.js` (la detección de temporada por fecha).

Dos detalles que se olvidan fácil:

- **El alto del preview es en `vh`, no en px.** Las escenas anclan sus
  elementos en `vh` (el horizonte de Muertos está en `top: 58vh`). Con un
  recuadro de altura fija en px, el horizonte cae fuera del recuadro y el
  preview se ve como un fondo plano.
- **El contenido no ocupa todo el ancho.** En la página real las tarjetas
  van dentro de un contenedor con márgenes, y la decoración se ve en esos
  márgenes. Si las tarjetas del preview fueran opacas y de ancho completo,
  taparían la escena.

### La paleta `sb-*` y `accent` del panel

El panel tiene su propio sistema de diseño: su `brand` es el **naranja** de
Guajardo y no tiene escalas `info` ni `accent`. Por eso el copy de `season/`
usa:

- `sb-300`, `sb-400`, `sb-info`, `sb-accent` — para el tema neutro del
  ecommerce (copia exacta de sus valores).
- `accent-100..700` — el naranja de marca `#FF700A`, que el ecommerce ya
  usaba y el panel no tenía.

> ⚠️ **Reinicia `npm run dev` después de tocar `tailwind.config.js`.** Tailwind
> no recarga su config en caliente: las clases nuevas se emiten SIN NADA y el
> texto se queda invisible sobre el fondo oscuro (sin error, sin aviso).

### Temporadas pendientes de diseño

Solo estas tres tienen decoración estacional implementada
(`SEASON_THEMES` en `src/stores/season.js`):

- `dia-de-muertos` — Día de Muertos
- `navidad` — Navidad
- `halloween` — Halloween (**implementada pero no se ofrece**: el negocio
  decidió no mostrarla por ahora).

Las demás que existen en la base (San Valentín, Fin de Año, Reyes Magos…)
**no tienen diseño todavía**. Cuando se diseñen:

1. Agregar el tema en `seasonalThemes.js` **en los dos proyectos** (panel y
   ecommerce), con su `scene` en el mapa `SCENES` de `SeasonalBackground.vue`
   y listado en `SCENE_IDS`.
2. Agregarla a `SEASON_THEMES` en `src/stores/season.js` con
   `available: true`.

---

## Productos por temporada

Debajo del layout de cada temporada, la pantalla de Temporadas incluye un
**buscador de productos** (`components/seasons/SeasonProductPicker.vue`):
eliges la temporada, marcas productos y se guardan en la tabla
`season_products`.

### Las dos listas que no hay que confundir

`stores/season.js` mantiene DOS listas distintas:

| Lista | Qué contiene | Para qué |
|---|---|---|
| `themes` | Fichas del panel. Su `id` es el **slug** (`'navidad'`). | Selector visual, preview, badges. |
| `seasons` | Filas reales de la tabla `seasons`. Su `id` es el **número** (`12`). | Los endpoints de productos. |

`GET/PUT /dashboard/seasons/{id}/products` exige el **id numérico**. Si le
mandas el slug, la API responde 404. Para esas operaciones hay que buscar
siempre en `seasonStore.seasons`, nunca en `seasonStore.themes`.

### El banner se resuelve solo

`season_products.id_banner` es `NOT NULL` con FK a `banners.id`, y el endpoint
rechaza la escritura sin banner (`BANNER_REQUIRED`, 400). Como existe un
banner por temporada con el mismo nombre, el panel **lo infiere por nombre**
(normalizado: sin mayúsculas, acentos ni puntuación). Si hay una coincidencia
única se usa sola; si hay cero o varias, se pide selección explícita.

Se resuelve en tiempo de ejecución, no con un mapa hardcodeado: si el negocio
renombra un banner, el panel lo detecta.

#### ⚠️ El banner se infiere POR NOMBRE, nunca se hereda del dato guardado

El nombre de la temporada es la **fuente de verdad** del banner. Antes el
store hacía lo contrario:

```js
// MAL: hereda el banner que ya está guardado
const currentBanner = products.find((p) => p.bannerId)?.bannerId;
if (currentBanner) { bannerId.value = currentBanner; bannerInferred.value = true; }
else { resolveBannerByName(season.name); }
```

Eso era un **atractor de estado**: si una temporada quedaba colgada del
banner equivocado, cada carga lo releía y cada guardado lo reescribía, así que
el error se auto-conservaba para siempre. Y como `bannerInferred` quedaba en
`true`, el selector manual **ni siquiera aparecía**: era imposible
corregirlo desde la interfaz.

Ahora `load()` siempre llama a `resolveBannerByName(season.name, season.slug)`.

**Por qué importa tanto**: la liga entre un producto y el banner que lo
muestra es `season_products.id_banner`, y la vista `v_banners` del backend
deriva de ahí qué banner pertenece a qué temporada. Si un producto de Navidad
cuelga del banner de Día de Muertos, el card de Navidad en la tienda sale con
**el nombre y la imagen de Muertos**.

Por eso la API **valida** que el banner corresponda a la temporada
(`BANNER_SEASON_MISMATCH`, 409): `banners.title` tiene que coincidir con
`seasons.name`.

#### El selector manual NO pre-selecciona nada

Cuando no hay coincidencia por nombre, `bannerId` queda en `null` y el admin
**tiene que elegir**. Antes el `<select>` pre-seleccionaba el primer
`bannerOptions` (ordenado por `id`), que era justo el banner que terminó
colgando a Navidad. Un `<option value="">Elegir banner…</option>` sin
selección real es lo que evita que el error vuelva a colarse.

#### La elección manual se guarda POR TEMPORADA

`manualBannerBySlug` (en `stores/seasonProducts.js`) guarda el banner que el
admin eligió a mano, indexado por slug. Con un único `bannerId` compartido,
lo elegido para una temporada se contaminaba con la de otra.

#### Cargas solapadas: token de carga

`load()` es asíncrona y puede solaparse con otra (el watcher de
`seasons.length` en `SeasonProductPicker.vue`). Cada carga toma un token
(`loadToken`) y, si al terminar ya no es la última, **descarta su resultado**.
Sin eso, la carga de la temporada que el admin *no* eligió podía pisar los
datos de la que sí eligió.

### La vista `v_banners` devuelve filas repetidas

La vista relaciona cada banner con su temporada **a través de los productos**,
y ese JOIN es 1-a-N: un banner con N productos aparece N veces. Con 8
productos de temporada repartidos en 2 temporadas, el mismo banner devolvía 8
filas y el cliente veía 8 tarjetas.

La API lo resuelve en `BannerRepository::getAll()` (deduplica por `slug`), y
el ecommerce lo blinda otra vez en `SeasonView.vue`. **No se puede arreglar en
la vista**: el usuario MySQL `ecommerce` no tiene permiso de `CREATE VIEW` ni
de `ALTER ROUTINE` (verificado: *"CREATE VIEW command denied"* y *"alter
routine command denied"*). Si algún día hay un usuario con esos permisos, lo
correcto es un `SELECT DISTINCT` en `v_banners`.

### La sucursal no se guarda

`season_products` **no tiene columna de sucursal**: solo guarda `product_code`.

- El buscador **filtra** por sucursal, para no mostrar el mismo artículo dos
  veces (`products` tiene una fila por producto y sucursal).
- Al guardar se manda **solo el código**. La vista `v_productos_temporada`
  hace JOIN por código, y el cliente ve la fila de su sucursal.

El UNIQUE es sobre `(id_season, product_code)`, no sobre código + sucursal.

### El PUT reemplaza el conjunto

`PUT /dashboard/seasons/{id}/products` **borra** las filas de la temporada y
reinserta las nuevas. No es "agregar uno". El store mantiene un borrador
(`selected`) aparte de lo guardado (`saved`) y los compara **por conjunto de
códigos**, no por orden.

`selected` **no** se sobrescribe con la respuesta del servidor después de
guardar. Antes sí (`selected.value = [...saved.value]`), y eso tapaba el
desajuste: el front se "arreglaba solo" con lo que decía el servidor y el
admin nunca veía que lo guardado no era lo que había marcado. Ahora solo se
iguala si coinciden; si el backend filtró códigos, la diferencia queda a la
vista.

### La API devuelve una fila por producto y sucursal

`GET /dashboard/seasons/{id}/products` hace JOIN con `products`, que tiene
una fila por producto **y sucursal**: 6 productos llegaban como 15 filas.

- Con `?store=GUA` el backend ya devuelve solo esa sucursal.
- Sin `store`, el servicio deduplica por código y **elige de forma
  determinista** la fila de la sucursal que ordena primero. Antes se quedaba
  "la primera que llegara", que cambiaba entre llamadas.

### Archivos

- `services/productService.js` — búsqueda de productos y filtros.
- `services/seasonService.js` — `getSeasonProducts`, `setSeasonProducts`,
  `getBanners`.
- `stores/seasonProducts.js` — borrador, banner, búsqueda, guardado.
- `components/seasons/SeasonProductPicker.vue` — la interfaz.
- `scripts/test-season-store.mjs` — prueba del flujo de selección y guardado
  (sin red ni BD): cubre el caso "3 productos de Navidad → guardar →
  recargar" y que cambiar de temporada no mezcle los banners.

### Las DOS listas de productos que hay en pantalla

El picker muestra dos cosas parecidas que no hay que confundir:

| Sección | Qué muestra | De dónde sale |
|---|---|---|
| **El buscador** (arriba) | El catálogo completo. Ahí se **marca** lo que quieres vincular. | `store.results` ← `search()` |
| **Productos vinculados a esta temporada** (abajo) | Lo que **ya está** en la base para esa temporada. Se ve y se quita. | `store.savedProducts` ← `getSeasonProducts()` |

Un producto recién marcado en el buscador **no aparece** en la sección de
abajo hasta que se guarda: hasta entonces no está en la base.

### Quitar un producto NO lo borra del catálogo

`store.unlink(code)` saca el producto de la **selección**: lo que se borra es
la relación con la temporada (tabla `season_products`), no el producto. La
tabla `products` no se toca: el artículo sigue existiendo y se sigue vendiendo
en la tienda.

**El cambio queda pendiente**, no se aplica al instante: el `PUT` reemplaza el
conjunto completo, así que si "Quitar" guardara en el acto se perderían los
productos que el admin marcó en el buscador y todavía no guardó. El botón
"Guardar productos" de arriba es el que aplica el cambio.

`revert()` ("Descartar") lo restaura.

### La búsqueda cubre nombre y código

Un solo campo. El backend matchea `title`, `description` **y** `product_code`
con el mismo `LIKE %...%`.

---

## Other conventions

- **Stores Pinia** en `src/stores/`, con `defineStore` en estilo setup.
- **Capas HTTP:** `src/utils/api.js` es el único cliente. `request()` desenvuelve
  los tres formatos de respuesta de la API (`{Success, Value}`, `{data}`, plano)
  y devuelve **el payload útil**, no la respuesta completa. Los stores nunca
  llaman `fetch` directo: usan `api.get/post/put/delete`.
- **Toasts:** `stores/ui.js` es el dueño del toast global (`ui.toast(msg, type)`).
  No crees un segundo sistema de notificaciones.
- **Colores:** tokens semánticos (`bg-surface`, `text-ink`, `text-muted`,
  `border-line`, `bg-raised`). **No uses colores hardcodeados** para superficies
  o texto: el panel tiene modo claro y oscuro (`html.light` en
  `src/styles/main.css`, alternado por `stores/ui.js`).
- **Tailwind utility-first.** No uses `<style scoped>` para estilos de UI: solo
  para transiciones y animaciones.
- **Servicios:** los HTTP viven en `src/services/<dominio>Service.js`; los
  stores orquestan estado y delegan la red.
