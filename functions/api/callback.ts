interface Env {
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
}

function getCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return null;
}

function renderPopupResponse(status: 'success' | 'error', payload: Record<string, string>) {
  const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
  const statusText =
    status === 'error'
      ? `Error: ${payload.message || 'No se pudo iniciar sesión.'}`
      : 'Completando inicio de sesión...';

  const html = `<!doctype html>
<html lang="es">
  <head><meta charset="utf-8" /><title>Autenticación GitHub</title></head>
  <body style="font-family: system-ui, sans-serif; padding: 24px;">
    <p id="status">${statusText.replaceAll('<', '&lt;').replaceAll('>', '&gt;')}</p>
    <script>
      (function () {
        var msg = ${JSON.stringify(message)};
        var sent = false;
        function sendAuth(targetOrigin) {
          if (sent || !window.opener) return;
          sent = true;
          window.opener.postMessage(msg, targetOrigin || window.location.origin);
          setTimeout(function () { window.close(); }, 300);
        }
        function receiveMessage(e) {
          if (e.origin !== window.location.origin) return;
          window.removeEventListener('message', receiveMessage, false);
          sendAuth(e.origin);
        }
        window.addEventListener('message', receiveMessage, false);
        if (window.opener) {
          window.opener.postMessage('authorizing:github', window.location.origin);
          setTimeout(function () { sendAuth(window.location.origin); }, 500);
        } else {
          document.getElementById('status').textContent =
            'No se detectó la ventana principal (/admin). Cierra esta ventana e intenta de nuevo.';
        }
      })();
    </script>
  </body>
</html>`;

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }) => {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const savedState = getCookie(request.headers.get('Cookie'), 'decap_oauth_state');

  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return renderPopupResponse('error', {
      message: 'Faltan GITHUB_CLIENT_ID o GITHUB_CLIENT_SECRET en Cloudflare.',
    });
  }

  if (!code || !state || !savedState || state !== savedState) {
    return renderPopupResponse('error', {
      message: 'Estado OAuth inválido o expirado. Cierra esta ventana e intenta nuevamente.',
    });
  }

  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: env.GITHUB_CLIENT_ID,
        client_secret: env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${url.origin}/api/callback`,
      }),
    });

    const data = (await tokenRes.json()) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };

    if (!data.access_token) {
      return renderPopupResponse('error', {
        message: data.error_description || data.error || 'No se pudo obtener el token de GitHub.',
      });
    }

    return renderPopupResponse('success', {
      token: data.access_token,
      provider: 'github',
    });
  } catch {
    return renderPopupResponse('error', {
      message: 'Error de red al validar con GitHub.',
    });
  }
};
