// CocinaU · Menos vueltas. Más sabor. — versión para Expo Snack (SDK 58).
// GENERADO con `node herramientas/preparar-snack.mjs` a partir de movil/ (fuente de verdad, con pruebas).
// No edites este archivo en Snack: cambia movil/ y vuelve a generar. Para conectar el servidor edita config.js.
// Huella: d7e6fe780dbc · Sin claves de API.
import { useEffect as useEffect6 } from "react";
import { ActivityIndicator, StatusBar, View as View12 } from "react-native";
import { SafeAreaProvider, initialWindowMetrics } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { Fraunces_600SemiBold, Fraunces_500Medium_Italic } from "@expo-google-fonts/fraunces";
import { Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold } from "@expo-google-fonts/manrope";
import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_URL, CLIENTE, PLAZO_IA_MS } from "./config.js";
import { createContext as createContext2, useCallback, useContext as useContext2, useEffect as useEffect2, useRef as useRef2, useState as useState2 } from "react";
import { AccessibilityInfo, Animated, Easing, Modal, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { Image } from "react-native";
import { ICONOS } from "./imagenes.js";
import { Image as Image2, Text as Text2, View as View2 } from "react-native";
import { MARCA } from "./imagenes.js";
import { useCallback as useCallback3, useEffect as useEffect5, useMemo as useMemo2, useRef as useRef6, useState as useState10 } from "react";
import { Animated as Animated5, BackHandler, Easing as Easing5, Keyboard, PanResponder, Platform as Platform5, Pressable as Pressable8, StyleSheet as StyleSheet9, Text as Text9, View as View11, useWindowDimensions } from "react-native";
import { useSafeAreaInsets as useSafeAreaInsets4 } from "react-native-safe-area-context";
import { useEffect as useEffect3, useRef as useRef3, useState as useState4 } from "react";
import { AccessibilityInfo as AccessibilityInfo2, Animated as Animated2, Easing as Easing2, Platform as Platform3, Pressable as Pressable2, ScrollView as ScrollView2, StyleSheet as StyleSheet3, Text as Text3, TextInput, View as View5 } from "react-native";
import { Image as Image3, View as View3 } from "react-native";
import { PLATOS } from "./imagenes.js";
import { useState as useState3 } from "react";
import { KeyboardAvoidingView, Platform as Platform2, ScrollView, StyleSheet as StyleSheet2, View as View4 } from "react-native";
import { useSafeAreaInsets as useSafeAreaInsets2 } from "react-native-safe-area-context";
import { useState as useState5 } from "react";
import { Platform as Platform4, Pressable as Pressable3, StyleSheet as StyleSheet4, Text as Text4, TextInput as TextInput2, View as View6 } from "react-native";
import { useCallback as useCallback2, useEffect as useEffect4, useRef as useRef4, useState as useState6 } from "react";
import { Animated as Animated3, Easing as Easing3, Image as Image4, Pressable as Pressable4, StyleSheet as StyleSheet5, Text as Text5, View as View7 } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { MARCA as MARCA2 } from "./imagenes.js";
import { API_URL as API_URL2 } from "./config.js";
import { useRef as useRef5, useState as useState7 } from "react";
import { Animated as Animated4, Easing as Easing4, Pressable as Pressable5, StyleSheet as StyleSheet6, Text as Text6, View as View8 } from "react-native";
import { useSafeAreaInsets as useSafeAreaInsets3 } from "react-native-safe-area-context";
import { useState as useState8 } from "react";
import { Pressable as Pressable6, StyleSheet as StyleSheet7, Text as Text7, View as View9 } from "react-native";
import { useState as useState9 } from "react";
import { Linking, Pressable as Pressable7, StyleSheet as StyleSheet8, Text as Text8, View as View10 } from "react-native";
import { API_URL as API_URL3, URL_FORMULARIO, URL_PRIVACIDAD, VERSION_APP } from "./config.js";

// App.js

// src/lib/estado.js

// src/lib/almacen.js

// src/compartido/reglas.js
var LIMITES = Object.freeze({
  minIngredientes: 2,
  maxIngredientes: 50,
  maxLargoIngrediente: 40,
  maxRecetasIA: 5,
  // candidatas pedidas a la IA; se muestran hasta 3 tras los filtros locales
  maxMostradas: 3,
  maxBytesSolicitud: 4096
});
var TIEMPOS = [15, 30, 45];
var DIFICULTADES = [
  { id: "facil", etiqueta: "Fácil" },
  { id: "media", etiqueta: "Media" }
];
var PRESUPUESTOS = [
  { id: 0, etiqueta: "$0 extra" },
  { id: 3, etiqueta: "hasta $3" },
  { id: 5, etiqueta: "hasta $5" }
];
var UTENSILIOS = [
  { id: "olla", etiqueta: "Olla" },
  { id: "sarten", etiqueta: "Sartén" },
  { id: "microondas", etiqueta: "Microondas" },
  { id: "horno", etiqueta: "Horno" },
  { id: "licuadora", etiqueta: "Licuadora" },
  { id: "arrocera", etiqueta: "Arrocera" }
];
var DIETAS = [
  { id: "vegetariano", etiqueta: "Vegetariano" },
  { id: "vegano", etiqueta: "Vegano" },
  { id: "sin_gluten", etiqueta: "Sin gluten" },
  { id: "sin_lactosa", etiqueta: "Sin lactosa" }
];
var ALERGIAS_COMUNES = [
  { id: "mani", etiqueta: "Maní" },
  { id: "mariscos", etiqueta: "Mariscos" },
  { id: "pescado", etiqueta: "Pescado" },
  { id: "huevo", etiqueta: "Huevo" },
  { id: "leche", etiqueta: "Leche" },
  { id: "gluten", etiqueta: "Gluten" },
  { id: "soya", etiqueta: "Soya" },
  { id: "frutos_secos", etiqueta: "Frutos secos" },
  { id: "sesamo", etiqueta: "Ajonjolí" }
];
var BASICOS = ["sal", "aceite", "agua", "pimienta"];
var PREFERENCIAS_PREDETERMINADAS = Object.freeze({
  tiempoMax: 30,
  dificultad: "facil",
  presupuestoExtra: 0,
  utensilios: ["olla", "sarten"],
  dieta: [],
  alergias: [],
  alergiasOtras: []
});

// src/lib/almacen.js
var CLAVE = "cocinau:datos";
var VERSION = 1;
var estadoInicial = () => ({
  version: VERSION,
  despensa: [],
  preferencias: { ...PREFERENCIAS_PREDETERMINADAS },
  preferenciasGuardadas: false,
  favoritas: [],
  registros: [],
  uso: { fecha: "", solicitudes: 0, ultima: 0 },
  ultimas: null
});
function migrar(datos) {
  const base = estadoInicial();
  if (!datos || typeof datos !== "object") return base;
  return {
    ...base,
    ...datos,
    version: VERSION,
    preferencias: { ...base.preferencias, ...datos.preferencias ?? {} },
    uso: { ...base.uso, ...datos.uso ?? {} },
    despensa: Array.isArray(datos.despensa) ? datos.despensa : [],
    favoritas: Array.isArray(datos.favoritas) ? datos.favoritas : [],
    registros: Array.isArray(datos.registros) ? datos.registros : []
  };
}
function crearAlmacen(storage = AsyncStorage) {
  let persistente = true;
  return {
    get persistente() {
      return persistente;
    },
    async cargar() {
      try {
        const crudo = await storage.getItem(CLAVE);
        return crudo ? migrar(JSON.parse(crudo)) : estadoInicial();
      } catch {
        persistente = false;
        return estadoInicial();
      }
    },
    async guardar(estado) {
      try {
        await storage.setItem(CLAVE, JSON.stringify(estado));
        persistente = true;
        return true;
      } catch {
        persistente = false;
        return false;
      }
    },
    async borrar() {
      try {
        await storage.removeItem(CLAVE);
      } catch {
      }
    }
  };
}

// src/compartido/texto.js
function limpiar(texto) {
  return String(texto ?? "").trim().replace(/\s+/g, " ");
}
function normalizarIngrediente(texto) {
  return limpiar(texto).toLowerCase();
}
function clave(texto) {
  return normalizarIngrediente(texto).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ\s]/g, " ").replace(/\s+/g, " ").trim();
}
var escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function mencionaTermino(texto, termino) {
  const t2 = clave(termino);
  if (!t2) return false;
  const partes = t2.split(" ").map(escapar);
  const ultima = partes.pop();
  const patron = [...partes, `${ultima}(?:s|es)?`].join("\\s+");
  return new RegExp(`(?:^|\\s)${patron}(?:\\s|$)`).test(clave(texto));
}

// src/lib/despensa.js
function agregarIngrediente(despensa, texto, ahora = Date.now()) {
  const nombre = normalizarIngrediente(texto);
  if (!nombre) return { ok: false, despensa, mensaje: "" };
  if (nombre.length > LIMITES.maxLargoIngrediente) return { ok: false, despensa, mensaje: `Máximo ${LIMITES.maxLargoIngrediente} caracteres` };
  if (despensa.some((i) => clave(i.nombre) === clave(nombre))) return { ok: false, despensa, mensaje: `Ya tienes ${nombre} en tu despensa`, duplicado: nombre };
  if (despensa.length >= LIMITES.maxIngredientes) return { ok: false, despensa, mensaje: `Llegaste al máximo de ${LIMITES.maxIngredientes} ingredientes` };
  const item = { id: `${ahora}-${clave(nombre).replace(/\s/g, "-")}`, nombre, agregadoEn: ahora };
  return { ok: true, despensa: [item, ...despensa], mensaje: `Agregaste ${nombre}`, item };
}
function quitarIngrediente(despensa, id) {
  const item = despensa.find((i) => i.id === id);
  return { despensa: despensa.filter((i) => i.id !== id), mensaje: item ? `Quitaste ${item.nombre}` : "" };
}
function estadoIngrediente(nombreIngrediente, despensa, claveIng) {
  const objetivo = claveIng || nombreIngrediente;
  if (BASICOS.some((b) => mencionaTermino(objetivo, b))) return "basico";
  const tiene = despensa.some((d) => {
    const n = typeof d === "string" ? d : d.nombre;
    return mencionaTermino(objetivo, n) || mencionaTermino(n, objetivo) || mencionaTermino(nombreIngrediente, n);
  });
  return tiene ? "tiene" : "falta";
}
var INGREDIENTES_FRECUENTES = ["arroz", "huevo", "cebolla", "tomate", "plátano verde", "maduro", "queso fresco", "atún", "fideos", "papa", "salchicha", "choclo", "lenteja", "pollo", "avena", "guineo"];

// src/compartido/restricciones.js
var restricciones_default = {
  "_nota": "Lista de control PREVENTIVA (v2, revisión del agente 2026-12-09) con términos habituales en Ecuador. NO es una garantía de seguridad alimentaria: no detecta trazas, contaminación cruzada ni ingredientes que una receta no nombre. Excluye de más a propósito (p. ej., 'pasta de tomate' con sin gluten). PENDIENTE: revisión humana del equipo.",
  "alergias": {
    "mani": [
      "maní",
      "mani",
      "cacahuate",
      "cacahuete",
      "mantequilla de maní",
      "salsa de maní",
      "ají de maní",
      "pasta de maní",
      "salprieta",
      "viche"
    ],
    "mariscos": [
      "marisco",
      "camarón",
      "camaron",
      "langostino",
      "concha",
      "ostión",
      "ostion",
      "ostra",
      "calamar",
      "pulpo",
      "cangrejo",
      "jaiba",
      "mejillón",
      "mejillon",
      "almeja",
      "langosta",
      "ceviche",
      "viche",
      "arroz marinero",
      "encocado de camarón"
    ],
    "pescado": [
      "pescado",
      "atún",
      "atun",
      "sardina",
      "tilapia",
      "corvina",
      "picudo",
      "chame",
      "bagre",
      "dorado",
      "albacora",
      "salmón",
      "salmon",
      "bacalao",
      "trucha",
      "pargo",
      "anchoa",
      "anchoveta",
      "camotillo",
      "encebollado",
      "ceviche",
      "pescado seco"
    ],
    "huevo": [
      "huevo",
      "clara",
      "yema",
      "mayonesa",
      "merengue",
      "huevo de codorniz",
      "tortilla de huevo",
      "humita"
    ],
    "leche": [
      "leche",
      "queso",
      "quesillo",
      "requesón",
      "requeson",
      "mozzarella",
      "mantequilla",
      "crema de leche",
      "yogur",
      "yogurt",
      "nata",
      "suero de leche",
      "manjar",
      "manjar de leche",
      "leche condensada",
      "leche evaporada",
      "humita",
      "pan de yuca",
      "empanada de viento"
    ],
    "gluten": [
      "trigo",
      "harina",
      "harina de trigo",
      "machica",
      "máchica",
      "pan",
      "pan rallado",
      "fideo",
      "tallarín",
      "tallarin",
      "pasta",
      "espagueti",
      "macarrón",
      "macarron",
      "galleta",
      "cebada",
      "centeno",
      "avena",
      "seitán",
      "seitan",
      "cuscús",
      "cuscus",
      "tortilla de trigo",
      "tortilla de harina",
      "empanada",
      "apanado",
      "empanizado",
      "cerveza",
      "salsa de soya",
      "salsa de soja"
    ],
    "soya": [
      "soya",
      "soja",
      "salsa de soya",
      "salsa de soja",
      "tofu",
      "edamame",
      "proteína de soya",
      "carne de soya",
      "leche de soya"
    ],
    "frutos_secos": [
      "nuez",
      "nueces",
      "almendra",
      "avellana",
      "pistacho",
      "anacardo",
      "marañón",
      "maranon",
      "castaña",
      "macadamia",
      "pecana",
      "nuez de brasil"
    ],
    "sesamo": [
      "ajonjolí",
      "ajonjoli",
      "sésamo",
      "sesamo",
      "tahini",
      "tahina"
    ]
  },
  "dietas": {
    "vegetariano": [
      "carne",
      "res",
      "cerdo",
      "chancho",
      "pollo",
      "gallina",
      "pavo",
      "pato",
      "chivo",
      "borrego",
      "cordero",
      "conejo",
      "cuy",
      "jamón",
      "jamon",
      "salchicha",
      "chorizo",
      "longaniza",
      "morcilla",
      "tocino",
      "mortadela",
      "salami",
      "carne molida",
      "carne seca",
      "hígado",
      "higado",
      "chuleta",
      "costilla",
      "pechuga",
      "fritada",
      "hornado",
      "chicharrón",
      "chicharron",
      "guatita",
      "seco de pollo",
      "seco de chivo",
      "caldo de pollo",
      "caldo de gallina",
      "cubo de caldo",
      "consomé",
      "manteca de cerdo",
      "atún",
      "atun",
      "sardina",
      "pescado",
      "encebollado",
      "camarón",
      "camaron",
      "marisco",
      "ceviche",
      "concha"
    ],
    "vegano": [
      "carne",
      "res",
      "cerdo",
      "chancho",
      "pollo",
      "gallina",
      "pavo",
      "chivo",
      "cuy",
      "jamón",
      "jamon",
      "salchicha",
      "chorizo",
      "longaniza",
      "morcilla",
      "tocino",
      "mortadela",
      "salami",
      "chuleta",
      "pechuga",
      "fritada",
      "hornado",
      "chicharrón",
      "chicharron",
      "guatita",
      "caldo de pollo",
      "caldo de gallina",
      "cubo de caldo",
      "consomé",
      "manteca de cerdo",
      "atún",
      "atun",
      "sardina",
      "pescado",
      "encebollado",
      "camarón",
      "camaron",
      "marisco",
      "ceviche",
      "huevo",
      "mayonesa",
      "merengue",
      "leche",
      "queso",
      "quesillo",
      "mozzarella",
      "mantequilla",
      "crema de leche",
      "yogur",
      "yogurt",
      "manjar",
      "leche condensada",
      "leche evaporada",
      "miel",
      "gelatina",
      "humita",
      "pan de yuca"
    ],
    "sin_gluten": [
      "trigo",
      "harina de trigo",
      "machica",
      "máchica",
      "pan",
      "pan rallado",
      "fideo",
      "tallarín",
      "tallarin",
      "pasta",
      "espagueti",
      "macarrón",
      "macarron",
      "galleta",
      "cebada",
      "centeno",
      "avena",
      "seitán",
      "seitan",
      "cuscús",
      "cuscus",
      "tortilla de trigo",
      "tortilla de harina",
      "empanada",
      "apanado",
      "empanizado",
      "cerveza",
      "salsa de soya",
      "salsa de soja"
    ],
    "sin_lactosa": [
      "leche",
      "queso",
      "quesillo",
      "requesón",
      "requeson",
      "mozzarella",
      "mantequilla",
      "crema de leche",
      "yogur",
      "yogurt",
      "nata",
      "suero de leche",
      "manjar",
      "leche condensada",
      "leche evaporada",
      "humita",
      "pan de yuca",
      "empanada de viento"
    ]
  }
};

// src/compartido/filtros.js
function terminosRestringidos(prefs = {}) {
  const lista = [];
  for (const a of prefs.alergias ?? []) {
    for (const t2 of restricciones_default.alergias[a] ?? []) lista.push({ termino: t2, motivo: `alergia:${a}` });
  }
  for (const otra of prefs.alergiasOtras ?? []) {
    if (clave(otra)) lista.push({ termino: otra, motivo: `alergia:${clave(otra)}` });
  }
  for (const d of prefs.dieta ?? []) {
    for (const t2 of restricciones_default.dietas[d] ?? []) lista.push({ termino: t2, motivo: `dieta:${d}` });
  }
  return lista;
}
function textoReceta(r) {
  return [r.titulo, ...(r.ingredientes ?? []).map((i) => `${i.nombre} ${i.cantidad ?? ""}`), ...r.pasos ?? []].join(" \n ");
}
function motivosDeExclusion(receta, prefs) {
  const texto = textoReceta(receta);
  const motivos = /* @__PURE__ */ new Set();
  for (const { termino, motivo } of terminosRestringidos(prefs)) {
    if (mencionaTermino(texto, termino)) motivos.add(motivo);
  }
  return [...motivos];
}
function cumpleTiempoYUtensilios(receta, prefs = {}) {
  if (prefs.tiempoMax && Number(receta.tiempoMin) > prefs.tiempoMax) return false;
  if (prefs.utensilios?.length) {
    const disponibles = new Set(prefs.utensilios);
    if ((receta.utensilios ?? []).some((u) => !disponibles.has(u))) return false;
  }
  return true;
}
function filtrarRecetas(recetas, prefs) {
  const aceptadas = [];
  const descartadas = [];
  for (const r of recetas) {
    const motivos = motivosDeExclusion(r, prefs);
    if (!cumpleTiempoYUtensilios(r, prefs)) motivos.push("tiempo_o_utensilios");
    if (motivos.length) descartadas.push({ receta: r, motivos });
    else aceptadas.push(r);
  }
  return { aceptadas, descartadas };
}
function despensaPermitida(despensa, prefs) {
  const terminos = terminosRestringidos(prefs);
  return despensa.filter((ing) => !terminos.some(({ termino }) => mencionaTermino(ing, termino) || mencionaTermino(termino, ing)));
}

