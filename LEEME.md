# Buenaventuras

- Probar en tu PC: `npm install` y luego `npm run dev` (abre http://localhost:4321)
- Compilar: `npm run build` (el resultado queda en `dist/`)
- Tus datos (correo, Instagram, titular): `src/config.ts`
- Rutas: copia un `.md` de `src/content/rutas`. El nombre del archivo es la URL. Para `coord`, clic derecho en Google Maps (te da latitud, longitud: aquí van al revés).
- Imagen de una ruta: `public/img/rutas/nombre.webp` (1800x1125), `nombre-p.webp` (800x500) y `nombre-og.jpg` (1200x630).
- Fotos dentro de una ruta: ponlas en `public/img/fotos/` y copia el bloque `fotos:` de `serra-de-bernia.md`. Usa solo fotos tuyas o de dominio público (CC0).
- Antes de subir una foto del móvil, quítale la ubicación: en Windows, clic derecho, Propiedades, Detalles, «Quitar propiedades e información personal».
- Guías: `src/content/guias`.
- Para no publicar algo todavía: `borrador: true`.

Publicar: `git push`. Cloudflare Workers compila y despliega solo.
