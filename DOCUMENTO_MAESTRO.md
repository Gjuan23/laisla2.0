# Documento Maestro — LaIsla2.0 (La Isla Taxi)

**Última actualización:** 18/12/2026  
**Ubicación del proyecto:** `C:\Users\Noxie-PC\Workspace\LaIsla2.0`

Resumen técnico y funcional de todas las modificaciones implementadas y verificadas sobre el proyecto **LaIsla2.0** (`HTML5`, `CSS3`, `JavaScript Vanilla`).

---

## 1. Archivos principales del proyecto

- `index.html`: Estructura principal de la landing page (header/navbar, hero con marquee infinito, sección de cotización `#cotizar`, sección institucional `#nosotros` y footer `#contacto`).
- `estilos.css`: Hoja de estilos principal, diseño responsive y ajustes específicos de `#cotizar`.
- `viajes.js`: Lógica del marquee infinito (`requestAnimationFrame`), interactividad táctil, parámetros de campaña (`?servicio=...`), validación del formulario y generación de enlaces a WhatsApp (`+54 9 11 7081-8231`).
- `imagenes/`: Activos gráficos optimizados para web y móvil.

---

## 2. Modificaciones implementadas

### 2.1. Marquee infinito del Hero (`viajes.js`)
- **Duración por promoción:** Se ajustó la constante de duración a `4000` ms (`const duration=4000` en `viajes.js`).
- **Ciclo completo (4 promociones):** ~16 segundos (`4.000 ms × 4`), con transición suave continua hacia la izquierda y clonado de la primera imagen al final de `.film` para evitar saltos o parpadeos al volver de la cuarta promoción a la primera.
- **Orden de promociones preservado:**
  1. *Reservá tu viaje en estas Fiestas* (`data-pick="0"`)
  2. *Viajes a la Costa y al interior* (`data-pick="1"`)
  3. *Transfer a Ezeiza y Aeroparque* (`data-pick="2"`)
  4. *Tours por Buenos Aires* (`data-pick="3"`)
- **Controles:** Sin flechas, botones Play/Pause ni indicadores; mantiene inicio automático, soporte táctil en móviles y sincronización entre imagen, texto y botón CTA.

### 2.2. Navbar (`index.html`)
- Se actualizó el texto del enlace de navegación hacia la sección institucional conservando el ancla `#nosotros`:
  ```html
  <a href="#nosotros">Sobre Nosotros</a>
  ```
- La sección `#nosotros` (*"18 años en el camino"*, *"Nuestra flota"*, ilustraciones `auto.svg` y `van.svg`, capacidades y botón *"Cotizar mi traslado"*) permanece intacta.

### 2.3. Imágenes fotográficas optimizadas por promoción (`index.html` + `imagenes/`)
Se generaron versiones optimizadas para escritorio (`1440px`) y smartphone (`780px`) en formato JPEG, integradas en `.film` mediante `srcset` y `sizes="100vw"`:

| Promoción | Archivo Web (`1440px`) | Archivo Smartphone (`780px`) | Ajuste de encuadre |
|---|---|---|---|
| 01. Fiestas | `imagenes/fiestas.jpg` (218,1 KB) | `imagenes/fiestas-sm.jpg` (78,6 KB) | Estándar (`78% center`) |
| 02. Costa Atlántica | `imagenes/costa.jpg` (260,7 KB) | `imagenes/costa-sm.jpg` (77,1 KB) | Estándar (`78% center`) |
| 03. Ezeiza y Aeroparque | `imagenes/aeropuertos.jpg` (265,8 KB) | `imagenes/aeropuertos-sm.jpg` (96,9 KB) | Estándar (`78% center`) |
| 04. Tours por Buenos Aires | `imagenes/tours.jpg` (283 KB) | `imagenes/tours-sm.jpg` (97,9 KB) | `style="object-position:35% center"` (mantiene visible el Obelisco en móvil y tablet) |

