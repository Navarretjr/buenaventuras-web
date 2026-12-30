// Pide la previsión a Open-Meteo desde nuestro servidor: el visitante no conecta con terceros.
const ZONAS = { costa: [38.71, 0.15], montana: [38.777, -0.105] };
const z = Object.values(ZONAS);
const DATOS =
  `https://api.open-meteo.com/v1/forecast?latitude=${z.map((p) => p[0])}&longitude=${z.map((p) => p[1])}` +
  '&current=temperature_2m,weather_code,wind_speed_10m' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max,sunset' +
  '&timezone=Europe%2FMadrid&forecast_days=6';

export async function tiempo() {
  const r = await fetch(DATOS, { signal: AbortSignal.timeout(6000) });
  if (!r.ok) throw new Error(`Open-Meteo respondió ${r.status}`);
  const zonas = await r.json();
  const leer = ({ current: a, daily: d }) => ({
    ahora: { grados: a.temperature_2m, codigo: a.weather_code, viento: a.wind_speed_10m },
    dias: d.time.map((fecha, i) => ({
      fecha,
      codigo: d.weather_code[i],
      max: d.temperature_2m_max[i],
      min: d.temperature_2m_min[i],
      lluvia: d.precipitation_sum[i],
      prob: d.precipitation_probability_max[i],
      rachas: d.wind_gusts_10m_max[i],
      ocaso: d.sunset[i].slice(11, 16),
    })),
  });
  return { hora: Date.now(), costa: leer(zonas[0]), montana: leer(zonas[1]) };
}
