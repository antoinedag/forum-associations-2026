const topics = new Set(['programme', 'stand', 'visite', 'accessibilite', 'autre']);
const maxBytes = 16_384;

const commonHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'self'; base-uri 'none'; frame-ancestors 'self'; form-action 'self'",
};

function respondError(message, status, headers = {}) {
  return Response.json({ error: message }, { status, headers: { ...commonHeaders, 'Cache-Control': 'no-store', ...headers } });
}

async function readJson(request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let length = 0;
  let text = '';
  try {
    for (let part = await reader.read(); !part.done; part = await reader.read()) {
      length += part.value.byteLength;
      if (length > maxBytes) return null;
      text += decoder.decode(part.value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

function contactFields(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const { name, email, topic, message } = Object.fromEntries(
    Object.entries(body).map(([field, value]) => [field, typeof value === 'string' ? value.trim() : '']),
  );
  if (!name || name.length > 80 || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  if (!topics.has(topic) || !message || message.length < 10 || message.length > 2000) return null;
  return { name, email, topic, message };
}

async function contact(request, url, saveMessage) {
  if (request.method !== 'POST') return respondError('Méthode non autorisée.', 405, { Allow: 'POST' });
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) return respondError('Origine non autorisée.', 403);
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return respondError('Format de message non pris en charge.', 415);
  }
  if (Number(request.headers.get('content-length')) > maxBytes) return respondError('Message trop volumineux.', 413);

  let fields;
  try {
    fields = contactFields(await readJson(request));
  } catch {
    return respondError('Le format du message est invalide.', 400);
  }
  if (!fields) return respondError('Vérifiez votre nom, votre e-mail, votre sujet et la longueur du message.', 400);

  const reference = crypto.randomUUID();
  await saveMessage({ reference, receivedAt: new Date().toISOString(), ...fields });
  return Response.json({ reference }, { status: 201, headers: { ...commonHeaders, 'Cache-Control': 'no-store' } });
}

export function createForumApp({ readAsset, saveMessage }) {
  return async (request) => {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/api/contact') return await contact(request, url, saveMessage);
      if (!['GET', 'HEAD'].includes(request.method)) return respondError('Méthode non autorisée.', 405, { Allow: 'GET, HEAD' });
      const asset = await readAsset(url.pathname);
      if (!asset) return respondError('Page introuvable.', 404);
      return new Response(request.method === 'HEAD' ? null : asset.content, {
        headers: { ...commonHeaders, 'Content-Type': asset.type },
      });
    } catch (error) {
      console.error('Erreur serveur Forum', error.name);
      return respondError('Service momentanément indisponible. Réessayez dans un instant.', 503);
    }
  };
}