### 2.4. Sección "Atención personalizada" y Cotizador (`index.html`, `estilos.css`, `viajes.js`)
- **Centrado y grilla (`estilos.css`):**
  - En escritorio (`> 900px`): `.book` usa `grid-template-columns: minmax(0,440px) minmax(0,560px)` centrado con `justify-content: center` y `gap: 64px`; `form.card` con `max-width: 560px`, `padding: 32px` y borde `#d5dce6`.
  - En tablet (`<= 900px`): columna única centrada (`width: min(100%, 560px)`).
  - En móvil (`<= 760px`): padding compacto (`44px 0`), tarjeta (`padding: 20px`), campos principales a ancho completo (`> label:nth-child(-n+4)`).
  - Regla `:has(#dest[hidden])` y `:has(#return[hidden])` para evitar celdas huérfanas de medio ancho en *Aeropuertos* y *City Tours*.
- **Controles y accesibilidad (`index.html`, `estilos.css`):**
  - Estados de foco accesibles (`#955800` + anillo `box-shadow: 0 0 0 3px #95580026`).
  - `type="submit"` explícito en el botón principal y `inputmode="numeric"` en el campo de pasajeros.
  - Nota informativa bajo el botón: `Te respondemos por WhatsApp al +54 9 11 7081-8231`.
  - Estilo personalizado en `#cotizar select` con `appearance: none` e icono SVG a la derecha *(nota visual observada en WebView de pruebas: algunos motores Chromium aún renderizan el triángulo nativo `▼` en la esquina inferior izquierda junto al chevron derecho)*.
- **Lógica del formulario y WhatsApp (`viajes.js`):**
  - Número oficial configurado en `#direct` y `f.onsubmit`: **`https://wa.me/5491170818231?text=...`** (`+54 9 11 7081-8231`).
  - Validación de fecha de regreso: al modificar `ida`, se actualiza `vuelta.min` y se limpia `vuelta` automáticamente si queda anterior a la fecha de ida.
  - Limpieza de espacios (`.trim()`) en `origen`, `destino` y `nota` tanto en `#direct` como en el envío del formulario, incluyendo etiqueta `Comentarios: ...` cuando se completan observaciones.
  - Soporte intacto de campañas por query string (`?servicio=fiestas`, `costa`, `ezeiza`, `aeroparque`, `tours`, etc.).

---

## 3. Estado de validación y vista previa local

- **Validación en navegador real:**
  - Marquee de 4 segundos (`duration = 4000`): intervalos medidos entre `3.966 ms` y `4.039 ms` (promedio `4.004 ms` por promoción; ciclo completo `16.016 ms`), con `0` errores de consola.
  - Diseño responsive y formulario `#cotizar`: verificado en `375×812`, `390×844`, `768×1024`, `1366×768` y `1920×1080` con `0` desbordamiento horizontal.
  - **Observación pendiente en `imagenes/`:** `auto.svg` y `van.svg` ya no están presentes en la carpeta `imagenes/` (devuelven `HTTP 404` en la sección `#nosotros`).
- **Servidor local:** Reiniciado y activo en `http://localhost:8123/` sirviendo la última versión desde `C:\Users\Noxie-PC\Workspace\LaIsla2.0`.

---

## 4. Inventario de archivos guardados en el proyecto

| Archivo | Tamaño | Rol |
|---|---|---|
| `index.html` | 5.823 B | Estructura principal, navbar (`Sobre Nosotros`), hero con fotos responsive y formulario `#cotizar` |
| `estilos.css` | 14.927 B | Estilos globales, responsive y pulido de `#cotizar` |
| `viajes.js` | 5.204 B | Marquee infinito (`duration = 4000`), campañas Google Ads, validación de fechas y enlaces WhatsApp `+54 9 11 7081-8231` |
| `imagenes/fiestas.jpg` / `fiestas-sm.jpg` | 223.294 B / 80.478 B | Foto Navidad (web 1440 px / móvil 780 px) |
| `imagenes/costa.jpg` / `costa-sm.jpg` | 266.908 B / 78.948 B | Foto Costa Atlántica (web 1440 px / móvil 780 px) |
| `imagenes/aeropuertos.jpg` / `aeropuertos-sm.jpg` | 272.191 B / 99.207 B | Foto Aeropuerto (web 1440 px / móvil 780 px) |
| `imagenes/tours.jpg` / `tours-sm.jpg` | 289.840 B / 100.213 B | Foto City Tour / Obelisco (web 1440 px / móvil 780 px) |
| `package.json`, `vercel.json`, `robots.txt`, `sitemap.xml`, `google410330779f661190.html` | — | Configuración, SEO y verificación preservados sin alteraciones |
| `DOCUMENTO_MAESTRO.md` | — | Documento maestro actualizado con todo lo implementado |
