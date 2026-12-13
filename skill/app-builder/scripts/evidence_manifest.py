#!/usr/bin/env python3
"""Genera un manifiesto de evidencias con huella SHA-256, tamaño y fecha de cada archivo.

Permite comprobar después que las evidencias citadas en un informe no se modificaron.

Uso:
  python3 evidence_manifest.py CARPETA [--salida MANIFIESTO.md] [--verificar MANIFIESTO.md]

Con --verificar compara la carpeta con un manifiesto anterior y lista archivos cambiados, nuevos o ausentes.
Código de salida: 0 correcto · 1 diferencias al verificar · 2 error de uso.
Solo usa la biblioteca estándar.
"""
import argparse
import datetime
import hashlib
import os
import re
import sys

IGNORAR = {".git", "node_modules", "__pycache__", ".DS_Store"}


def huellas(carpeta, excluir=None):
    filas = []
    for raiz, dirs, archivos in os.walk(carpeta):
        dirs[:] = sorted(d for d in dirs if d not in IGNORAR)
        for nombre in sorted(archivos):
            if nombre in IGNORAR:
                continue
            ruta = os.path.join(raiz, nombre)
            if excluir and os.path.abspath(ruta) == os.path.abspath(excluir):
                continue
            h = hashlib.sha256()
            with open(ruta, "rb") as f:
                for bloque in iter(lambda: f.read(65536), b""):
                    h.update(bloque)
            filas.append((os.path.relpath(ruta, carpeta).replace(os.sep, "/"), os.path.getsize(ruta), h.hexdigest()))
    return filas


def leer_manifiesto(ruta):
    filas = {}
    for linea in open(ruta, encoding="utf-8"):
        m = re.match(r"^\| `(.+?)` \| (\d+) \| `([0-9a-f]{64})` \|$", linea.strip())
        if m:
            filas[m.group(1)] = m.group(3)
    return filas


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("carpeta")
    ap.add_argument("--salida", help="archivo Markdown de salida (por defecto, la salida estándar)")
    ap.add_argument("--verificar", help="manifiesto anterior con el que comparar")
    a = ap.parse_args()
    if not os.path.isdir(a.carpeta):
        print(f"Error de uso: {a.carpeta} no es una carpeta", file=sys.stderr)
        return 2
    excluir = a.salida or a.verificar
    filas = huellas(a.carpeta, excluir=excluir)
    if a.verificar:
        antes = leer_manifiesto(a.verificar)
        ahora = {r: h for r, _, h in filas}
        cambiados = [r for r in ahora if r in antes and antes[r] != ahora[r]]
        nuevos = [r for r in ahora if r not in antes]
        ausentes = [r for r in antes if r not in ahora]
        for etiqueta, lista in (("CAMBIADO", cambiados), ("NUEVO", nuevos), ("AUSENTE", ausentes)):
            for r in lista:
                print(f"{etiqueta}: {r}")
        print(f"Archivos: {len(ahora)} · cambiados: {len(cambiados)} · nuevos: {len(nuevos)} · ausentes: {len(ausentes)}")
        return 1 if (cambiados or nuevos or ausentes) else 0
    ahora = datetime.datetime.now().astimezone().isoformat(timespec="seconds")
    lineas = [
        "# Manifiesto de evidencias",
        "",
        f"Carpeta: `{a.carpeta}` · generado: {ahora} · archivos: {len(filas)}",
        "",
        "Comprobar más tarde: `python3 evidence_manifest.py CARPETA --verificar ESTE_ARCHIVO.md`",
        "",
        "| Archivo | Bytes | SHA-256 |",
        "|---|---|---|",
    ] + [f"| `{r}` | {t} | `{h}` |" for r, t, h in filas]
    texto = "\n".join(lineas) + "\n"
    if a.salida:
        open(a.salida, "w", encoding="utf-8").write(texto)
        print(f"Manifiesto: {a.salida} ({len(filas)} archivos)")
    else:
        sys.stdout.write(texto)
    return 0


if __name__ == "__main__":
    sys.exit(main())
