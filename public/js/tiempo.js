// Rellena el bloque del tiempo de la portada con los datos de /api/tiempo.json
const caja = document.querySelector('.tiempo');
const $ = (s, en = caja) => en.querySelector(s);
const poner = (s, texto, en) => ($(s, en).textContent = texto);

// Códigos del tiempo de la OMM agrupados en cuatro dibujos
const cielo = (c) => (c >= 95 ? 'tormenta' : c >= 51 ? 'lluvia' : c >= 3 ? 'nubes' : 'sol');
const NOMBRE = { sol: 'Soleado', nubes: 'Nublado', lluvia: 'Lluvia', tormenta: 'Tormenta' };

// Junta costa y montaña quedándose con lo peor de las dos
const juntar = (a, b) => ({
  fecha: a.fecha, ocaso: a.ocaso, min: Math.min(a.min, b.min), max: Math.max(a.max, b.max), codigo: Math.max(a.codigo, b.codigo),
  lluvia: Math.max(a.lluvia, b.lluvia), prob: Math.max(a.prob ?? 0, b.prob ?? 0), rachas: Math.max(a.rachas, b.rachas),
});

function valorar(d) {
  if (d.codigo >= 95) return [0, 'Mejor quédate en casa', 'Se esperan tormentas. La montaña y los acantilados, otro día.'];
  if (d.lluvia >= 1 && d.prob >= 50) return [1, 'Toca paraguas', 'Se espera lluvia y la roca mojada resbala. Déjalo para otro día.'];
  if (d.rachas >= 60) return [1, 'Mucho viento', 'Evita acantilados y crestas. Mejor un camino resguardado.'];
  if (d.max >= 32) return [2, 'Mucho calor', 'Sal a primera hora, busca sombra y lleva agua de sobra.'];
  if (d.rachas >= 45) return [3, 'Se puede, con viento', 'Coge el cortavientos y ten cuidado en los sitios altos.'];
  if (d.lluvia >= 0.5 || d.prob >= 40) return [3, 'Se puede, con ojo', 'Puede caer algo de lluvia. Mete el impermeable en la mochila.'];
  if (d.min <= 4) return [4, 'Buen día para salir', 'Refresca a primera hora, así que ve por capas.'];
  return [5, 'Buen día para salir', 'Ni lluvia ni mucho viento a la vista. Elige ruta y a caminar.'];
}

const dia = (f, largo) => new Date(`${f}T12:00:00Z`).toLocaleDateString('es-ES', { weekday: largo ? 'long' : 'short', timeZone: 'UTC' }).replace('.', '');
const minutos = (h) => +h.slice(0, 2) * 60 + +h.slice(3, 5);
const reloj = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

function pintar({ costa, montana }) {
  const [hoy, hora] = new Date().toLocaleString('sv-SE', { timeZone: 'Europe/Madrid' }).split(' ');
  const dias = costa.dias.map((d, i) => juntar(d, montana.dias[i])).filter((d) => d.fecha >= hoy).slice(0, 5);
  if (dias.length < 2) throw new Error('Datos antiguos');

  // A última hora de la tarde ya no tiene sentido hablar de hoy
  const tarde = minutos(hora) > minutos(dias[0].ocaso) - 120;
  const d = dias[tarde ? 1 : 0];
  const [, titulo, texto] = valorar(d);
  caja.dataset.cielo = cielo(d.codigo);
  poner('.cuando', tarde ? 'Mañana' : 'Hoy');
  poner('.veredicto', titulo);
  poner('.consejo', texto);

  for (const [zona, z] of [['costa', costa], ['montana', montana]]) {
    const en = $(`.zona-${zona}`), t = z.dias.find((x) => x.fecha === d.fecha);
    poner('.grados', `${Math.round(tarde ? t.max : z.ahora.grados)}°`, en);
    poner('.detalle', `${tarde ? 'De máxima' : 'Ahora'}. Rachas de hasta ${Math.round(t.rachas)} km/h, lluvia\u00a0${Math.round(t.prob ?? 0)}\u00a0%`, en);
  }

  const ocaso = minutos(d.ocaso);
  poner('.ocaso', `El sol se pone a las ${reloj(ocaso)}. Para una ruta de 3 horas, sal antes de las ${reloj(ocaso - 240)} y volverás con luz.`);

  const notas = dias.map((x, i) => (i === 0 && tarde ? -1 : valorar(x)[0]));
  const mejor = Math.max(...notas) >= 3 ? notas.indexOf(Math.max(...notas)) : -1;
  caja.querySelectorAll('.dias li').forEach((li, i) => {
    const x = dias[i];
    li.hidden = !x;
    if (!x) return;
    const c = cielo(x.codigo);
    poner('b', i === 0 ? 'hoy' : dia(x.fecha), li);
    $('use', li).setAttribute('href', `#t-${c}`);
    poner('.oculto', NOMBRE[c], li);
    poner('.max', `${Math.round(x.max)}°`, li);
    poner('.min', `${Math.round(x.min)}°`, li);
    li.classList.toggle('mejor', i === mejor);
  });
  poner('.mejor-dia', mejor < 0 ? 'Ningún día claro a la vista.' : `${mejor === 0 ? 'Hoy' : mejor === 1 ? 'Mañana' : `El ${dia(dias[mejor].fecha, true)}`} es tu día.`);
  caja.dataset.estado = 'listo';
}

if (caja) {
  fetch('/api/tiempo.json')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
    .then(pintar)
    .catch(() => {
      caja.dataset.estado = 'error';
      poner('.veredicto', 'No hay datos ahora mismo');
      poner('.consejo', 'Prueba en un rato o mira la previsión de AEMET antes de salir.');
    });
}
