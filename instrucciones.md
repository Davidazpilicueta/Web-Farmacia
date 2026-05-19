# Instrucciones — Landing Page Farmacia Vero Salvador

## Descripción del Proyecto

Landing page profesional y moderna para la **Farmacia Vero Salvador** (Zaragoza), desarrollada en HTML5 semántico, CSS3 Vanilla y JavaScript Vanilla. El objetivo es ofrecer una presencia online atractiva, accesible y optimizada, que refleje la identidad de la farmacia y facilite el contacto con los clientes.

---

## Estructura de la Web

### Secciones Implementadas

1. **Header / Navegación**
   - Logo con ícono de cruz farmacéutica + nombre en dos líneas
   - Menú horizontal en desktop; menú lateral deslizante en mobile
   - Enlace rápido de teléfono (visible en desktop)
   - Header sticky que cambia de fondo al hacer scroll (`class="scrolled"`)
   - Enlace activo automático según la sección visible en pantalla

2. **Hero Section**
   - Fondo degradado verde esmeralda con patrón punteado
   - Badge animado con indicador de estado
   - Título con keyword en color dorado, subtítulo y dos CTA
   - Cruz farmacéutica SVG giratoria como elemento visual derecho
   - Tarjetas flotantes con información destacada
   - Contadores animados (años, clientes, servicios)
   - Flecha de scroll hacia la siguiente sección

3. **Sobre Nosotros**
   - Layout de dos columnas: imagen + contenido
   - Badge de "más de 15 años de experiencia" sobre la imagen
   - Grid de valores con iconos (SVG inline)
   - Texto descriptivo de la farmacia y su equipo
   - CTA a la sección de contacto

4. **Servicios**
   - Grid de 8 tarjetas responsivo (4 → 3 → 2 → 1 columna)
   - Cada tarjeta: ícono SVG, título y descripción
   - Efecto hover: elevación + borde superior + ícono invertido
   - Animación en cascada al entrar en viewport

5. **Galería**
   - Grid dinámico con ítems de tamaños variados (algunos span 2)
   - Filtros por categoría: Todos / Instalaciones / Productos / Equipo
   - Efecto overlay verde al hover con lupa
   - Lightbox modal completo: zoom, navegación prev/next, teclado, swipe
   - Soporte para imágenes CSS placeholder o imágenes reales

6. **Contacto**
   - Layout de dos columnas: información + formulario
   - Datos: dirección, teléfono, email, horario (con iconos SVG)
   - Formulario con 4 campos: nombre, email, teléfono, mensaje
   - Validación en tiempo real + al submit
   - Estados visuales: error (rojo), éxito (verde), focus
   - Mapa de Google Maps embebido con iframe
   - Redes sociales con íconos SVG

7. **Footer**
   - Grid de 4 columnas: marca + descripción / navegación / servicios / contacto
   - Redes sociales con hover colorido
   - Barra inferior con copyright y enlaces legales
   - Fondo oscuro (verde muy oscuro) coherente con la marca

---

## Paleta de Colores Utilizada

| Variable                   | Valor     | Uso                                   |
|----------------------------|-----------|---------------------------------------|
| `--color-primary`          | `#006B3F` | Verde esmeralda principal             |
| `--color-primary-dark`     | `#004A2D` | Verde oscuro, hover, fondos           |
| `--color-primary-light`    | `#00A651` | Verde brillante, estados activos      |
| `--color-primary-pale`     | `#E8F5ED` | Verde muy claro, fondos suaves        |
| `--color-accent`           | `#E8A820` | Dorado/ámbar, CTAs y badges           |
| `--color-accent-dark`      | `#C8861A` | Dorado oscuro, hover CTAs             |
| `--color-bg-dark`          | `#1A2B22` | Footer y fondos oscuros               |
| `--color-text-primary`     | `#1A2B22` | Texto principal                       |
| `--color-text-secondary`   | `#4A5E54` | Texto secundario                      |
| `--color-white`            | `#FFFFFF` | Fondos y texto sobre oscuro           |

---

## Tipografía

| Tipo         | Fuente      | Pesos             | Usos                                     |
|--------------|-------------|-------------------|------------------------------------------|
| **Heading**  | Poppins     | 300, 500, 600, 700 | Títulos, navbar, botones, labels        |
| **Body**     | Open Sans   | 300, 400, 600     | Párrafos, descripciones, formularios     |

Tamaños fluidos con `clamp()` para máxima legibilidad en todos los dispositivos.
Cargadas desde Google Fonts con `preconnect` para performance.

---

## Funcionalidades JavaScript

| Módulo          | Archivo            | Funcionalidades                                                              |
|-----------------|--------------------|------------------------------------------------------------------------------|
| Navegación      | `navigation.js`    | Hamburguesa, mobile nav, header scroll, smooth scroll, enlace activo        |
| Animaciones     | `animations.js`    | IntersectionObserver, fade-in en cascada, contadores, filtros galería       |
| Formulario      | `form.js`          | Validación tiempo real, validación submit, estados visuales, envío simulado |
| Principal       | `main.js`          | Scroll-to-top, lightbox modal, swipe móvil, lazy loading polyfill           |

### Detalles técnicos

- **Intersection Observer API**: animaciones de entrada sin `scroll` listeners costosos
- **requestAnimationFrame**: contador animado con easing `easeOutQuad` suave
- **Validación regex**: email (RFC-compliant simplificado) y teléfono español (+34)
- **Lightbox**: navegación por teclado (←/→/Esc) y swipe táctil
- **Sin jQuery ni librerías externas**: código 100% Vanilla JS modular en IIFEs

