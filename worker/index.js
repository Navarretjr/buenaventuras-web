import { tiempo } from './tiempo.js';

const FRESCO = 30 * 60e3; // cada cuánto se vuelve a preguntar
const GUARDAR = 6 * 3600; // si Open-Meteo falla, se usa lo último de hasta 6 horas

const responder = (datos, estado, cache) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cache,
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
      'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex',
    },
  });

export default {
  async fetch(peticion, env, ctx) {
    const url = new URL(peticion.url);
    if (url.pathname !== '/api/tiempo.json') return env.ASSETS.fetch(peticion);
    if (peticion.method !== 'GET') return responder({ error: 'Solo GET' }, 405, 'no-store');

    const clave = `${url.origin}/api/tiempo.json`;
    const copia = await caches.default.match(clave);
    let datos = copia && (await copia.json());
    if (!datos || Date.now() - datos.hora > FRESCO) {
      try {
        datos = await tiempo();
        ctx.waitUntil(caches.default.put(clave, responder(datos, 200, `public, max-age=${GUARDAR}`)));
      } catch (e) {
        console.error(e.message);
        if (!datos) return responder({ error: 'Sin datos' }, 503, 'no-store');
      }
    }
    return responder(datos, 200, 'public, max-age=600');
  },
};
