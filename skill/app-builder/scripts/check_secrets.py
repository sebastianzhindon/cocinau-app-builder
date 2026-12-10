#!/usr/bin/env python3
"""Busca secretos expuestos (claves de API, claves privadas, archivos .env) en rutas dadas.

Uso:
  python3 check_secrets.py src dist [--permitir patron] [--json informe.json]

Código de salida: 0 sin hallazgos · 1 con hallazgos · 2 error de uso.
Solo usa la biblioteca estándar. No envía nada por la red.
"""
import argparse
import json
import os
import re
import sys

PATRONES = {
    "Clave de Google API": r"AIza[0-9A-Za-z_\-]{35}",
    "Clave de OpenAI": r"sk-(?:proj-)?[A-Za-z0-9_\-]{20,}",
    "Clave de Anthropic": r"sk-ant-[A-Za-z0-9_\-]{20,}",
    "Token de GitHub": r"gh[pousr]_[A-Za-z0-9]{36,}",
    "Clave de AWS": r"AKIA[0-9A-Z]{16}",
    "Token de Slack": r"xox[baprs]-[A-Za-z0-9\-]{10,}",
    "Clave privada": r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----",
    "Asignación sospechosa": r"(?i)(?:api[_-]?key|secret|token)\s*[:=]\s*['\"][A-Za-z0-9_\-]{24,}['\"]",
}
IGNORAR_DIRS = {"node_modules", ".git", "__pycache__", ".venv"}
EXT_BINARIAS = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".ico", ".woff", ".woff2", ".ttf", ".pdf", ".zip"}
ARCHIVOS_ENV = re.compile(r"^\.env(\..+)?$")


def revisar(rutas, permitidos):
    hallazgos = []
    regex = {n: re.compile(p) for n, p in PATRONES.items()}
    for raiz in rutas:
        if not os.path.exists(raiz):
            print(f"Aviso: no existe {raiz}", file=sys.stderr)
            continue
        archivos = [raiz] if os.path.isfile(raiz) else []
        for d, subdirs, nombres in os.walk(raiz):
            subdirs[:] = [s for s in subdirs if s not in IGNORAR_DIRS]
            archivos += [os.path.join(d, n) for n in nombres]
        for ruta in archivos:
            nombre = os.path.basename(ruta)
            if ARCHIVOS_ENV.match(nombre) and nombre != ".env.example":
                hallazgos.append({"archivo": ruta, "linea": 0, "tipo": "Archivo .env", "muestra": nombre})
            if os.path.splitext(ruta)[1].lower() in EXT_BINARIAS:
                continue
            try:
                with open(ruta, encoding="utf-8", errors="ignore") as f:
                    for i, linea in enumerate(f, 1):
                        for tipo, rx in regex.items():
                            for m in rx.finditer(linea):
                                texto = m.group(0)
                                if any(p in texto or p in linea for p in permitidos):
                                    continue
                                hallazgos.append({"archivo": ruta, "linea": i, "tipo": tipo,
                                                  "muestra": texto[:6] + "…" + texto[-2:]})
            except OSError as e:
                print(f"Aviso: no se pudo leer {ruta}: {e}", file=sys.stderr)
    return hallazgos


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("rutas", nargs="+")
    ap.add_argument("--permitir", action="append", default=[], help="texto que marca un falso positivo aceptado")
    ap.add_argument("--json", help="guardar informe JSON")
    a = ap.parse_args()
    h = revisar(a.rutas, a.permitir)
    for x in h:
        print(f"[SECRETO] {x['tipo']}: {x['archivo']}:{x['linea']} ({x['muestra']})")
    print(f"Revisadas: {', '.join(a.rutas)} · hallazgos: {len(h)}")
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            json.dump({"rutas": a.rutas, "hallazgos": h}, f, ensure_ascii=False, indent=2)
    sys.exit(1 if h else 0)


if __name__ == "__main__":
    main()
