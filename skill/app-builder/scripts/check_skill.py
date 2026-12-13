#!/usr/bin/env python3
"""Revisa que un skill esté listo para que otro equipo lo use.

Comprueba:
  1. SKILL.md con encabezado YAML (name, description) y descripción de 1024 caracteres como máximo.
  2. Que la carpeta se llame igual que el campo name (requisito para subirlo como skill).
  3. Que cada archivo citado como references/…, assets/… o scripts/… exista.
  4. Que ningún archivo contenga términos prohibidos (p. ej., el nombre del proyecto de origen),
     para garantizar que el skill sigue siendo genérico.

Uso:
  python3 check_skill.py CARPETA_DEL_SKILL [--prohibidas "término1,término2"]

Código de salida: 0 sin hallazgos · 1 con hallazgos · 2 error de uso. Solo biblioteca estándar.
"""
import argparse
import os
import re
import sys
import unicodedata


def sin_tildes(t):
    return "".join(c for c in unicodedata.normalize("NFD", t.lower()) if unicodedata.category(c) != "Mn")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("carpeta")
    ap.add_argument("--prohibidas", default="", help="términos separados por comas que no deben aparecer")
    a = ap.parse_args()
    raiz = os.path.abspath(a.carpeta)
    skill_md = os.path.join(raiz, "SKILL.md")
    if not os.path.isfile(skill_md):
        print("Error de uso: no hay SKILL.md en la carpeta", file=sys.stderr)
        return 2
    hallazgos = []
    texto = open(skill_md, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---\n", texto, re.S)
    if not m:
        hallazgos.append("SKILL.md no empieza con un encabezado YAML entre líneas ---")
        campos = {}
    else:
        campos = dict(re.findall(r"^(\w+):\s*(.+)$", m.group(1), re.M))
    nombre = campos.get("name", "").strip()
    descripcion = campos.get("description", "").strip()
    if not nombre:
        hallazgos.append("Falta el campo name")
    elif nombre != os.path.basename(raiz):
        hallazgos.append(f"La carpeta se llama «{os.path.basename(raiz)}», pero name es «{nombre}»")
    if not descripcion:
        hallazgos.append("Falta el campo description")
    elif len(descripcion) > 1024:
        hallazgos.append(f"description tiene {len(descripcion)} caracteres (máximo 1024)")
    if re.search(r"[<>]", descripcion):
        hallazgos.append("description contiene < o >")

    archivos = []
    for r, dirs, fs in os.walk(raiz):
        dirs[:] = [d for d in dirs if d not in {"__pycache__", ".git"}]
        archivos += [os.path.join(r, f) for f in fs if f.endswith((".md", ".py", ".txt", ".json", ".html"))]
    citados = set()
    for f in archivos:
        for ref in re.findall(r"`((?:references|assets|scripts)/[\w./-]+)`", open(f, encoding="utf-8").read()):
            citados.add(ref.rstrip("."))
    for ref in sorted(citados):
        if not os.path.exists(os.path.join(raiz, ref)):
            hallazgos.append(f"Archivo citado que no existe: {ref}")

    terminos = [t.strip() for t in a.prohibidas.split(",") if t.strip()]
    for f in archivos:
        contenido = sin_tildes(open(f, encoding="utf-8").read())
        for t in terminos:
            if re.search(rf"\b{re.escape(sin_tildes(t))}\b", contenido):
                hallazgos.append(f"Término prohibido «{t}» en {os.path.relpath(f, raiz)}")

    for h in hallazgos:
        print(f"HALLAZGO: {h}")
    print(f"Skill: {nombre or '?'} · archivos revisados: {len(archivos)} · citas comprobadas: {len(citados)} · hallazgos: {len(hallazgos)}")
    return 1 if hallazgos else 0


if __name__ == "__main__":
    sys.exit(main())
