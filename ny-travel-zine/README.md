# New York · Travel Zine

Revista digital de nuestro viaje a Nueva York (noviembre 2026), con efecto de pasar páginas.
HTML + CSS + JS puro, sin build. Usa [StPageFlip](https://github.com/Nodlik/StPageFlip) (incluido en `js/`).

## Ver online (GitHub Pages)

1. Subí esta carpeta a un repo de GitHub.
2. En el repo: **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Elegí la rama `main` y la carpeta `/ (root)` → **Save**.
4. En un minuto queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Ver en tu compu

```bash
python3 -m http.server 8000
# abrí http://localhost:8000
```

## Estructura

```
index.html        páginas de la revista (un <div class="page"> por página)
css/style.css     estilos
js/main.js        navegación, teclado, pantalla completa
js/page-flip.browser.js   librería de efecto de páginas
img/              páginas en WebP
```

## Cambiar el orden o reemplazar páginas

- **Orden:** mové los bloques `<div class="page">` en `index.html`. La primera y la última llevan `data-density="hard"` (tapas rígidas).
- **Reemplazar una página:** sobrescribí el archivo de `img/` manteniendo el nombre. Proporción recomendada: 1398 × 2000 px.
- **Agregar páginas:** sumá un `<div class="page">` nuevo y poné los nombres en el arreglo `PAGES` de `js/main.js`. Usá una cantidad **par** de páginas para que la contratapa cierre bien.

## Controles

Deslizar o tocar los bordes · flechas ← → · Inicio / Fin · botón de pantalla completa.