// src/datos/recetario.json
var recetario_default = {
  _nota: "Recetario de respaldo v4.0 (agente, 2026-12-13): 27 recetas para 1 porción (21 de v3.1 + 6 nuevas: fréjol guisado, ensalada de garbanzo, tallarín con verduras, mote pillo, llapingachos y batido de guineo). Temperaturas internas de referencia del USDA FSIS (pollo y sobras 74 °C; platos con huevo 71 °C) cuando hay termómetro; consejos compatibles con dietas y alergias. NO es generado por IA. La revisión automatizada (pruebas TM-19 a TM-22) NO sustituye la revisión gastronómica humana, pendiente para las 27 recetas.",
  recetas: [
    {
      id: "r-arroz-huevo-frito",
      titulo: "Arroz con huevo frito",
      tiempoMin: 15,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "arroz cocido (sobrante)",
          cantidad: "1 taza (150 g)",
          clave: "arroz"
        },
        {
          nombre: "huevo",
          cantidad: "1 unidad",
          clave: "huevo"
        },
        {
          nombre: "aceite",
          cantidad: "2 cucharaditas",
          clave: "aceite"
        }
      ],
      utensilios: [
        "sarten"
      ],
      pasos: [
        "Calienta 1 cucharadita de aceite en el sartén a fuego medio y saltea el arroz 3 minutos, moviendo, hasta que esté caliente.",
        "Sírvelo en el plato.",
        "En el mismo sartén, con el resto del aceite, fríe el huevo a fuego medio 4 minutos; dale la vuelta y cocina 1–2 minutos más, hasta que la clara y la yema estén firmes.",
        "Ponlo sobre el arroz y agrega sal."
      ],
      advertencias: [
        "Cocina el huevo hasta que la clara y la yema estén firmes, sin partes líquidas (71 °C en el centro si tienes termómetro de cocina).",
        "Usa arroz cocido que se haya refrigerado dentro de 1 hora después de cocinarlo y que tenga máximo 1 día; caliéntalo hasta que humee por todas partes (74 °C si tienes termómetro)."
      ],
      tipo: "huevo",
      consejo: "Si no tienes arroz cocido y tienes olla: cocina ½ taza de arroz crudo en 1 taza de agua con sal, tapado, a fuego bajo 18 minutos, y úsalo enseguida."
    },
    {
      id: "r-huevos-pericos",
      titulo: "Huevos pericos",
      tiempoMin: 10,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "huevos",
          cantidad: "2 unidades",
          clave: "huevo"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "tomate riñón",
          cantidad: "1 unidad pequeña (90 g)",
          clave: "tomate"
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        }
      ],
      utensilios: [
        "sarten"
      ],
      pasos: [
        "Bate los huevos con una pizca de sal en un plato hondo.",
        "Pica la cebolla y el tomate en cuadritos.",
        "Sofríelos en el sartén con el aceite a fuego medio, 3 minutos, hasta que la cebolla esté transparente.",
        "Baja a fuego bajo, agrega los huevos y revuelve 2–3 minutos, hasta que no quede ninguna parte líquida."
      ],
      advertencias: [
        "Cocina el huevo hasta que la clara y la yema estén firmes, sin partes líquidas (71 °C en el centro si tienes termómetro de cocina)."
      ],
      tipo: "huevo"
    },
    {
      id: "r-arroz-salteado-arveja",
      titulo: "Arroz salteado con huevo y arveja",
      tiempoMin: 25,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "arroz cocido",
          cantidad: "1 taza (150 g)",
          clave: "arroz"
        },
        {
          nombre: "huevo",
          cantidad: "1 unidad",
          clave: "huevo"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "arveja (congelada o cocida)",
          cantidad: "½ taza (70 g)",
          clave: "arveja"
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        }
      ],
      utensilios: [
        "sarten"
      ],
      pasos: [
        "Pica la cebolla en cuadritos y bate el huevo con una pizca de sal.",
        "Calienta el aceite en el sartén a fuego medio y sofríe la cebolla 2 minutos.",
        "Agrega la arveja y cocina 4 minutos (si está congelada, 6 minutos).",
        "Empuja todo a un lado, echa el huevo batido y revuélvelo 2 minutos, hasta que esté cocido.",
        "Incorpora el arroz y la sal, y mezcla 3–4 minutos, hasta que el arroz esté bien caliente."
      ],
      advertencias: [
        "Cocina el huevo hasta que la clara y la yema estén firmes, sin partes líquidas (71 °C en el centro si tienes termómetro de cocina).",
        "Usa arroz cocido que se haya refrigerado dentro de 1 hora después de cocinarlo y que tenga máximo 1 día; caliéntalo hasta que humee por todas partes (74 °C si tienes termómetro)."
      ],
      tipo: "arroz"
    },
    {
      id: "r-salchicha-encebollada",
      titulo: "Salchicha encebollada con arroz",
      tiempoMin: 30,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "arroz crudo",
          cantidad: "½ taza (100 g)",
          clave: "arroz"
        },
        {
          nombre: "salchichas tipo vienesa",
          cantidad: "2 unidades",
          clave: "salchicha"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "½ unidad (60 g)",
          clave: "cebolla"
        },
        {
          nombre: "tomate riñón",
          cantidad: "1 unidad (120 g)",
          clave: "tomate",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        },
        {
          nombre: "agua",
          cantidad: "1 taza (250 ml) para el arroz",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla",
        "sarten"
      ],
      pasos: [
        "Hierve el agua con sal en la olla, agrega el arroz, tapa y cocina a fuego bajo 18 minutos.",
        "Mientras tanto, corta las salchichas en rodajas y la cebolla en tiras finas (pluma).",
        "Sofríe la cebolla (y el tomate en cuadritos, si tienes) con el aceite a fuego medio, 3 minutos.",
        "Agrega la salchicha y cocina 4–5 minutos, hasta que dore.",
        "Sirve sobre el arroz."
      ],
      advertencias: [
        "Calienta la salchicha hasta que esté bien caliente por dentro (74 °C si tienes termómetro).",
        "Si el agua del arroz se seca antes de 18 minutos, agrega 2 cucharadas de agua caliente y baja el fuego."
      ],
      tipo: "salteado"
    },
    {
      id: "r-tortilla-papa",
      titulo: "Tortilla de papa y cebolla",
      tiempoMin: 30,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "papa chola",
          cantidad: "1 unidad mediana (200 g)",
          clave: "papa"
        },
        {
          nombre: "huevos",
          cantidad: "2 unidades",
          clave: "huevo"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "aceite",
          cantidad: "3 cucharadas",
          clave: "aceite"
        }
      ],
      utensilios: [
        "sarten"
      ],
      pasos: [
        "Pela la papa y córtala en láminas finas (unos 3 mm).",
        "Cocínala en el sartén con el aceite a fuego medio, tapada, 12 minutos, moviendo cada 3 minutos.",
        "Agrega la cebolla picada en cuadritos y cocina 3 minutos más. Mientras tanto, bate los huevos con sal en un plato hondo.",
        "Pasa la papa y la cebolla al plato con los huevos (deja el exceso de aceite en el sartén, solo 1 cucharadita) y mezcla.",
        "Vuelve al sartén a fuego bajo, tapado, 5 minutos; dale la vuelta con ayuda de un plato y cocina 3 minutos."
      ],
      advertencias: [
        "Comprueba que el centro esté firme al presionarlo con una cuchara (71 °C si tienes termómetro); si sigue líquido, cocina tapado 2 minutos más.",
        "Para darle la vuelta, usa un plato más grande que el sartén y hazlo sobre el lavabo: el aceite caliente puede gotear."
      ],
      tipo: "tortilla"
    },
    {
      id: "r-bolon-queso",
      titulo: "Bolón de verde con queso",
      tiempoMin: 40,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "plátano verde",
          cantidad: "1 unidad grande (unos 300 g)",
          clave: "platano verde"
        },
        {
          nombre: "queso fresco",
          cantidad: "60 g (½ taza desmenuzado)",
          clave: "queso"
        },
        {
          nombre: "mantequilla",
          cantidad: "1 cucharadita",
          clave: "mantequilla",
          opcional: true
        },
        {
          nombre: "agua",
          cantidad: "1 litro (para cocinar el verde)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla"
      ],
      pasos: [
        "Corta las puntas del verde, hazle un corte a lo largo de la cáscara y pélalo. Córtalo en 3 trozos.",
        "Cocínalo en el agua con sal a fuego medio, 20–25 minutos, hasta que un tenedor entre sin esfuerzo.",
        "Escúrrelo y aplástalo en caliente con un tenedor (con la mantequilla, si tienes).",
        "Mezcla con el queso desmenuzado y forma 2 bolas apretándolas con las manos."
      ],
      advertencias: [
        "El verde recién cocinado quema: déjalo entibiar 1 minuto antes de formar las bolas.",
        "Usa queso fresco pasteurizado (revisa la etiqueta): el queso sin pasteurizar puede transmitir bacterias como Listeria."
      ],
      tipo: "platano"
    },
    {
      id: "r-maduro-queso",
      titulo: "Maduro con queso al sartén",
      tiempoMin: 15,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "maduro (amarillo con manchas negras)",
          cantidad: "1 unidad (unos 250 g)",
          clave: "maduro"
        },
        {
          nombre: "queso fresco",
          cantidad: "2 tajadas (50 g)",
          clave: "queso"
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        }
      ],
      utensilios: [
        "sarten"
      ],
      pasos: [
        "Pela el maduro y córtalo a lo largo en 3 tiras.",
        "Dóralo en el sartén con el aceite a fuego medio, 4 minutos por lado.",
        "Pon el queso encima, tapa 1 minuto para que se ablande y sirve."
      ],
      advertencias: [
        "Coloca el maduro en el aceite caliente con cuidado, alejándolo de ti: puede salpicar.",
        "Usa queso fresco pasteurizado (revisa la etiqueta): el queso sin pasteurizar puede transmitir bacterias como Listeria."
      ],
      tipo: "platano"
    },
    {
      id: "r-fideos-atun-tomate",
      titulo: "Fideos con atún y tomate",
      tiempoMin: 25,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "fideo (tallarín o espagueti)",
          cantidad: "100 g",
          clave: "fideo"
        },
        {
          nombre: "atún en lata",
          cantidad: "1 lata (140 g), escurrido",
          clave: "atun"
        },
        {
          nombre: "tomate riñón",
          cantidad: "1 unidad mediana (120 g)",
          clave: "tomate"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "ajo",
          cantidad: "1 diente",
          clave: "ajo",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        },
        {
          nombre: "agua",
          cantidad: "1 litro (para los fideos)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla",
        "sarten"
      ],
      pasos: [
        "Hierve 1 litro de agua con sal, agrega los fideos y cocínalos el tiempo del paquete (8–10 minutos). Escúrrelos.",
        "Mientras tanto, pica la cebolla, el tomate (y el ajo) y sofríelos con el aceite a fuego medio, 4 minutos.",
        "Agrega el atún y mezcla 2 minutos.",
        "Incorpora los fideos, mezcla y sirve."
      ],
      advertencias: [
        "Escurre los fideos con cuidado y lejos de la cara: el vapor quema.",
        "Guarda el atún que sobre en un recipiente con tapa (no en la lata), en la refrigeradora, y úsalo en 1–2 días."
      ],
      tipo: "pasta"
    },
    {
      id: "r-sopa-fideo-papa",
      titulo: "Sopa de fideo con papa",
      tiempoMin: 30,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "fideo cabello de ángel",
          cantidad: "40 g",
          clave: "fideo"
        },
        {
          nombre: "papa chola",
          cantidad: "1 unidad pequeña (120 g)",
          clave: "papa"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "zanahoria",
          cantidad: "½ unidad (40 g)",
          clave: "zanahoria",
          opcional: true
        },
        {
          nombre: "cilantro picado",
          cantidad: "1 cucharada",
          clave: "cilantro",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharadita",
          clave: "aceite"
        },
        {
          nombre: "agua",
          cantidad: "3 tazas (750 ml)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla"
      ],
      pasos: [
        "Sofríe la cebolla picada con el aceite en la olla, 2 minutos.",
        "Agrega el agua, la papa pelada en cubos de 2 cm (y la zanahoria en rodajas) y sal.",
        "Cocina a fuego medio 12 minutos, hasta que la papa esté suave.",
        "Agrega el fideo y cocina 4–5 minutos más. Termina con el cilantro, si tienes."
      ],
      advertencias: [
        "Pon el mango de la olla hacia adentro de la cocina para no golpearla.",
        "Sirve y deja reposar 2 minutos: la sopa recién hecha quema."
      ],
      tipo: "sopa"
    },
    {
      id: "r-menestra-lenteja",
      titulo: "Menestra de lenteja",
      tiempoMin: 45,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "lenteja",
          cantidad: "½ taza (90 g)",
          clave: "lenteja"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "tomate riñón",
          cantidad: "1 unidad (120 g)",
          clave: "tomate"
        },
        {
          nombre: "ajo",
          cantidad: "1 diente",
          clave: "ajo",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        },
        {
          nombre: "agua",
          cantidad: "2½ tazas (625 ml)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla"
      ],
      pasos: [
        "Lava la lenteja y retira las piedritas.",
        "En la olla, sofríe la cebolla, el tomate (y el ajo) bien picados con el aceite, 3 minutos.",
        "Agrega la lenteja y el agua. Cocina tapado a fuego medio-bajo 30–35 minutos, moviendo a ratos, hasta que la lenteja esté suave.",
        "Agrega sal al final y cocina destapado 3 minutos más si quieres que espese."
      ],
      advertencias: [
        "Si se seca antes de estar suave, agrega ½ taza de agua caliente."
      ],
      tipo: "menestra",
      consejo: "Acompáñala con arroz: es el clásico arroz con menestra."
    },
    {
      id: "r-ensalada-atun-choclo",
      titulo: "Ensalada de atún con choclo",
      tiempoMin: 10,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "atún en lata",
          cantidad: "1 lata (140 g), escurrido",
          clave: "atun"
        },
        {
          nombre: "choclo cocido o de lata",
          cantidad: "½ taza (80 g)",
          clave: "choclo"
        },
        {
          nombre: "tomate riñón",
          cantidad: "1 unidad (120 g)",
          clave: "tomate"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "limón",
          cantidad: "1 unidad",
          clave: "limon",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharadita",
          clave: "aceite"
        }
      ],
      utensilios: [],
      pasos: [
        "Escurre el atún (y enjuaga el choclo si es de lata).",
        "Pica el tomate y la cebolla en cuadritos.",
        "Mezcla todo con el choclo, sal, el jugo del limón (si tienes) y el aceite."
      ],
      advertencias: [
        "Lava el tomate, la cebolla y el limón antes de cortarlos: esta receta no se cocina.",
        "Cómela enseguida o guárdala tapada en la refrigeradora hasta por 1 día; no la dejes más de 2 horas fuera."
      ],
      tipo: "ensalada"
    },
    {
      id: "r-avena-guineo",
      titulo: "Avena con guineo",
      tiempoMin: 10,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "avena en hojuelas",
          cantidad: "½ taza (40 g)",
          clave: "avena"
        },
        {
          nombre: "leche",
          cantidad: "1 taza (250 ml)",
          clave: "leche"
        },
        {
          nombre: "guineo",
          cantidad: "1 unidad mediana",
          clave: "guineo"
        },
        {
          nombre: "canela en polvo",
          cantidad: "1 pizca",
          clave: "canela",
          opcional: true
        }
      ],
      utensilios: [
        "olla"
      ],
      pasos: [
        "Calienta la leche en la olla a fuego medio, sin dejar que hierva fuerte.",
        "Agrega la avena y revuelve 5 minutos, hasta que espese.",
        "Sirve con el guineo en rodajas (y la canela, si tienes)."
      ],
      advertencias: [
        "No dejes la leche sola en el fuego: al hervir sube y se derrama."
      ],
      tipo: "desayuno",
      consejo: "Si no tomas leche de vaca, prepárala con agua (1 taza) o con una bebida vegetal sin azúcar."
    },
    {
      id: "r-tostadas-aguacate-tomate",
      titulo: "Tostadas de aguacate y tomate",
      tiempoMin: 10,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "pan (de molde o de sal)",
          cantidad: "2 rebanadas o 1 unidad",
          clave: "pan"
        },
        {
          nombre: "aguacate",
          cantidad: "½ unidad",
          clave: "aguacate"
        },
        {
          nombre: "tomate riñón",
          cantidad: "½ unidad (60 g)",
          clave: "tomate"
        },
        {
          nombre: "limón",
          cantidad: "½ unidad",
          clave: "limon",
          opcional: true
        }
      ],
      utensilios: [],
      pasos: [
        "Lava el tomate y el limón. Corta el tomate en rodajas finas.",
        "Aplasta el aguacate con un tenedor, con sal y unas gotas de limón (si tienes).",
        "Si tienes sartén, tuesta el pan sin aceite a fuego medio, 1–2 minutos por lado.",
        "Unta el aguacate sobre el pan y pon el tomate encima con una pizca de sal."
      ],
      advertencias: [
        "Si eres vegano o alérgico a la leche o al huevo, revisa la etiqueta del pan: algunos los contienen.",
        "Si eres celíaco o sin gluten, usa pan sin gluten certificado: el pan común tiene trigo."
      ],
      tipo: "sanduche",
      consejo: "Con unas rodajas finas de cebolla paiteña o unas hojas de cilantro queda más fresca."
    },
    {
      id: "r-locro-papa",
      titulo: "Locro de papa exprés",
      tiempoMin: 30,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "papa chola",
          cantidad: "2 unidades medianas (300 g)",
          clave: "papa"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "ajo",
          cantidad: "1 diente",
          clave: "ajo",
          opcional: true
        },
        {
          nombre: "leche",
          cantidad: "½ taza (125 ml)",
          clave: "leche"
        },
        {
          nombre: "queso fresco",
          cantidad: "40 g",
          clave: "queso"
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharadita",
          clave: "aceite"
        },
        {
          nombre: "agua",
          cantidad: "2 tazas (500 ml)",
          clave: "agua"
        },
        {
          nombre: "cilantro picado",
          cantidad: "1 cucharada",
          clave: "cilantro",
          opcional: true
        }
      ],
      utensilios: [
        "olla"
      ],
      pasos: [
        "Pela las papas y córtalas en cubos de 2 cm; pica la cebolla (y el ajo) bien fino.",
        "En la olla, sofríe la cebolla (y el ajo) con el aceite a fuego medio, 2 minutos.",
        "Agrega las papas, el agua y sal; tapa y cocina a fuego medio 15–18 minutos, hasta que las papas se deshagan al presionarlas.",
        "Aplasta la mitad de las papas con un tenedor dentro de la olla para espesar.",
        "Baja a fuego bajo, agrega la leche y calienta 3 minutos moviendo, sin que hierva fuerte. Apaga, agrega el queso en cubos y el cilantro."
      ],
      advertencias: [
        "Mueve el locro al calentar la leche: se pega al fondo y puede salpicar.",
        "Sirve y deja reposar 2 minutos: la sopa recién hecha quema.",
        "Usa queso fresco pasteurizado (revisa la etiqueta): el queso sin pasteurizar puede transmitir bacterias como Listeria."
      ],
      tipo: "sopa",
      consejo: "Con aguacate en cubos encima queda como el locro tradicional."
    },
    {
      id: "r-papas-salchicha",
      titulo: "Salchipapa casera al sartén",
      tiempoMin: 30,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "papa chola",
          cantidad: "2 unidades medianas (400 g)",
          clave: "papa"
        },
        {
          nombre: "salchichas tipo vienesa",
          cantidad: "2 unidades",
          clave: "salchicha"
        },
        {
          nombre: "aceite",
          cantidad: "3 cucharadas",
          clave: "aceite"
        }
      ],
      utensilios: [
        "sarten"
      ],
      pasos: [
        "Pela las papas, córtalas en bastones de 1 cm y sécalas con una toalla limpia.",
        "Cocínalas en el sartén con el aceite a fuego medio, tapadas, 12 minutos, volteándolas cada 4 minutos.",
        "Destapa y dóralas 5 minutos más.",
        "Agrega la salchicha en rodajas y cocina 4 minutos, hasta que esté bien caliente. Escurre sobre papel absorbente (si tienes) y sala."
      ],
      advertencias: [
        "Calienta la salchicha hasta que esté bien caliente por dentro (74 °C si tienes termómetro).",
        "Seca bien las papas: el agua hace que el aceite salpique."
      ],
      tipo: "papas"
    },
    {
      id: "r-tigrillo",
      titulo: "Tigrillo exprés",
      tiempoMin: 35,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "plátano verde",
          cantidad: "1 unidad grande (unos 300 g)",
          clave: "platano verde"
        },
        {
          nombre: "huevo",
          cantidad: "1 unidad",
          clave: "huevo"
        },
        {
          nombre: "queso fresco",
          cantidad: "50 g",
          clave: "queso"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        },
        {
          nombre: "agua",
          cantidad: "1 litro (para cocinar el verde)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla",
        "sarten"
      ],
      pasos: [
        "Pela el verde, córtalo en trozos y cocínalo en el agua con sal a fuego medio, 20 minutos, hasta que esté suave.",
        "Escúrrelo y aplástalo con un tenedor, dejando algunos trozos.",
        "Bate el huevo. En el sartén, sofríe la cebolla picada con el aceite 2 minutos (si tienes), agrega el verde y luego el huevo; revuelve 3 minutos, hasta que el huevo esté cocido y sin partes líquidas.",
        "Agrega el queso desmenuzado y mezcla 1 minuto."
      ],
      advertencias: [
        "Cocina el huevo hasta que la clara y la yema estén firmes, sin partes líquidas (71 °C en el centro si tienes termómetro de cocina).",
        "Usa queso fresco pasteurizado (revisa la etiqueta): el queso sin pasteurizar puede transmitir bacterias como Listeria."
      ],
      tipo: "platano"
    },
    {
      id: "r-pollo-salteado",
      titulo: "Pollo salteado con verduras",
      tiempoMin: 25,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "pechuga de pollo",
          cantidad: "150 g",
          clave: "pollo"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "½ unidad (60 g)",
          clave: "cebolla"
        },
        {
          nombre: "pimiento",
          cantidad: "½ unidad (60 g)",
          clave: "pimiento"
        },
        {
          nombre: "zanahoria",
          cantidad: "½ unidad (40 g)",
          clave: "zanahoria",
          opcional: true
        },
        {
          nombre: "ajo",
          cantidad: "1 diente",
          clave: "ajo",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        }
      ],
      utensilios: [
        "sarten"
      ],
      pasos: [
        "Corta el pollo en tiras finas (1 cm) en una tabla aparte y ponle sal.",
        "Cocínalo en el sartén con el aceite a fuego medio-alto, 7–8 minutos, hasta que no quede rosado por dentro.",
        "Agrega la cebolla y el pimiento en tiras (y la zanahoria en bastones finos y el ajo picado) y cocina 5 minutos.",
        "Prueba un trozo grande: debe estar blanco por dentro. Sirve caliente."
      ],
      advertencias: [
        "Cocina el pollo por completo: sin partes rosadas por dentro y con jugos transparentes (74 °C en el centro del trozo más grueso si tienes termómetro).",
        "No laves el pollo crudo: el agua esparce bacterias. Lava la tabla, el cuchillo y tus manos con jabón después de tocarlo."
      ],
      tipo: "salteado",
      consejo: "Si tienes arroz cocido, acompáñalo con 1 taza bien caliente."
    },
    {
      id: "r-papa-huevo-aguacate",
      titulo: "Papa y huevo duro con aguacate",
      tiempoMin: 30,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "papa chola",
          cantidad: "1 unidad mediana (200 g)",
          clave: "papa"
        },
        {
          nombre: "huevo",
          cantidad: "1 unidad",
          clave: "huevo"
        },
        {
          nombre: "aguacate",
          cantidad: "½ unidad",
          clave: "aguacate"
        },
        {
          nombre: "limón",
          cantidad: "½ unidad",
          clave: "limon",
          opcional: true
        },
        {
          nombre: "agua",
          cantidad: "la necesaria para cubrir la papa (unas 3 tazas)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla"
      ],
      pasos: [
        "Lava la papa y ponla entera en la olla con agua fría que la cubra y sal; cuando hierva, cocina 15–18 minutos.",
        "Agrega el huevo a la misma olla en los últimos 10 minutos.",
        "Pasa el huevo a agua fría 1 minuto; pela la papa y el huevo y córtalos en trozos.",
        "Sirve con el aguacate en cubos, sal y unas gotas de limón (si tienes)."
      ],
      advertencias: [
        "Cocina el huevo al menos 10 minutos desde que hierve para que la clara y la yema queden firmes."
      ],
      tipo: "ensalada"
    },
    {
      id: "r-arroz-choclo-queso",
      titulo: "Arroz con choclo y queso",
      tiempoMin: 15,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "arroz cocido",
          cantidad: "1 taza (150 g)",
          clave: "arroz"
        },
        {
          nombre: "choclo cocido o de lata",
          cantidad: "½ taza (80 g)",
          clave: "choclo"
        },
        {
          nombre: "queso fresco",
          cantidad: "50 g",
          clave: "queso"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharadita",
          clave: "aceite"
        }
      ],
      utensilios: [
        "sarten"
      ],
      pasos: [
        "Sofríe la cebolla picada con el aceite a fuego medio, 2 minutos (si tienes).",
        "Agrega el choclo y el arroz, y mezcla 3–4 minutos, hasta que todo esté bien caliente.",
        "Apaga, agrega el queso en cubos, tapa 1 minuto para que se ablande y sirve."
      ],
      advertencias: [
        "Usa arroz cocido que se haya refrigerado dentro de 1 hora después de cocinarlo y que tenga máximo 1 día; caliéntalo hasta que humee por todas partes (74 °C si tienes termómetro).",
        "Usa queso fresco pasteurizado (revisa la etiqueta): el queso sin pasteurizar puede transmitir bacterias como Listeria."
      ],
      tipo: "arroz"
    },
    {
      id: "r-fideos-mantequilla-queso",
      titulo: "Fideos con mantequilla y queso",
      tiempoMin: 20,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "fideo (tallarín o espagueti)",
          cantidad: "100 g",
          clave: "fideo"
        },
        {
          nombre: "mantequilla",
          cantidad: "1 cucharada (15 g)",
          clave: "mantequilla"
        },
        {
          nombre: "queso fresco pasteurizado o mozzarella",
          cantidad: "40 g",
          clave: "queso"
        },
        {
          nombre: "agua",
          cantidad: "1 litro (para los fideos)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla"
      ],
      pasos: [
        "Hierve 1 litro de agua con sal y cocina los fideos el tiempo del paquete (8–10 minutos).",
        "Escúrrelos y regrésalos a la olla con el fuego apagado.",
        "Mezcla con la mantequilla y el queso desmenuzado o rallado hasta que se derritan."
      ],
      advertencias: [
        "Escurre los fideos con cuidado y lejos de la cara: el vapor quema."
      ],
      tipo: "pasta"
    },
    {
      id: "r-huevo-taza-microondas",
      titulo: "Huevo en taza al microondas",
      tiempoMin: 5,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "huevos",
          cantidad: "2 unidades",
          clave: "huevo"
        },
        {
          nombre: "leche",
          cantidad: "1 cucharada",
          clave: "leche",
          opcional: true
        },
        {
          nombre: "queso",
          cantidad: "1 tajada (25 g)",
          clave: "queso",
          opcional: true
        }
      ],
      utensilios: [
        "microondas"
      ],
      pasos: [
        "Bate los huevos con sal (y la leche, si tienes) en una taza apta para microondas.",
        "Calienta 40 segundos, revuelve con un tenedor y calienta 30–40 segundos más.",
        "Si queda parte líquida, calienta de 10 en 10 segundos. Agrega el queso y espera 1 minuto."
      ],
      advertencias: [
        "Cocina el huevo hasta que la clara y la yema estén firmes, sin partes líquidas (71 °C en el centro si tienes termómetro de cocina).",
        "Usa una taza apta para microondas y tómala con un paño: el borde quema.",
        "Revuelve entre cada calentada: el huevo puede inflarse y salpicar si se calienta de corrido."
      ],
      tipo: "huevo"
    },
    {
      id: "r-frejol-guisado",
      titulo: "Fréjol guisado exprés",
      tiempoMin: 20,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "fréjol rojo cocido o de lata",
          cantidad: "1 taza (180 g), escurrido",
          clave: "frejol"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "tomate riñón",
          cantidad: "1 unidad (120 g)",
          clave: "tomate"
        },
        {
          nombre: "ajo",
          cantidad: "1 diente",
          clave: "ajo",
          opcional: true
        },
        {
          nombre: "comino molido",
          cantidad: "1 pizca",
          clave: "comino",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        },
        {
          nombre: "agua",
          cantidad: "½ taza (125 ml)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla"
      ],
      pasos: [
        "Escurre y enjuaga el fréjol. Pica la cebolla, el tomate (y el ajo) en cuadritos.",
        "En la olla, sofríe la cebolla, el tomate (y el ajo) con el aceite a fuego medio, 4 minutos.",
        "Agrega el fréjol, el agua, sal (y el comino). Cocina a fuego medio-bajo 10 minutos, moviendo a ratos, hasta que espese.",
        "Aplasta algunos granos con una cuchara para que quede más cremoso y sirve caliente."
      ],
      advertencias: [
        "Usa fréjol ya cocido o de lata: el fréjol rojo crudo o poco cocido puede causar intoxicación.",
        "No uses latas hinchadas, oxidadas o muy abolladas."
      ],
      tipo: "menestra",
      consejo: "Con arroz y maduro es un plato completo."
    },
    {
      id: "r-ensalada-garbanzo",
      titulo: "Ensalada de garbanzo",
      tiempoMin: 10,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "garbanzo cocido o de lata",
          cantidad: "1 taza (160 g), escurrido",
          clave: "garbanzo"
        },
        {
          nombre: "tomate riñón",
          cantidad: "1 unidad (120 g)",
          clave: "tomate"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "pepino",
          cantidad: "½ unidad (100 g)",
          clave: "pepino",
          opcional: true
        },
        {
          nombre: "limón",
          cantidad: "1 unidad",
          clave: "limon",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        }
      ],
      utensilios: [],
      pasos: [
        "Escurre y enjuaga el garbanzo.",
        "Lava el tomate, el pepino y el limón. Pica el tomate, el pepino y la cebolla en cuadritos.",
        "Mezcla todo con sal, el jugo del limón (si tienes) y el aceite."
      ],
      advertencias: [
        "Lava las verduras y el limón antes de cortarlos: esta receta no se cocina.",
        "Cómela enseguida o guárdala tapada en la refrigeradora hasta por 1 día; no la dejes más de 2 horas fuera."
      ],
      tipo: "ensalada",
      consejo: "Con cilantro picado o unas rodajas de aguacate queda más fresca."
    },
    {
      id: "r-tallarin-verduras",
      titulo: "Tallarín salteado con verduras",
      tiempoMin: 25,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "fideo (tallarín)",
          cantidad: "100 g",
          clave: "fideo"
        },
        {
          nombre: "zanahoria",
          cantidad: "½ unidad (40 g)",
          clave: "zanahoria"
        },
        {
          nombre: "pimiento",
          cantidad: "½ unidad (60 g)",
          clave: "pimiento"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "½ unidad (60 g)",
          clave: "cebolla"
        },
        {
          nombre: "ajo",
          cantidad: "1 diente",
          clave: "ajo",
          opcional: true
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        },
        {
          nombre: "agua",
          cantidad: "1 litro (para los fideos)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla",
        "sarten"
      ],
      pasos: [
        "Hierve el agua con sal en la olla y cocina el fideo el tiempo del paquete (8–10 minutos). Escúrrelo.",
        "Mientras tanto, corta la zanahoria, el pimiento y la cebolla en tiras finas (y pica el ajo).",
        "Saltéalos en el sartén con el aceite a fuego medio-alto, 5 minutos, moviendo.",
        "Agrega el fideo y sal, y mezcla 2 minutos, hasta que todo esté caliente."
      ],
      advertencias: [
        "Escurre los fideos con cuidado y lejos de la cara: el vapor quema.",
        "Si eres vegano o alérgico al huevo, revisa la etiqueta del fideo: algunos llevan huevo."
      ],
      tipo: "pasta",
      consejo: "Con un poco de cilantro picado al final queda más fresco."
    },
    {
      id: "r-mote-pillo",
      titulo: "Mote pillo exprés",
      tiempoMin: 15,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "mote cocido",
          cantidad: "1 taza (160 g)",
          clave: "mote"
        },
        {
          nombre: "huevos",
          cantidad: "2 unidades",
          clave: "huevo"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "¼ de unidad (30 g)",
          clave: "cebolla"
        },
        {
          nombre: "mantequilla",
          cantidad: "1 cucharada (15 g)",
          clave: "mantequilla"
        },
        {
          nombre: "leche",
          cantidad: "2 cucharadas",
          clave: "leche",
          opcional: true
        },
        {
          nombre: "cilantro picado",
          cantidad: "1 cucharada",
          clave: "cilantro",
          opcional: true
        }
      ],
      utensilios: [
        "sarten"
      ],
      pasos: [
        "Bate los huevos con sal (y la leche, si tienes) en un plato hondo. Pica la cebolla.",
        "Derrite la mantequilla en el sartén a fuego medio y sofríe la cebolla 2 minutos.",
        "Agrega el mote y mezcla 3 minutos, hasta que esté bien caliente.",
        "Baja a fuego bajo, agrega los huevos y revuelve 2–3 minutos, hasta que no quede ninguna parte líquida. Termina con el cilantro, si tienes."
      ],
      advertencias: [
        "Cocina el huevo hasta que la clara y la yema estén firmes, sin partes líquidas (71 °C en el centro si tienes termómetro de cocina).",
        "Si el mote ya estaba cocido y guardado, debe haber estado en la refrigeradora; caliéntalo hasta que humee."
      ],
      tipo: "desayuno",
      consejo: "Acompáñalo con una taza de café o de agua aromática."
    },
    {
      id: "r-llapingachos",
      titulo: "Llapingachos exprés",
      tiempoMin: 35,
      dificultad: "media",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "papa chola",
          cantidad: "2 unidades medianas (300 g)",
          clave: "papa"
        },
        {
          nombre: "queso fresco",
          cantidad: "40 g",
          clave: "queso"
        },
        {
          nombre: "cebolla paiteña",
          cantidad: "2 cucharadas picada fina (20 g)",
          clave: "cebolla"
        },
        {
          nombre: "aceite",
          cantidad: "1 cucharada",
          clave: "aceite"
        },
        {
          nombre: "agua",
          cantidad: "la necesaria para cubrir las papas (unas 3 tazas)",
          clave: "agua"
        }
      ],
      utensilios: [
        "olla",
        "sarten"
      ],
      pasos: [
        "Pela las papas, córtalas en trozos y cocínalas en la olla con agua y sal, 15–18 minutos, hasta que estén suaves.",
        "Escúrrelas, aplástalas en un puré firme junto con la cebolla picada fina y deja entibiar 5 minutos.",
        "Forma 4 tortillas con el puré, pon queso desmenuzado en el centro de cada una y ciérralas.",
        "Dóralas en el sartén con el aceite a fuego medio, 3–4 minutos por lado, volteándolas con una espátula."
      ],
      advertencias: [
        "Usa queso fresco pasteurizado (revisa la etiqueta): el queso sin pasteurizar puede transmitir bacterias como Listeria.",
        "Coloca las tortillas en el aceite caliente con cuidado: puede salpicar."
      ],
      tipo: "papas",
      consejo: "Con aguacate y una ensalada de tomate y cebolla quedan completos."
    },
    {
      id: "r-batido-guineo-avena",
      titulo: "Batido de guineo y avena",
      tiempoMin: 5,
      dificultad: "facil",
      costoExtra: 0,
      porciones: 1,
      ingredientes: [
        {
          nombre: "guineo",
          cantidad: "1 unidad madura",
          clave: "guineo"
        },
        {
          nombre: "avena en hojuelas",
          cantidad: "3 cucharadas (20 g)",
          clave: "avena"
        },
        {
          nombre: "leche",
          cantidad: "1 taza (250 ml)",
          clave: "leche"
        },
        {
          nombre: "canela en polvo",
          cantidad: "1 pizca",
          clave: "canela",
          opcional: true
        }
      ],
      utensilios: [
        "licuadora"
      ],
      pasos: [
        "Pela el guineo y córtalo en trozos.",
        "Pon el guineo, la avena y la leche en la licuadora (y la canela, si tienes).",
        "Licúa 1 minuto, hasta que quede suave, y sírvelo enseguida."
      ],
      advertencias: [
        "Tapa bien la licuadora antes de encenderla y no metas cucharas mientras gira."
      ],
      tipo: "desayuno",
      consejo: "Si no tomas leche de vaca, prepáralo con una bebida vegetal sin azúcar o con agua fría."
    }
  ]
};

