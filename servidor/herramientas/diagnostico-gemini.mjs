// Diagnóstico REAL de Gemini desde tu computador (fuera de Netlify), con TU clave en una variable de entorno.
// Envía 4 solicitudes, una por variante, separadas 5 s, para aislar la causa de un 503:
//   1. minima        texto «Responde solo: OK», sin configuración
//   2. sin_esquema   instrucciones de CocinaU + JSON sin esquema
//   3. legacy        responseMimeType + responseJsonSchema (formato por defecto del servidor)
//   4. response_format  responseFormat.text (APPLICATION_JSON)
// Imprime solo metadatos (HTTP, estado, mensaje saneado, ms, finishReason, tokens). Nunca imprime la clave.
// Consume 4 solicitudes de la cuota gratuita. Uso (PowerShell):
//   $env:GEMINI_API_KEY = "<clave>"   # no la pegues en archivos
//   node herramientas/diagnostico-gemini.mjs gemini-3.5-flash-lite
import { cuerpoGemini, leerConfig, sanear } from '../lib/sugerir.js'

const SOLICITUD = { ingredientes: ['arroz', 'huevo', 'cebolla'], preferencias: { tiempoMax: 30, dificultad: 'facil', presupuestoExtra: 0, utensilios: ['olla', 'sarten'] } }

export async function diagnosticar({ clave, modelo, fetchFn = fetch, pausaMs = 5000, plazoMs = 30000, imprimir = console.log }) {
  const variantes = [
    ['minima', { contents: [{ role: 'user', parts: [{ text: 'Responde solo: OK' }] }] }],
    ...['sin_esquema', 'legacy', 'response_format'].map((f) => [f, cuerpoGemini(SOLICITUD, leerConfig({ GEMINI_FORMATO: f }))]),
  ]
  const resultados = []
  for (const [i, [nombre, cuerpo]] of variantes.entries()) {
    if (i) await new Promise((ok) => setTimeout(ok, pausaMs))
    const t0 = Date.now()
    const ctrl = new AbortController()
    const t = setTimeout(() => ctrl.abort(), plazoMs)
    const fila = { variante: nombre, modelo }
    try {
      const r = await fetchFn(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelo)}:generateContent`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': clave },
        body: JSON.stringify(cuerpo),
        signal: ctrl.signal,
      })
      fila.http = r.status
      const j = await r.json().catch(() => null)
      if (!r.ok) Object.assign(fila, { estado: j?.error?.status ?? null, mensaje: sanear(j?.error?.message, clave) })
      else {
        const u = j?.usageMetadata ?? {}
        Object.assign(fila, { finishReason: j?.candidates?.[0]?.finishReason ?? null, tokensEntrada: u.promptTokenCount ?? null, tokensSalida: u.candidatesTokenCount ?? null, tokensRazonamiento: u.thoughtsTokenCount ?? null })
      }
    } catch (e) {
      fila.error = e?.name === 'AbortError' ? 'tiempo_agotado' : sanear(e?.message, clave)
    } finally {
      clearTimeout(t)
    }
    fila.ms = Date.now() - t0
    resultados.push(fila)
    imprimir(JSON.stringify(fila))
  }
  return resultados
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('diagnostico-gemini.mjs')) {
  const clave = process.env.GEMINI_API_KEY
  if (!clave) {
    console.error('Define GEMINI_API_KEY en la terminal antes de ejecutar (no la escribas en archivos).')
    process.exit(1)
  }
  const modelo = process.argv[2] || 'gemini-3.5-flash-lite'
  console.log(`Diagnóstico REAL contra ${modelo} — ${new Date().toISOString()} — 4 solicitudes`)
  await diagnosticar({ clave, modelo })
}
