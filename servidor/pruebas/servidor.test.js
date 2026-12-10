import { describe, it, expect, vi } from 'vitest'
import { crearManejador as crearManejadorBase, construirPrompt } from '../lib/sugerir.js'
import { crearContadorCAS, crearAlmacenMemoriaCAS } from '../lib/contador.js'
// Por defecto, cada manejador de prueba usa un contador global en memoria con semántica condicional.
const crearManejador = (o = {}) => crearManejadorBase({ contadorGlobal: crearContadorCAS(crearAlmacenMemoriaCAS()), ...o })

const cuerpo = { ingredientes: ['arroz', 'huevo', 'cebolla'], preferencias: { tiempoMax: 30, dificultad: 'facil', presupuestoExtra: 0, utensilios: ['olla', 'sarten'] } }
const peticion = (b = cuerpo, h = {}) => new Request('http://cocinau.test/api/sugerir', { method: 'POST', headers: { 'content-type': 'application/json', host: 'cocinau.test', 'x-cocinau-cliente': 'movil/0.3.0', ...h }, body: JSON.stringify(b) })
const recetaIA = { titulo: 'Arroz con huevo', tiempoMin: 15, dificultad: 'facil', costoExtra: 0, ingredientes: [{ nombre: 'arroz', cantidad: '1 taza' }, { nombre: 'huevo', cantidad: '1' }], utensilios: ['sarten'], pasos: ['Uno', 'Dos', 'Tres'], advertencias: [], tipo: 'arroz' }
const respuestaGemini = (obj) => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(obj) }] } }] }), { status: 200 })
const env = { GEMINI_API_KEY: 'CLAVE_FALSA_DE_CONTROL', IA_TIMEOUT_MS: '2000' }

describe('T-10 · HU-08 manejador del servidor: errores y controles', () => {
  it('respuesta válida de la IA → 200 con origen ia y sin enviar datos de salud', async () => {
    const fetchFn = vi.fn(async () => respuestaGemini({ recetas: [recetaIA], sugerencias: [] }))
    const r = await crearManejador({ env, fetchFn })(peticion())
    expect(r.status).toBe(200)
    expect((await r.json()).origen).toBe('ia')
    const enviado = fetchFn.mock.calls[0][1]
    expect(enviado.headers['x-goog-api-key']).toBe('CLAVE_FALSA_DE_CONTROL')
    expect(enviado.body).not.toMatch(/alergi|dieta|vegan|gluten/i)
  })
  it('429 del proveedor → CUOTA_AGOTADA', async () => {
    const r = await crearManejador({ env, fetchFn: async () => new Response('', { status: 429 }) })(peticion())
    expect(r.status).toBe(429)
    expect((await r.json()).error).toBe('CUOTA_AGOTADA')
  })
  it('sin respuesta dentro del plazo → TIEMPO_AGOTADO', async () => {
    const lento = (_u, { signal }) => new Promise((_, no) => signal.addEventListener('abort', () => no(Object.assign(new Error('abort'), { name: 'AbortError' }))))
    const r = await crearManejador({ env: { ...env, IA_TIMEOUT_MS: '2000' }, fetchFn: lento })(peticion())
    expect((await r.json()).error).toBe('TIEMPO_AGOTADO')
  }, 5000)
  it('texto no JSON → RESPUESTA_INVALIDA', async () => {
    const r = await crearManejador({ env, fetchFn: async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'hola' }] } }] })) })(peticion())
    expect((await r.json()).error).toBe('RESPUESTA_INVALIDA')
  })
  it('interruptor IA_HABILITADA=false → 503 IA_DESACTIVADA sin llamar al proveedor', async () => {
    const fetchFn = vi.fn()
    const r = await crearManejador({ env: { ...env, IA_HABILITADA: 'false' }, fetchFn })(peticion())
    expect(r.status).toBe(503)
    expect(fetchFn).not.toHaveBeenCalled()
  })
  it('límite por IP y límite global diario', async () => {
    const fetchFn = async () => respuestaGemini({ recetas: [recetaIA], sugerencias: [] })
    const m = crearManejador({ env: { ...env, LIMITE_IP_POR_MINUTO: '2' }, fetchFn })
    await m(peticion(), { ip: '1.1.1.1' })
    await m(peticion(), { ip: '1.1.1.1' })
    expect((await m(peticion(), { ip: '1.1.1.1' })).status).toBe(429)
    const g = crearManejador({ env: { ...env, LIMITE_GLOBAL_DIA: '1' }, fetchFn })
    expect((await g(peticion(), { ip: 'a' })).status).toBe(200)
    expect((await (await g(peticion(), { ip: 'b' })).json()).error).toBe('LIMITE_GLOBAL')
  })
  it('origen ajeno → 403; método GET → 405; cuerpo enorme → 413; sin clave → 503', async () => {
    const m = crearManejador({ env, fetchFn: vi.fn() })
    expect((await m(peticion(cuerpo, { origin: 'https://otro-sitio.com' }))).status).toBe(403)
    expect((await m(new Request('http://cocinau.test/api/sugerir'))).status).toBe(405)
    expect((await m(peticion({ ...cuerpo, relleno: 'x'.repeat(5000) }))).status).toBe(413)
    expect((await (await crearManejador({ env: {} })(peticion())).json()).error).toBe('IA_NO_CONFIGURADA')
  })
  it('modo simulado identificado como tal', async () => {
    const r = await crearManejador({ env: { IA_MODO: 'simulado' } })(peticion())
    const d = await r.json()
    expect(d.origen).toBe('simulado')
    expect(d.recetas[0].titulo).toMatch(/ejemplo/)
  })
  it('el prompt trata los ingredientes como datos', () => {
    expect(construirPrompt(cuerpo)).toMatch(/INGREDIENTES_DISPONIBLES: \["arroz","huevo","cebolla"\]/)
  })
})

