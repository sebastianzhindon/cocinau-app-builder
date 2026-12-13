#!/usr/bin/env python3
"""Compara las dependencias de un package.json con una lista de versiones de referencia.

Útil para comprobar que un proyecto usa las versiones que admite su plataforma de destino
(p. ej., la lista oficial de un SDK o la de un editor en línea), antes de distribuirlo.

Uso:
  python3 check_dependencies.py package.json referencia.json [--solo-dependencias] [--json informe.json]

referencia.json: objeto {"paquete": "versión o rango", ...}. Se aceptan rangos simples
(«1.2.3», «~1.2.3», «^1.2.3»); la comparación es por versión base (major.minor.patch).

Código de salida: 0 todo compatible · 1 hay diferencias · 2 error de uso.
Solo usa la biblioteca estándar. No consulta la red: la referencia la aporta el equipo, con fecha y fuente.
"""
import argparse
import json
import re
import sys


def base(v):
    m = re.search(r"(\d+)\.(\d+)(?:\.(\d+))?", str(v))
    return tuple(int(x or 0) for x in m.groups()) if m else None


def compatible(declarada, referencia):
    """Compatible si la versión base coincide según el operador de la referencia."""
    d, r = base(declarada), base(referencia)
    if d is None or r is None:
        return str(declarada).strip() == str(referencia).strip()
    ref = str(referencia).strip()
    if ref.startswith("^"):
        return d[0] == r[0] and d >= r if r[0] > 0 else d[:2] == r[:2] and d >= r
    if ref.startswith("~"):
        return d[:2] == r[:2] and d >= r
    return d == r


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("manifiesto")
    ap.add_argument("referencia")
    ap.add_argument("--solo-dependencias", action="store_true", help="ignora devDependencies")
    ap.add_argument("--json", help="guarda un informe JSON")
    a = ap.parse_args()
    try:
        pkg = json.load(open(a.manifiesto, encoding="utf-8"))
        ref = json.load(open(a.referencia, encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as e:
        print(f"Error de uso: {e}", file=sys.stderr)
        return 2
    secciones = ["dependencies"] + ([] if a.solo_dependencias else ["devDependencies"])
    filas = []
    for sec in secciones:
        for nombre, version in (pkg.get(sec) or {}).items():
            if nombre not in ref:
                filas.append({"paquete": nombre, "seccion": sec, "declarada": version, "referencia": None, "estado": "sin_referencia"})
                continue
            ok = compatible(version, ref[nombre])
            filas.append({"paquete": nombre, "seccion": sec, "declarada": version, "referencia": ref[nombre], "estado": "ok" if ok else "diferente"})
    for f in filas:
        marca = {"ok": "OK  ", "diferente": "DIF ", "sin_referencia": "--  "}[f["estado"]]
        print(f"{marca}{f['paquete']}: declarada {f['declarada']} · referencia {f['referencia'] or 'no listada'}")
    dif = [f for f in filas if f["estado"] == "diferente"]
    print(f"Revisadas: {len(filas)} · diferentes: {len(dif)} · sin referencia: {sum(f['estado'] == 'sin_referencia' for f in filas)}")
    if a.json:
        json.dump({"filas": filas, "diferentes": len(dif)}, open(a.json, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    return 1 if dif else 0


if __name__ == "__main__":
    sys.exit(main())
