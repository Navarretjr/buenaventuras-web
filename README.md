# Buenaventuras

Web de rutas de senderismo por la Marina Alta (Alicante): **https://buenaventuras.es**

Proyecto personal de Jorge Navarro.

## Tecnología

- Astro y TypeScript, con páginas estáticas
- Rutas y guías en Markdown, validadas con un esquema
- Mapa e iconos en SVG propio, sin servicios externos
- Un Worker de Cloudflare sirve la previsión del tiempo (Open-Meteo) con caché de 30 minutos
- Despliegue automático en Cloudflare Workers con cada push

## Seguridad

- CSP estricta: sin scripts ni estilos en línea y sin recursos de terceros
- HSTS, Trusted Types, Permissions-Policy y `frame-ancestors 'none'`
- Sin formularios, base de datos ni cookies propias
- GitHub Actions audita las dependencias en cada push, y Dependabot las actualiza
- SPF y DMARC para evitar la suplantación del dominio

## En local

    npm install
    npm run dev

## Cómo se ha hecho

Desarrollada con ayuda de IA para el código y la configuración.

## Licencia

Los textos y las fotos propias no se pueden reutilizar sin permiso.
Límites municipales del mapa: Instituto Geográfico Nacional, CC BY 4.0.
Tiempo: Open-Meteo.com, CC BY 4.0.
Foto de la torre del Cap d'Or: Joanbanjo, CC BY-SA 4.0.