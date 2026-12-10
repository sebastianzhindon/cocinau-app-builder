"""Genera movil/src/componentes/imagenes.js: las ilustraciones, íconos y logotipo de CocinaU como PNG en base64.

Por qué: Expo Snack (SDK 58) no logró resolver react-native-svg 15.16.x. Las imágenes PNG embebidas
como data URI funcionan con <Image> sin dependencias. Los dibujos originales (react-native-svg) se
conservan en fuente-svg/ y son la fuente de verdad: se rasterizan aquí a 3x (íconos) o 480 px (platos).

Requisitos: movil/node_modules instalado (con react-native-svg, solo para este script), Playwright
(chromium), Pillow, numpy y scikit-learn. Uso:  python herramientas/imagenes/generar.py
"""
import base64, http.server, json, os, shutil, socketserver, subprocess, sys, tempfile, threading
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from cuantizar import png8

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
MOVIL = RAIZ / 'movil'
SALIDA = MOVIL / 'src' / 'componentes' / 'imagenes.js'

def main():
    tmp = Path(tempfile.mkdtemp(prefix='cocinau-img-'))
    (tmp / 'src' / 'componentes').mkdir(parents=True)
    os.symlink(MOVIL / 'node_modules', tmp / 'node_modules')
    shutil.copy(MOVIL / 'src' / 'tema.js', tmp / 'src' / 'tema.js')
    for f in (AQUI / 'fuente-svg').glob('*.js'):
        shutil.copy(f, tmp / 'src' / 'componentes' / f.name)
    shutil.copy(AQUI / 'galeria-App.js', tmp / 'App.js')
    shutil.copy(MOVIL / 'babel.config.js', tmp)
    (tmp / 'index.js').write_text("import { registerRootComponent } from 'expo'\nimport App from './App'\nregisterRootComponent(App)\n")
    (tmp / 'package.json').write_text('{"name":"galeria","version":"1.0.0","main":"index.js","private":true}')
    (tmp / 'app.json').write_text(json.dumps({'expo': {'name': 'galeria', 'slug': 'galeria', 'web': {'favicon': str(MOVIL / 'assets' / 'favicon.png')}}}))
    env = {**os.environ, 'CI': '1', 'EXPO_OFFLINE': '1'}
    subprocess.run(['npx', 'expo', 'export', '-p', 'web', '--output-dir', 'dist'], cwd=tmp, env=env, check=True)

    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **k): super().__init__(*a, directory=str(tmp / 'dist'), **k)
        def log_message(self, *a): pass
    srv = socketserver.TCPServer(('127.0.0.1', 0), H); puerto = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()

    from playwright.sync_api import sync_playwright
    png = tmp / 'png'; png.mkdir()
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(device_scale_factor=3, viewport={'width': 1200, 'height': 1600})
        pg.goto(f'http://127.0.0.1:{puerto}'); pg.wait_for_selector('[data-testid="sarten-cuerpo"]')
        pg.add_style_tag(content='html,body,#root{background:transparent!important}'); pg.wait_for_timeout(400)
        ids = pg.eval_on_selector_all('[data-testid]', 'els=>els.map(e=>e.dataset.testid)')
        for i in ids:
            pg.locator(f'[data-testid="{i}"]').screenshot(path=str(png / f'{i}.png'), omit_background=True)
        b.close()
    srv.shutdown()

    from PIL import Image
    import io
    grupos = {'ICONOS': {}, 'PLATOS': {}, 'MARCA': {}}
    for f in sorted(png.glob('*.png')):
        n = f.stem
        if n.startswith('ico-'):
            im = Image.open(f); a = im.getchannel('A')
            out = Image.merge('LA', (Image.new('L', im.size, 0), a)); buf = io.BytesIO(); out.save(buf, 'PNG', optimize=True)
            datos, grupo, clave = buf.getvalue(), 'ICONOS', n[4:]
        else:
            datos = png8(str(f))
            grupo, clave = ('PLATOS', n[6:]) if n.startswith('plato-') else ('MARCA', n)
        grupos[grupo][clave] = 'data:image/png;base64,' + base64.b64encode(datos).decode()
    lineas = ['// GENERADO por herramientas/imagenes/generar.py a partir de los dibujos originales (herramientas/imagenes/fuente-svg/).',
              '// No editar a mano. PNG embebidos (data URI) para no depender de react-native-svg en Expo Snack.']
    for g, d in grupos.items():
        lineas.append(f'export const {g} = {{')
        lineas += [f"  {json.dumps(k)}: '{v}'," for k, v in d.items()]
        lineas.append('}')
    SALIDA.write_text('\n'.join(lineas) + '\n')
    print('imagenes.js:', {g: len(d) for g, d in grupos.items()}, f'{SALIDA.stat().st_size // 1024} KB')
    shutil.rmtree(tmp)

if __name__ == '__main__':
    main()
