"""Swap the hand-drawn line icons on phone screens for Material Symbols (Rounded).

Icons are flat and filled with the text colour. Tab bar icons show the
outlined version normally and the filled version on the current tab.
Path data comes from the @material-symbols/svg-400 package (Apache 2.0),
installed with: npm install @material-symbols/svg-400
Run once; already-swapped icons are left alone.
"""
import glob
import re
import sys
from pathlib import Path

DESIGN = Path(__file__).resolve().parent.parent / 'design'
SRC = Path(sys.argv[1] if len(sys.argv) > 1 else 'node_modules/@material-symbols/svg-400/rounded')

STATIC = {  # old inline path -> Material name
    'M15 6l-6 6 6 6': 'arrow_back', 'M15 5l-7 7 7 7': 'arrow_back',
    'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6': 'receipt_long',
    'M12 4v11M7 11l5 5 5-5M5 20h14': 'download',
    'M12 7v5l3 3M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0': 'schedule',
    'M9 6l6 6-6 6': 'chevron_right', 'M5 12l4 4 10-10': 'check', 'M5 13l4 4 10-11': 'check',
    'M12 16V4M7 9l5-5 5 5M4 20h16': 'upload', 'M7 4l13 8-13 8z': 'play_arrow',
    'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3': 'mic',
    'M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6zM9 12l2 2 4-4': 'verified_user',
    'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z': 'dark_mode',
    'M15 7l-6.5 6.5a2 2 0 0 0 3 3L18 10a4 4 0 0 0-6-6l-6.5 6.5a6 6 0 0 0 9 9L20 14': 'attach_file',
    'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0': 'notifications',
    'M7 7h12l-3-3M17 17H5l3 3': 'swap_horiz',
    'M4 11h16a8 8 0 0 1-16 0zM8 7c0-1 1-1.5 1-3M12 7c0-1 1-1.5 1-3M16 7c0-1 1-1.5 1-3': 'restaurant',
    'M3 7h18v12H3zM3 11h18M7 15h3': 'payments', 'M6 3h9l4 4v14H6zM9 12h7M9 16h7': 'description',
    'M12 5v14M5 12h14': 'add', 'M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6z': 'shield',
    'M11 18a7 7 0 1 0 0-14a7 7 0 0 0 0 14zM20 20l-4-4': 'search',
    'M12 8v5M12 17h.01M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0': 'error',
}
WARN = 'M12 8v5M12 16v.5M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2'  # prefix match
DYNAMIC = {
    'M3 11l9-8 9 8M5 10v10h14V10': 'home', 'M4 5h16v11H9l-5 4z': 'chat', 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4': 'calendar_month',
    'M3 7h18v12H3zM3 11h18M7 15h3': 'payments', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z': 'grid_view',
    'M4 5h16v14H4zM8 12l3 3 5-6': 'fact_check', 'M6 3h9l4 4v14H6zM9 12h7M9 16h7': 'assignment',
    'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11': 'menu_book', 'M4 20V10M10 20V4M16 20v-7M2 20h20': 'bar_chart',
    'M12 7v5l3 3M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0': 'schedule', 'M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6zM9 12l2 2 4-4': 'verified_user',
    'M4 6h16v14H4zM4 10h16M10 13l4 4M14 13l-4 4': 'event_busy', 'M5 4h14v12H5zM5 10h14M8 19v-3M16 19v-3': 'directions_bus',
    'M4 5h16v11H9l-5 4zM9 10h6': 'rate_review', 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4': 'photo_library',
    'M12 8v5M12 17h.01M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0': 'error', 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z': 'menu_book',
    'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0': 'campaign', 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z': 'sick',
    'M5 12h.01M12 12h.01M19 12h.01': 'more_horiz',
    'M4 11h16a8 8 0 0 1-16 0zM8 7c0-1 1-1.5 1-3M12 7c0-1 1-1.5 1-3M16 7c0-1 1-1.5 1-3': 'restaurant',
    'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6': 'receipt_long', 'M4 8h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z': 'confirmation_number',
    'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4': 'settings',
}
_cache = {}


def mpath(name, fill=False):
    key = (name, fill)
    if key not in _cache:
        svg = (SRC / f'{name}{"-fill" if fill else ""}.svg').read_text()
        _cache[key] = ' '.join(re.findall(r'<path d="([^"]+)"', svg))
    return _cache[key]


def svg_attrs(attrs):
    """Line-icon attributes -> filled Material attributes, keeping size, label and colour."""
    m = re.search(r'stroke="([^"]+)"', attrs)
    colour = m.group(1) if m else 'currentColor'
    attrs = re.sub(r'\s(fill|stroke|stroke-width|stroke-linecap|stroke-linejoin)="[^"]*"', '', attrs)
    attrs = attrs.replace('viewBox="0 0 24 24"', 'viewBox="0 -960 960 960"')
    return attrs + f' fill="{colour}"'


def process(path):
    t = open(path, encoding='utf-8').read()
    o = t

    def static(m):
        attrs, inner = m.group(1), m.group(2)
        if 'viewBox="0 0 24 24"' not in attrs or 'stroke-dash' in inner:
            return m.group(0)
        mm = re.fullmatch(r'\s*<path d="([^"]+)"></path>\s*', inner)
        if mm and '{{' in mm.group(1):
            return f'<svg{svg_attrs(attrs)}>{inner}</svg>'
        if not mm:
            return m.group(0)
        d = mm.group(1)
        name = STATIC.get(d) or ('warning' if d.startswith(WARN) else None)
        if not name:
            return m.group(0)
        return f'<svg{svg_attrs(attrs)}><path d="{mpath(name)}"></path></svg>'
    t = re.sub(r'<svg\b([^>]*)>(.*?)</svg>', static, t, flags=re.S)

    def dyn(m):
        name = DYNAMIC.get(m.group(1))
        if not name:
            return m.group(0)
        return f"d: '{mpath(name)}', df: '{mpath(name, True)}'"
    t = re.sub(r"\bd: '([^']+)'", dyn, t)
    t = t.replace("icon: 'M4 12a8 8 0 0 1 14-5l2-2v6h-6l2-2a5 5 0 1 0 1 6'", "icon: '" + mpath('sync') + "'")
    t = re.sub(r"icon: 'M12 8v5M12 16v\.5M10\.3 3\.9[^']*'", "icon: '" + mpath('warning') + "'", t)
    # current tab shows the filled icon
    t = t.replace("].map((t) => ({ ...t, badge:", "].map((t) => ({ ...t, d: t.label === active ? t.df : t.d, badge:")
    if t != o:
        open(path, 'w', encoding='utf-8').write(t)
        return True
    return False


if __name__ == '__main__':
    files = [f for f in sorted(glob.glob(str(DESIGN / '*.dc.html'))) if Path(f).name.startswith(('X', 'Parent', 'T', 'A'))]
    print(sum(process(f) for f in files), 'screens updated')
