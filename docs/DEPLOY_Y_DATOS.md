# Checklist de Puesta en Producción — JulioBordados

## 1. Reemplazar datos reales de la empresa
1. Edita `src/data/site.ts`:
   - `whatsappNumber`, `whatsappDisplay`, `email`, `phone`, `address`, `hours`
   - `scheduleUrl` (tu enlace de Calendly / Google Calendar)
   - `mapEmbedUrl` (iframe de Google Maps de tu taller/oficina)
   - `CLIENT_LOGOS` y `RECENT_PROJECTS`
2. Coloca tu logo oficial en `public/` y enlázalo en `src/components/Header.astro` y `src/components/Footer.astro`.
3. Coloca tus fotos y clips cortos `.mp4` reales del taller en `public/media/` y actualiza `src/data/gallery.ts`.

## 2. Importar catálogo masivo desde Excel
1. Abre `data/catalogo-plantilla.csv` en Excel (separador `;`, codificación UTF-8).
2. Llena tus productos (puedes colocar de 2 a 4 rutas de imágenes separadas por `|`, por ejemplo `/images/products/polo-1.webp|/images/products/polo-2.webp`).
3. Ejecuta:
   ```bash
   npm run import:products -- data/catalogo-plantilla.csv
   ```
4. Verifica que todo compile sin errores:
   ```bash
   npm run build
   ```

## 3. Despliegue en Cloudflare Pages y Seguridad
1. Sube el proyecto a un repositorio privado en tu cuenta de **GitHub** (con 2FA activado).
2. En **Cloudflare Pages**, conecta el repositorio con:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Configura las variables de entorno en Cloudflare Pages:
   - `PUBLIC_TURNSTILE_SITE_KEY`
   - `TURNSTILE_SECRET_KEY`
   - `RESEND_API_KEY`
   - `QUOTE_TO_EMAIL`
   - `QUOTE_FROM_EMAIL`
4. En **Cloudflare DNS & SSL/TLS**:
   - Activa SSL en modo **Full (Strict)** y **Always Use HTTPS**.
   - Configura los registros **SPF, DKIM y DMARC** indicados por Resend.
   - Crea una regla de **WAF Rate Limiting** para `POST /api/quote` (ej. máx. 5 peticiones/minuto por IP).
5. Para usar el panel visual `/admin` (Decap CMS):
   - Actualiza `repo:` y `base_url:` en `public/admin/config.yml` con tu repositorio de GitHub y tu URL pública.
   - Crea una **GitHub OAuth App** (*Settings → Developer settings → OAuth Apps*) con *Authorization callback URL* apuntando a `https://tu-dominio/api/callback`.
   - Agrega `GITHUB_CLIENT_ID` y `GITHUB_CLIENT_SECRET` en las variables de entorno de Cloudflare Pages (los endpoints `functions/api/auth.ts` y `functions/api/callback.ts` ya están listos).