describe('T-25 · RNF-03 contador global con escritura condicional', () => {
  it('50 solicitudes simultáneas con límite 10: exactamente 10 permitidas y el contador queda en 10', async () => {
    const almacen = crearAlmacenMemoriaCAS({ latenciaMs: 5 })
    const c = crearContadorCAS(almacen, { reintentos: 60, esperaBaseMs: 1 })
    const r = await Promise.all(Array.from({ length: 50 }, () => c.consumir('dia-2026-12-09', 10)))
    expect(r.filter((x) => x.permitido)).toHaveLength(10)
    expect(almacen._leer('dia-2026-12-09')).toBe('10')
  })
  it('el patrón ingenuo leer-sumar-escribir SÍ pierde incrementos (demuestra la carrera que se evita)', async () => {
    const almacen = crearAlmacenMemoriaCAS({ latenciaMs: 5 })
    const ingenuo = async () => {
      const a = await almacen.getWithMetadata('k')
      await almacen.set('k', String((a ? Number(a.data) : 0) + 1))
    }
    await Promise.all(Array.from({ length: 30 }, ingenuo))
    expect(Number(almacen._leer('k'))).toBeLessThan(30)
  })
  it('modo estricto: si el contador falla, no se consulta a la IA (503); en modo no estricto sí', async () => {
    const roto = { consumir: async () => { throw new Error('blobs caído') } }
    const fetchFn = vi.fn(async () => respuestaGemini({ recetas: [recetaIA], sugerencias: [] }))
    const estricto = await crearManejador({ env, fetchFn, contadorGlobal: roto })(peticion())
    expect(estricto.status).toBe(503)
    expect(fetchFn).not.toHaveBeenCalled()
    const flexible = await crearManejador({ env: { ...env, CONTADOR_ESTRICTO: 'false' }, fetchFn, contadorGlobal: roto })(peticion())
    expect(flexible.status).toBe(200)
  })
  it('sin almacén de contador en modo estricto → 503; límite global por minuto', async () => {
    expect((await crearManejadorBase({ env, fetchFn: vi.fn() })(peticion())).status).toBe(503)
    const fetchFn = async () => respuestaGemini({ recetas: [recetaIA], sugerencias: [] })
    const m = crearManejador({ env: { ...env, LIMITE_GLOBAL_POR_MINUTO: '2', LIMITE_IP_POR_MINUTO: '0' }, fetchFn })
    expect((await m(peticion(), { ip: 'a' })).status).toBe(200)
    expect((await m(peticion(), { ip: 'b' })).status).toBe(200)
    expect((await (await m(peticion(), { ip: 'c' })).json()).error).toBe('LIMITE_GLOBAL')
  })
})

