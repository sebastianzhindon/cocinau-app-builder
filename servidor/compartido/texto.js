// Normalización de texto en español para comparar ingredientes.
export function limpiar(texto) {
  return String(texto ?? '').trim().replace(/\s+/g, ' ')
}

/** Minúsculas y espacios simples, conservando tildes (para mostrar). */
export function normalizarIngrediente(texto) {
  return limpiar(texto).toLowerCase()
}

/** Minúsculas, sin tildes ni signos (para comparar). */
export function clave(texto) {
  return normalizarIngrediente(texto)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * ¿El texto menciona el término como palabra (o frase) completa?
 * Admite plurales simples: «huevo» coincide con «huevos», «limón» con «limones».
 */
export function mencionaTermino(texto, termino) {
  const t = clave(termino)
  if (!t) return false
  const partes = t.split(' ').map(escapar)
  const ultima = partes.pop()
  const patron = [...partes, `${ultima}(?:s|es)?`].join('\\s+')
  return new RegExp(`(?:^|\\s)${patron}(?:\\s|$)`).test(clave(texto))
}
