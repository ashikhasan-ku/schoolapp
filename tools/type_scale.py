"""Apply the agreed type scale to every screen.

Phone (parent and staff): title 18 bold, body 15, caption 13, plus one
display size (28) used only for big numbers and codes.
Admin: title 20 bold, body 14, caption 12, display 28.

Weights collapse to three: 400 (reading), 600 (names, values, buttons),
700 (titles and display numbers only). The font becomes the device's own
UI font (SF on Apple, Segoe UI on Windows, Roboto on Android); Hind
Siliguri stays for Bangla. Safe to run more than once.
"""
import glob
import re
from pathlib import Path

DESIGN = Path(__file__).resolve().parent.parent / 'design'
STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Hind Siliguri', 'Helvetica Neue', Arial, sans-serif"
FONT_LINK = '<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&amp;display=swap" rel="stylesheet">'
GREY = ('636366', '8E8E93', 'AEAEB2', 'rgba(255,255,255,0.8', 'rgba(255,255,255,0.7')


def is_phone(name):
    return name.startswith(('X', 'Parent', 'T'))


def new_size(px, tag, phone, block):
    if phone:
        if tag == 'h1' or (tag != 'h1' and 24 <= px and tag in ('h2', 'h3')):
            return 18
        if px >= 24:
            return 28
        if px >= 17:
            return 18
        if px >= 14:
            return 15
        return 13
    if tag in ('h1', 'h2'):
        return 20 if px >= 17 else 14
    if px >= 24:
        return 28
    if px >= 17:
        return 20
    if px >= 14:
        return 14
    if px == 13:
        return 12 if any(g in block for g in GREY) else 14
    return 12


def buttonish(block):
    return ('cursor: pointer' in block or 'cursor:pointer' in block or 'min-height' in block
            or ('background' in block and 'border-radius' in block))


def fix_block(block, tag, phone):
    """block is the text of one style attribute or one CSS rule body."""
    m = re.search(r'font-size:\s*(\d+)px', block)
    size = None
    if m:
        size = new_size(int(m.group(1)), tag, phone, block)
        block = block[:m.start()] + f'font-size: {size}px' + block[m.end():]
    title = size in (18, 20, 28) if phone else size in (20, 28)

    def weight(mw):
        w = int(mw.group(1))
        if title:
            nw = 700 if w >= 500 else w
        elif w >= 700:
            nw = 600
        elif w == 500:
            nw = 600 if buttonish(block) else 400
        elif w == 600 and size in ((13,) if phone else (12,)) and not buttonish(block):
            nw = 400  # captions and kickers read as regular; colour carries the meaning
        else:
            nw = w
        return f'font-weight: {nw}' if ' ' in mw.group(0) else f'font-weight:{nw}'
    block = re.sub(r'font-weight:\s*(\d+)', weight, block)
    # decorative tracking and Inter-only features go
    block = re.sub(r'\s*letter-spacing:\s*-[0-9.]+em;?', '', block)
    block = re.sub(r"font-feature-settings:'cv11','ss03'", 'font-feature-settings:normal', block)
    block = re.sub(r"font-family:\s*[^;\"]*Inter[^;\"]*", 'font-family: ' + STACK, block)
    return block


def process(path):
    name = Path(path).name
    phone = is_phone(name)
    t = open(path, encoding='utf-8').read()
    o = t
    t = re.sub(r'<link href="https://fonts\.googleapis\.com/css2\?family=Inter[^"]*" rel="stylesheet">', FONT_LINK, t)

    # helmet CSS rules
    def css(m):
        return m.group(1) + fix_block(m.group(2), 'css', phone) + '}'
    t = re.sub(r'(<style>.*?</style>)', lambda s: re.sub(r'([^{}]+\{)([^{}]*)\}', css, s.group(1)), t, flags=re.S)
    t = t.replace('h1,h2,h3{letter-spacing:-0.022em}', '')
    t = re.sub(r"-apple-system, BlinkMacSystemFont, 'Inter', 'Hind Siliguri', system-ui, sans-serif", STACK, t)

    # inline styles, aware of the tag they sit on
    def tag(m):
        return m.group(1) + fix_block(m.group(2), m.group(3) or '', phone) + '"'
    t = re.sub(r'(<([a-z0-9]+)\b[^<>]*?\sstyle=")([^"]*)"', lambda m: m.group(1) + fix_block(m.group(3), m.group(2), phone) + '"', t)
    if t != o:
        open(path, 'w', encoding='utf-8').write(t)
        return True
    return False


if __name__ == '__main__':
    changed = [Path(f).name for f in sorted(glob.glob(str(DESIGN / '*.dc.html'))) if Path(f).name not in ('FlowMap.dc.html', 'Main.dc.html') and process(f)]
    print(len(changed), 'screens updated')
