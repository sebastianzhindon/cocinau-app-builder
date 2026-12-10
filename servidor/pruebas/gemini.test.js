// T-32 · Integración con Gemini: formato de la solicitud, reintentos limitados y registros de diagnóstico.
// TODAS estas pruebas usan un fetch SIMULADO: no contactan a Google ni usan una clave real.
import { describe, it, expect, vi } from 'vitest'
import { crearManejador as crearManejadorBase, cuerpoGemini, extraerTexto, leerConfig, sanear } from '../lib/sugerir.js'
import { crearContadorCAS, crearAlmacenMemoriaCAS } from '../lib/contador.js'

const CLAVE = 'AIzaCLAVEFALSADECONTROL1234567890'
const env = { GEMINI_API_KEY: CLAVE, IA_TIMEOUT_MS: '3000' }
const cuerpo = { ingredientes: ['arroz', 'huevo', 'cebolla'], preferencias: { tiempoMax: 30, dificultad: 'facil', presupuestoExtra: 0, utensilios: ['olla', 'sarten'] } }
const datos = { ingredientes: cuerpo.ingredientes, preferencias: cuerpo.preferencias }
const peticion = () => new Request('http://cocinau.test/api/sugerir', { method: 'POST', headers: { 'content-type': 'application/json', host: 'cocinau.test', 'x-cocinau-cliente': 'movil/0.3.0' }, body: JSON.stringify(cuerpo) })
const receta = { titulo: 'Arroz con huevo', tiempoMin: 15, dificultad: 'facil', costoExtra: 0, ingredientes: [{ nombre: 'arroz', cantidad: '1 taza' }, { nombre: 'huevo', cantidad: '1' }], utensilios: ['sarten'], pasos: ['Uno', 'Dos', 'Tres'], advertencias: [], tipo: 'arroz' }
const ok = () => new Response(JSON.stringify({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify({ recetas: [receta], sugerencias: [] }) }] } }], usageMetadata: { promptTokenCount: 420, candidatesTokenCount: 300, thoughtsTokenCount: 0 } }), { status: 200 })
const error = (code, status, message) => new Response(JSON.stringify({ error: { code, status, message } }), { status: code })
const montar = (o = {}) => {
  const registros = []
  const h = crearManejadorBase({ contadorGlobal: crearContadorCAS(crearAlmacenMemoriaCAS()), registrar: (e, d) => registros.push({ evento: e, ...d }), ...o })
  return { h, registros }
}

describe('T-32a · solicitud REST a Gemini (formato)', () => {
  it('por defecto: gemini-3.5-flash-lite, responseMimeType + responseJsonSchema, thinkingLevel MINIMAL, sin temperature, 3 recetas', () => {
    const cfg = leerConfig({})
    expect(cfg.modelo).toBe('gemini-3.5-flash-lite')
    const b = cuerpoGemini(datos, cfg)
    expect(b.generationConfig.responseMimeType).toBe('application/json')
    expect(b.generationConfig.responseJsonSchema.properties.recetas.maxItems).toBe(3)
    expect(b.generationConfig.thinkingConfig).toEqual({ thinkingLevel: 'MINIMAL' })
    expect(b.generationConfig).not.toHaveProperty('temperature')
    expect(b.generationConfig.maxOutputTokens).toBe(3072)
    expect(b.systemInstruction.parts[0].text).toMatch(/hasta 3 recetas/)
    expect(b.contents[0].parts[0].text).toBe('INGREDIENTES_DISPONIBLES: ["arroz","huevo","cebolla"]')
  })
  it('response_format usa responseFormat.text con mimeType APPLICATION_JSON; sin_esquema no envía esquema; OMITIR no envía thinkingConfig', () => {
    const rf = cuerpoGemini(datos, leerConfig({ GEMINI_FORMATO: 'response_format' })).generationConfig
    expect(rf.responseFormat.text.mimeType).toBe('APPLICATION_JSON')
    expect(rf).not.toHaveProperty('responseJsonSchema')
    const se = cuerpoGemini(datos, leerConfig({ GEMINI_FORMATO: 'sin_esquema', GEMINI_THINKING: 'omitir' }))
    expect(se.generationConfig).toEqual({ maxOutputTokens: 3072, responseMimeType: 'application/json' })
    expect(se.systemInstruction.parts[0].text).toMatch(/Responde SOLO con un objeto JSON/)
  })
  it('la solicitud no incluye datos de salud y el esquema compartido no se modifica', async () => {
    const { ESQUEMA_RESPUESTA } = await import('../compartido/validacion.js')
    const antes = JSON.stringify(ESQUEMA_RESPUESTA)
    const b = JSON.stringify(cuerpoGemini(datos, leerConfig({})))
    expect(b).not.toMatch(/alergi|dieta|vegan|gluten/i)
    expect(JSON.stringify(ESQUEMA_RESPUESTA)).toBe(antes)
  })
  it('extraerTexto ignora las partes de razonamiento', () => {
    expect(extraerTexto({ candidates: [{ content: { parts: [{ text: 'pensando…', thought: true }, { text: '{"a":1}' }] } }] })).toBe('{"a":1}')
  })
})

