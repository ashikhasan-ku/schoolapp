"""Turn floating cards into flat, full-width sections on phone screens.

Marks, in the screen source:
  data-flat="1" on the scrolling page   -> grey page, 8px gaps, no side padding
  data-bar="1"  on the page header      -> sticky white app bar with the title
  data-sec="1"  on each card            -> full-width white section, no shadow
The look itself lives in design/theme.css ("Flat sections"). Logins and
full-screen moments (alert, payment done, guide) keep their own layout.
Safe to run more than once.
"""
import glob
import re
from pathlib import Path

DESIGN = Path(__file__).resolve().parent.parent / 'design'
SKIP = {'XLogin', 'TLogin', 'XAlert', 'ParentPayment', 'XGuide', 'XAdminComms', 'XChat'}
CARD_CLASSES = None


def card_classes(t):
    """Classes whose helmet CSS draws a card."""
    out = set()
    for m in re.finditer(r'\.([a-z0-9_-]+)\{([^}]*)\}', t):
        body = m.group(2)
        if 'sd-card' in body or ('background:var(--bFFFFFF)' in body and 'border-radius' in body):
            out.add(m.group(1))
    return out


def is_card(tag_text, classes):
    s = re.search(r'style="([^"]*)"', tag_text)
    style = s.group(1) if s else ''
    c = re.search(r'class="([^"]*)"', tag_text)
    cls = set(c.group(1).split()) if c else set()
    if tag_text.startswith('<button') and 'box-shadow: var(--sd-card)' not in style and 'text-align: left' not in style:
        return False
    if cls & classes:
        return True
    if 'box-shadow: var(--sd-card)' in style:
        return True
    return 'background: var(--bFFFFFF)' in style and re.search(r'border-radius: (1[2-9]|2\d)px', style) is not None


def element_end(t, start):
    """Index just after the element that opens at t[start] (simple tag-depth walk)."""
    m = re.match(r'<([a-zA-Z0-9-]+)', t[start:])
    name = m.group(1)
    depth = 0
    for tm in re.finditer(r'<(/?)([a-zA-Z0-9-]+)\b[^>]*?(/?)>', t[start:]):
        if tm.group(2) != name:
            continue
        if tm.group(1):
            depth -= 1
        elif not tm.group(3):
            depth += 1
        if depth == 0:
            return start + tm.end()
    return len(t)


def add_attr(tag_text, attr):
    if attr.split('=')[0] in tag_text:
        return tag_text
    return re.sub(r'^<([a-zA-Z0-9-]+)', lambda m: f'<{m.group(1)} {attr}', tag_text, count=1)


def process(path):
    name = Path(path).name.replace('.dc.html', '')
    if name in SKIP or not name.startswith(('X', 'Parent', 'T')):
        return False
    t = open(path, encoding='utf-8').read()
    o = t
    sm = re.search(r'<div (?:data-flat="1" )?class="scroll"[^>]*>', t)
    if not sm:
        return False
    t = t[:sm.start()] + add_attr(sm.group(0), 'data-flat="1"') + t[sm.end():] if 'data-flat' not in sm.group(0) else t
    sm = re.search(r'<div [^>]*class="scroll"[^>]*>', t)
    body_start = sm.end()

    # header: first element of the page, if it holds (or is) the title
    fm = re.search(r'<(?!/)([a-zA-Z0-9-]+)\b[^>]*>', t[body_start:])
    first = body_start + fm.start()
    end = element_end(t, first)
    chunk = t[first:end]
    if 'data-bar' not in t:
        if fm.group(1) == 'h1':
            t = t[:first] + '<div data-bar="1">' + chunk + '</div>' + t[end:]
        elif '<h1' in chunk and fm.group(1) in ('div', 'header'):
            tag_end = first + t[first:].index('>') + 1
            t = t[:first] + add_attr(t[first:tag_end], 'data-bar="1"') + t[tag_end:]
        elif fm.group(1) == 'a' and 'Back' in chunk:
            nm = re.search(r'<h1\b', t[end:end + 400])
            if nm:
                h1s = end + nm.start()
                h1e = element_end(t, h1s)
                if not t[end:h1s].strip():
                    t = t[:first] + '<div data-bar="1">' + chunk + t[h1s:h1e] + '</div>' + t[h1e:]

    # cards -> sections
    classes = card_classes(t)

    def mark(m):
        return add_attr(m.group(0), 'data-sec="1"') if is_card(m.group(0), classes) else m.group(0)
    head, rest = t[:body_start], t[body_start:]
    rest = re.sub(r'<(div|section|article|a|label|form|details|aside|button)\b[^>]*>', mark, rest)
    t = head + rest
    if t != o:
        open(path, 'w', encoding='utf-8').write(t)
        return True
    return False


if __name__ == '__main__':
    files = sorted(glob.glob(str(DESIGN / '*.dc.html')))
    done = [Path(f).name for f in files if process(f)]
    print(len(done), 'screens flattened')
