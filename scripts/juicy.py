# Сочная цветокоррекция фото клуба для главной: насыщенность (vibrance), контраст, свет в тёмных кадрах.
# python3 scripts/juicy.py → src/assets/juicy/*.jpg. Исходники не меняются.
import cv2, numpy as np, os, glob
SRC = 'src/assets/photos'; OUT = 'src/assets/juicy'
SKIP = {'app.jpg', 'dexbee.jpg', 'aerial.jpg'}
for p in sorted(glob.glob(SRC + '/*.jpg')):
    name = os.path.basename(p)
    if name in SKIP: continue
    im = cv2.imread(p).astype(np.float32) / 255
    lum = (im @ np.array([.114, .587, .299], np.float32))
    mean = float(lum.mean())
    # свет: тёмные кадры подтягиваем к средней яркости ~0.46
    if mean < 0.42:
        g = np.log(0.46) / np.log(max(mean, 0.05)); g = max(0.62, min(1.0, g))
        im = (im ** g).astype(np.float32)
    # мягкая S-кривая
    im = np.clip(im + 0.18 * (im - 0.5) * (1 - np.abs(im - 0.5) * 2), 0, 1).astype(np.float32)
    # vibrance: сильнее поднимаем слабонасыщенные
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
    s = hsv[..., 1]
    hsv[..., 1] = np.clip(s + (1 - s) * s * 0.9 + 0.04 * s, 0, 1)
    im = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    # чуть тепла в светах
    im[..., 2] = np.clip(im[..., 2] * 1.02, 0, 1); im[..., 0] = np.clip(im[..., 0] * 0.985, 0, 1)
    # резкость
    h, w = im.shape[:2]
    if w < 1000:
        im = cv2.resize(im, (int(w * 1.6), int(h * 1.6)), interpolation=cv2.INTER_LANCZOS4)
    b = cv2.GaussianBlur(im, (0, 0), 1.2)
    im = np.clip(im + (im - b) * 0.45, 0, 1)
    cv2.imwrite(os.path.join(OUT, name), (im * 255 + .5).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 92])
    print(name, round(mean, 2), im.shape[1])
