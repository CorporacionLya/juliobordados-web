import { onRequestGet as authHandler } from './functions/api/auth';
import { onRequestGet as callbackHandler } from './functions/api/callback';
import { onRequestPost as quoteHandler } from './functions/api/quote';

interface WorkerEnv {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  QUOTE_TO_EMAIL?: string;
  QUOTE_FROM_EMAIL?: string;
}

const DEFAULT_CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.google.com https://maps.google.com; img-src 'self' data: https:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self' https://challenges.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';";

const ADMIN_CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://unpkg.com; style-src 'self' 'unsafe-inline' https://unpkg.com; img-src 'self' data: blob: https:; connect-src 'self' https://api.github.com https://github.com; frame-ancestors 'none';";

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/auth' && request.method === 'GET') {
      return authHandler({ request, env });
    }

    if (url.pathname === '/api/callback' && request.method === 'GET') {
      return callbackHandler({ request, env });
    }

    if (url.pathname === '/api/quote' && request.method === 'POST') {
      return quoteHandler({ request, env });
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);

    headers.set('X-Frame-Options', 'DENY');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

    if (url.pathname.startsWith('/admin')) {
      headers.set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      headers.set('Content-Security-Policy', ADMIN_CSP);
    } else {
      headers.set('Cross-Origin-Opener-Policy', 'same-origin');
      headers.set('Content-Security-Policy', DEFAULT_CSP);
    }

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
