# CocinaU — Mapa de pantallas

Navegación principal con una barra inferior de 4 pestañas: **Despensa · Recetas · Favoritas · Ajustes**. *Preferencias* se abre desde Despensa (botón ⚙) y desde Ajustes. *Detalle* se abre desde Recetas o Favoritas.

```
             ┌────────────────────┐
  Primera →  │ P2 Preferencias    │ (bienvenida y configuración inicial)
  vez        └─────────┬──────────┘
                       ▼
┌──────────────────────────────┐  ¿Qué cocino?  ┌──────────────────┐  toca   ┌──────────────┐
│ P1 Mi despensa (inicio)      │──────────────▶│ P3 Sugerencias   │───────▶│ P4 Detalle   │
└──────────────────────────────┘                └──────────────────┘ tarjeta └──────┬───────┘
        ▲            barra inferior en P1, P3, P5, P6                       Guardar │
        │                                                                          ▼
┌──────────────┐                                                        ┌──────────────┐
│ P6 Ajustes   │                                                        │ P5 Favoritas │──▶ P4
└──────────────┘                                                        └──────────────┘
```

| Pantalla | Propósito | Entradas | Acciones | Destino | HU |
|---|---|---|---|---|---|
| **P1 Mi despensa** (inicio) | Registrar lo que hay en casa | Texto del ingrediente; chips de ingredientes comunes | Agregar, quitar, ⚙ Preferencias, **¿Qué cocino?** | P2, P3 | HU-01, HU-02, HU-05 |
| **P2 Preferencias** | Ajustar las recetas a la realidad del estudiante | Tiempo, dificultad, presupuesto, utensilios, dieta, alergias (chips comunes y texto libre), aviso de no garantía | Guardar, cancelar | P1 (o la pantalla anterior) | HU-03, HU-04 |
| **P3 Sugerencias** | Mostrar 3 recetas posibles | Despensa y preferencias guardadas | Ver detalle, generar otras, editar despensa | P4, P1 | HU-05, HU-08 |
| **P4 Detalle de receta** | Cocinar paso a paso | Receta seleccionada | Guardar o quitar favorita, La cociné, volver | P3 o P5 | HU-06, HU-07, HU-09 |
| **P5 Favoritas** | Repetir recetas sin usar la IA ni conexión | Favoritas guardadas | Abrir detalle, quitar | P4, P1 | HU-07 |
| **P6 Ajustes** | Privacidad y datos | — | Preferencias, contador de recetas cocinadas, "Cómo usamos la IA y tus datos" (qué se queda y qué se envía), borrar mis datos | P2 | HU-09, HU-10 |

## Estados por pantalla
| Pantalla | Carga | Vacío | Error | Éxito |
|---|---|---|---|---|
| P1 | — | "Tu despensa está vacía. Agrega lo que tienes en casa" y chips de ingredientes comunes | "Ya tienes X en tu despensa" | Ingrediente agregado a la lista |
| P2 | — | Valores predeterminados | "Marca al menos un utensilio" | "Preferencias guardadas" |
| P3 | Esqueletos de tarjetas: "Pensando recetas con lo que tienes…" (si se abre la pestaña Recetas sin haber pedido: "Aún no pides recetas" y botón a la despensa) | "No encontramos recetas" y sugerencias de ingredientes básicos | "La IA no está disponible; te mostramos nuestro recetario" (respaldo) / "Sin conexión" | 3 tarjetas de receta |
| P4 | — | — | "No se pudo guardar" (almacenamiento lleno o bloqueado) | "Guardada en favoritas" / "¡Registrado!" |
| P5 | — | "Aún no guardas recetas" → Ir a despensa | — | Lista de favoritas |
| P6 | — | "Has cocinado 0 recetas" | — | "Datos borrados" |

## Criterios de diseño
- Diseño para móvil desde 360 px; zonas táctiles de al menos 44 px; contraste AA; un solo botón principal por pantalla.
- Lenguaje cercano y en segunda persona ("tu despensa"), sin tecnicismos de cocina sin explicar.
- Prototipo navegable de baja fidelidad: `docs/prototipo/index.html` (evidencia académica).
- Propuesta visual complementaria de alta fidelidad del flujo P1 → generando → P3 → P4: `docs/propuesta-visual/index.html`. Identidad visual: `docs/identidad/guia-visual.html`.

## Implementación (Avance 2)
| Pantalla | Ruta | Archivo | Pestañas |
|---|---|---|---|
| P1 Mi despensa | `/` | `app/src/pantallas/Despensa.jsx` | Sí |
| P2 Preferencias | `/preferencias` | `Preferencias.jsx` | No (botón volver) |
| «Generando» + P3 Sugerencias | `/recetas` | `Recetas.jsx` | Sí |
| P4 Detalle | `/receta/:id` | `Detalle.jsx` | No (botón volver) |
| P5 Favoritas | `/favoritas` | `Favoritas.jsx` | Sí |
| P6 Ajustes | `/ajustes` | `Ajustes.jsx` | Sí |
| Política de privacidad | `/privacidad/` (HTML estático) | `app/public/privacidad/index.html` | — |
| Página no encontrada | cualquier otra | `NoEncontrada.jsx` | No |

Estados implementados en P3: sin pedir aún, generando (fases reales), resultados (receta destacada + filas numeradas), recetario de respaldo con el motivo, sin resultados con sugerencias, modo demostración identificado.
