// Reglas y catálogos compartidos por el cliente y el servidor.
export const LIMITES = Object.freeze({
  minIngredientes: 2,
  maxIngredientes: 50,
  maxLargoIngrediente: 40,
  maxRecetasIA: 5, // candidatas pedidas a la IA; se muestran hasta 3 tras los filtros locales
  maxMostradas: 3,
  maxBytesSolicitud: 4096,
})

export const TIEMPOS = [15, 30, 45]
export const DIFICULTADES = [
  { id: 'facil', etiqueta: 'Fácil' },
  { id: 'media', etiqueta: 'Media' },
]
export const PRESUPUESTOS = [
  { id: 0, etiqueta: '$0 extra' },
  { id: 3, etiqueta: 'hasta $3' },
  { id: 5, etiqueta: 'hasta $5' },
]
export const UTENSILIOS = [
  { id: 'olla', etiqueta: 'Olla' },
  { id: 'sarten', etiqueta: 'Sartén' },
  { id: 'microondas', etiqueta: 'Microondas' },
  { id: 'horno', etiqueta: 'Horno' },
  { id: 'licuadora', etiqueta: 'Licuadora' },
  { id: 'arrocera', etiqueta: 'Arrocera' },
]
export const DIETAS = [
  { id: 'vegetariano', etiqueta: 'Vegetariano' },
  { id: 'vegano', etiqueta: 'Vegano' },
  { id: 'sin_gluten', etiqueta: 'Sin gluten' },
  { id: 'sin_lactosa', etiqueta: 'Sin lactosa' },
]
export const ALERGIAS_COMUNES = [
  { id: 'mani', etiqueta: 'Maní' },
  { id: 'mariscos', etiqueta: 'Mariscos' },
  { id: 'pescado', etiqueta: 'Pescado' },
  { id: 'huevo', etiqueta: 'Huevo' },
  { id: 'leche', etiqueta: 'Leche' },
  { id: 'gluten', etiqueta: 'Gluten' },
  { id: 'soya', etiqueta: 'Soya' },
  { id: 'frutos_secos', etiqueta: 'Frutos secos' },
  { id: 'sesamo', etiqueta: 'Ajonjolí' },
]
// Categorías visuales (cada una tiene su ilustración). La IA debe elegir una.
export const TIPOS_PLATO = ['arroz', 'huevo', 'tortilla', 'pasta', 'sopa', 'menestra', 'platano', 'papas', 'salteado', 'ensalada', 'sanduche', 'desayuno', 'otro']

// Ingredientes que se asumen disponibles en cualquier cocina.
export const BASICOS = ['sal', 'aceite', 'agua', 'pimienta']

export const PREFERENCIAS_PREDETERMINADAS = Object.freeze({
  tiempoMax: 30,
  dificultad: 'facil',
  presupuestoExtra: 0,
  utensilios: ['olla', 'sarten'],
  dieta: [],
  alergias: [],
  alergiasOtras: [],
})