// src/lib/recomendaciones.js
function consejoPermitido(consejo, prefs = {}) {
  if (!consejo) return null;
  return terminosRestringidos(prefs).some(({ termino }) => mencionaTermino(consejo, termino)) ? null : consejo;
}
function limpiarRecomendaciones(receta, prefs) {
  if (!receta?.consejo) return receta;
  const consejo = consejoPermitido(receta.consejo, prefs);
  if (consejo) return receta;
  const { consejo: _omitido, ...resto } = receta;
  return resto;
}
function sugerenciasPermitidas(sugerencias = [], prefs) {
  return despensaPermitida(sugerencias, prefs);
}

// src/lib/recetario.js
var RECETARIO = recetario_default.recetas.map((r) => ({ ...r, origen: "recetario" }));
function buscarEnRecetario(id) {
  return RECETARIO.find((r) => r.id === id) ?? null;
}
function recetasDeRespaldo(despensa, prefs, recetario = RECETARIO) {
  const { aceptadas } = filtrarRecetas(recetario, prefs);
  const puntuadas = aceptadas.map((r) => {
    const estados = r.ingredientes.map((i) => ({ i, e: estadoIngrediente(i.nombre, despensa, i.clave) }));
    const coinciden = estados.filter((x) => x.e === "tiene").length;
    const faltan = estados.filter((x) => x.e === "falta" && !x.i.opcional);
    return { r, coinciden, faltan };
  }).filter((x) => x.coinciden >= 2 && x.faltan.length <= (prefs.presupuestoExtra > 0 ? 2 : 1)).sort((a, b) => a.faltan.length - b.faltan.length || b.coinciden - a.coinciden);
  const recetas = puntuadas.slice(0, LIMITES.maxMostradas).map((x) => limpiarRecomendaciones(x.r, prefs));
  let sugerencias = [];
  if (!recetas.length) {
    const conteo = /* @__PURE__ */ new Map();
    for (const r of aceptadas) {
      for (const i of r.ingredientes) {
        if (!i.opcional && estadoIngrediente(i.nombre, despensa, i.clave) === "falta") conteo.set(i.clave, (conteo.get(i.clave) ?? 0) + 1);
      }
    }
    sugerencias = [...conteo.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k]) => k);
  }
  return { recetas, sugerencias: sugerenciasPermitidas(sugerencias, prefs) };
}

