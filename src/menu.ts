import { SITIO } from './config';

// ─── MENÚ Y PIE ───
// Para añadir un apartado, escribir una línea: ['Texto', '/direccion/'].
const instagram = ['Instagram', `https://www.instagram.com/${SITIO.instagram}/`];
const correo = `mailto:${SITIO.email}`;

export const MENU = [
  { titulo: 'Rutas', enlaces: [['Todas las rutas', '/rutas/'], ['Costa', '/rutas/#costa'], ['Montaña', '/rutas/#montana']] },
  { titulo: 'Guías', enlaces: [['Todas las guías', '/guias/'], ['Qué llevar a la montaña', '/guias/que-llevar-ruta-montana/'], ['Regalos para senderistas', '/guias/regalos-para-senderistas/']] },
  { titulo: 'Quién soy', enlaces: [['Sobre mí', '/sobre-mi/'], instagram, ['Escríbeme', correo]] },
];

export const PIE = [
  { titulo: 'Explora', enlaces: [['Rutas', '/rutas/'], ['Guías', '/guias/'], ['Sobre mí', '/sobre-mi/']] },
  { titulo: 'Contacto', enlaces: [instagram, ['Correo', correo]] },
];

export const LEGAL = [['Aviso legal', '/aviso-legal/'], ['Privacidad', '/privacidad/']];
