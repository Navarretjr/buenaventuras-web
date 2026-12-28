// Botón de pausa del vídeo de portada. Respeta a quien pide menos movimiento.
const video = document.querySelector('.portada video');
const boton = document.querySelector('.pausa');
if (video && boton) {
  const pintar = () => {
    boton.setAttribute('aria-label', video.paused ? 'Reproducir la animación' : 'Pausar la animación');
    boton.classList.toggle('parado', video.paused);
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.autoplay = false;
    video.pause();
  }
  boton.hidden = false;
  boton.addEventListener('click', () => (video.paused ? video.play() : video.pause()));
  video.addEventListener('play', pintar);
  video.addEventListener('pause', pintar);
  pintar();
}
