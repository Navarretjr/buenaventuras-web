// Dónde avisar de un fallo de seguridad (RFC 9116). Caduca a los 6 meses
// de cada compilación, así que se renueva sola al publicar.
import type { APIRoute } from 'astro';
import { SITIO } from '../../config';
export const GET: APIRoute = ({ site }) => {
  if (!SITIO.email) return new Response('# PENDIENTE: falta el correo en src/config.ts\n');
  const caduca = new Date(Date.now() + 180 * 864e5).toISOString().replace(/\.\d+Z$/, 'Z');
  return new Response(`Contact: mailto:${SITIO.email}\nExpires: ${caduca}\nPreferred-Languages: es, en\nCanonical: ${new URL('/.well-known/security.txt', site)}\n`);
};
