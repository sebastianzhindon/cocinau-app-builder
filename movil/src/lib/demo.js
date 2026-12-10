// MODO DEMOSTRACIÓN LOCAL (sin servidor): recetas de ejemplo. NO es inteligencia artificial.
// Copia de servidor/lib/simulado.js; la interfaz lo identifica con el aviso «Modo demostración».
// La interfaz lo identifica con un aviso visible («Modo demostración»).
export function recetasDemo({ ingredientes, preferencias }) {
  const [a, b, c] = ingredientes
  const utensilio = preferencias.utensilios.includes('sarten') ? 'sarten' : preferencias.utensilios[0]
  const t = Math.min(preferencias.tiempoMax, 20)
  const base = (titulo, extra, tipo) => ({
    titulo,
    tiempoMin: t,
    dificultad: 'facil',
    costoExtra: 0,
    ingredientes: [
      { nombre: a, cantidad: '100 g (ejemplo)' },
      { nombre: b, cantidad: '80 g (ejemplo)' },
      ...(extra ? [{ nombre: extra, cantidad: '30 g (ejemplo)' }] : []),
      { nombre: 'aceite', cantidad: '1 cucharada' },
    ],
    utensilios: [utensilio],
    pasos: [
      `Prepara y corta ${a} y ${b} en trozos pequeños.`,
      `Calienta 1 cucharada de aceite a fuego medio.`,
      `Cocina ${a} 4 minutos y agrega ${b}.`,
      'Ajusta de sal y sirve caliente.',
    ],
    advertencias: [], // la interfaz ya muestra el aviso «Modo demostración»
    tipo,
  })
  return [
    base(`Salteado de ${a} con ${b} (ejemplo)`, c, 'otro'),
    base(`${cap(b)} con ${a} al sartén (ejemplo)`, null, 'otro'),
    base(`Mezcla rápida de ${a} y ${b} (ejemplo)`, null, 'otro'),
  ]
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)