---

## Instalación y Uso

### Requisitos Previos

- **Node.js** v14 o superior
- **NPM** v6 o superior

### Pasos de Instalación

```bash
# 1. Clonar o descargar el proyecto
git clone https://github.com/tu-usuario/farmacia-vero-salvador.git
# O simplemente abrir la carpeta descargada

# 2. Instalar dependencias de desarrollo
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

El sitio estará disponible en: **http://localhost:3000**

### Comandos Disponibles

| Comando          | Descripción                                                            |
|------------------|------------------------------------------------------------------------|
| `npm run dev`    | Servidor local con live-reload en puerto 3000                         |
| `npm run build`  | Concatena CSS y JS en `dist/`, copia assets y genera `dist/index.html`|
| `npm run watch`  | Reconstruye automáticamente al guardar cambios en CSS o JS            |

---

## Estructura de Archivos

```
farmacia-vero-salvador/
├── package.json               # Dependencias y scripts NPM
├── instrucciones.md           # Este archivo
├── README.md                  # Guía de inicio rápido
├── scripts/
│   └── build.js               # Script de build (concatena y copia)
├── src/                       # Código fuente (desarrollo)
│   ├── index.html             # HTML principal con todas las secciones
│   ├── css/
│   │   ├── reset.css          # CSS Reset moderno
│   │   ├── variables.css      # Custom Properties (colores, fuentes, etc.)
│   │   ├── main.css           # Estilos de todas las secciones
│   │   └── responsive.css     # Media queries (mobile first)
│   ├── js/
│   │   ├── navigation.js      # Header, hamburguesa, smooth scroll
│   │   ├── animations.js      # Scroll animations, contadores, filtros
│   │   ├── form.js            # Validación formulario de contacto
│   │   └── main.js            # Scroll-to-top, lightbox, inicialización
│   ├── images/                # Imágenes del proyecto (agregar aquí)
│   └── assets/                # Fuentes locales, iconos, etc.
└── dist/                      # Producción (generado con npm run build)
    ├── index.html
    ├── css/styles.css         # CSS concatenado
    ├── js/bundle.js           # JS concatenado
    ├── images/
    └── assets/
```

---

## Imágenes

El proyecto usa **placeholders CSS** por defecto. Para añadir imágenes reales:

1. Guardar las imágenes en `src/images/`
2. En `src/index.html`, reemplazar los elementos `<div class="gallery__placeholder">` por `<img src="images/tu-imagen.jpg" alt="Descripción" loading="lazy">`
3. Para la sección "Sobre Nosotros", reemplazar `<div class="about__img-placeholder">` por `<img src="images/about.jpg" alt="Equipo Farmacia Vero Salvador" class="about__img">`

**Tamaños recomendados:**
- Hero: 1920×1080px (si se usa imagen)
- About: 600×520px
- Galería normal: 400×300px
- Galería destacada (span-2): 800×450px

---

## Optimizaciones Aplicadas

- **Preconnect** a Google Fonts para carga más rápida de fuentes
- **`loading="lazy"`** en imágenes de galería
- **Intersection Observer** en lugar de scroll listeners (mejor performance)
- **`will-change: transform`** implícito por CSS transitions (compositing)
- **CSS Custom Properties**: un solo fichero de variables centraliza todos los estilos
- **`requestAnimationFrame`** para animaciones fluidas de contadores
- **IIFE** en JS: scope aislado, sin polución del global namespace
- **`passive: true`** en scroll listeners
- **CSS Grid + Flexbox** nativo: sin librerías de layout

---

## Responsive Breakpoints

| Breakpoint  | Rango           | Cambios principales                                   |
|-------------|-----------------|-------------------------------------------------------|
| Mobile S    | 0 – 480px       | CTA en columna, galería 1 col, footer legal en col   |
| Mobile      | 481 – 768px     | Galería 2 col, servicios 1 col, hero centrado        |
| Tablet      | 769 – 1024px    | Menú lateral, hero 1 col, about/contact 1 col        |
| Desktop     | 1025 – 1399px   | Layout completo, servicios 3 col, galería 3 col      |
| Large       | ≥ 1400px        | Container wider, servicios 4 col                     |

---

## Notas Técnicas

- **Formulario**: la función `sendForm()` simula un POST con `setTimeout`. Para activar el envío real, integrar con un backend (PHP `mail()`, Node/Express, EmailJS, Formspree, etc.).
- **Google Maps**: el iframe usa la dirección de búsqueda como placeholder. Reemplazar con las coordenadas reales o una API key propia.
- **SVG Icons**: todos los iconos son SVG inline para máximo control y sin peticiones extra.
- **Fuentes**: si se prefiere carga local, descargar Poppins y Open Sans y declarar `@font-face` en `variables.css`.

---

## Próximos Pasos / Mejoras Futuras

- [ ] Integrar formulario con backend real (PHP Mailer / EmailJS / Formspree)
- [ ] Reemplazar placeholders por fotografías reales de la farmacia
- [ ] Añadir sección de Blog con tarjetas de artículos
- [ ] Implementar cookie banner (GDPR / LOPD)
- [ ] Añadir Schema.org markup (Pharmacy, LocalBusiness) para SEO
- [ ] Optimizar imágenes con WebP + srcset responsive
- [ ] Añadir sección de marcas/laboratorios colaboradores
- [ ] Implementar PWA básico (manifest + service worker)
- [ ] A/B testing de CTAs para optimizar conversión
