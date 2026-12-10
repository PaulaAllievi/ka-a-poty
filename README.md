# Ka'a Poty Yoga Studio

Sitio estático del estudio de yoga **Ka'a Poty**, reconstruido a partir del proyecto de Webflow
(`yoga-studio-kaapoty`). HTML, CSS y JS puros, sin dependencias ni build.

## Estructura

```
index.html        Página Home
css/base.css      Reset, navbar responsive y variantes del botón
css/styles.css    Clases del sitio generadas desde los estilos de Webflow (incluye breakpoints)
css/global.css    Contenido del componente "Global styles"
js/main.js        Menú mobile
```

## Verlo en local

Abrí `index.html` en el navegador, o levantá un servidor:

```bash
python3 -m http.server 8000
```

## Cómo se generó

No se usó el export de código de Webflow (requiere plan pago). El contenido se tomó con la API de Webflow:

- Estructura y textos de la página **Home**: árbol de elementos.
- Estilos: las 166 reglas de las clases del sitio, en los breakpoints desktop, tablet (991px),
  mobile horizontal (767px) y mobile vertical (479px). Los colores son variables CSS
  (`--mostaza`, `--green-600`, `--beige-500`, etc.).
- Íconos: los SVG de los embeds.

### Diferencias con el sitio en Webflow

- **Imágenes**: se cargan desde el CDN de Webflow (`s3.amazonaws.com/webflow-prod-assets/...`).
  Si se da de baja el sitio en Webflow, conviene descargarlas a una carpeta `images/` y cambiar las rutas.
- **Variantes del botón** (Mostaza, Secondary, Beige, Border): la API no expone sus estilos, así que
  están recreadas en `css/base.css` con la paleta del sitio. Pueden diferir un poco del original.
- **Navbar**: el menú hamburguesa de Webflow se reemplazó por `js/main.js`.
- **Interacciones/animaciones** de Webflow no están incluidas.
- La página **Styleguide** (borrador) no se exportó.
- Los links (`#`) quedan igual que en Webflow: todavía no apuntan a ningún lado.
