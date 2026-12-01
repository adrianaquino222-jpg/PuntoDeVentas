# Punto de venta en GitHub — guía paso a paso

Esta carpeta es **solo el punto de venta**, como página aparte. Se conecta a tu hoja de Google
(la misma de tu tienda) mediante tu Apps Script. Los productos, el stock, las facturas y los códigos
siguen guardándose en tu Google Sheets, así que todo queda sincronizado con tu tienda.

Archivos:

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página del punto de venta |
| `config.js` | Aquí pegas la URL de tu Apps Script (lo único que debes editar) |
| `pos-icon.svg`, `pos-192.png`, `pos-512.png`, `pos-maskable-512.png`, `pos-apple-touch-icon.png`, `pos-favicon-32.png` | **Ícono del punto de venta** (caja registradora con recibo, en el rojo de tu página). Es el que usa la app. |
| `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png` | Ícono de administrador (escudo con gorra). Opcional: ya no lo usa la página, quedan por si los quieres en otro lado |
| `manifest.json` y `sw.js` | Hacen que se instale como app con su ícono y nombre |
| `ApiPOS.gs` | Va en tu Apps Script (viene aparte, fuera de esta carpeta) |

---

## PARTE 1 — Preparar tu Apps Script (una sola vez)

1. Abre tu hoja de Google → **Extensiones → Apps Script**.
2. Confirma que ya tienes estos archivos: `Code`, `Seguridad`, `PuntoVenta`, `Deudas`, `Inverciones` y `Empleados` (este último para que entren tus empleados). Reemplaza `PuntoVenta` por el nuevo de este paquete.
3. Crea un archivo nuevo (**+ → Script**), llámalo **ApiPOS** y pega el contenido de `ApiPOS.gs`. Guarda.
   - Si ya tenías otra función llamada `doPost`, junta ambas en una sola.
4. Pulsa **Implementar → Administrar implementaciones → ✏️ (editar) → Versión: Nueva versión → Implementar**.
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquier persona
   (La protección es el inicio de sesión de administrador, igual que en tu tienda.)
5. Copia la **URL de la aplicación web** (termina en `/exec`).

> Cada vez que cambies algo en el Apps Script, repite el paso 4 (nueva versión) para que se aplique.

## PARTE 2 — Poner tu URL

Abre `config.js` con el Bloc de notas y reemplaza `PEGA_AQUI_LA_URL_DE_TU_APLICACION_WEB`
por la URL que copiaste (déjala entre las comillas). Opcionalmente cambia `NOMBRE` y `COLOR`.

## PARTE 3 — Subirlo a GitHub

1. Entra a **github.com** y crea tu cuenta (gratis).
2. Arriba a la derecha: **+ → New repository**.
   - Nombre, por ejemplo: `punto-de-venta`
   - Márcalo como **Public** (GitHub Pages gratis lo requiere).
   - Pulsa **Create repository**.
3. En la pantalla del repositorio pulsa **uploading an existing file** (o **Add file → Upload files**).
4. Arrastra **todos los archivos de la carpeta `punto-de-venta`** (`index.html`, `config.js`, `manifest.json`, `sw.js` y los 6 archivos `pos-…` del ícono). Pulsa **Commit changes**.
5. Ve a **Settings → Pages**.
   - **Source:** Deploy from a branch
   - **Branch:** `main` y carpeta `/ (root)` → **Save**
6. Espera 1–2 minutos y recarga. Arriba aparecerá tu dirección:
   `https://TU-USUARIO.github.io/punto-de-venta/`

## PARTE 4 — Usarlo

1. Abre esa dirección, entra con tu usuario y contraseña de administrador
   (y el código de 2 pasos si lo tienes activado).
2. En el celular: menú del navegador → **Agregar a pantalla de inicio** (o **Instalar app**). Aparecerá con el ícono de la caja registradora, y se abre como una app.
3. Para actualizar la página en el futuro, vuelve a subir el archivo cambiado a GitHub (Add file → Upload files).

---

## Empleados en el punto de venta

Tus empleados (los que creas en 👥 Empleados) entran a esta misma página con su usuario y contraseña.

