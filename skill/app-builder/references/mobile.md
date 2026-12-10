# Referencia: proyectos móviles (React Native / Expo y similares)

Consulta este archivo cuando el alcance pida una app móvil o cuando se migre una app web a móvil. Es genérico: no supone ningún negocio, proveedor de IA ni país.

## 1. Decidir la plataforma con el usuario
- Web/PWA: un enlace, sin tiendas; menos «app» para fines académicos.
- Móvil multiplataforma (React Native + Expo): componentes nativos, un solo código, prueba con Expo Go o Expo Snack sin tiendas.
- Nativa por plataforma: más costo y tiempo; justificar.
- **Nunca** envuelvas una web en un WebView si se pidió una app móvil nativa.
- Al migrar desde web: reutiliza la lógica pura (reglas, validación, filtros, cliente HTTP) y reescribe solo la interfaz. Mantén una única fuente para el código compartido y una prueba que detecte copias desincronizadas.

## 2. Verificar versiones y distribución ANTES de construir (con fecha y fuente)
- La app cliente de pruebas (p. ej., Expo Go) suele admitir **un solo SDK** en su versión de tienda. Comprueba qué SDK tiene hoy la tienda de cada plataforma y alinea el proyecto con ese SDK. Instala dependencias con la herramienta del SDK (`npx expo install`), no con la versión «latest» del registro.
- Verifica si el editor en línea (p. ej., Expo Snack) ya admite ese SDK.
- **iOS tiene restricciones de cuentas**: comprueba en la documentación vigente si un proyecto de otra cuenta se abre en un iPhone físico (servidor de desarrollo, actualización publicada, Snack). Si la documentación no lo aclara, márcalo como **comprobación obligatoria en dispositivo real** y prepara alternativas gratuitas (p. ej., cada tester guarda su propia copia con su cuenta; vista previa web). No dependas de compartir contraseñas.
- No propongas distribución de pago (TestFlight con cuenta de desarrollador, tiendas) si el presupuesto es cero, salvo que el usuario lo autorice.
- Si un servicio no responde desde tu entorno, usa el modo sin conexión de la herramienta y dilo (p. ej., la validación de versiones es menos fiable).

## 3. Estructura recomendada para Expo Go + Snack
- `App.js` en la raíz del proyecto móvil, JavaScript sin alias de rutas ni plugins nativos personalizados (Expo Go solo trae los módulos del SDK).
- Usa solo módulos incluidos en el SDK (almacenamiento, SVG, navegación, áreas seguras, red, háptica, fuentes).
- Genera una carpeta mínima para Snack (solo archivos de ejecución y `dependencies`), sin pruebas ni dependencias de desarrollo, con un script que la regenere y una prueba de fidelidad.
- Evita sintaxis que el empaquetador no admita (p. ej., atributos de importación JSON); prefiere módulos `.js`.
- Configuración pública (URL del servidor) en un archivo de configuración; **nunca** claves de API en el cliente, Snack ni el repositorio. Sin servidor configurado, ofrece un modo demostración **identificado en pantalla**.

## 4. Experiencia móvil
- Áreas seguras (muesca, isla dinámica, barra de gestos) con un proveedor de áreas seguras y medidas iniciales.
- Teclado: `KeyboardAvoidingView`/ajuste automático, `keyboardShouldPersistTaps`, ocultar la barra de pestañas con el teclado en Android.
- Navegación nativa (pila + pestañas) con transiciones; desactívalas si el sistema pide reducir el movimiento.
- Áreas táctiles ≥ 44 pt, roles y etiquetas accesibles en cada control, anuncios para lectores de pantalla en confirmaciones, `maxFontSizeMultiplier` razonable.
- Animaciones con la API nativa del framework; sin bucles ni desplazamientos con «reducir movimiento».

## 5. Servidor para clientes móviles
- Las apps nativas **no envían** la cabecera `Origin`: no la uses como control principal. Exígela solo a navegadores (vista web) con CORS restringido a orígenes permitidos.
- Una cabecera de cliente/versión sirve para identificar y retirar versiones antiguas, **no** es seguridad (se puede copiar).
- Los controles reales siguen en el servidor: validación estricta, límites por IP y globales (persistentes, sin condiciones de carrera), tamaño máximo, tiempo máximo, interruptor de la función externa.
- Considera NAT de operadoras (muchos usuarios con una misma IP) al fijar límites por IP.

## 6. Pruebas móviles (pirámide honesta)
1. Lógica pura: pruebas unitarias en el entorno del framework.
2. Interfaz: renderizador de pruebas del framework (p. ej., jest-expo + Testing Library) con dobles oficiales de almacenamiento y red: persistencia, navegación, errores, restricciones, consumo, accesibilidad.
3. Tamaños de pantalla: render web del mismo código en varios tamaños con `scripts/check_responsive.py` o un recorrido con capturas. **Decláralo como render web, no como dispositivo**.
4. Dispositivos físicos (iPhone y Android): **siempre pendiente** hasta que el equipo lo ejecute; nunca lo simules ni lo des por hecho.

