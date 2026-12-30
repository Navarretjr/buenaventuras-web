// Recuerda en este navegador lo que ya has metido en la mochila
const lista = document.querySelector('.mochila');
if (lista) {
  const casillas = [...document.querySelectorAll('.marcable input')];
  const basicas = casillas.filter((c) => !('extra' in c.dataset));
  const CLAVE = 'mochila';
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(casillas.filter((c) => c.checked).map((c) => c.value))); } catch {} };
  const contar = () => {
    const n = basicas.filter((c) => c.checked).length;
    lista.querySelector('output').textContent = n === basicas.length ? '¡Mochila lista!' : `${n} de ${basicas.length} imprescindibles en la mochila`;
    lista.querySelector('progress').value = n;
    lista.querySelector('button').disabled = !casillas.some((c) => c.checked);
  };
  try { const g = JSON.parse(localStorage.getItem(CLAVE)) ?? []; casillas.forEach((c) => (c.checked = g.includes(c.value))); } catch {}
  casillas.forEach((c) => c.addEventListener('change', () => { guardar(); contar(); }));
  lista.querySelector('button').addEventListener('click', () => { casillas.forEach((c) => (c.checked = false)); guardar(); contar(); });
  lista.hidden = false;
  contar();
}
