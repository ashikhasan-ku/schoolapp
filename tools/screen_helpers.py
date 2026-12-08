"""Small helpers for hand-editing phone screens."""
import re
SRC = '/home/claude/work/mi/node_modules/@material-symbols/svg-400/rounded/'


def path(name):
    return ' '.join(re.findall(r'd="([^"]+)"', open(SRC + name + '.svg').read()))


def ic(name, size=24, colour='currentColor'):
    return f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 -960 960 960" fill="{colour}"><path d="{path(name)}"></path></svg>'


CHEV = ic('chevron_right', 20, 'var(--t8E8E93)')
ROW = 'display: flex; align-items: center; gap: 14px; min-height: 64px; padding: 10px 0; color: inherit; text-decoration: none'
LINE = 'border-top: 1px solid var(--lE5E5EA)'


def body_bounds(t):
    s = t.index('class="scroll"')
    s = t.index('>', s) + 1
    e = t.index('  <nav aria-label="Main"') if '  <nav aria-label="Main"' in t else None
    return s, e


def sub1(t, a, b):
    assert a in t, a[:80]
    return t.replace(a, b, 1)