describe('T-32b · reintentos limitados ante fallos transitorios', () => {
  it('503 y luego 200 → un reintento, éxito, con el modelo de respaldo si está configurado', async () => {
    const fetchFn = vi.fn().mockResolvedValueOnce(error(503, 'UNAVAILABLE', 'The model is overloaded.')).mockResolvedValueOnce(ok())
    const { h, registros } = montar({ env: { ...env, GEMINI_MODEL_RESPALDO: 'gemini-3.1-flash-lite' }, fetchFn })
    const r = await h(peticion())
    expect(r.status).toBe(200)
    expect(fetchFn).toHaveBeenCalledTimes(2)
    expect(fetchFn.mock.calls[0][0]).toMatch(/gemini-3\.5-flash-lite:generateContent/)
    expect(fetchFn.mock.calls[1][0]).toMatch(/gemini-3\.1-flash-lite:generateContent/)
    expect(registros.find((x) => x.evento === 'ia_intento_error')).toMatchObject({ intento: 1, http: 503, estadoProveedor: 'UNAVAILABLE' })
    expect(registros.find((x) => x.evento === 'ia_ok')).toMatchObject({ modelo: 'gemini-3.1-flash-lite' })
  })
  it('503 persistente → máximo 1 + IA_REINTENTOS intentos y luego IA_NO_DISPONIBLE (la app usa el recetario)', async () => {
    const fetchFn = vi.fn(async () => error(503, 'UNAVAILABLE', 'The model is overloaded.'))
    const { h, registros } = montar({ env, fetchFn })
    const r = await h(peticion())
    expect(r.status).toBe(502)
    expect((await r.json()).error).toBe('IA_NO_DISPONIBLE')
    expect(fetchFn).toHaveBeenCalledTimes(2)
    expect(registros.at(-1)).toMatchObject({ evento: 'ia_error:IA_NO_DISPONIBLE', proveedorStatus: 503, estadoProveedor: 'UNAVAILABLE' })
  })
  it('IA_REINTENTOS=0 → un solo intento', async () => {
    const fetchFn = vi.fn(async () => error(503, 'UNAVAILABLE', 'x'))
    await montar({ env: { ...env, IA_REINTENTOS: '0' }, fetchFn }).h(peticion())
    expect(fetchFn).toHaveBeenCalledTimes(1)
  })
  it('400, 403, 404 y 429 NO se reintentan', async () => {
    for (const [code, st] of [[400, 'INVALID_ARGUMENT'], [403, 'PERMISSION_DENIED'], [404, 'NOT_FOUND'], [429, 'RESOURCE_EXHAUSTED']]) {
      const fetchFn = vi.fn(async () => error(code, st, 'x'))
      const r = await montar({ env, fetchFn }).h(peticion())
      expect(fetchFn, String(code)).toHaveBeenCalledTimes(1)
      expect((await r.json()).error).toBe(code === 429 ? 'CUOTA_AGOTADA' : 'IA_NO_DISPONIBLE')
    }
  })
  it('el reintento consume cupo global: con límite de 1 por minuto no se reintenta', async () => {
    const fetchFn = vi.fn(async () => error(503, 'UNAVAILABLE', 'x'))
    const { h, registros } = montar({ env: { ...env, LIMITE_GLOBAL_POR_MINUTO: '1' }, fetchFn })
    await h(peticion())
    expect(fetchFn).toHaveBeenCalledTimes(1)
    expect(registros.some((x) => x.evento === 'ia_reintento_omitido' && x.motivo === 'limite_global')).toBe(true)
  })
  it('sin tiempo suficiente dentro del plazo total no se reintenta', async () => {
    const fetchFn = vi.fn(async () => {
      await new Promise((ok) => setTimeout(ok, 300))
      return error(503, 'UNAVAILABLE', 'x')
    })
    const { h, registros } = montar({ env: { ...env, IA_PLAZO_TOTAL_MS: '3000' }, fetchFn })
    await h(peticion())
    expect(fetchFn).toHaveBeenCalledTimes(1)
    expect(registros.some((x) => x.evento === 'ia_reintento_omitido' && x.motivo === 'sin_tiempo')).toBe(true)
  })
})

