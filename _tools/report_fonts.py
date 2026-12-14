"""Run with python3 and fonttools, passing the local brand font directory."""
import hashlib, html, re, sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1])
pages = [root/'index.html', *sorted(root.glob('20??-*/index.html'))]
text = html.unescape(''.join(re.sub(r'<!--.*?-->', '', p.read_text(), flags=re.S) for p in pages))
han = set(re.findall('[\u3000-\u303f\u3400-\u9fff\uff01-\uff60]', text))
latin = set(re.findall('[A-Za-z0-9]', text + text.upper()))
css = root/'assets/report-fonts.css'
style = css.read_text()
for name, file, chars in [
    ('bala-light','balabala-light.ttf',latin),
    ('bala-regular','balabala-Regular.ttf',latin),
    ('lanting','FZLTHJW.TTF',han),
    ('lanting-medium','FZLTZHJW.TTF',han)
]:
    font = TTFont(source/file, recalcTimestamp=False)
    codes = set(map(ord,chars))
    wanted = codes.intersection(font.getBestCmap())
    sub = subset.Subsetter()
    sub.populate(unicodes=wanted)
    sub.subset(font)
    font.flavor = 'woff'
    target = root/'assets/fonts'/(name+'.woff')
    font.save(target)
    assert wanted == set(TTFont(target).getBestCmap())
    print(name,len(wanted),target.stat().st_size,'fallback', ''.join(map(chr, sorted(codes-wanted))))
    rev = hashlib.sha256(target.read_bytes()).hexdigest()[:10]
    style = re.sub(re.escape(name+'.woff')+r'\?v=[0-9a-f]+(?=")', name+'.woff?v='+rev, style)
css.write_text(style)
version = hashlib.sha256(style.encode()).hexdigest()[:10]
for page in pages:
    updated, count = re.subn(r'report-fonts\.css(?:\?v=[0-9a-f]+)?(?=")', 'report-fonts.css?v='+version, page.read_text())
    assert count == 1
    page.write_text(updated)
