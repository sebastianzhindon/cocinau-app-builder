#!/usr/bin/env python3
"""Comprueba que una página no tenga desplazamiento horizontal en anchos móviles.

Uso:
  python3 check_responsive.py URL [--anchos 320,360,375,390] [--alto 760]
         [--rutas /,/otra] [--capturas carpeta] [--json informe.json] [--chromium RUTA]

Código de salida: 0 todo correcto · 1 desbordes · 3 Playwright no disponible (no se simula el resultado).
Requiere: pip install playwright && playwright install chromium
"""
import argparse
import json
import os
import sys

JS = """() => {
  const w = innerWidth, malos = [];
  document.querySelectorAll('body *').forEach(el => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    let p = el.parentElement, recorta = false;
    while (p) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') { recorta = true; break; } p = p.parentElement; }
    const r = el.getBoundingClientRect();
    if (!recorta && r.width && r.right > w + 0.5) malos.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${String(el.className).split(' ')[0]} → ${Math.round(r.right)}px`);
  });
  return { scrollWidth: document.documentElement.scrollWidth, ancho: w, desbordes: malos.slice(0, 10) };
}"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("url")
    ap.add_argument("--anchos", default="320,360,375,390")
    ap.add_argument("--alto", type=int, default=760)
    ap.add_argument("--rutas", default="", help="rutas relativas separadas por comas")
    ap.add_argument("--capturas")
    ap.add_argument("--json")
    ap.add_argument("--chromium", help="ruta a un ejecutable de Chromium existente")
    ap.add_argument("--espera", type=int, default=600, help="ms de espera tras cargar (animaciones)")
    a = ap.parse_args()
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("Playwright no está instalado: comprobación PENDIENTE (no se simula el resultado).")
        sys.exit(3)
    rutas = [r for r in a.rutas.split(",") if r] or [""]
    anchos = [int(x) for x in a.anchos.split(",")]
    if a.capturas:
        os.makedirs(a.capturas, exist_ok=True)
    resultados, fallos = [], 0
    with sync_playwright() as p:
        nav = p.chromium.launch(executable_path=a.chromium) if a.chromium else p.chromium.launch()
        for w in anchos:
            pg = nav.new_page(viewport={"width": w, "height": a.alto})
            for r in rutas:
                url = a.url.rstrip("/") + r if r else a.url
                pg.goto(url)
                pg.wait_for_timeout(a.espera)
                res = pg.evaluate(JS)
                ok = res["scrollWidth"] <= w and not res["desbordes"]
                fallos += 0 if ok else 1
                res.update({"url": url, "ok": ok})
                resultados.append(res)
                print(f"{'OK   ' if ok else 'FALLA'} {w}px {url} scrollWidth={res['scrollWidth']} {res['desbordes'][:3]}")
                if a.capturas:
                    nombre = (r.strip("/").replace("/", "-") or "inicio")
                    pg.screenshot(path=os.path.join(a.capturas, f"{w}px-{nombre}.png"))
            pg.close()
        nav.close()
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            json.dump(resultados, f, ensure_ascii=False, indent=2)
    print(f"Comprobaciones: {len(resultados)} · con desborde: {fallos}")
    sys.exit(1 if fallos else 0)


if __name__ == "__main__":
    main()