// src/lib/demo.js
function recetasDemo({ ingredientes, preferencias }) {
  const [a, b, c] = ingredientes;
  const utensilio = preferencias.utensilios.includes("sarten") ? "sarten" : preferencias.utensilios[0];
  const t2 = Math.min(preferencias.tiempoMax, 20);
  const base = (titulo, extra, tipo) => ({
    titulo,
    tiempoMin: t2,
    dificultad: "facil",
    costoExtra: 0,
    ingredientes: [
      { nombre: a, cantidad: "100 g (ejemplo)" },
      { nombre: b, cantidad: "80 g (ejemplo)" },
      ...extra ? [{ nombre: extra, cantidad: "30 g (ejemplo)" }] : [],
      { nombre: "aceite", cantidad: "1 cucharada" }
    ],
    utensilios: [utensilio],
    pasos: [
      `Prepara y corta ${a} y ${b} en trozos pequeños.`,
      `Calienta 1 cucharada de aceite a fuego medio.`,
      `Cocina ${a} 4 minutos y agrega ${b}.`,
      "Ajusta de sal y sirve caliente."
    ],
    advertencias: [],
    // la interfaz ya muestra el aviso «Modo demostración»
    tipo
  });
  return [
    base(`Salteado de ${a} con ${b} (ejemplo)`, c, "otro"),
    base(`${cap(b)} con ${a} al sartén (ejemplo)`, null, "otro"),
    base(`Mezcla rápida de ${a} y ${b} (ejemplo)`, null, "otro")
  ];
}
var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// src/lib/clienteIA.js
var ESPERA_ENTRE_SOLICITUDES_MS = 1e4;
var MAX_SOLICITUDES_DIA = 20;
var MENSAJES = {
  IA_DESACTIVADA: "La generación con IA está pausada por ahora. Te mostramos recetas del recetario de CocinaU.",
  IA_NO_CONFIGURADA: "La IA todavía no está configurada en el servidor. Te mostramos recetas del recetario de CocinaU.",
  CUOTA_AGOTADA: "El proveedor de IA alcanzó su límite gratuito por ahora (no sabemos a qué hora se renueva). Te mostramos recetas del recetario de CocinaU.",
  LIMITE_GLOBAL: "CocinaU alcanzó su límite de consultas a la IA por ahora. Te mostramos recetas del recetario.",
  LIMITE_POR_USUARIO: "Hiciste muchas consultas seguidas. Espera 1 minuto y vuelve a intentarlo; mientras, aquí tienes el recetario.",
  LIMITE_GLOBAL_MINUTO: "CocinaU recibió muchas consultas en este minuto. Intenta de nuevo en 1 minuto; mientras, aquí tienes el recetario.",
  TIEMPO_AGOTADO: "La IA tardó demasiado. Te mostramos recetas del recetario de CocinaU.",
  SIN_CONEXION: "Sin conexión. Te mostramos recetas del recetario de CocinaU.",
  RESPUESTA_INVALIDA: "La IA respondió con un formato inesperado. Te mostramos recetas del recetario.",
  FILTRADAS: "Las ideas de la IA no pasaron tus filtros de dieta o alergias. Te mostramos recetas del recetario.",
  ACTUALIZA_LA_APP: "Hay una versión nueva de CocinaU. Pide al equipo el enlace actualizado. Mientras, aquí tienes el recetario.",
  IA_NO_DISPONIBLE: "La IA no está disponible ahora. Te mostramos recetas del recetario de CocinaU."
};
var dos = (n) => String(n).padStart(2, "0");
function fechaLocal(ahora = Date.now()) {
  const d = new Date(ahora);
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}
function horaLocal(fecha) {
  const d = new Date(fecha);
  return `${dos(d.getHours())}:${dos(d.getMinutes())}`;
}
function consultasRestantes(uso, ahora = Date.now()) {
  const usadas = uso?.fecha === fechaLocal(ahora) ? uso.solicitudes : 0;
  return Math.max(0, MAX_SOLICITUDES_DIA - usadas);
}
function proximoReinicioServidor(ahora = Date.now()) {
  const d = new Date(ahora);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1));
}
function cuandoSeRestablece(fecha, ahora = Date.now()) {
  const dia = fechaLocal(fecha) === fechaLocal(ahora) ? "hoy" : "mañana";
  return `${dia} a las ${horaLocal(fecha)}`;
}
function comprobarLimites(uso, ahora = Date.now()) {
  const fecha = fechaLocal(ahora);
  const solicitudes = uso?.fecha === fecha ? uso.solicitudes : 0;
  const desde = ahora - (uso?.ultima ?? 0);
  if (uso?.ultima && desde < ESPERA_ENTRE_SOLICITUDES_MS) return { motivo: "espera", restanteMs: ESPERA_ENTRE_SOLICITUDES_MS - desde };
  if (solicitudes >= MAX_SOLICITUDES_DIA) return { motivo: "tope_diario" };
  return null;
}
function registrarUso(uso, ahora = Date.now()) {
  const fecha = fechaLocal(ahora);
  return { fecha, solicitudes: (uso?.fecha === fecha ? uso.solicitudes : 0) + 1, ultima: ahora };
}
var secuencia = 0;
var conId = (recetas, origen) => recetas.map((r) => ({ ...r, id: r.id ?? `${origen}-${Date.now().toString(36)}-${++secuencia}`, origen: r.origen ?? origen }));
function respaldo(despensa, prefs, codigo, mensaje) {
  const { recetas, sugerencias } = recetasDeRespaldo(despensa, prefs);
  return { estado: recetas.length ? "respaldo" : "vacio", origen: "recetario", recetas, sugerencias, codigo, mensaje: mensaje ?? MENSAJES[codigo] ?? MENSAJES.IA_NO_DISPONIBLE };
}
function mensajeLimiteGlobal(r, ahora) {
  const reintentar = r?.headers?.get?.("retry-after");
  if (reintentar) return { codigo: "LIMITE_GLOBAL_MINUTO", mensaje: MENSAJES.LIMITE_GLOBAL_MINUTO };
  const cuando = cuandoSeRestablece(proximoReinicioServidor(ahora), ahora);
  return { codigo: "LIMITE_GLOBAL", mensaje: `CocinaU alcanzó su límite diario de consultas a la IA. Se restablece ${cuando} (hora de tu teléfono). Mientras, aquí tienes el recetario.` };
}
async function pedirRecetas(nombresDespensa, prefs, { fetchFn = fetch, enLinea = true, alFase = () => {
}, plazoMs = PLAZO_IA_MS, apiUrl = API_URL } = {}) {
  alFase("preparando");
  if (!enLinea) return respaldo(nombresDespensa, prefs, "SIN_CONEXION");
  const permitidos = despensaPermitida(nombresDespensa, prefs);
  if (permitidos.length < LIMITES.minIngredientes) {
    const r2 = respaldo(nombresDespensa, prefs, "FILTRADAS");
    return { ...r2, mensaje: "Después de aplicar tus restricciones quedan menos de 2 ingredientes. Agrega otros o revisa el recetario." };
  }
  const preferencias = { tiempoMax: prefs.tiempoMax, dificultad: prefs.dificultad, presupuestoExtra: prefs.presupuestoExtra, utensilios: prefs.utensilios };
  if (!apiUrl) {
    alFase("consultando");
    alFase("filtrando");
    const { aceptadas: aceptadas2 } = filtrarRecetas(recetasDemo({ ingredientes: permitidos, preferencias }), prefs);
    if (!aceptadas2.length) return respaldo(nombresDespensa, prefs, "FILTRADAS");
    return { estado: "ok", origen: "simulado", demoLocal: true, recetas: conId(aceptadas2.slice(0, LIMITES.maxMostradas).map((x) => limpiarRecomendaciones(x, prefs)), "simulado"), sugerencias: [] };
  }
  alFase("consultando");
  const ctrl = new AbortController();
  const t2 = setTimeout(() => ctrl.abort(), plazoMs);
  let r;
  try {
    r = await fetchFn(apiUrl, {
      method: "POST",
      headers: { "content-type": "application/json", "x-cocinau-cliente": CLIENTE },
      body: JSON.stringify({ ingredientes: permitidos, preferencias }),
      signal: ctrl.signal
    });
  } catch (e) {
    return respaldo(nombresDespensa, prefs, e?.name === "AbortError" ? "TIEMPO_AGOTADO" : "SIN_CONEXION");
  } finally {
    clearTimeout(t2);
  }
  let datos = null;
  try {
    datos = await r.json();
  } catch {
  }
  if (!r.ok || !datos || !Array.isArray(datos.recetas)) {
    if (datos?.error === "LIMITE_GLOBAL") {
      const { codigo, mensaje } = mensajeLimiteGlobal(r, Date.now());
      return respaldo(nombresDespensa, prefs, codigo, mensaje);
    }
    return respaldo(nombresDespensa, prefs, datos?.error ?? "IA_NO_DISPONIBLE");
  }
  alFase("filtrando");
  const origen = datos.origen === "simulado" ? "simulado" : "ia";
  if (!datos.recetas.length) {
    return { estado: "vacio", origen, recetas: [], sugerencias: sugerenciasPermitidas(Array.isArray(datos.sugerencias) ? datos.sugerencias : [], prefs), mensaje: "Con estos ingredientes no salió ninguna receta razonable. Prueba agregando algo más a tu despensa." };
  }
  const { aceptadas, descartadas } = filtrarRecetas(datos.recetas, prefs);
  if (!aceptadas.length) return { ...respaldo(nombresDespensa, prefs, "FILTRADAS"), descartadas: descartadas.length };
  return { estado: "ok", origen, recetas: conId(aceptadas.slice(0, LIMITES.maxMostradas).map((x) => limpiarRecomendaciones(x, prefs)), origen), sugerencias: [], descartadas: descartadas.length };
}

// src/lib/estado.js
var Contexto = createContext(null);
function reductor(estado, accion) {
  switch (accion.tipo) {
    case "cargado":
      return accion.estado;
    case "agregar": {
      const r = agregarIngrediente(estado.despensa, accion.texto, accion.ahora);
      return r.ok ? { ...estado, despensa: r.despensa } : estado;
    }
    case "quitar":
      return { ...estado, despensa: quitarIngrediente(estado.despensa, accion.id).despensa };
    case "preferencias":
      return { ...estado, preferencias: accion.preferencias, preferenciasGuardadas: true };
    case "uso":
      return { ...estado, uso: registrarUso(estado.uso, accion.ahora) };
    case "resultado":
      return { ...estado, ultimas: { ...accion.resultado, fecha: accion.ahora } };
    case "favorita": {
      const existe = estado.favoritas.some((f) => f.id === accion.receta.id);
      return {
        ...estado,
        favoritas: existe ? estado.favoritas.filter((f) => f.id !== accion.receta.id) : [{ ...accion.receta, guardadaEn: accion.ahora }, ...estado.favoritas]
      };
    }
    case "cocinada":
      return { ...estado, registros: [{ recetaId: accion.receta.id, titulo: accion.receta.titulo, fecha: accion.ahora, util: accion.util }, ...estado.registros] };
    case "borrar":
      return estadoInicial();
    default:
      return estado;
  }
}
function ProveedorEstado({ children, almacen: almacenExterno }) {
  const almacen = useMemo(() => almacenExterno ?? crearAlmacen(), [almacenExterno]);
  const [estado, despachar] = useReducer(reductor, void 0, estadoInicial);
  const [listo, setListo] = useState(false);
  const [errorGuardado, setErrorGuardado] = useState(false);
  const cargado = useRef(false);
  useEffect(() => {
    let vivo = true;
    almacen.cargar().then((e) => {
      if (!vivo) return;
      cargado.current = true;
      despachar({ tipo: "cargado", estado: e });
      setListo(true);
    });
    return () => {
      vivo = false;
    };
  }, [almacen]);
  useEffect(() => {
    if (!cargado.current) return;
    almacen.guardar(estado).then((ok) => setErrorGuardado(!ok));
  }, [estado, almacen]);
  const valor = useMemo(() => {
    const ahora = () => Date.now();
    return {
      estado,
      listo,
      errorGuardado,
      persistente: almacen.persistente,
      agregar: (texto) => {
        const r = agregarIngrediente(estado.despensa, texto, ahora());
        if (r.ok) despachar({ tipo: "agregar", texto, ahora: r.item.agregadoEn });
        return r;
      },
      quitar: (id) => {
        const r = quitarIngrediente(estado.despensa, id);
        despachar({ tipo: "quitar", id });
        return r;
      },
      guardarPreferencias: (preferencias) => despachar({ tipo: "preferencias", preferencias }),
      registrarSolicitud: () => despachar({ tipo: "uso", ahora: ahora() }),
      guardarResultado: (resultado) => despachar({ tipo: "resultado", resultado, ahora: ahora() }),
      alternarFavorita: (receta) => despachar({ tipo: "favorita", receta, ahora: ahora() }),
      esFavorita: (id) => estado.favoritas.some((f) => f.id === id),
      registrarCocinada: (receta, util) => despachar({ tipo: "cocinada", receta, util, ahora: ahora() }),
      borrarTodo: async () => {
        await almacen.borrar();
        despachar({ tipo: "borrar" });
      }
    };
  }, [estado, almacen, listo, errorGuardado]);
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}
function useCocinaU() {
  const v = useContext(Contexto);
  if (!v) throw new Error("useCocinaU debe usarse dentro de ProveedorEstado");
  return v;
}

// src/componentes/Base.js

// src/tema.js
var color = {
  rojo: "#A6192E",
  borgona: "#751525",
  crema: "#F8F5EF",
  carbon: "#252320",
  mostaza: "#D9A441",
  // v0.4.0: gris más oscuro para el texto secundario (contraste 6,9:1 sobre crema; antes 5,4:1).
  gris: "#5A544C",
  linea: "#E5DDD0",
  papel: "#FFFDF9",
  rojoSuave: "#F3E3E2",
  mostazaSuave: "#F6E9CC",
  verde: "#2F6B3B",
  verdeSuave: "#E9EFE6",
  desactivado: "#E5DDD0",
  textoDesactivado: "#5A544C"
};
var fuente = {
  titulo: "Fraunces_600SemiBold",
  tituloCursiva: "Fraunces_500Medium_Italic",
  texto: "Manrope_400Regular",
  textoMedio: "Manrope_500Medium",
  textoSemi: "Manrope_600SemiBold",
  textoBold: "Manrope_700Bold"
};
var radio = { sm: 10, md: 16, lg: 24, pastilla: 999 };
var t = { rapida: 140, media: 240, lenta: 380 };
var MIN_TACTIL = 44;

// src/componentes/Iconos.js
var FUENTES = Object.fromEntries(Object.entries(ICONOS).map(([k, uri]) => [k, { uri }]));
var icono = (nombre, colorBase, tamBase = 22) => function Icono({ color: color2 = colorBase, tam = tamBase, relleno }) {
  const fuente2 = FUENTES[relleno ? `${nombre}Lleno` : nombre] ?? FUENTES[nombre];
  return <Image source={fuente2} resizeMode="contain" style={{ width: tam, height: tam, tintColor: color2 }} accessibilityElementsHidden importantForAccessibility="no" />;
};
var IcoCasa = icono("IcoCasa", color.carbon);
var IcoLibro = icono("IcoLibro", color.carbon);
var IcoCorazon = icono("IcoCorazon", color.carbon);
var IcoPersona = icono("IcoPersona", color.carbon);
var IcoAjustes = icono("IcoAjustes", color.carbon, 20);
var IcoMas = icono("IcoMas", "#fff", 20);
var IcoX = icono("IcoX", color.gris, 16);
var IcoFlecha = icono("IcoFlecha", "#fff", 20);
var IcoAtras = icono("IcoAtras", color.carbon, 20);
var IcoSig = icono("IcoSig", color.carbon, 18);
var IcoReloj = icono("IcoReloj", color.gris, 16);
var IcoInfo = icono("IcoInfo", color.borgona, 18);
var IcoCheck = icono("IcoCheck", color.verde, 14);
var IcoCandado = icono("IcoCandado", "#24502D", 18);
var IcoRecargar = icono("IcoRecargar", color.rojo, 18);