describe('T-32c · registros de diagnóstico sin secretos ni datos personales', () => {
  it('registra estado, mensaje saneado, finishReason y tokens; nunca la clave, ingredientes ni IP', async () => {
    const fetchFn = vi.fn().mockResolvedValueOnce(error(503, 'UNAVAILABLE', `Overloaded for key ${CLAVE} ?key=${CLAVE}`)).mockResolvedValueOnce(ok())
    const { h, registros } = montar({ env, fetchFn })
    await h(peticion())
    const texto = JSON.stringify(registros)
    expect(texto).not.toContain(CLAVE)
    expect(texto).not.toMatch(/arroz|cebolla|203\.0\.113/)
    expect(registros[0].mensajeProveedor).toMatch(/\[clave\]/)
    expect(registros.find((x) => x.evento === 'ia_intento_ok')).toMatchObject({ finishReason: 'STOP', tokens: { entrada: 420, salida: 300, razonamiento: 0 } })
  })
  it('respuesta cortada por MAX_TOKENS → RESPUESTA_INVALIDA con finishReason registrado y sin reintento', async () => {
    const cortada = () => new Response(JSON.stringify({ candidates: [{ finishReason: 'MAX_TOKENS', content: { parts: [{ text: '{"recetas":[{"titulo":"Arr' }] } }] }), { status: 200 })
    const fetchFn = vi.fn(async () => cortada())
    const { h, registros } = montar({ env, fetchFn })
    const r = await h(peticion())
    expect((await r.json()).error).toBe('RESPUESTA_INVALIDA')
    expect(fetchFn).toHaveBeenCalledTimes(1)
    expect(registros[0]).toMatchObject({ finishReason: 'MAX_TOKENS', motivo: 'json_invalido' })
  })
  it('sanear acota y oculta claves', () => {
    expect(sanear(`x AIza${'a'.repeat(30)} y`)).toBe('x [clave] y')
    expect(sanear('z'.repeat(500)).length).toBe(180)
  })
})

describe('T-32d · herramienta de diagnóstico (con fetch SIMULADO)', () => {
  it('prueba 4 variantes, informa HTTP/estado y nunca imprime la clave', async () => {
    const { diagnosticar } = await import('../herramientas/diagnostico-gemini.mjs')
    const salida = []
    const fetchFn = vi.fn().mockResolvedValueOnce(ok()).mockResolvedValueOnce(ok()).mockResolvedValue(error(503, 'UNAVAILABLE', `overloaded ${CLAVE}`))
    const r = await diagnosticar({ clave: CLAVE, modelo: 'gemini-3.5-flash-lite', fetchFn, pausaMs: 0, imprimir: (l) => salida.push(l) })
    expect(r.map((x) => x.variante)).toEqual(['minima', 'sin_esquema', 'legacy', 'response_format'])
    expect(r[2]).toMatchObject({ http: 503, estado: 'UNAVAILABLE' })
    expect(salida.join('\n')).not.toContain(CLAVE)
    expect(JSON.parse(fetchFn.mock.calls[2][1].body).generationConfig.responseJsonSchema).toBeTruthy()
  })
})
