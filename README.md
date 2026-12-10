# JulioBordados — Sitio Web Catálogo B2B & Servicio de Bordado Industrial

Sitio estático ultrarrápido construido con **Astro 5**, **Islas en React**, **Tailwind CSS v4** y **Cloudflare Pages Functions**.

## Características principales
- **Catálogo B2B con 35 categorías en 3 niveles** (`src/data/categories.ts`) y buscador/filtros interactivos en React (`src/components/CatalogBrowser.tsx`).
- **Fichas de producto en Markdown** (`src/content/products/*.md`) con validación estricta vía Astro Content Collections, galería de 2 a 4 imágenes y `schema.org/Product`.
- **Carrito de cotización** (`src/lib/quoteCart.ts` + `src/components/QuoteCartForm.tsx`) sin pagos en línea: envía resumen estructurado por **WhatsApp** y **correo transaccional** con protección **Cloudflare Turnstile**.
- **Enfoque en Servicio de Bordado a Gran Cantidad**: secciones dedicadas en Home, Personalización y ficha de maquila de bordado para reforzar calidad y capacidad productiva.
- **SEO Técnico y Seguridad**: `@astrojs/sitemap`, `robots.txt`, `schema.org` (`Organization`, `Product`), `_redirects` para migración 301 desde WordPress y `_headers` con CSP/HSTS.

## Comandos locales
```bash
npm install
npm run dev
npm run build
```

## Variables de entorno (Cloudflare Pages)
- `PUBLIC_TURNSTILE_SITE_KEY`: Clave pública de Cloudflare Turnstile.
- `TURNSTILE_SECRET_KEY`: Clave secreta de Cloudflare Turnstile (para `functions/api/quote.ts`).
- `RESEND_API_KEY`: API key de Resend para envío de correos.
- `QUOTE_TO_EMAIL`: Correo comercial receptor de cotizaciones.
- `QUOTE_FROM_EMAIL`: Remitente verificado en Resend.