| | Administrador | Empleado |
|---|---|---|
| Vender, cobrar e imprimir facturas | Sí | Sí |
| Pasar pedidos de la página al punto de venta | Sí | Sí |
| Ver facturas guardadas | Todas | Solo las suyas |
| Dar descuentos | Sí | No (se puede permitir) |
| Anular facturas | Sí | No (se puede permitir) |
| Costos, ganancias, deudas, gastos, códigos | Sí | No: el servidor lo rechaza |
| Tiendas | Todas | Solo la suya |

- Cada factura queda con el nombre de quien la hizo (columna **Cajero** de la hoja Ventas POS).
- Para permitir descuentos o anulaciones a los empleados, agrega en la hoja **Config** una fila con
  `POS_EMPLEADOS_DESCUENTO` = `SI` y/o `POS_EMPLEADOS_ANULAR` = `SI`.

## Qué incluye

- Búsqueda por código (completo, inicio, final o inicio+final como `0609`), nombre, modelo o color.
- Cobro con efectivo (calcula el cambio), transferencia, tarjeta o QR, descuento y **precio del envío** (🚚 Envío): se suma al total y sale en la factura, para que no quede nada aparte. Si facturas un pedido de la página que ya tiene envío, el monto aparece solo y lo puedes ajustar.
- El stock baja solo y la venta entra a tus Estadísticas; todo queda en la hoja **Ventas POS**.
- Facturas: ticket de supermercado (80 mm) y factura normal (carta/A4), con dirección, teléfono, fecha y hora.
- **Descargar la factura** al cobrar: botones **Imagen (PNG)**, **PDF** y **Compartir** (WhatsApp, etc.), en el formato que elijas (ticket o factura normal). También puedes marcar «Descargar la factura automáticamente al cobrar».
- Pedidos de la página para pasarlos al punto de venta y facturarlos.
- Facturas guardadas para reimprimir o anular.
- Los códigos de producto se generan en tu tienda principal (Herramientas → Códigos de productos).

## Si el ícono no aparece (sale una «P»)

1. En GitHub, entra a tu repositorio y confirma que **todos** los archivos de la carpeta están ahí (no subas el zip: GitHub no lo abre). Deben verse en la lista principal: `index.html`, `config.js`, `manifest.json`, `sw.js` y los 6 `pos-…`.
2. Abre en el navegador `https://TU-USUARIO.github.io/punto-de-venta/pos-192.png`. Debe verse el ícono de la caja registradora.
3. **Borra el acceso directo viejo** del celular y vuelve a agregarlo desde el navegador (Menú → Instalar app / Agregar a pantalla de inicio). Los celulares guardan el ícono con el que se instaló la primera vez.
4. Espera 1-2 minutos después de subir archivos nuevos (GitHub Pages tarda en publicar) y recarga la página.

Nota: la pestaña del navegador y la pantalla de inicio de sesión ya llevan el ícono incrustado, así que se ven aunque falte algún archivo. Para el ícono de la pantalla del celular sí hacen falta los archivos `pos-…`.

## Si algo falla

| Mensaje | Qué hacer |
|---|---|
| «Falta configurar config.js» | Pega tu URL en `API_URL`. |
| «No se pudo conectar con tu hoja de Google» | En la implementación, "Quién tiene acceso" debe ser **Cualquier persona**; revisa tu internet. |
| «El servidor no respondió como se esperaba» | La URL no es la de `/exec` o falta crear **Nueva versión** tras agregar `ApiPOS.gs`. |
| «Función no permitida» | Vuelve a pegar `ApiPOS.gs` completo y crea una nueva versión. |
| «Tu sesión terminó» | Vuelve a iniciar sesión (duran unas 6 horas). |
| En el celular aparece una **P** en vez del ícono | Faltan archivos en GitHub o se instaló antes de subirlos. Abre `https://TU-USUARIO.github.io/punto-de-venta/pos-192.png`: si dice «404», sube `pos-192.png`, `pos-512.png`, `pos-maskable-512.png`, `manifest.json` y `sw.js`. Luego **borra el acceso directo del celular** y vuelve a agregarlo (el celular guarda el ícono viejo). |
| No imprime | Permite ventanas emergentes y elige tu impresora (80 mm para el ticket). |