// src/componentes/Base.js
var ContextoMovimiento = createContext2(false);
function ProveedorMovimiento({ children, forzado }) {
  const [reducido, setReducido] = useState2(!!forzado);
  useEffect2(() => {
    if (forzado !== void 0) return;
    let vivo = true;
    AccessibilityInfo.isReduceMotionEnabled?.().then((v) => vivo && setReducido(!!v)).catch(() => {
    });
    const sub = AccessibilityInfo.addEventListener?.("reduceMotionChanged", (v) => setReducido(!!v));
    return () => {
      vivo = false;
      sub?.remove?.();
    };
  }, [forzado]);
  return <ContextoMovimiento.Provider value={reducido}>{children}</ContextoMovimiento.Provider>;
}
var useMovimientoReducido = () => useContext2(ContextoMovimiento);
function vibrarSuave() {
  if (Platform.OS === "web") return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {
  });
}
function T({ v = "texto", style, children, ...props }) {
  return <Text style={[estilosTexto[v], style]} maxFontSizeMultiplier={1.6} {...props}>{children}</Text>;
}
var estilosTexto = StyleSheet.create({
  texto: { fontFamily: fuente.texto, fontSize: 16, lineHeight: 23, color: color.carbon },
  lead: { fontFamily: fuente.texto, fontSize: 15, lineHeight: 22, color: color.gris },
  nota: { fontFamily: fuente.textoMedio, fontSize: 13.5, lineHeight: 19, color: color.gris },
  eyebrow: { fontFamily: fuente.textoBold, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: color.rojo },
  display: { fontFamily: fuente.titulo, fontSize: 34, lineHeight: 37, letterSpacing: -0.8, color: color.carbon },
  seccion: { fontFamily: fuente.tituloCursiva, fontSize: 20, lineHeight: 25, color: color.carbon },
  titulo: { fontFamily: fuente.titulo, fontSize: 26, lineHeight: 29, letterSpacing: -0.5, color: color.carbon },
  etiqueta: { fontFamily: fuente.textoBold, fontSize: 12, letterSpacing: 0.8, textTransform: "uppercase", color: color.gris },
  fuerte: { fontFamily: fuente.textoBold, fontSize: 16, lineHeight: 22, color: color.carbon }
});
function useUnaVez(ms = 600) {
  const ultimo = useRef2(0);
  return useCallback(
    (accion) => (...args) => {
      const ahora = Date.now();
      if (ahora - ultimo.current < ms) return;
      ultimo.current = ahora;
      return accion(...args);
    },
    [ms]
  );
}
function Palabra({ texto, indice, cursiva, reducido }) {
  const v = useRef2(new Animated.Value(reducido ? 1 : 0)).current;
  useEffect2(() => {
    if (reducido) return;
    Animated.timing(v, { toValue: 1, duration: 520, delay: indice * 55, easing: Easing.bezier(0.2, 0.7, 0.2, 1), useNativeDriver: true }).start();
  }, [v, indice, reducido]);
  return <Animated.Text maxFontSizeMultiplier={1.3} style={[estilosTexto.display, cursiva && { fontFamily: fuente.tituloCursiva, color: color.rojo, paddingRight: 2 }, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }]}>
      {texto}{" "}
    </Animated.Text>;
}
function Titular({ partes, style }) {
  const reducido = useMovimientoReducido();
  const completo = partes.map((p) => typeof p === "string" ? p : p.em).join("");
  let i = 0;
  const palabras = partes.flatMap((p) => {
    const cursiva = typeof p !== "string";
    return (cursiva ? p.em : p).split(/\s+/).filter(Boolean).map((w) => ({ w, cursiva, i: i++ }));
  });
  return <View accessible accessibilityRole="header" accessibilityLabel={completo} style={[{ flexDirection: "row", flexWrap: "wrap", marginTop: 6 }, style]}>
      {palabras.map((p) => <Palabra key={p.i} texto={p.w} indice={p.i} cursiva={p.cursiva} reducido={reducido} />)}
    </View>;
}
function Aparecer({ retraso = 0, style, children }) {
  const reducido = useMovimientoReducido();
  const v = useRef2(new Animated.Value(reducido ? 1 : 0)).current;
  useEffect2(() => {
    if (reducido) return;
    Animated.timing(v, { toValue: 1, duration: 460, delay: retraso, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [v, retraso, reducido]);
  return <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }]}>{children}</Animated.View>;
}
function Boton({ titulo, onPress, variante = "primario", desactivado = false, icono: icono2, style, accessibilityLabel, accessibilityHint }) {
  const reducido = useMovimientoReducido();
  const escala = useRef2(new Animated.Value(1)).current;
  const animar = (a) => !reducido && Animated.timing(escala, { toValue: a, duration: t.rapida, useNativeDriver: true }).start();
  const v = desactivado ? estilosBoton.desactivado : estilosBoton[variante];
  return <Pressable
    onPress={onPress}
    onPressIn={() => animar(0.97)}
    onPressOut={() => animar(1)}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel ?? titulo}
    accessibilityHint={accessibilityHint}
    accessibilityState={{ disabled: desactivado }}
    style={style}
  >
      <Animated.View style={[estilosBoton.base, v, { transform: [{ scale: escala }] }]}>
        <Text style={[estilosBoton.texto, { color: desactivado ? color.textoDesactivado : variante === "primario" ? "#fff" : variante === "peligro" ? color.borgona : color.carbon }]} maxFontSizeMultiplier={1.4}>
          {titulo}
        </Text>
        {icono2}
      </Animated.View>
    </Pressable>;
}
var estilosBoton = StyleSheet.create({
  base: { minHeight: 56, borderRadius: radio.pastilla, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 10, paddingHorizontal: 22 },
  texto: { fontFamily: fuente.textoBold, fontSize: 17 },
  primario: { backgroundColor: color.rojo, shadowColor: color.borgona, shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  secundario: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: color.carbon },
  peligro: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: color.borgona },
  desactivado: { backgroundColor: color.desactivado }
});
function Enlace({ titulo, onPress, style, accessibilityLabel }) {
  return <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? titulo} hitSlop={8} style={[{ minHeight: MIN_TACTIL, justifyContent: "center", paddingHorizontal: 4 }, style]}>
      <Text style={{ fontFamily: fuente.textoBold, fontSize: 14, color: color.rojo, textDecorationLine: "underline" }}>{titulo}</Text>
    </Pressable>;
}
function BotonIcono({ onPress, etiqueta, children, style, fondo = color.papel, seleccionado }) {
  return <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={etiqueta}
    accessibilityState={seleccionado === void 0 ? void 0 : { selected: seleccionado }}
    hitSlop={6}
    style={({ pressed }) => [{ width: MIN_TACTIL, height: MIN_TACTIL, borderRadius: 22, backgroundColor: fondo, borderWidth: 1, borderColor: color.linea, alignItems: "center", justifyContent: "center", transform: [{ scale: pressed ? 0.92 : 1 }] }, style]}
  >
      {children}
    </Pressable>;
}
function Chip({ texto, activo, onPress, rojo, discontinuo, accessibilityLabel }) {
  return <Pressable
    onPress={onPress}
    accessibilityRole={activo === void 0 ? "button" : "checkbox"}
    accessibilityState={activo === void 0 ? void 0 : { checked: !!activo }}
    accessibilityLabel={accessibilityLabel ?? texto}
    style={({ pressed }) => [
      estilosChip.base,
      discontinuo && estilosChip.discontinuo,
      activo && (rojo ? estilosChip.rojo : estilosChip.activo),
      { transform: [{ scale: pressed ? 0.96 : 1 }] }
    ]}
  >
      <Text style={[estilosChip.texto, activo && { color: rojo ? "#fff" : color.crema }]} maxFontSizeMultiplier={1.4}>{activo ? `✓ ${texto}` : texto}</Text>
    </Pressable>;
}
var estilosChip = StyleSheet.create({
  base: { minHeight: MIN_TACTIL, paddingHorizontal: 14, borderRadius: radio.pastilla, borderWidth: 1, borderColor: color.linea, backgroundColor: color.papel, justifyContent: "center" },
  discontinuo: { borderStyle: "dashed", borderColor: "#B3A897", backgroundColor: "transparent", minHeight: 40 },
  activo: { backgroundColor: color.carbon, borderColor: color.carbon },
  rojo: { backgroundColor: color.rojo, borderColor: color.rojo },
  texto: { fontFamily: fuente.textoSemi, fontSize: 14, color: color.carbon }
});
function Segmento({ etiqueta, opciones, valor, onCambio }) {
  return <View accessibilityRole="radiogroup" accessibilityLabel={etiqueta} style={{ flexDirection: "row", backgroundColor: color.papel, borderWidth: 1, borderColor: color.linea, borderRadius: radio.pastilla, padding: 4, gap: 4 }}>
      {opciones.map((o) => {
    const on = valor === o.id;
    return <Pressable key={String(o.id)} onPress={() => onCambio(o.id)} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={`${etiqueta}: ${o.etiqueta}`} style={{ flex: 1, minHeight: MIN_TACTIL, borderRadius: radio.pastilla, alignItems: "center", justifyContent: "center", backgroundColor: on ? color.carbon : "transparent" }}>
            <Text style={{ fontFamily: fuente.textoSemi, fontSize: 14, color: on ? color.crema : color.gris }} maxFontSizeMultiplier={1.3}>{o.etiqueta}</Text>
          </Pressable>;
  })}
    </View>;
}
function AvisoIA({ children }) {
  return <View style={estilosAviso.ia} accessibilityRole="text">
      <IcoInfo color={color.borgona} />
      <Text style={[estilosAviso.textoIA]}>{children}</Text>
    </View>;
}
function AvisoCocina({ titulo = "Seguridad al cocinar", children }) {
  return <View style={estilosAviso.cocina}>
      <Text style={estilosAviso.titulo}>{titulo}</Text>
      <Text style={estilosTexto.texto}>{children}</Text>
    </View>;
}
function AvisoNeutro({ titulo, children }) {
  return <View style={estilosAviso.neutro}>
      {titulo ? <Text style={estilosAviso.titulo}>{titulo}</Text> : null}
      <Text style={[estilosTexto.texto, { fontSize: 14, lineHeight: 20 }]}>{children}</Text>
    </View>;
}
function AvisoDemo({ children }) {
  return <View style={estilosAviso.demo}>
      <Text style={{ fontFamily: fuente.texto, fontSize: 13.5, lineHeight: 19, color: color.crema }}>
        <Text style={{ fontFamily: fuente.textoBold, color: color.mostaza }}>Modo demostración. </Text>
        {children}
      </Text>
    </View>;
}
function AvisoPrivado({ children }) {
  return <View style={[estilosAviso.ia, { backgroundColor: color.verdeSuave }]}>
      <Text style={{ fontFamily: fuente.texto, fontSize: 13.5, lineHeight: 19, color: "#24502D", flex: 1 }}>{children}</Text>
    </View>;
}
var estilosAviso = StyleSheet.create({
  ia: { flexDirection: "row", gap: 10, backgroundColor: color.rojoSuave, borderRadius: radio.sm, padding: 12, alignItems: "flex-start" },
  textoIA: { flex: 1, fontFamily: fuente.texto, fontSize: 13.5, lineHeight: 19, color: color.borgona },
  cocina: { borderLeftWidth: 4, borderLeftColor: color.mostaza, backgroundColor: color.mostazaSuave, padding: 12, borderTopRightRadius: radio.sm, borderBottomRightRadius: radio.sm },
  titulo: { fontFamily: fuente.textoBold, fontSize: 12, letterSpacing: 0.7, textTransform: "uppercase", color: color.carbon, marginBottom: 2 },
  neutro: { backgroundColor: color.papel, borderWidth: 1, borderColor: color.linea, borderRadius: radio.sm, padding: 12 },
  demo: { backgroundColor: color.carbon, borderRadius: radio.sm, padding: 12 }
});
var ContextoToast = createContext2(() => {
});
function ProveedorToast({ children }) {
  const [msg, setMsg] = useState2(null);
  const v = useRef2(new Animated.Value(0)).current;
  const timer = useRef2();
  const insets = useSafeAreaInsets();
  useEffect2(() => () => clearTimeout(timer.current), []);
  const mostrar = useCallback(
    (texto, acento = "") => {
      clearTimeout(timer.current);
      setMsg((previo) => previo && previo.texto === texto ? previo : { texto, acento });
      if (Platform.OS === "ios") AccessibilityInfo.announceForAccessibility?.(texto);
      Animated.timing(v, { toValue: 1, duration: t.media, useNativeDriver: true }).start();
      timer.current = setTimeout(() => Animated.timing(v, { toValue: 0, duration: t.media, useNativeDriver: true }).start(() => setMsg(null)), 2200);
    },
    [v]
  );
  return <ContextoToast.Provider value={mostrar}>
      {children}
      {msg && <Animated.View
    pointerEvents="none"
    accessibilityLiveRegion="polite"
    style={{ position: "absolute", left: 16, right: 16, bottom: insets.bottom + 84, backgroundColor: color.carbon, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 16, flexDirection: "row", justifyContent: "space-between", opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }] }}
  >
          <Text maxFontSizeMultiplier={1.4} style={{ fontFamily: fuente.textoSemi, fontSize: 14, color: color.crema, flex: 1 }}>{msg.texto}</Text>
          {msg.acento ? <Text style={{ color: color.mostaza, fontFamily: fuente.textoBold }}>{msg.acento}</Text> : null}
        </Animated.View>}
    </ContextoToast.Provider>;
}
var useToast = () => useContext2(ContextoToast);
function Dialogo({ visible, titulo, children, onCerrar }) {
  const insets = useSafeAreaInsets();
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={onCerrar} statusBarTranslucent>
      <Pressable style={{ flex: 1, backgroundColor: "rgba(37,35,32,.45)", justifyContent: "flex-end" }} onPress={onCerrar} accessibilityLabel="Cerrar">
        <Pressable onPress={() => {
  }} accessibilityViewIsModal style={{ backgroundColor: color.crema, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 20 + insets.bottom, gap: 12 }}>
          <Text accessibilityRole="header" style={[estilosTexto.titulo, { fontSize: 24 }]}>{titulo}</Text>
          {children}
        </Pressable>
      </Pressable>
    </Modal>;
}
function franjaDelDia(fecha = /* @__PURE__ */ new Date()) {
  const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const h = fecha.getHours();
  const franja = h < 5 ? "de madrugada" : h < 12 ? "por la mañana" : h < 19 ? "por la tarde" : "por la noche";
  return `${dias[fecha.getDay()]} ${franja}`;
}

// src/componentes/Marca.js
var CON_VAPOR = { uri: MARCA["simbolo-vapor"] };
var SIN_VAPOR = { uri: MARCA["simbolo-sinvapor"] };
function Simbolo({ tamano = 30, vapor = true }) {
  return <Image2 source={vapor ? CON_VAPOR : SIN_VAPOR} style={{ width: tamano, height: tamano }} accessibilityElementsHidden importantForAccessibility="no" />;
}
function Marca() {
  return <View2 accessible accessibilityRole="header" accessibilityLabel="CocinaU" style={{ flexDirection: "row", alignItems: "center", gap: 8, minHeight: 44 }}>
      <Simbolo />
      <Text2 style={{ fontFamily: fuente.titulo, fontSize: 20, letterSpacing: -0.4, color: color.carbon }}>
        Cocina<Text2 style={{ color: color.rojo }}>U</Text2>
      </Text2>
    </View2>;
}

// src/navegacion.js

// src/pantallas/Despensa.js

// src/componentes/PlatoIlustrado.js
var TONOS = {
  arroz: "#E8D7B5",
  huevo: "#EADDB0",
  tortilla: "#EBD9AE",
  pasta: "#EBD3B8",
  sopa: "#E7CBB8",
  menestra: "#E3D2B8",
  platano: "#E3DBB0",
  papas: "#ECD9B0",
  salteado: "#E6CDB8",
  ensalada: "#D9E0C2",
  sanduche: "#E9D3B3",
  desayuno: "#E8DCC8",
  otro: "#E6D6C3"
};
var FUENTES2 = Object.fromEntries(Object.entries(PLATOS).map(([k, uri]) => [k, { uri }]));
function PlatoIlustrado({ tipo = "otro", tamano = 180, estilo }) {
  return <Image3
    source={FUENTES2[tipo] ?? FUENTES2.otro}
    resizeMode="contain"
    style={[{ width: tamano, height: tamano }, estilo]}
    accessibilityElementsHidden
    importantForAccessibility="no"
  />;
}
function FotoPlato({ tipo, alto = 260, radio: radio2 = 24, tamano, children }) {
  return <View3 style={{ backgroundColor: TONOS[tipo] ?? TONOS.otro, height: alto, borderRadius: radio2, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <PlatoIlustrado tipo={tipo} tamano={tamano ?? Math.round(alto * 0.8)} />
      {children}
    </View3>;
}

// src/componentes/Pantalla.js
function Pantalla({ children, dock, conPestanas = true, sinPadding = false, desplazable = true, testID }) {
  const insets = useSafeAreaInsets2();
  const [altoDock, setAltoDock] = useState3(0);
  const Contenedor = desplazable ? ScrollView : View4;
  const propsScroll = desplazable ? {
    keyboardShouldPersistTaps: "handled",
    keyboardDismissMode: Platform2.OS === "ios" ? "interactive" : "on-drag",
    automaticallyAdjustKeyboardInsets: true,
    contentContainerStyle: { paddingTop: sinPadding ? 0 : insets.top + 8, paddingBottom: altoDock + 24 + (conPestanas ? 0 : insets.bottom) }
  } : { style: { flex: 1, paddingTop: insets.top + 8 } };
  return <KeyboardAvoidingView style={estilos.fondo} behavior={Platform2.OS === "ios" ? "padding" : void 0} testID={testID}>
      <Contenedor style={estilos.fondo} {...propsScroll}>
        {children}
      </Contenedor>
      {dock ? <View4 onLayout={(e) => setAltoDock(e.nativeEvent.layout.height)} style={[estilos.dock, { paddingBottom: 12 + (conPestanas ? 0 : insets.bottom) }]}>
          {dock}
        </View4> : null}
    </KeyboardAvoidingView>;
}
function Pad({ children, style }) {
  return <View4 style={[{ paddingHorizontal: 20 }, style]}>{children}</View4>;
}
var estilos = StyleSheet2.create({
  fondo: { flex: 1, backgroundColor: color.crema },
  dock: { position: "absolute", left: 0, right: 0, bottom: 0, paddingHorizontal: 20, paddingTop: 10, backgroundColor: "rgba(248,245,239,0.96)" }
});

// src/pantallas/Despensa.js
function resumenPreferencias(p) {
  const ut = p.utensilios.map((u) => UTENSILIOS.find((x) => x.id === u)?.etiqueta.toLowerCase()).filter(Boolean);
  const utTexto = ut.length > 1 ? `${ut.slice(0, -1).join(", ")} y ${ut.at(-1)}` : ut[0];
  const partes = [`${p.tiempoMax} min`, p.dificultad === "facil" ? "Fácil" : "Media", PRESUPUESTOS.find((x) => x.id === p.presupuestoExtra)?.etiqueta, utTexto];
  const restr = (p.dieta?.length ?? 0) + (p.alergias?.length ?? 0) + (p.alergiasOtras?.length ?? 0);
  if (p.dieta?.length) partes.push(p.dieta.map((d) => DIETAS.find((x) => x.id === d)?.etiqueta.toLowerCase()).join(", "));
  else if (restr) partes.push(`${restr} restricción${restr > 1 ? "es" : ""}`);
  return partes.filter(Boolean).join(" · ");
}
function Fila({ item, nuevo, destello, onQuitar }) {
  const reducido = useMovimientoReducido();
  const entrada = useRef3(new Animated2.Value(nuevo && !reducido ? 0 : 1)).current;
  const brillo = useRef3(new Animated2.Value(0)).current;
  useEffect3(() => {
    if (reducido) return;
    if (nuevo) {
      brillo.setValue(1);
      Animated2.parallel([
        Animated2.timing(entrada, { toValue: 1, duration: 420, easing: Easing2.out(Easing2.cubic), useNativeDriver: false }),
        Animated2.timing(brillo, { toValue: 0, duration: 900, delay: 200, useNativeDriver: false })
      ]).start();
    }
  }, [nuevo, entrada, brillo, reducido]);
  useEffect3(() => {
    if (!destello || reducido) return;
    brillo.setValue(1);
    Animated2.timing(brillo, { toValue: 0, duration: 800, useNativeDriver: false }).start();
  }, [destello, brillo, reducido]);
  function quitar() {
    if (reducido) return onQuitar(item);
    Animated2.timing(entrada, { toValue: 0, duration: 220, easing: Easing2.in(Easing2.quad), useNativeDriver: false }).start(() => onQuitar(item));
  }
  return <Animated2.View
    style={[
      estilos2.fila,
      {
        opacity: entrada,
        transform: [{ translateX: entrada.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }],
        backgroundColor: brillo.interpolate({ inputRange: [0, 1], outputRange: ["rgba(246,233,204,0)", "rgba(246,233,204,1)"] })
      }
    ]}
  >
      <View5 style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1 }}>
        <View5 style={estilos2.punto} />
        <Text3 style={estilos2.nombre}>{item.nombre}</Text3>
      </View5>
      <Pressable2 onPress={quitar} accessibilityRole="button" accessibilityLabel={`Quitar ${item.nombre}`} hitSlop={6} style={({ pressed }) => [estilos2.quitar, pressed && { backgroundColor: color.rojoSuave }]}>
        <IcoX />
      </Pressable2>
    </Animated2.View>;
}
function Despensa({ navigation }) {
  const { estado, agregar, quitar, persistente, errorGuardado } = useCocinaU();
  const [texto, setTexto] = useState4("");
  const [mensaje, setMensaje] = useState4("");
  const [nuevo, setNuevo] = useState4(null);
  const [destello, setDestello] = useState4(null);
  const entrada = useRef3();
  const despensa = estado.despensa;
  const nombres = new Set(despensa.map((i) => clave(i.nombre)));
  const rapidos = INGREDIENTES_FRECUENTES.filter((f) => !nombres.has(clave(f)));
  const suficientes = despensa.length >= LIMITES.minIngredientes;
  function avisar(texto2) {
    setMensaje(texto2);
    if (texto2 && Platform3.OS === "ios") AccessibilityInfo2.announceForAccessibility?.(texto2);
  }
  function intentar(valor) {
    const r = agregar(valor);
    avisar(r.mensaje);
    if (r.ok) {
      setNuevo(r.item.id);
      vibrarSuave();
    } else if (r.duplicado) {
      const item = despensa.find((i) => clave(i.nombre) === clave(r.duplicado));
      setDestello(item ? `${item.id}:${Date.now()}` : null);
    }
    return r.ok;
  }
  function enviar() {
    if (intentar(texto)) setTexto("");
  }
  function cocinar() {
    if (!suficientes) return setMensaje(`Agrega al menos ${LIMITES.minIngredientes} ingredientes`);
    navigation.navigate("Recetas", { pedir: Date.now() });
  }
  return <Pantalla
    dock={<Boton titulo="¿Qué cocino?" onPress={cocinar} desactivado={!suficientes} icono={<IcoFlecha color={suficientes ? "#fff" : color.textoDesactivado} />} accessibilityHint={suficientes ? "Busca recetas con tu despensa" : `Necesitas al menos ${LIMITES.minIngredientes} ingredientes`} />}
  >
      <Pad style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Marca />
        <BotonIcono etiqueta="Preferencias de cocina" onPress={() => navigation.navigate("Preferencias")}><IcoAjustes /></BotonIcono>
      </Pad>
      <Pad style={{ marginTop: 18 }}>
        <Aparecer><T v="eyebrow">{franjaDelDia()}</T></Aparecer>
        <Titular partes={["¿Qué hay en tu cocina ", { em: "hoy?" }]} />
        <Aparecer retraso={250}><T v="lead" style={{ marginTop: 8 }}>Anota lo que tienes. Nosotros pensamos el plato.</T></Aparecer>
        {!persistente || errorGuardado ? <View5 style={{ marginTop: 12 }}><AvisoNeutro titulo="No se pudo guardar">El almacenamiento del teléfono no respondió. Tus cambios podrían perderse al cerrar.</AvisoNeutro></View5> : null}
        <View5 style={estilos2.agregador}>
          <TextInput
    ref={entrada}
    value={texto}
    onChangeText={setTexto}
    onSubmitEditing={enviar}
    placeholder="Ej.: plátano verde"
    placeholderTextColor={color.gris}
    maxLength={LIMITES.maxLargoIngrediente}
    returnKeyType="done"
    blurOnSubmit={false}
    autoCapitalize="none"
    autoCorrect={false}
    accessibilityLabel="Agregar ingrediente"
    style={estilos2.input}
  />
          <Pressable2 onPress={enviar} accessibilityRole="button" accessibilityLabel="Agregar" style={({ pressed }) => [estilos2.mas, pressed && { transform: [{ scale: 0.9 }], backgroundColor: color.borgona }]}>
            <IcoMas />
          </Pressable2>
        </View5>
        <Text3 accessibilityLiveRegion="polite" style={estilos2.mensaje}>{mensaje}</Text3>
      </Pad>
      {rapidos.length > 0 && <ScrollView2 horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 20, gap: 8, paddingVertical: 4 }} accessibilityLabel="Ingredientes frecuentes">
          {rapidos.map((r) => <Chip key={r} texto={`+ ${r}`} discontinuo onPress={() => intentar(r)} accessibilityLabel={`Agregar ${r}`} />)}
        </ScrollView2>}
      <Pad>
        <View5 style={estilos2.cabecera}>
          <T v="seccion" accessibilityRole="header">Tu despensa</T>
          <T v="nota">{despensa.length} ingrediente{despensa.length === 1 ? "" : "s"}</T>
        </View5>
        {despensa.length === 0 ? <View5 style={{ alignItems: "center", paddingVertical: 12, gap: 6 }}>
            <PlatoIlustrado tipo="otro" tamano={120} />
            <T v="lead" style={{ textAlign: "center" }}>Tu despensa está vacía. Agrega lo que tienes en casa.</T>
          </View5> : <View5 accessibilityLabel="Ingredientes en tu despensa">
            {despensa.map((i) => <Fila key={i.id} item={i} nuevo={nuevo === i.id} destello={destello?.startsWith(`${i.id}:`) ? destello : null} onQuitar={(it) => avisar(quitar(it.id).mensaje)} />)}
          </View5>}
        <View5 style={estilos2.prefs}>
          <View5 style={{ flex: 1 }}>
            <T v="etiqueta">Cocinas con</T>
            <T style={{ fontSize: 14, lineHeight: 20 }}>{resumenPreferencias(estado.preferencias)}</T>
          </View5>
          <Enlace titulo={estado.preferenciasGuardadas ? "Cambiar" : "Ajustar"} onPress={() => navigation.navigate("Preferencias")} accessibilityLabel="Cambiar preferencias de cocina" />
        </View5>
        {!estado.preferenciasGuardadas && <T v="nota" style={{ marginTop: 8 }}>Usamos valores predeterminados hasta que ajustes tus preferencias.</T>}
      </Pad>
    </Pantalla>;
}
var estilos2 = StyleSheet3.create({
  agregador: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: color.papel, borderWidth: 1.5, borderColor: color.carbon, borderRadius: radio.pastilla, paddingLeft: 18, paddingRight: 4, paddingVertical: 4, marginTop: 20 },
  input: { flex: 1, minHeight: MIN_TACTIL, fontFamily: fuente.texto, fontSize: 16, color: color.carbon, ...Platform3.OS === "web" ? { outlineStyle: "none" } : null },
  // el foco lo indica el borde del contenedor
  mas: { width: MIN_TACTIL, height: MIN_TACTIL, borderRadius: 22, backgroundColor: color.rojo, alignItems: "center", justifyContent: "center" },
  mensaje: { minHeight: 20, fontFamily: fuente.textoMedio, fontSize: 13, color: color.borgona, marginTop: 8, marginHorizontal: 4 },
  cabecera: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginTop: 20, marginBottom: 4 },
  fila: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: 54, borderBottomWidth: 1, borderBottomColor: color.linea, gap: 10, paddingRight: 2 },
  punto: { width: 8, height: 8, borderRadius: 4, backgroundColor: color.mostaza },
  nombre: { fontFamily: fuente.textoMedio, fontSize: 16, color: color.carbon, flexShrink: 1 },
  quitar: { width: MIN_TACTIL, height: MIN_TACTIL, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  prefs: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 18, padding: 14, borderRadius: radio.md, backgroundColor: color.papel, borderWidth: 1, borderColor: color.linea }
});

