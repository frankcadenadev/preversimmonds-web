# Sitio web de Prever Simmonds y CIA Ltda. Profesionales de Seguros

Sitio web informativo de **Prever Simmonds y CIA Ltda. Profesionales de Seguros**, agencia de seguros con sede en La Dorada (Caldas) y una agencia en Puerto Boyacá (Boyacá). Presenta a la empresa, sus 13 líneas de seguros y sus canales de contacto. Los formularios de cotización y de asistencia dirigen al cliente a WhatsApp.

Desarrollado como parte de la práctica profesional de Ingeniería en Informática (periodo 2026-2).

- **Repositorio:** https://github.com/frankcadenadev/preversimmonds-web
- **Dominio previsto:** https://preversimmonds-web.netlify.app/
## Tecnologías

| Herramienta | Uso |
|---|---|
| [Astro](https://astro.build) 4.16 | Generador de sitios estáticos. Cada página se convierte en HTML al compilar |
| TypeScript | Datos tipados (catálogo de seguros, contacto) |
| CSS con variables | Estilos propios con una paleta de marca (`src/styles/global.css`) |
| Fontsource (Inter y Playfair Display) | Tipografías alojadas en el propio sitio, sin servicios externos |
| `@astrojs/sitemap` | Genera `sitemap-index.xml` |
| Netlify | Alojamiento y publicación automática desde GitHub |

No se usa ningún framework de interfaz (React, Vue). El sitio es informativo y la interactividad se resuelve con scripts pequeños, por lo que carga rápido y tiene una superficie de ataque mínima.

## Cómo ejecutarlo en tu computador

Requisitos: **Node.js 18.17 o superior** (se recomienda la versión 20) y Git.

```bash
npm install        # instala las dependencias (solo la primera vez)
npm run dev        # servidor de desarrollo en http://localhost:4321
npm run build      # genera el sitio final en la carpeta dist/
npm run preview    # sirve la carpeta dist/ para revisar el resultado real
```

`npm run preview` muestra lo que se generó con el último `npm run build`. Si cambias algo, vuelve a construir antes de revisar.

## Estructura del proyecto

```
public/                  Archivos que se publican tal cual
  images/                Logo y fotografías (equipo/, productos/)
  _headers               Cabeceras de seguridad (Netlify)
  robots.txt             Instrucciones para buscadores
  favicon.ico, ...       Íconos del sitio y imagen para compartir en redes
src/
  components/            Piezas reutilizables (encabezado, footer, formularios, secciones)
  data/
    seguros.ts           Catálogo de los 13 seguros (textos, preguntas frecuentes, íconos)
    contacto.ts          Teléfono, número de WhatsApp y armado del mensaje
  layouts/Layout.astro   Estructura común: etiquetas SEO, íconos, script de teléfono
  pages/                 Cada archivo es una ruta del sitio
  styles/global.css      Colores, tipografías y estilos globales
astro.config.mjs         Configuración (dominio, sitemap, precarga de enlaces)
```

## Páginas

| Ruta | Archivo | Contenido |
|---|---|---|
| `/` | `pages/index.astro` | Inicio |
| `/seguros` | `pages/seguros/index.astro` | Catálogo por categorías (personas, vehículos, empresas) |
| `/seguros/<seguro>` | `pages/seguros/[slug].astro` | Una página por seguro, generada desde `seguros.ts` |
| `/nosotros` | `pages/nosotros.astro` | Historia, valores y equipo |
| `/cotizar` | `pages/cotizar.astro` | Formulario de cotización por pasos |
| `/contacto` | `pages/contacto.astro` | Datos de contacto y formulario |
| `/asistencia` | `pages/asistencia.astro` | Qué hacer ante un siniestro |
| `/politica` | `pages/politica.astro` | Política de tratamiento de datos (Ley 1581 de 2012) |
| `/terminos` | `pages/terminos.astro` | Términos y condiciones |
| `/404` | `pages/404.astro` | Página de error |

## Cómo actualizar el contenido

- **Textos de un seguro:** `src/data/seguros.ts`. Cada seguro tiene resumen, coberturas, a quién va dirigido y preguntas frecuentes. Para agregar uno nuevo, copia un bloque existente y cambia el `slug`; la página se genera sola. El sitio no publica precios porque dependen de cada aseguradora.
- **Teléfono y WhatsApp:** `src/data/contacto.ts` (`phone` y `whatsappNumber`). El teléfono también aparece escrito directamente en `Header.astro`, `CTABanner.astro`, `pages/seguros/[slug].astro` y el pie de página (`Footer.astro`); si cambia, actualízalo en esos cuatro archivos.
- **Equipo:** lista `team` en `src/components/TeamSection.astro`. Para agregar una foto, guárdala en `public/images/equipo/` y añade `photo: 'nombre.jpg'` a la persona. Sin foto se muestran las iniciales. Los nombres de archivo deben coincidir exactamente, incluidas mayúsculas, porque el servidor distingue entre ellas.
- **Fotos de las tarjetas de inicio:** `src/components/ProductLines.astro` y `public/images/productos/`.
- **Redes sociales:** enlaces en `src/components/Footer.astro` y `src/components/ContactInfoCard.astro`.
- **Datos legales** (razón social, NIT, dirección, correo y fecha de vigencia): constantes al inicio de `pages/politica.astro` y `pages/terminos.astro`. Si se cambia el contenido, se debe actualizar también la fecha de vigencia.
- **Colores y tipografías:** variables al inicio de `src/styles/global.css`.

## Cómo funcionan los formularios

El sitio no tiene servidor propio. Al enviar el formulario de cotización o de contacto, el navegador abre WhatsApp (`wa.me`) con un mensaje ya escrito con los datos del cliente, dirigido al número de `contacto.ts`. El cliente debe aceptar la autorización de tratamiento de datos antes de enviar.

Los campos de teléfono solo aceptan números (y un `+` inicial) y exigen mínimo 7 dígitos. Esa validación está en un único script en `Layout.astro` y aplica a todos los formularios.

## SEO y seguridad

- **SEO:** título, descripción, URL canónica, Open Graph, Twitter Card y datos estructurados (`InsuranceAgency`) en `Layout.astro`. Mapa del sitio automático y `robots.txt`. La página 404 no se indexa.
- **Cabeceras de seguridad** (`public/_headers`): política de seguridad de contenido (CSP), `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` y HSTS. Se verificó que ninguna página genere violaciones de la CSP.
- **Datos personales:** cumple con la Ley 1581 de 2012 mediante política publicada y casilla de autorización en los formularios.
- **Sin cookies de seguimiento:** el sitio no usa analítica ni cookies de terceros. Si se agrega Google Analytics u otra herramienta, hay que actualizar la política de datos y añadir un aviso de cookies.
- **Fuentes alojadas en el propio sitio:** no se envían datos de los visitantes a servicios externos de tipografías.

## Publicación

El sitio se aloja en Netlify, conectado a la rama `main` de este repositorio:

1. Se edita el código y se hace `git add .`, `git commit` y `git push`.
2. Netlify detecta el cambio, ejecuta `npm run build` y publica la carpeta `dist/` en uno o dos minutos.
3. Si un despliegue falla, Netlify mantiene publicada la última versión que funcionó y muestra el error en la sección *Deploys*.

Configuración en Netlify: comando de construcción `npm run build`, carpeta de publicación `dist`. Si el error menciona la versión de Node, agregar la variable `NODE_VERSION` con valor `20`.

- **Sitio publicado:** https://preversimmonds-web.netlify.app/ (alojado en Netlify, sin indexación en buscadores)

## Decisiones de diseño

- **Sitio estático y sin backend:** es informativo, así que no necesita base de datos ni servidor. Esto reduce costos y riesgos de seguridad.
- **Formularios hacia WhatsApp:** es el canal con el que la empresa ya atiende a sus clientes.
- **Catálogo en `seguros.ts`:** los 13 seguros se definen una sola vez como datos. Las páginas individuales, el catálogo y los formularios se generan desde ahí, lo que evita repetir contenido.
- **Sin precios:** la empresa trabaja con varias aseguradoras y los valores cambian según cada una.
- **Navegación suave:** se usa `ViewTransitions` de Astro para pasar entre páginas sin recargar por completo.

## Pendientes y mejoras futuras

- Enrutar cada cotización y cada reporte de siniestro al asesor del ramo correspondiente.
- Secciones de blog o noticias, testimonios y certificaciones, que dependen de contenido real de la empresa.
- Correos y datos de contacto específicos por área.
- Estadísticas de visitas (con su aviso de cookies correspondiente).

## Autoría

Desarrollado por Frank Esteban Cadena Camacho, estudiante de Ingeniería en Informática, como parte de su práctica profesional en Prever Simmonds y CIA Ltda. Profesionales de Seguros.