describe('T-28 · RNF-02/03 solicitudes de la app móvil', () => {
  const fetchFn = async () => respuestaGemini({ recetas: [recetaIA], sugerencias: [] })
  it('una app nativa (sin cabecera Origin) con cabecera de cliente válida es atendida', async () => {
    const r = await crearManejador({ env, fetchFn })(peticion())
    expect(r.status).toBe(200)
  })
  it('sin cabecera de cliente → 400 CLIENTE_NO_RECONOCIDO (no es seguridad: solo identifica clientes)', async () => {
    const req = new Request('http://cocinau.test/api/sugerir', { method: 'POST', headers: { 'content-type': 'application/json', host: 'cocinau.test' }, body: JSON.stringify(cuerpo) })
    expect((await (await crearManejador({ env, fetchFn })(req)).json()).error).toBe('CLIENTE_NO_RECONOCIDO')
  })
  it('versión antigua → 426 ACTUALIZA_LA_APP', async () => {
    const r = await crearManejador({ env: { ...env, VERSION_MINIMA_APP: '0.4.0' }, fetchFn })(peticion(cuerpo, { 'x-cocinau-cliente': 'movil/0.3.0' }))
    expect(r.status).toBe(426)
  })
  it('falsificar la cabecera de cliente no evita los límites del servidor', async () => {
    const m = crearManejador({ env: { ...env, LIMITE_IP_POR_MINUTO: '1' }, fetchFn })
    expect((await m(peticion(cuerpo, { 'x-cocinau-cliente': 'movil/9.9.9' }), { ip: 'x' })).status).toBe(200)
    expect((await m(peticion(cuerpo, { 'x-cocinau-cliente': 'movil/9.9.9' }), { ip: 'x' })).status).toBe(429)
  })
})

describe('T-29 · CORS para la vista web de Snack', () => {
  const fetchFn = async () => respuestaGemini({ recetas: [recetaIA], sugerencias: [] })
  const snack = 'https://snack-web-player.s3.us-west-1.amazonaws.com'
  it('preflight OPTIONS desde un origen permitido → 204 con cabeceras CORS', async () => {
    const req = new Request('http://cocinau.test/api/sugerir', { method: 'OPTIONS', headers: { host: 'cocinau.test', origin: snack } })
    const r = await crearManejador({ env: { ...env, ORIGENES_PERMITIDOS: snack }, fetchFn })(req)
    expect(r.status).toBe(204)
    expect(r.headers.get('access-control-allow-origin')).toBe(snack)
    expect(r.headers.get('access-control-allow-headers')).toMatch(/x-cocinau-cliente/)
  })
  it('POST desde origen permitido incluye CORS; origen no permitido → 403 sin CORS', async () => {
    const ok = await crearManejador({ env: { ...env, ORIGENES_PERMITIDOS: snack }, fetchFn })(peticion(cuerpo, { origin: snack, 'x-cocinau-cliente': 'web/0.3.0' }))
    expect(ok.status).toBe(200)
    expect(ok.headers.get('access-control-allow-origin')).toBe(snack)
    const no = await crearManejador({ env, fetchFn })(peticion(cuerpo, { origin: 'https://otro.example' }))
    expect(no.status).toBe(403)
    expect(no.headers.get('access-control-allow-origin')).toBeNull()
  })
})