// src/pantallas/Preferencias.js
function Grupo({ titulo, children }) {
  return <View6 style={{ marginTop: 24 }}>
      <T v="etiqueta" accessibilityRole="header" style={{ marginBottom: 10 }}>{titulo}</T>
      {children}
    </View6>;
}
function Chips({ opciones, valores, onCambio, rojo }) {
  const alternar = (id) => onCambio(valores.includes(id) ? valores.filter((v) => v !== id) : [...valores, id]);
  return <View6 style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {opciones.map((o) => <Chip key={o.id} texto={o.etiqueta} activo={valores.includes(o.id)} rojo={rojo} onPress={() => alternar(o.id)} />)}
    </View6>;
}
function Preferencias({ navigation }) {
  const { estado, guardarPreferencias } = useCocinaU();
  const toast = useToast();
  const [p, setP] = useState5(estado.preferencias);
  const [otra, setOtra] = useState5("");
  const [error, setError] = useState5("");
  const cambiar = (k) => (v) => {
    setP((prev) => ({ ...prev, [k]: v }));
    if (k === "utensilios" && v.length) setError("");
  };
  const hayAlergias = p.alergias.length > 0 || p.alergiasOtras.length > 0;
  function agregarOtra() {
    const v = normalizarIngrediente(otra).slice(0, 30);
    if (v && !p.alergiasOtras.some((a) => clave(a) === clave(v))) setP((prev) => ({ ...prev, alergiasOtras: [...prev.alergiasOtras, v] }));
    setOtra("");
  }
  function guardar() {
    if (!p.utensilios.length) return setError("Marca al menos un utensilio");
    guardarPreferencias(p);
    toast("Preferencias guardadas", "✓");
    navigation.goBack();
  }
  return <Pantalla conPestanas={false} dock={<Boton titulo="Guardar preferencias" onPress={guardar} />}>
      <Pad style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <BotonIcono etiqueta="Volver" onPress={() => navigation.goBack()}><IcoAtras /></BotonIcono>
        <T v="eyebrow">Preferencias</T>
        <View6 style={{ width: MIN_TACTIL }} />
      </Pad>
      <Pad style={{ marginTop: 14 }}>
        <Titular partes={["Cocina a ", { em: "tu medida." }]} />
        <T v="lead" style={{ marginTop: 8 }}>Así ajustamos cada receta a tu tiempo, tu bolsillo y lo que tienes en la cocina.</T>
        <Grupo titulo="Tiempo máximo"><Segmento etiqueta="Tiempo máximo" opciones={TIEMPOS.map((x) => ({ id: x, etiqueta: `${x} min` }))} valor={p.tiempoMax} onCambio={cambiar("tiempoMax")} /></Grupo>
        <Grupo titulo="Dificultad"><Segmento etiqueta="Dificultad" opciones={DIFICULTADES} valor={p.dificultad} onCambio={cambiar("dificultad")} /></Grupo>
        <Grupo titulo="Presupuesto extra">
          <Segmento etiqueta="Presupuesto extra" opciones={PRESUPUESTOS} valor={p.presupuestoExtra} onCambio={cambiar("presupuestoExtra")} />
          <T v="nota" style={{ marginTop: 8 }}>Con $0 extra solo usamos lo que tienes, más sal, aceite, agua y pimienta.</T>
        </Grupo>
        <Grupo titulo="Mis utensilios">
          <Chips opciones={UTENSILIOS} valores={p.utensilios} onCambio={cambiar("utensilios")} />
          {error ? <Text4 accessibilityRole="alert" accessibilityLiveRegion="assertive" style={estilos3.error}>{error}</Text4> : null}
        </Grupo>
        <Grupo titulo="Dieta"><Chips opciones={DIETAS} valores={p.dieta} onCambio={cambiar("dieta")} /></Grupo>
        <Grupo titulo="Alergias">
          <Chips opciones={ALERGIAS_COMUNES} valores={p.alergias} onCambio={cambiar("alergias")} rojo />
          <View6 style={estilos3.agregador}>
            <TextInput2 value={otra} onChangeText={setOtra} onSubmitEditing={agregarOtra} maxLength={30} placeholder="Otra alergia (ej.: kiwi)" placeholderTextColor={color.gris} returnKeyType="done" autoCapitalize="none" accessibilityLabel="Otra alergia" style={estilos3.input} />
            <Pressable3 onPress={agregarOtra} accessibilityRole="button" accessibilityLabel="Agregar alergia" style={estilos3.mas}><IcoMas /></Pressable3>
          </View6>
          {p.alergiasOtras.length > 0 && <View6 style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
              {p.alergiasOtras.map((a) => <Pressable3 key={a} onPress={() => setP((prev) => ({ ...prev, alergiasOtras: prev.alergiasOtras.filter((x) => x !== a) }))} accessibilityRole="button" accessibilityLabel={`Quitar alergia ${a}`} style={estilos3.chipOtra}>
                  <Text4 style={{ fontFamily: fuente.textoSemi, fontSize: 14, color: color.carbon }}>{a}</Text4>
                  <IcoX />
                </Pressable3>)}
            </View6>}
          <View6 style={{ marginTop: 12 }}>
            <AvisoPrivado><Text4 style={{ fontFamily: fuente.textoBold }}>Tu dieta y tus alergias no salen de este teléfono.</Text4> No se envían a nuestro servidor ni a la IA: filtramos las recetas aquí mismo.</AvisoPrivado>
          </View6>
          {hayAlergias && <View6 style={{ marginTop: 10 }}><AvisoIA>CocinaU intenta excluir tus alergias, pero no puede garantizar recetas libres de alérgenos o trazas. Revisa siempre los ingredientes y las etiquetas de los productos.</AvisoIA></View6>}
        </Grupo>
      </Pad>
    </Pantalla>;
}
var estilos3 = StyleSheet4.create({
  error: { color: color.borgona, fontFamily: fuente.textoSemi, fontSize: 13.5, marginTop: 8 },
  agregador: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: color.papel, borderWidth: 1.5, borderColor: color.carbon, borderRadius: radio.pastilla, paddingLeft: 18, paddingRight: 4, paddingVertical: 4, marginTop: 12 },
  input: { flex: 1, minHeight: MIN_TACTIL, fontFamily: fuente.texto, fontSize: 16, color: color.carbon, ...Platform4.OS === "web" ? { outlineStyle: "none" } : null },
  // el foco lo indica el borde del contenedor
  mas: { width: MIN_TACTIL, height: MIN_TACTIL, borderRadius: 22, backgroundColor: color.rojo, alignItems: "center", justifyContent: "center" },
  chipOtra: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: MIN_TACTIL, paddingHorizontal: 14, borderRadius: radio.pastilla, borderWidth: 1, borderColor: color.linea, backgroundColor: color.papel }
});

