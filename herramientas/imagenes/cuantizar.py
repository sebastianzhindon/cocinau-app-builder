import sys, io, numpy as np
from PIL import Image
from sklearn.cluster import MiniBatchKMeans
def png8(path, k=256):
    im = np.asarray(Image.open(path).convert('RGBA')).astype(np.float32)
    h, w, _ = im.shape
    px = im.reshape(-1, 4)
    # premultiplicado para que los bordes semitransparentes no ensucien la paleta
    a = px[:, 3:4] / 255.0
    feat = np.concatenate([px[:, :3] * a, px[:, 3:4]], 1)
    vis = px[:, 3] > 0
    km = MiniBatchKMeans(n_clusters=k - 1, batch_size=8192, n_init=3, random_state=0, max_iter=200).fit(feat[vis][::2])
    cent = km.cluster_centers_
    lab = np.zeros(len(px), np.int32)
    lab[vis] = km.predict(feat[vis]) + 1
    ca = np.clip(cent[:, 3:4], 1, 255)
    rgb = np.clip(cent[:, :3] / (ca / 255.0), 0, 255)
    pal = np.vstack([[0, 0, 0, 0], np.hstack([rgb, cent[:, 3:4]])]).round().astype(np.uint8)
    out = Image.fromarray(lab.reshape(h, w).astype(np.uint8), 'P')
    out.putpalette(pal[:, :3].flatten().tolist())
    out.info['transparency'] = bytes(pal[:, 3].tolist())
    b = io.BytesIO(); out.save(b, 'PNG', optimize=True, transparency=bytes(pal[:, 3].tolist()))
    return b.getvalue()
if __name__ == '__main__':
    for p in sys.argv[2:]:
        open(sys.argv[1] + '/' + p.split('/')[-1], 'wb').write(png8(p))
