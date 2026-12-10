// Configuración de CocinaU móvil. NO pongas aquí la clave de Gemini: vive solo en Netlify.
// Tras desplegar, cambia API_URL por la URL de tu sitio, p. ej.:
//   'https://cocinau.netlify.app/api/sugerir'
// Mientras API_URL esté vacía, la app funciona en MODO DEMOSTRACIÓN local (recetas de ejemplo,
// claramente identificadas; no es inteligencia artificial) y con el recetario de respaldo.
export const API_URL = ''

export const VERSION_APP = '0.3.0'
export const CLIENTE = `movil/${VERSION_APP}` // cabecera x-cocinau-cliente (identifica, no protege)
export const PLAZO_IA_MS = 25000 // espera máxima en la app antes de usar el recetario

// Enlaces públicos (no secretos). Actualízalos tras desplegar / crear el formulario.
export const URL_PRIVACIDAD = '' // p. ej. 'https://cocinau.netlify.app/privacidad/'
export const URL_FORMULARIO = '' // formulario de opiniones de testers