// src/pantallas/Recetas.js
var utensiliosTexto = (ids = []) => ids.map((u) => UTENSILIOS.find((x) => x.id === u)?.etiqueta).filter(Boolean).join(" y ") || "Sin utensilios";
var costo = (c) => c > 0 ? `≈ $${Number(c).toFixed(2)} extra` : "$0 extra";
var FASES = [
  { id: "preparando", titulo: ["Revisando tu ", { em: "despensa…" }] },
  { id: "consultando", titulo: ["Pensando ", { em: "ideas" }, " con lo que tienes…"] },
  { id: "filtrando", titulo: ["Cuidando tus ", { em: "restricciones…" }] }
];
var VAPOR = { uri: MARCA2["sarten-vapor"] };
var SARTEN = { uri: MARCA2["sarten-cuerpo"] };
function Sarten() {
  const reducido = useMovimientoReducido();
  const v = useRef4(new Animated3.Value(0)).current;
  useEffect4(() => {
    if (reducido) return;
    const bucle = Animated3.loop(Animated3.sequence([
      Animated3.timing(v, { toValue: 1, duration: 900, easing: Easing3.inOut(Easing3.sin), useNativeDriver: true }),
      Animated3.timing(v, { toValue: 0, duration: 900, easing: Easing3.inOut(Easing3.sin), useNativeDriver: true })
    ]));
    bucle.start();
    return () => bucle.stop();
  }, [v, reducido]);
  return <View7 style={{ width: 120, height: 120, marginBottom: 18 }}>
      <Animated3.View style={{ position: "absolute", inset: 0, opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.25, 1] }), transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [6, -6] }) }] }}>
        <Image4 source={VAPOR} style={{ width: 120, height: 120 }} accessibilityElementsHidden importantForAccessibility="no" />
      </Animated3.View>
      <Animated3.View style={{ position: "absolute", inset: 0, transform: [{ rotate: v.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "-3deg"] }) }] }}>
        <Image4 source={SARTEN} style={{ width: 120, height: 120 }} accessibilityElementsHidden importantForAccessibility="no" />
      </Animated3.View>
    </View7>;
}
function Generando({ fase, n }) {
  const idx = Math.max(0, FASES.findIndex((f) => f.id === fase));
  const pasos = [`${n} ingrediente${n === 1 ? "" : "s"} leídos`, "Consulta sin tu dieta ni tus alergias", "Filtrando las recetas en tu teléfono"];
  return <Pantalla desplazable={false}>
      <View7 style={{ flex: 1, justifyContent: "center", paddingHorizontal: 28 }} accessibilityLiveRegion="polite" accessibilityLabel={`Generando recetas: ${pasos[idx]}`}>
        <Sarten />
        <Titular key={fase} partes={FASES[idx].titulo} />
        <View7 style={{ marginTop: 22, gap: 12 }}>
          {pasos.map((p, i) => <View7 key={p} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View7 style={[estilos4.circulo, i < idx && { backgroundColor: color.rojo, borderColor: color.rojo }, i === idx && { borderColor: color.rojo }]}>
                {i < idx ? <Text5 style={{ color: "#fff", fontSize: 11, fontFamily: fuente.textoBold }}>✓</Text5> : null}
              </View7>
              <T style={{ fontSize: 14, color: i <= idx ? color.carbon : color.gris }}>{p}</T>
            </View7>)}
        </View7>
      </View7>
    </Pantalla>;
}
function Origen({ r }) {
  if (r.origen === "simulado") return <AvisoDemo>{r.demoLocal ? "Aún no hay servidor configurado: son recetas de ejemplo generadas en el teléfono, " : "Son recetas de ejemplo para probar la app: "}<Text5 style={{ fontFamily: fuente.textoBold }}>no</Text5> fueron creadas por inteligencia artificial.</AvisoDemo>;
  if (r.origen === "recetario") return <AvisoNeutro titulo="Recetario de CocinaU">{r.mensaje}</AvisoNeutro>;
  return <AvisoIA>Generadas con IA a partir de tu despensa. Pueden tener errores: revisa ingredientes y alergias antes de cocinar.{r.descartadas ? ` Descartamos ${r.descartadas} idea${r.descartadas > 1 ? "s" : ""} que no pasaron tus filtros.` : ""}</AvisoIA>;
}
function Cabecera({ navigation, texto }) {
  return <Pad style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
      <BotonIcono etiqueta="Volver a la despensa" onPress={() => navigation.navigate("Despensa")}><IcoAtras /></BotonIcono>
      <T v="eyebrow">{texto}</T>
      <View7 style={{ width: MIN_TACTIL }} />
    </Pad>;
}
function Recetas({ navigation, route }) {
  const { estado, registrarSolicitud, guardarResultado, agregar } = useCocinaU();
  const toast = useToast();
  const [fase, setFase] = useState6(null);
  const [aviso, setAviso] = useState6("");
  const enCurso = useRef4(false);
  const ultimoPedido = useRef4(null);
  const nombres = estado.despensa.map((i) => i.nombre);
  const r = estado.ultimas;
  const pedir = useCallback2(async () => {
    if (enCurso.current) return;
    if (nombres.length < 2) return setAviso("Agrega al menos 2 ingredientes en tu despensa.");
    const limite = comprobarLimites(estado.uso);
    if (limite?.motivo === "espera") return setAviso(`Espera ${Math.ceil(limite.restanteMs / 1e3)} s antes de pedir otras ideas.`);
    setAviso("");
    if (limite?.motivo === "tope_diario") {
      const { recetas, sugerencias } = recetasDeRespaldo(nombres, estado.preferencias);
      return guardarResultado({ estado: recetas.length ? "respaldo" : "vacio", origen: "recetario", recetas, sugerencias, mensaje: `Usaste las ${MAX_SOLICITUDES_DIA} consultas a la IA de hoy en este teléfono. Se renuevan a medianoche (00:00, hora de tu teléfono). Mientras, aquí tienes el recetario.` });
    }
    enCurso.current = true;
    setFase("preparando");
    const inicio = Date.now();
    let enLinea = true;
    try {
      const red = await NetInfo.fetch();
      enLinea = red.isConnected !== false && red.isInternetReachable !== false;
    } catch {
    }
    if (enLinea) registrarSolicitud();
    const resultado = await pedirRecetas(nombres, estado.preferencias, { enLinea, alFase: setFase });
    const minimo = 900 - (Date.now() - inicio);
    if (minimo > 0) await new Promise((ok) => setTimeout(ok, minimo));
    guardarResultado(resultado);
    setFase(null);
    enCurso.current = false;
  }, [nombres, estado.uso, estado.preferencias, registrarSolicitud, guardarResultado]);
  useEffect4(() => {
    const p = route?.params?.pedir;
    if (p && p !== ultimoPedido.current) {
      ultimoPedido.current = p;
      pedir();
    }
  }, [route?.params?.pedir, pedir]);
  if (fase) return <Generando fase={fase} n={nombres.length} />;
  if (!r) {
    return <Pantalla>
        <Cabecera navigation={navigation} texto="Recetas" />
        <Pad style={{ marginTop: 14, gap: 14 }}>
          <Titular partes={["Aún no pides ", { em: "recetas." }]} />
          <T v="lead">Anota lo que tienes en tu despensa y toca «¿Qué cocino?».</T>
          {aviso ? <Text5 style={estilos4.aviso}>{aviso}</Text5> : null}
          <Boton titulo="Ir a mi despensa" onPress={() => navigation.navigate("Despensa")} />
        </Pad>
      </Pantalla>;
  }
  if (r.estado === "vacio") {
    return <Pantalla>
        <Cabecera navigation={navigation} texto="Recetas" />
        <Pad style={{ marginTop: 14, gap: 14 }}>
          <Titular partes={["No encontramos ", { em: "recetas" }, " con esto."]} />
          {r.origen === "recetario" ? <Origen r={r} /> : <T v="lead">{r.mensaje}</T>}
          {r.sugerencias?.length > 0 && <>
              <T v="lead">Agregar alguno de estos ampliaría tus opciones:</T>
              <View7 style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {r.sugerencias.map((s) => <Chip key={s} texto={`+ ${s}`} onPress={() => {
      const x = agregar(s);
      toast(x.mensaje || `Ya tienes ${s}`);
    }} accessibilityLabel={`Agregar ${s} a la despensa`} />)}
              </View7>
            </>}
          <Boton titulo="Editar mi despensa" variante="secundario" onPress={() => navigation.navigate("Despensa")} />
        </Pad>
      </Pantalla>;
  }
  const [primera, ...otras] = r.recetas;
  const conteo = primera.ingredientes.filter((i) => estadoIngrediente(i.nombre, nombres, i.clave) === "tiene").length;
  const abrir = (receta) => navigation.navigate("Detalle", { id: receta.id });
  return <Pantalla>
      <Cabecera navigation={navigation} texto={`${r.recetas.length} idea${r.recetas.length > 1 ? "s" : ""} para ti`} />
      <Pad style={{ marginTop: 10 }}>
        <Titular partes={r.origen === "recetario" ? ["Del recetario, ", { em: "para hoy." }] : ["Con lo que tienes, ", { em: "sale esto." }]} />
        <Pressable4 onPress={() => abrir(primera)} accessibilityRole="button" accessibilityLabel={`Ver receta: ${primera.titulo}, ${primera.tiempoMin} minutos`} style={({ pressed }) => ({ marginTop: 16, transform: [{ scale: pressed ? 0.985 : 1 }] })}>
          <FotoPlato tipo={primera.tipo} alto={250}>
            {conteo > 0 && <View7 style={estilos4.sello}><Text5 style={estilos4.selloTexto} maxFontSizeMultiplier={1.3}>Usa {conteo} de tus {nombres.length} ingredientes</Text5></View7>}
          </FotoPlato>
          <T v="titulo" style={{ marginTop: 14, marginBottom: 8 }}>{primera.titulo}</T>
          <View7 style={estilos4.meta}>
            <View7 style={{ flexDirection: "row", alignItems: "center", gap: 5 }}><IcoReloj /><T v="nota" style={{ fontSize: 13.5 }}>{primera.tiempoMin} min</T></View7>
            <T v="nota" style={{ fontSize: 13.5 }}>{primera.dificultad === "media" ? "Media" : "Fácil"}</T>
            <T v="nota" style={{ fontSize: 13.5 }}>{costo(primera.costoExtra)}</T>
            <T v="nota" style={{ fontSize: 13.5 }}>{utensiliosTexto(primera.utensilios)}</T>
          </View7>
        </Pressable4>
        <View7 style={{ marginTop: 16 }}><Origen r={r} /></View7>
        {otras.length > 0 && <View7 style={estilos4.otras}>
            <T v="etiqueta" style={{ marginTop: 12, marginBottom: 2 }}>Otras ideas</T>
            {otras.map((o, i) => <Pressable4 key={o.id} onPress={() => abrir(o)} accessibilityRole="button" accessibilityLabel={`Ver receta: ${o.titulo}, ${o.tiempoMin} minutos`} style={({ pressed }) => [estilos4.fila, pressed && { backgroundColor: color.papel }]}>
                <Text5 style={estilos4.numero} numberOfLines={1} maxFontSizeMultiplier={1.2} accessibilityElementsHidden importantForAccessibility="no">{String(i + 2).padStart(2, "0")}</Text5>
                <View7 style={[estilos4.mini, { backgroundColor: TONOS[o.tipo] ?? TONOS.otro }]}><PlatoIlustrado tipo={o.tipo} tamano={36} /></View7>
                <View7 style={{ flex: 1 }}>
                  <T v="fuerte">{o.titulo}</T>
                  <T v="nota">{o.tiempoMin} min · {o.dificultad === "media" ? "Media" : "Fácil"} · {utensiliosTexto(o.utensilios).toLowerCase()}</T>
                </View7>
                <IcoSig />
              </Pressable4>)}
          </View7>}
        <View7 style={{ alignItems: "center", marginTop: 16, gap: 4 }}>
          <Enlace titulo="↻ Ver otras ideas" onPress={pedir} accessibilityLabel="Ver otras ideas de recetas" />
          {API_URL2 ? <T v="nota" style={{ textAlign: "center" }}>{textoRestantes(consultasRestantes(estado.uso))}</T> : null}
          <Text5 accessibilityLiveRegion="polite" maxFontSizeMultiplier={1.4} style={estilos4.aviso}>{aviso}</Text5>
        </View7>
      </Pad>
    </Pantalla>;
}
function textoRestantes(n) {
  if (n <= 0) return "Sin consultas a la IA por hoy en este teléfono · se renuevan a las 00:00";
  return `Te ${n === 1 ? "queda 1 consulta" : `quedan ${n} consultas`} a la IA hoy en este teléfono`;
}
var estilos4 = StyleSheet5.create({
  circulo: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: "#C9BFB1", alignItems: "center", justifyContent: "center" },
  aviso: { fontFamily: fuente.textoMedio, fontSize: 13, color: color.borgona, textAlign: "center" },
  sello: { position: "absolute", top: 12, left: 12, backgroundColor: color.mostaza, borderRadius: radio.pastilla, paddingHorizontal: 10, paddingVertical: 6 },
  selloTexto: { fontFamily: fuente.textoBold, fontSize: 12, color: color.carbon },
  meta: { flexDirection: "row", flexWrap: "wrap", columnGap: 14, rowGap: 4, alignItems: "center" },
  otras: { marginTop: 22, borderTopWidth: 1.5, borderTopColor: color.carbon },
  fila: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.linea, minHeight: 66 },
  // Sin ancho fijo: con 36 px, «02» y «03» en cursiva se partían en dos líneas en iPhone (E-A2F-01).
  numero: { fontFamily: fuente.tituloCursiva, fontSize: 24, lineHeight: 30, color: color.rojo, minWidth: 34, paddingRight: 2, flexShrink: 0 },
  mini: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" }
});

// src/pantallas/Detalle.js
var ETIQUETA_ORIGEN = { ia: "Receta generada con IA", simulado: "Receta de ejemplo (modo demostración)", recetario: "Del recetario de CocinaU" };
var PROTEINAS = /\b(huevos?|pollo|carne|res|cerdo|chancho|pescado|atun|atún|camar[oó]n|salchichas?|chorizo|pavo)\b/i;
function buscarReceta(id, estado) {
  return estado.ultimas?.recetas?.find((r) => r.id === id) ?? estado.favoritas.find((r) => r.id === id) ?? buscarEnRecetario(id);
}
function Corazon({ activo, onPress }) {
  const reducido = useMovimientoReducido();
  const escala = useRef5(new Animated4.Value(1)).current;
  const chispas = useRef5(new Animated4.Value(0)).current;
  function tocar() {
    const activar = !activo;
    onPress();
    if (!activar || reducido) return;
    vibrarSuave();
    escala.setValue(1);
    chispas.setValue(0);
    Animated4.parallel([
      Animated4.sequence([
        Animated4.timing(escala, { toValue: 1.35, duration: 150, easing: Easing4.out(Easing4.quad), useNativeDriver: true }),
        Animated4.spring(escala, { toValue: 1, friction: 4, useNativeDriver: true })
      ]),
      Animated4.timing(chispas, { toValue: 1, duration: 560, easing: Easing4.out(Easing4.cubic), useNativeDriver: true })
    ]).start();
  }
  return <BotonIcono etiqueta={activo ? "Quitar de favoritas" : "Guardar en favoritas"} seleccionado={activo} onPress={tocar} fondo="rgba(255,253,249,0.94)" style={{ borderColor: "transparent" }}>
      {[0, 60, 120, 180, 240, 300].map((a) => <Animated4.View key={a} pointerEvents="none" style={[estilos5.chispa, { opacity: chispas.interpolate({ inputRange: [0, 0.1, 1], outputRange: [0, 1, 0] }), transform: [{ rotate: `${a}deg` }, { translateY: chispas.interpolate({ inputRange: [0, 1], outputRange: [0, -26] }) }] }]} />)}
      <Animated4.View style={{ transform: [{ scale: escala }] }}>
        <IcoCorazon color={activo ? color.rojo : color.carbon} relleno={activo} tam={21} />
      </Animated4.View>
    </BotonIcono>;
}
function Detalle({ navigation, route }) {
  const { estado, alternarFavorita, esFavorita, registrarCocinada } = useCocinaU();
  const insets = useSafeAreaInsets3();
  const toast = useToast();
  const [preguntar, setPreguntar] = useState7(false);
  const unaVezFavorita = useUnaVez(600);
  const unaVezRespuesta = useUnaVez(600);
  const receta = buscarReceta(route?.params?.id, estado);
  if (!receta) {
    return <Pantalla conPestanas={false}>
        <View8 style={{ paddingHorizontal: 20, paddingTop: 40, gap: 14 }}>
          <T v="display">Esta receta ya no está aquí.</T>
          <T v="lead">Puede que hayas pedido nuevas ideas o borrado tus datos.</T>
          <Boton titulo="Volver" onPress={() => navigation.goBack()} />
        </View8>
      </Pantalla>;
  }
  const nombres = estado.despensa.map((i) => i.nombre);
  const favorita = esFavorita(receta.id);
  const hayAlergias = estado.preferencias.alergias.length + estado.preferencias.alergiasOtras.length > 0;
  const consejo = consejoPermitido(receta.consejo, estado.preferencias);
  const texto = [receta.titulo, ...receta.ingredientes.map((i) => i.nombre)].join(" ");
  const advertencias = [...receta.advertencias ?? []];
  if (PROTEINAS.test(texto) && !advertencias.some((a) => /cocci|cocin/i.test(a))) advertencias.push("Cocina por completo carnes, pollo, pescado y huevo antes de comer.");
  const guardar = unaVezFavorita(function guardar2() {
    alternarFavorita(receta);
    toast(favorita ? "Quitada de Favoritas" : "Guardada en Favoritas", favorita ? "" : "★");
  });
  const responder = unaVezRespuesta(function responder2(util) {
    registrarCocinada(receta, util);
    setPreguntar(false);
    toast("¡Registrado! Lo verás en Ajustes", "✓");
  });
  return <Pantalla conPestanas={false} sinPadding dock={<Boton titulo="La cociné" onPress={() => setPreguntar(true)} accessibilityHint="Registra que preparaste esta receta" />}>
      <View8>
        <FotoPlato tipo={receta.tipo} alto={280 + insets.top} radio={0} tamano={200} />
        <View8 style={[estilos5.flotantes, { top: insets.top + 10 }]}>
          <BotonIcono etiqueta="Volver" onPress={() => navigation.goBack()} fondo="rgba(255,253,249,0.94)" style={{ borderColor: "transparent" }}><IcoAtras /></BotonIcono>
          <Corazon activo={favorita} onPress={guardar} />
        </View8>
      </View8>
      <View8 style={estilos5.hoja}>
        <T v="eyebrow">{ETIQUETA_ORIGEN[receta.origen] ?? "Receta"}</T>
        <T v="titulo" accessibilityRole="header" style={{ fontSize: 30, lineHeight: 33 }}>{receta.titulo}</T>
        <View8 style={estilos5.meta}>
          <View8 style={{ flexDirection: "row", alignItems: "center", gap: 5 }}><IcoReloj /><T v="nota" style={{ fontSize: 13.5 }}>{receta.tiempoMin} min</T></View8>
          <T v="nota" style={{ fontSize: 13.5 }}>{receta.dificultad === "media" ? "Media" : "Fácil"}</T>
          <T v="nota" style={{ fontSize: 13.5 }}>{receta.costoExtra > 0 ? `≈ $${Number(receta.costoExtra).toFixed(2)} extra` : "$0 extra"}</T>
          <T v="nota" style={{ fontSize: 13.5 }}>1 porción</T>
          <T v="nota" style={{ fontSize: 13.5 }}>{utensiliosTexto(receta.utensilios)}</T>
        </View8>
        {
    /* v0.4.0: un solo aviso rosado para IA + alergias (antes eran dos cajas seguidas; observación de claridad visual de la prueba cerrada). */
  }
        {receta.origen === "ia" && <AvisoIA>
            {hayAlergias ? "Generada con IA: puede contener errores. CocinaU intenta excluir tus alergias, pero no puede garantizar recetas libres de alérgenos o trazas: revisa siempre los ingredientes antes de cocinar." : "Generada con IA: puede contener errores. Revisa ingredientes y alergias antes de cocinar."}
          </AvisoIA>}
        {receta.origen === "simulado" && <AvisoDemo>Receta de ejemplo: no fue generada por inteligencia artificial.</AvisoDemo>}
        {receta.origen === "recetario" && <AvisoNeutro titulo="Recetario de CocinaU">Receta escrita por el equipo, no generada por inteligencia artificial.{hayAlergias ? "" : " Revisa los ingredientes si tienes alergias."}</AvisoNeutro>}
        {hayAlergias && receta.origen !== "ia" && <AvisoIA>CocinaU intenta excluir tus alergias, pero no puede garantizar recetas libres de alérgenos o trazas. Revisa siempre los ingredientes.</AvisoIA>}

        <T v="seccion" accessibilityRole="header" style={{ marginTop: 10 }}>Ingredientes <Text6 style={{ fontFamily: fuente.texto, fontSize: 13, color: color.gris }}>· 1 porción</Text6></T>
        <View8>
          {receta.ingredientes.map((i) => {
    const e = estadoIngrediente(i.nombre, nombres, i.clave);
    const etiqueta = e === "tiene" ? "Tienes" : e === "basico" ? "Básico" : "Te falta";
    return <View8 key={i.nombre} style={estilos5.ing} accessible accessibilityLabel={`${i.nombre}${i.opcional ? ", opcional" : ""}, ${i.cantidad ?? ""}. ${etiqueta}`}>
                <View8 style={{ flex: 1 }}>
                  <T style={{ fontFamily: fuente.textoSemi, fontSize: 15 }}>{i.nombre}{i.opcional ? <Text6 style={{ fontFamily: fuente.textoMedio, fontSize: 13, color: color.gris }}> · opcional</Text6> : null}</T>
                  {i.cantidad ? <T v="nota" style={{ fontSize: 13.5 }}>{i.cantidad}</T> : null}
                </View8>
                <View8 style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                  {e === "tiene" && <IcoCheck />}
                  <Text6 maxFontSizeMultiplier={1.3} style={[estilos5.estado, e === "tiene" && { color: color.verde }, e === "falta" && { color: color.borgona }]}>{etiqueta}</Text6>
                </View8>
              </View8>;
  })}
        </View8>

        <T v="seccion" accessibilityRole="header" style={{ marginTop: 10 }}>Paso a paso</T>
        <View8>
          {receta.pasos.map((p, k) => <View8 key={k} style={estilos5.paso} accessible accessibilityLabel={`Paso ${k + 1}: ${p}`}>
              <Text6 style={estilos5.numPaso} numberOfLines={1} maxFontSizeMultiplier={1.2}>{k + 1}</Text6>
              <T style={{ flex: 1, fontSize: 15.5, lineHeight: 23 }}>{p}</T>
            </View8>)}
        </View8>
        {
    /* Una sola tarjeta de seguridad con viñetas (antes, una tarjeta repetida por cada advertencia). */
  }
        {advertencias.length > 0 && <AvisoCocina>{advertencias.length === 1 ? advertencias[0] : advertencias.map((a) => `• ${a}`).join("\n")}</AvisoCocina>}
        {consejo ? <AvisoNeutro titulo="Consejo">{consejo}</AvisoNeutro> : null}
      </View8>
      <Dialogo visible={preguntar} titulo="¿Te sirvió?" onCerrar={() => setPreguntar(false)}>
        <T v="lead">Lo guardamos solo en este teléfono para contar las recetas que preparas.</T>
        <View8 style={{ flexDirection: "row", gap: 10 }}>
          <Boton titulo="No mucho" variante="secundario" onPress={() => responder(false)} style={{ flex: 1 }} />
          <Boton titulo="Sí" onPress={() => responder(true)} style={{ flex: 1 }} />
        </View8>
      </Dialogo>
    </Pantalla>;
}
var estilos5 = StyleSheet6.create({
  flotantes: { position: "absolute", left: 16, right: 16, flexDirection: "row", justifyContent: "space-between" },
  hoja: { marginTop: -26, backgroundColor: color.crema, borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingHorizontal: 20, paddingTop: 24, gap: 14 },
  meta: { flexDirection: "row", flexWrap: "wrap", columnGap: 14, rowGap: 4, alignItems: "center" },
  ing: { flexDirection: "row", alignItems: "center", gap: 10, minHeight: 52, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: color.linea },
  estado: { fontFamily: fuente.textoBold, fontSize: 12, color: color.gris },
  paso: { flexDirection: "row", gap: 8, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: color.linea },
  numPaso: { fontFamily: fuente.tituloCursiva, fontSize: 30, lineHeight: 32, color: color.rojo, minWidth: 30, paddingRight: 2, flexShrink: 0 },
  chispa: { position: "absolute", width: 6, height: 6, borderRadius: 3, backgroundColor: color.mostaza }
});

