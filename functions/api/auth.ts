interface Env {
  GITHUB_CLIENT_ID?: string;
}

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }) => {
  if (!env.GITHUB_CLIENT_ID) {
    return Response.json(
      { error: 'Falta configurar GITHUB_CLIENT_ID en Cloudflare Pages.' },
      { status: 500 }
    );
  }

  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const redirectUri = `${url.origin}/api/callback`;

  const githubAuthUrl = new URL('https://github.com/login/oauth/authorize');
  githubAuthUrl.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
  githubAuthUrl.searchParams.set('redirect_uri', redirectUri);
  githubAuthUrl.searchParams.set('scope', 'repo,user');
  githubAuthUrl.searchParams.set('state', state);

  const isHttps = url.protocol === 'https:';
  const cookie = `decap_oauth_state=${state}; Path=/api/callback; HttpOnly; SameSite=Lax; Max-Age=600${
    isHttps ? '; Secure' : ''
  }`;

  return new Response(null, {
    status: 302,
    headers: {
      Location: githubAuthUrl.toString(),
      'Set-Cookie': cookie,
    },
  });
};
