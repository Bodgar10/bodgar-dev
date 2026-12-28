# bodgar.dev

Hub de Bodgar Espinosa. HTML estático, sin build ni framework.

```
index.html           hub (español)
talleres/            taller de IA: qué es, temario, fechas y registro
assets/hub/          estilos y animación del hub; hub.css y hub.js los comparte /talleres/
assets/styles.css    hoja de /plataformas/ y /privacidad/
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

**Cambiar la fecha del taller:** busca `EDICION` en `talleres/index.html` y `talleres/talleres.js`,
y `data-hasta` en `index.html`. Al pasar la fecha, las dos páginas la ocultan solas y muestran
"Próximamente, nuevas fechas". El registro abre WhatsApp con el mensaje escrito; no guarda datos.

La landing de mantenimiento de apps (`/` y `/es/`) se retiró el 28-dic-2026; está en el
historial de git, en el commit anterior a ese cambio.

## /aom/x7k2/ — Torneo de los Dioses (Age of Mythology)

Página privada (sin enlaces desde el sitio, `noindex`) para un torneo amateur
entre amigos. HTML/CSS/JS sueltos en `aom/x7k2/`, sin el rastreador `t.js`.
Datos en el proyecto de Supabase de Rally, esquema privado `aom`:
ver `supabase/aom/001_torneo.sql` (incluye cómo armar la liga y capturar resultados).

## /game-awards/ — Mis Game Awards 2026

Página privada (sin enlaces desde el sitio, `noindex`). HTML/CSS/JS sueltos en
`game-awards/`: portada, "alfombra roja" con los 29 juegos del año (cada uno con
su escena animada: colores, adornos y partículas en `D` y `fx` de `goty.js`),
reglas, boleta de 6 categorías y resultados que se destapan. Los votos se guardan
en `localStorage` del navegador (`goty2026-boleta`) y se copian con "Copiar mi boleta".
Los datos de cada juego están en el arreglo `G` al inicio de `goty.js`.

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

### lamagiadeodette.com/paola-rodrigo/ — Boda de Paola & Rodrigo (18 de febrero de 2027)

Privada (`noindex`). `erase-una-fiesta/paola-rodrigo/`: `index.html`, `fonts/`, `img/`
(sobre de la portada, textura de papel, pétalos y ramita en WebP) y `og.jpg`.
Sobre café con doble encaje que se arruga y brilla al tocarlo, lacre que se rompe,
carta de algodón y pétalos de rosa que se pueden tocar. Ligas personales con pases:
`#nombre-del-invitado-N` (ej. `#familia-hernandez-lopez-4`) o la lista `INVITADOS`
del código. El WhatsApp para confirmar (`WA`) sigue vacío hasta que lo den.

### lamagiadeodette.com/lucy-fest/ — Lucy Fest, versión girly (misma clienta)

Segunda propuesta para la clienta; `/lucia/` se queda como la primera. Privada
(`noindex`). `erase-una-fiesta/lucy-fest/`: `index.html`, `fondo.jpg` (collage) y
`og.jpg`. La música se toma de `../lucia/musica/atomic.mp3`. Acepta
`?para=Nombre` (o `#para-Nombre`) para saludar al invitado y llenar su boleto.