// src/pantallas/Favoritas.js
var ORIGEN = { ia: "generada con IA", simulado: "ejemplo (demo)", recetario: "recetario" };
function Favoritas({ navigation }) {
  const { estado, alternarFavorita } = useCocinaU();
  const [confirmando, setConfirmando] = useState8(null);
  const toast = useToast();
  const unaVez = useUnaVez(600);
  const favs = estado.favoritas;
  return <Pantalla>
      <Pad><T v="eyebrow" style={{ minHeight: 44, textAlignVertical: "center", paddingTop: 14 }}>Favoritas</T></Pad>
      <Pad>
        <Titular partes={favs.length ? ["Tus platos ", { em: "de siempre." }] : ["Aún no guardas ", { em: "recetas." }]} />
        {favs.length === 0 ? <View9 style={{ gap: 14, marginTop: 14 }}>
            <T v="lead">Toca el corazón en una receta para guardarla. Tus favoritas se ven sin conexión.</T>
            <Boton titulo="Ir a mi despensa" variante="secundario" onPress={() => navigation.navigate("Despensa")} />
          </View9> : <>
            <T v="lead" style={{ marginTop: 8 }}>{favs.length} guardada{favs.length > 1 ? "s" : ""} en este teléfono · disponibles sin conexión</T>
            <View9 style={{ marginTop: 12 }}>
              {favs.map((f) => <View9 key={f.id} style={estilos6.item}>
                  <Pressable6 onPress={() => navigation.navigate("Detalle", { id: f.id })} accessibilityRole="button" accessibilityLabel={`Ver receta: ${f.titulo}`} style={({ pressed }) => [estilos6.fila, pressed && { opacity: 0.7 }]}>
                    <View9 style={[estilos6.mini, { backgroundColor: TONOS[f.tipo] ?? TONOS.otro }]}><PlatoIlustrado tipo={f.tipo} tamano={46} /></View9>
                    <View9 style={{ flex: 1 }}>
                      <T v="fuerte">{f.titulo}</T>
                      <T v="nota">{f.tiempoMin} min · {ORIGEN[f.origen] ?? "receta"}</T>
                    </View9>
                  </Pressable6>
                  {confirmando === f.id ? <View9 style={{ flexDirection: "row", gap: 6 }} accessibilityLabel={`Confirmar quitar ${f.titulo}`}>
                      <Pressable6 onPress={() => setConfirmando(null)} accessibilityRole="button" accessibilityLabel="Cancelar" style={estilos6.mini2}><Text7 style={estilos6.mini2Texto}>Cancelar</Text7></Pressable6>
                      <Pressable6 onPress={unaVez(() => {
    alternarFavorita(f);
    setConfirmando(null);
    toast("Quitada de Favoritas");
  })} accessibilityRole="button" accessibilityLabel="Quitar" style={[estilos6.mini2, { backgroundColor: color.borgona, borderColor: color.borgona }]}><Text7 style={[estilos6.mini2Texto, { color: "#fff" }]}>Quitar</Text7></Pressable6>
                    </View9> : <Pressable6 onPress={() => setConfirmando(f.id)} accessibilityRole="button" accessibilityLabel={`Quitar ${f.titulo} de favoritas`} hitSlop={6} style={estilos6.quitar}><IcoX /></Pressable6>}
                </View9>)}
            </View9>
          </>}
      </Pad>
    </Pantalla>;
}
var estilos6 = StyleSheet7.create({
  item: { flexDirection: "row", alignItems: "center", gap: 6, borderBottomWidth: 1, borderBottomColor: color.linea },
  fila: { flex: 1, flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, minHeight: 72 },
  mini: { width: 56, height: 56, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  quitar: { width: MIN_TACTIL, height: MIN_TACTIL, alignItems: "center", justifyContent: "center", borderRadius: 22 },
  mini2: { minHeight: 40, paddingHorizontal: 12, borderRadius: radio.pastilla, borderWidth: 1, borderColor: color.linea, backgroundColor: color.papel, justifyContent: "center" },
  mini2Texto: { fontFamily: fuente.textoBold, fontSize: 13, color: color.carbon }
});

// src/pantallas/Ajustes.js
function FilaEnlace({ texto, onPress, desactivada }) {
  return <Pressable7 onPress={onPress} disabled={desactivada} accessibilityRole={desactivada ? "text" : "button"} accessibilityState={{ disabled: !!desactivada }} style={({ pressed }) => [estilos7.fila, pressed && { backgroundColor: color.papel }]}>
      <Text8 style={[estilos7.filaTexto, desactivada && { color: color.gris, fontFamily: fuente.textoMedio, fontSize: 13.5 }]}>{texto}</Text8>
      {!desactivada && <IcoSig />}
    </Pressable7>;
}
function Ajustes({ navigation }) {
  const { estado, borrarTodo } = useCocinaU();
  const toast = useToast();
  const [confirmar, setConfirmar] = useState9(false);
  const n = estado.registros.length;
  const utiles = estado.registros.filter((r) => r.util).length;
  const modo = API_URL3 ? "IA a través del servidor de CocinaU" : "Modo demostración local (sin servidor configurado)";
  return <Pantalla>
      <Pad><T v="eyebrow" style={{ minHeight: 44, paddingTop: 14 }}>Ajustes</T></Pad>
      <Pad>
        <Titular partes={["Tu cocina, ", { em: "tus datos." }]} />
        <View10 style={estilos7.contador} accessible accessibilityLabel={`${n} recetas cocinadas, ${utiles} te sirvieron`}>
          <Text8 style={estilos7.numero}>{n}</Text8>
          <T v="lead">receta{n === 1 ? "" : "s"} cocinada{n === 1 ? "" : "s"}{n ? ` · ${utiles} te sirvieron` : ""}</T>
        </View10>
        <View10 style={{ marginTop: 10, borderTopWidth: 1, borderTopColor: color.linea }}>
          <FilaEnlace texto="Preferencias de cocina" onPress={() => navigation.navigate("Preferencias")} />
          <FilaEnlace texto={URL_PRIVACIDAD ? "Política de privacidad" : "Política de privacidad: se publicará con el servidor"} desactivada={!URL_PRIVACIDAD} onPress={() => Linking.openURL(URL_PRIVACIDAD)} />
          <FilaEnlace texto={URL_FORMULARIO ? "Danos tu opinión (formulario)" : "Formulario de opiniones: pendiente de configurar"} desactivada={!URL_FORMULARIO} onPress={() => Linking.openURL(URL_FORMULARIO)} />
        </View10>

        <T v="seccion" accessibilityRole="header" style={{ marginTop: 26 }}>Cómo usamos tus datos</T>
        <View10 style={estilos7.tabla}>
          <View10 style={estilos7.col}>
            <T v="etiqueta">Se queda en este teléfono</T>
            <T style={estilos7.celda}>Despensa, preferencias, <Text8 style={{ fontFamily: fuente.textoBold }}>dieta y alergias</Text8>, favoritas y recetas cocinadas.</T>
          </View10>
          <View10 style={estilos7.col}>
            <T v="etiqueta">Se envía al pedir recetas</T>
            <T style={estilos7.celda}>Solo los ingredientes que sí puedes comer, el tiempo, la dificultad, el presupuesto y tus utensilios. Van a nuestro servidor y al proveedor de IA (Google Gemini).</T>
          </View10>
        </View10>
        <T v="nota" style={{ marginTop: 10 }}>No pedimos nombre, correo ni ubicación. En su plan gratuito, Google puede usar lo que se le envía para mejorar sus servicios: por eso nunca enviamos datos personales ni de salud. Lo que escribas como ingrediente sí se envía: no escribas ahí datos personales.</T>
        <T v="nota" style={{ marginTop: 8 }}>Modo actual: {modo}.</T>
        {API_URL3 ? <T v="nota" style={{ marginTop: 8 }}>
            Consultas a la IA hoy en este teléfono: {MAX_SOLICITUDES_DIA - consultasRestantes(estado.uso)} de {MAX_SOLICITUDES_DIA}. Se renuevan a medianoche (00:00, hora de tu teléfono). El servidor de CocinaU y el proveedor de IA tienen además sus propios límites.
          </T> : null}

        <Boton titulo="Borrar mis datos" variante="peligro" onPress={() => setConfirmar(true)} style={{ marginTop: 22 }} />

        <View10 style={{ alignItems: "center", marginTop: 22, gap: 4 }}>
          <Simbolo tamano={22} vapor={false} />
          <T v="nota" style={{ textAlign: "center" }}>CocinaU móvil v{VERSION_APP} · React Native + Expo{"\n"}Proyecto académico · Universidad Espíritu Santo · no es una app oficial de la universidad</T>
        </View10>
      </Pad>
      <Dialogo visible={confirmar} titulo="¿Borrar todo?" onCerrar={() => setConfirmar(false)}>
        <T v="lead">Se eliminarán tu despensa, preferencias, favoritas y recetas cocinadas de este teléfono. No se puede deshacer.</T>
        <View10 style={{ flexDirection: "row", gap: 10 }}>
          <Boton titulo="Cancelar" variante="secundario" style={{ flex: 1 }} onPress={() => {
    setConfirmar(false);
    toast("No se borró nada");
  }} />
          <Boton titulo="Sí, borrar" style={{ flex: 1 }} onPress={async () => {
    await borrarTodo();
    setConfirmar(false);
    toast("Datos borrados", "✓");
  }} />
        </View10>
      </Dialogo>
    </Pantalla>;
}
var estilos7 = StyleSheet8.create({
  contador: { flexDirection: "row", alignItems: "baseline", gap: 10, marginTop: 14, flexWrap: "wrap" },
  numero: { fontFamily: fuente.titulo, fontSize: 64, lineHeight: 68, color: color.rojo, letterSpacing: -1.5 },
  fila: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 54, borderBottomWidth: 1, borderBottomColor: color.linea, paddingHorizontal: 2, gap: 8 },
  filaTexto: { fontFamily: fuente.textoSemi, fontSize: 15, color: color.carbon, flex: 1 },
  tabla: { marginTop: 10, gap: 12 },
  col: { backgroundColor: color.papel, borderWidth: 1, borderColor: color.linea, borderRadius: 12, padding: 12, gap: 4 },
  celda: { fontSize: 14, lineHeight: 20 }
});

// src/navegacion.js
var PESTANAS = [
  { nombre: "Despensa", Pantalla: Despensa, Icono: IcoCasa },
  { nombre: "Recetas", Pantalla: Recetas, Icono: IcoLibro },
  { nombre: "Favoritas", Pantalla: Favoritas, Icono: IcoCorazon },
  { nombre: "Ajustes", Pantalla: Ajustes, Icono: IcoPersona }
];
var APILADAS = {
  Preferencias: { Pantalla: Preferencias, desde: "abajo" },
  Detalle: { Pantalla: Detalle, desde: "derecha" }
};
var DURACION = 280;
var siguienteClave = 1;
function BarraPestanas({ activa, alPulsar }) {
  const insets = useSafeAreaInsets4();
  return <View11 accessibilityRole="tablist" style={[estilos8.barra, { paddingBottom: insets.bottom }]}>
      {PESTANAS.map(({ nombre, Icono }) => {
    const sel = activa === nombre;
    return <Pressable8
      key={nombre}
      accessibilityRole="tab"
      accessibilityState={{ selected: sel }}
      accessibilityLabel={nombre}
      onPress={() => alPulsar(nombre)}
      style={estilos8.pestana}
    >
            {sel && <View11 style={estilos8.punto} />}
            <Icono color={sel ? color.rojo : color.gris} />
            <Text9 style={[estilos8.etiqueta, { color: sel ? color.rojo : color.gris }]} maxFontSizeMultiplier={1.3}>{nombre}</Text9>
          </Pressable8>;
  })}
    </View11>;
}
function Tarjeta({ entrada, saliendo, desde, reducido, alTerminarSalida, alGestoVolver, children }) {
  const { width, height } = useWindowDimensions();
  const v = useRef6(new Animated5.Value(entrada && !reducido ? 0 : 1)).current;
  const arrastre = useRef6(new Animated5.Value(0)).current;
  const cb = useRef6({});
  cb.current = { alTerminarSalida, alGestoVolver };
  useEffect5(() => {
    if (entrada && !reducido) Animated5.timing(v, { toValue: 1, duration: DURACION, easing: Easing5.out(Easing5.cubic), useNativeDriver: true }).start();
  }, [entrada, reducido, v]);
  useEffect5(() => {
    if (!saliendo) return;
    if (reducido) return cb.current.alTerminarSalida();
    Animated5.timing(v, { toValue: 0, duration: DURACION - 40, easing: Easing5.in(Easing5.cubic), useNativeDriver: true }).start(() => cb.current.alTerminarSalida());
  }, [saliendo, reducido, v]);
  const gesto = useMemo2(
    () => PanResponder.create({
      onMoveShouldSetPanResponder: (e, g) => desde === "derecha" && !reducido && g.x0 < 28 && g.dx > 8 && Math.abs(g.dy) < 20,
      onPanResponderMove: (e, g) => arrastre.setValue(Math.max(0, g.dx)),
      onPanResponderRelease: (e, g) => {
        if (g.dx > width * 0.33 || g.vx > 0.6) {
          Animated5.timing(arrastre, { toValue: width, duration: 180, useNativeDriver: true }).start(() => cb.current.alGestoVolver());
        } else {
          Animated5.spring(arrastre, { toValue: 0, useNativeDriver: true, bounciness: 0 }).start();
        }
      },
      onPanResponderTerminate: () => Animated5.spring(arrastre, { toValue: 0, useNativeDriver: true, bounciness: 0 }).start()
    }),
    [desde, reducido, width, arrastre]
  );
  const transform = desde === "abajo" ? [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [height, 0] }) }] : [{ translateX: Animated5.add(v.interpolate({ inputRange: [0, 1], outputRange: [width, 0] }), arrastre) }];
  return <Animated5.View style={[StyleSheet9.absoluteFill, estilos8.tarjeta, { transform }]} {...gesto.panHandlers}>
      {children}
    </Animated5.View>;
}
function Navegacion() {
  const reducido = useMovimientoReducido();
  const [activa, setActiva] = useState10("Despensa");
  const [visitadas, setVisitadas] = useState10(["Despensa"]);
  const [paramsPestana, setParamsPestana] = useState10({});
  const [pila, setPila] = useState10([]);
  const [teclado, setTeclado] = useState10(false);
  const pilaRef = useRef6(pila);
  pilaRef.current = pila;
  const activaRef = useRef6(activa);
  activaRef.current = activa;
  const irAPestana = useCallback3((nombre, params) => {
    setActiva(nombre);
    setVisitadas((v) => v.includes(nombre) ? v : [...v, nombre]);
    if (params !== void 0) setParamsPestana((p) => ({ ...p, [nombre]: params }));
    setPila((p) => p.map((t2) => ({ ...t2, saliendo: true })));
  }, []);
  const navigation = useMemo2(
    () => ({
      navigate(nombre, params) {
        if (APILADAS[nombre]) {
          setPila((p) => {
            const vivas = p.filter((t2) => !t2.saliendo);
            const tope = vivas[vivas.length - 1];
            if (tope && tope.nombre === nombre) return p.map((t2) => t2 === tope ? { ...t2, params } : t2);
            return [...p, { clave: `p${siguienteClave++}`, nombre, params }];
          });
        } else if (PESTANAS.some((t2) => t2.nombre === nombre)) {
          irAPestana(nombre, params);
        }
      },
      goBack() {
        const vivas = pilaRef.current.filter((t2) => !t2.saliendo);
        if (!vivas.length) return false;
        const tope = vivas[vivas.length - 1];
        setPila((p) => p.map((t2) => t2.clave === tope.clave ? { ...t2, saliendo: true } : t2));
        return true;
      },
      canGoBack: () => pilaRef.current.some((t2) => !t2.saliendo)
    }),
    [irAPestana]
  );
  const quitar = useCallback3((clave2) => setPila((p) => p.filter((t2) => t2.clave !== clave2)), []);
  useEffect5(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (navigation.goBack()) return true;
      if (activaRef.current !== "Despensa") {
        irAPestana("Despensa");
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [navigation, irAPestana]);
  useEffect5(() => {
    const ev = Platform5.OS === "ios" ? ["keyboardWillShow", "keyboardWillHide"] : ["keyboardDidShow", "keyboardDidHide"];
    const a = Keyboard.addListener(ev[0], () => setTeclado(true));
    const b = Keyboard.addListener(ev[1], () => setTeclado(false));
    return () => {
      a.remove();
      b.remove();
    };
  }, []);
  const hayPila = pila.some((t2) => !t2.saliendo);
  return <View11 style={[estilos8.raiz, { overflow: "hidden" }]}>
      <View11 style={estilos8.raiz} aria-hidden={hayPila} accessibilityElementsHidden={hayPila} importantForAccessibility={hayPila ? "no-hide-descendants" : "auto"}>
        <View11 style={estilos8.raiz}>
          {PESTANAS.filter((t2) => visitadas.includes(t2.nombre)).map(({ nombre, Pantalla: Pantalla2 }) => <View11 key={nombre} style={[estilos8.raiz, { display: activa === nombre ? "flex" : "none" }]}>
              <Pantalla2 navigation={navigation} route={{ name: nombre, params: paramsPestana[nombre] }} />
            </View11>)}
        </View11>
        {!teclado && <BarraPestanas activa={activa} alPulsar={(n) => n !== activa && irAPestana(n)} />}
      </View11>
      {pila.map((t2, i) => {
    const { Pantalla: Pantalla2, desde } = APILADAS[t2.nombre];
    const tapada = pila.slice(i + 1).some((o) => !o.saliendo);
    return <View11 key={t2.clave} style={StyleSheet9.absoluteFill} pointerEvents={t2.saliendo ? "none" : "auto"} aria-hidden={tapada || !!t2.saliendo} accessibilityElementsHidden={tapada || !!t2.saliendo} importantForAccessibility={tapada || t2.saliendo ? "no-hide-descendants" : "auto"}>
            <Tarjeta entrada desde={desde} reducido={reducido} saliendo={!!t2.saliendo} alTerminarSalida={() => quitar(t2.clave)} alGestoVolver={() => quitar(t2.clave)}>
              <Pantalla2 navigation={navigation} route={{ name: t2.nombre, params: t2.params }} />
            </Tarjeta>
          </View11>;
  })}
    </View11>;
}
var estilos8 = StyleSheet9.create({
  raiz: { flex: 1, backgroundColor: color.crema },
  tarjeta: { backgroundColor: color.crema, shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: -2, height: 0 }, elevation: 8 },
  barra: { flexDirection: "row", backgroundColor: color.papel, borderTopWidth: 1, borderTopColor: color.linea },
  pestana: { flex: 1, minHeight: 60, alignItems: "center", justifyContent: "center", gap: 3 },
  punto: { position: "absolute", top: 8, right: "32%", width: 6, height: 6, borderRadius: 3, backgroundColor: color.mostaza },
  etiqueta: { fontFamily: fuente.textoSemi, fontSize: 11.5 }
});

// App.js
function Contenido() {
  const { listo } = useCocinaU();
  if (!listo) {
    return <View12 style={{ flex: 1, backgroundColor: color.crema, alignItems: "center", justifyContent: "center", gap: 16 }} accessibilityLabel="Cargando CocinaU">
        <Simbolo tamano={64} />
        <ActivityIndicator color={color.rojo} />
      </View12>;
  }
  return <Navegacion />;
}
function App({ almacen, movimientoReducido }) {
  const [fuentesListas, errorFuentes] = useFonts({ Fraunces_600SemiBold, Fraunces_500Medium_Italic, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold });
  useEffect6(() => {
    if (errorFuentes) console.warn("CocinaU: no se cargaron las fuentes; se usan las del sistema.");
  }, [errorFuentes]);
  if (!fuentesListas && !errorFuentes) return <View12 style={{ flex: 1, backgroundColor: color.crema }} />;
  return <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ProveedorMovimiento forzado={movimientoReducido}>
        <ProveedorEstado almacen={almacen}>
          <ProveedorToast>
            <StatusBar barStyle="dark-content" backgroundColor={color.crema} />
            <Contenido />
          </ProveedorToast>
        </ProveedorEstado>
      </ProveedorMovimiento>
    </SafeAreaProvider>;
}
export {
  App as default
};
// ── FIN de App.js de CocinaU (huella d7e6fe780dbc). No debe haber nada después de esta línea. ──
