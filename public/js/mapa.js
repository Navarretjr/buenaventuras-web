// Al pasar por una ruta de la lista se ilumina su chincheta, y al revés
const zona = document.querySelector('.comarca');
const marcar = (e) => {
  const enlace = e.type === 'pointerleave' || e.type === 'focusout' ? null : e.target.closest('a[href^="/rutas/"]');
  const ruta = enlace?.getAttribute('href');
  zona.querySelectorAll('a').forEach((a) => a.classList.toggle('viva', a.getAttribute('href') === ruta));
};
if (zona) for (const t of ['pointerover', 'pointerleave', 'focusin', 'focusout']) zona.addEventListener(t, marcar);
