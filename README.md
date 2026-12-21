# bodgar.dev

Landing page. Static HTML, no build step, no framework.

```
index.html        English (canonical)
es/index.html     Spanish
assets/styles.css shared stylesheet
assets/           CV, favicon, photo, OG image
```

## Local preview

```sh
python3 -m http.server 8080
# http://localhost:8080
```

## Deploy

Cloudflare Pages, connected to this repo. Build command: none.
Output directory: `/` (repo root). Custom domain: `bodgar.dev`.

## Editing

Copy changes must be made in **both** `index.html` and `es/index.html`.

## /aom/x7k2/ — Torneo de los Dioses (Age of Mythology)

Página privada (sin enlaces desde el sitio, `noindex`) para un torneo amateur
entre amigos. HTML/CSS/JS sueltos en `aom/x7k2/`, sin el rastreador `t.js`.
Datos en el proyecto de Supabase de Rally, esquema privado `aom`:
ver `supabase/aom/001_torneo.sql` (incluye cómo armar la liga y capturar resultados).

## /bodgar-31/ — Invitación de cumpleaños (Tepoz Open 31)

Página privada (sin enlaces desde el sitio, `noindex`), igual que `/xv-azul/`.
Todo en `bodgar-31/`: `index.html` (los datos editables están en `CONFIG` al
final), `fotos/` y `og2.jpg` (vista previa 1200×630 para WhatsApp).

## /erase-una-fiesta/ — La magia de Odette (lamagiadeodette.com)

Página de invitaciones digitales, publicada en su propio dominio por el Worker
`lamagiadeodette` (mismo repo, carpeta raíz `erase-una-fiesta`). Dominio en
Akky con nameservers de Cloudflare. En bodgar.dev, `_redirects` manda la
portada a lamagiadeodette.com; `og.png` y `ejemplos/` siguen aquí.

### lamagiadeodette.com/lucia/ — Invitación de Lucia (9 de enero de 2027)

Privada (`noindex`). Todo en `erase-una-fiesta/lucia/`: `index.html`, `fondo.jpg`
(esferas disco) y `og2.jpg` (vista previa 1200×630 para WhatsApp). Gafete VIP que
se voltea, cuenta regresiva, detalles con Google Maps / Waze / Apple Maps y
calendario, sobre con lacre que se abre al llegar al centro y boleto que arma el
mensaje de confirmación para WhatsApp (55 3564 9982).

### lamagiadeodette.com/lucy-fest/ — Lucy Fest, versión girly (misma clienta)

Segunda propuesta para la clienta; `/lucia/` se queda como la primera. Privada
(`noindex`). `erase-una-fiesta/lucy-fest/`: `index.html`, `fondo.jpg` (collage) y
`og.jpg`. La música se toma de `../lucia/musica/atomic.mp3`. Acepta
`?para=Nombre` (o `#para-Nombre`) para saludar al invitado y llenar su boleto.

