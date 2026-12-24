"""ポートフォリオ（AMZ-jpcslr/Portfolio）の素材を、README用に小さくして assets/source/ へ保存します。

イラスト・作品画面の縮小、ツールのアイコンのコピー、見出し用フォント（Klee One）のサブセット化を行います。
画像を差し替えたときと、profile.json の名前・強みの一文を変えたときに手動で実行します。
    pip install pillow fonttools brotli
    python3 scripts/prepare-images.py ../Portfolio/site
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path
from PIL import Image

site = Path(sys.argv[1])
root = Path(__file__).resolve().parent.parent
out = root / 'assets' / 'source'
out.mkdir(parents=True, exist_ok=True)

def save(src, name, size, crop=None, quality=82, align=.5):
    im = Image.open(site / src)
    if crop:  # 指定の縦横比で上寄せに切り抜く（align は左右の位置。0 が左端）
        w, h = im.size
        tw = min(w, int(h * crop))
        th = int(tw / crop)
        left = int((w - tw) * align)
        im = im.crop((left, 0, left + tw, th))
    im.thumbnail(size, Image.LANCZOS)
    im.save(out / name, 'WEBP', quality=quality, method=6)
    print(name, im.size, (out / name).stat().st_size)

save('assets/workshop/working.webp', 'working.webp', (440, 550), quality=84)
save('assets/workshop/guide.webp', 'guide.webp', (360, 347), quality=84)
works = {
    'ssd': 'assets/works/ssd.webp',
    'mania': 'assets/works/mania.webp', 'career': 'assets/works/career.webp',
    'stream': 'assets/works/stream.webp', 'voice': 'interaction-demos/media/voice.jpg',
    'weather': 'assets/works/weather.webp', 'moral': 'recordings/media/moral.jpg',
    'proxy': 'recordings/media/proxy.jpg', 'soccer': 'recordings/media/soccer.jpg',
}
for slug, src in works.items():  # ポートフォリオの作品カードと同じ 3:2 の窓に合わせる
    save(src, f'work-{slug}.webp', (540, 360), crop=1.5, quality=74, align=0 if slug == 'ssd' else .5)

# ツールのアイコン（Devicon、MIT License）。ファイル名は「ツール名を小文字にして空白を除いたもの」です。
icons = out / 'icons'
icons.mkdir(exist_ok=True)
for src in sorted((site / 'notebook' / 'icons').iterdir()):
    if src.suffix == '.svg' and src.stem != 'github' or src.name == 'LICENSE.txt':
        shutil.copyfile(src, icons / src.name)
print('icons', len(list(icons.glob('*.svg'))))

# 見出し用フォント Klee One（SIL Open Font License）を、画像で使う文字だけに絞って埋め込めるようにします。
from fontTools import subset
from fontTools.ttLib import TTFont

klee = site / 'assets' / 'workshop' / 'notebook-klee.ttf'
shutil.copyfile(site / 'assets' / 'workshop' / 'Klee-One-OFL.txt', out / 'Klee-One-OFL.txt')
groups = json.loads(subprocess.run(['node', str(root / 'scripts' / 'generate.mjs'), '--font-chars'],
                                   check=True, capture_output=True, text=True).stdout)
cmap = TTFont(klee).getBestCmap()
record = {}
for group, text in groups.items():
    chars = ''.join(sorted(set(text)))
    missing = [c for c in chars if ord(c) not in cmap]
    if missing:
        print(f'warning: Klee One has no glyph for {"".join(missing)} ({group}); the viewer\'s own font is used for it')
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = []
    options.hinting = False
    options.desubroutinize = True
    options.name_IDs = [1, 2]
    options.notdef_outline = False
    font = subset.load_font(str(klee), options)
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=chars)
    subsetter.subset(font)
    target = out / f'klee-{group}.woff2'
    subset.save_font(font, str(target), options)
    record[group] = chars
    print(target.name, len(chars), target.stat().st_size)
(out / 'fonts.json').write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
