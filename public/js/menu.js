// El menú se abre sin JavaScript. Esto solo lo cierra al tocar fuera, con Escape o al elegir.
const menu = document.querySelector('.menu');

// /rutas/#costa y /rutas/#montana abren la lista ya filtrada
const filtrar = () => {
  const valor = { '#costa': 'costa', '#montana': 'monte' }[location.hash];
  const opcion = valor && document.querySelector(`.filtros [value=${valor}]`);
  if (opcion) opcion.checked = true;
};
addEventListener('hashchange', filtrar);
filtrar();

if (menu) {
  document.addEventListener('click', (e) => {
    const enlace = e.target.closest('.panel a');
    if (enlace) setTimeout(filtrar);
    if (enlace || !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });
  menu.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
  });
}
