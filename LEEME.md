# Punto de venta en GitHub — guía paso a paso

Esta carpeta es **solo el punto de venta**, como página aparte. Se conecta a tu hoja de Google
(la misma de tu tienda) mediante tu Apps Script. Los productos, el stock, las facturas y los códigos
siguen guardándose en tu Google Sheets, así que todo queda sincronizado con tu tienda.

Archivos:

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página del punto de venta |
| `config.js` | Aquí pegas la URL de tu Apps Script (lo único que debes editar) |
| `ApiPOS.gs` | Va en tu Apps Script (viene aparte, fuera de esta carpeta) |

---

## PARTE 1 — Preparar tu Apps Script (una sola vez)

1. Abre tu hoja de Google → **Extensiones → Apps Script**.
2. Confirma que ya tienes estos archivos: `Code`, `Seguridad`, `PuntoVenta`, `Deudas`, `Inverciones`.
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
4. Arrastra **`index.html`** y **`config.js`** (ya editado). Pulsa **Commit changes**.
5. Ve a **Settings → Pages**.
   - **Source:** Deploy from a branch
   - **Branch:** `main` y carpeta `/ (root)` → **Save**
6. Espera 1–2 minutos y recarga. Arriba aparecerá tu dirección:
   `https://TU-USUARIO.github.io/punto-de-venta/`

## PARTE 4 — Usarlo

1. Abre esa dirección, entra con tu usuario y contraseña de administrador
   (y el código de 2 pasos si lo tienes activado).
2. En el celular: menú del navegador → **Agregar a pantalla de inicio**, para abrirlo como una app.
3. Para actualizar la página en el futuro, vuelve a subir el archivo cambiado a GitHub (Add file → Upload files).

---

## Qué incluye

- Búsqueda por código (completo, inicio, final o inicio+final como `0609`), nombre, modelo o color.
- Cobro con efectivo (calcula el cambio), transferencia, tarjeta o QR, y descuento.
- El stock baja solo y la venta entra a tus Estadísticas; todo queda en la hoja **Ventas POS**.
- Facturas: ticket de supermercado (80 mm) y factura normal (carta/A4), con dirección, teléfono, fecha y hora.
- Pedidos de la página para pasarlos al punto de venta y facturarlos.
- Facturas guardadas para reimprimir o anular.
- Los códigos de producto se generan en tu tienda principal (Herramientas → Códigos de productos).

## Si algo falla

| Mensaje | Qué hacer |
|---|---|
| «Falta configurar config.js» | Pega tu URL en `API_URL`. |
| «No se pudo conectar con tu hoja de Google» | En la implementación, "Quién tiene acceso" debe ser **Cualquier persona**; revisa tu internet. |
| «El servidor no respondió como se esperaba» | La URL no es la de `/exec` o falta crear **Nueva versión** tras agregar `ApiPOS.gs`. |
| «Función no permitida» | Vuelve a pegar `ApiPOS.gs` completo y crea una nueva versión. |
| «Tu sesión terminó» | Vuelve a iniciar sesión (duran unas 6 horas). |
| No imprime | Permite ventanas emergentes y elige tu impresora (80 mm para el ticket). |