## 7. Editores en línea (p. ej., Expo Snack): lecciones (v1.2.1)
- Consulta qué versiones y módulos precarga el editor para el SDK elegido. Su definición pública (p. ej., el paquete `snack-content`) puede ir por detrás de la última versión del SDK: usa **sus** versiones en el `package.json` del editor, no las del proyecto local.
- Un módulo nativo incluido en la app cliente puede fallar en el empaquetador del editor aunque la versión sea la recomendada. Prefiere dependencias precargadas por el editor o código propio, como navegación sencilla o imágenes embebidas en lugar de una librería de gráficos vectoriales, y conserva los originales como fuente para regenerarlos.
- Evita importaciones por subruta de paquetes de fuentes o recursos si el editor no las resuelve; importa desde el paquete principal.
- Entrega la versión para el editor con **pocos archivos en la raíz** (p. ej., un archivo de app generado, uno de configuración editable y uno de recursos). Así no se duplican archivos al importar a mano. Añade una prueba que compare esa versión con la fuente y ejecuta las pruebas de interfaz sobre el archivo generado.
- Nunca declares que funciona en el editor o en la app cliente sin haberlo abierto allí; deja esa comprobación como pendiente del equipo.

## 8. Pulido para dispositivos reales (v1.2.2)
- **No uses anchos fijos para textos cortos** (números de lista, contadores, etiquetas) con fuentes cursivas o personalizadas: en iOS el texto mide distinto y puede partirse en dos líneas. Usa `minWidth`, `numberOfLines={1}`, `flexShrink: 0` y limita `maxFontSizeMultiplier`. Deja un pequeño margen a la derecha de las palabras en cursiva para que no se recorten.
- **Un solo anuncio por mensaje**: las regiones vivas (`accessibilityLiveRegion`) solo funcionan en Android; en iOS anuncia de forma explícita. Si haces ambas cosas en las dos plataformas, el lector de pantalla repite el mensaje.
- **Evita acciones duplicadas por doble toque** en acciones que alternan o registran (favorito, «lo hice», quitar). Usa un temporizador por acción: si compartes uno, una acción legítima puede bloquear a otra.
- **No repitas avisos** en la misma pantalla (p. ej., el mismo recordatorio de alergias en dos tarjetas).
- **Contenido de respaldo** (catálogos, plantillas, datos de ejemplo): revisa tiempos realistas (incluye preparar y esperar), cantidades con unidades, instrucciones de seguridad y variedad. Identifícalo siempre como contenido del equipo, nunca como generado por IA, y añade pruebas que lo verifiquen.
- **Al entregar actualizaciones para un editor en línea**, indica exactamente qué archivos reemplazar y cuáles conservar (p. ej., el archivo de configuración con las URL ya publicadas), para no borrar lo que el equipo configuró allí.
- **Problemas que solo se ven en el dispositivo**: anota el síntoma que reporta el equipo, corrige la causa probable en el código, agrega una prueba automatizada del síntoma y deja la verificación en el dispositivo como pendiente hasta que el equipo la confirme.

## 9. Filtros que también cubren las recomendaciones (v1.2.3)
- Los filtros de seguridad (alergias, dietas, restricciones del usuario) deben aplicarse a **todo texto que recomiende algo**: consejos, variantes, «acompáñalo con…», sugerencias de compra, tanto del contenido local como del generado por IA.
- Distingue **excluir** de **ocultar**: el contenido principal se excluye si incumple; una recomendación accesoria se oculta (el contenido sigue siendo válido). Aplica la misma regla al mostrar elementos guardados antes de que cambiaran las preferencias.
- **No filtres las advertencias de seguridad**: pueden nombrar el riesgo justamente para avisar.
- Redacta las recomendaciones del contenido de respaldo para que sean compatibles con todos los perfiles cuando sea posible, y prueba con todos los perfiles que ninguna recomendación visible choca con su restricción.
- Comprueba con una prueba automática la **coherencia interna** del contenido: todo lo que nombran las instrucciones está en la lista de insumos y cada insumo se usa.
- **Las pruebas no dependen de la configuración desplegada**: cuando el archivo de configuración ya tiene URL reales, simula esa configuración en las pruebas (sin red) y no edites el archivo del equipo.
- Entrega una **tabla de revisión humana** (con casillas y una decisión por elemento) para el contenido que solo una persona experta puede aprobar, y no la declares aprobada hasta que el equipo la complete.
