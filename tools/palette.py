"""Collapse the colour tokens in design/theme.css to one small palette.

Every screen paints with tokens named after their original colour
(--bXXXXXX backgrounds, --tXXXXXX text, --lXXXXXX lines). This keeps the
token names, so no screen changes, and points each one at a role:

  ink, secondary text, tertiary (icons, disabled), page, surface, fill,
  line, accent (indigo), accent tint, red, red tint, green, green tint.

Amber, rose, blue and teal are retired: warnings read as secondary text or
red, highlights as the accent. Safe to run more than once.
"""
import re
from pathlib import Path

THEME = Path(__file__).resolve().parent.parent / 'design' / 'theme.css'

# role: (light, dark)
ROLE = {
    'ink': ('#1D1D1F', '#F5F5F7'), 'ink-bg': ('#1D1D1F', '#3A3A3C'),
    'sec': ('#636366', '#AEAEB2'), 'ter': ('#8E8E93', '#8E8E93'), 'off': ('#AEAEB2', '#636366'),
    'page': ('#F2F2F5', '#000000'), 'surface': ('#FFFFFF', '#1C1C1E'), 'fill': ('#F2F2F7', '#2C2C2E'),
    'fill2': ('#E5E5EA', '#3A3A3C'), 'line': ('#E5E5EA', '#38383A'), 'line2': ('#D1D1D6', '#48484A'),
    'accent': ('#4F46E5', '#4F46E5'), 'accent-t': ('#4F46E5', '#A5A0F5'), 'tint': ('#EEF0FF', '#1D1F45'),
    'red': ('#D70015', '#D70015'), 'red-t': ('#D70015', '#FF6B6B'), 'red-tint': ('#FFEFEE', '#3F1A18'),
    'green': ('#1E7B34', '#1E7B34'), 'green-t': ('#1E7B34', '#6FD38A'), 'green-tint': ('#E8F6EC', '#183E23'),
    'badge': ('#FF3B30', '#FF453A'), 'white': ('#FFFFFF', '#FFFFFF'), 'ondark': ('#D1D1D6', '#D1D1D6'), 'onaccent': ('#E0E7FF', '#E0E7FF'),
}

B = {  # backgrounds
    '1D1D1F': 'ink-bg', '1E7B34': 'green', '34C759': 'green', '3730A3': 'accent', '4F46E5': 'accent',
    '636366': 'sec', '8E8E93': 'ter', 'A34700': 'red', 'A35F00': 'ter', 'AEAEB2': 'off', 'BE185D': 'accent',
    'BFE5CB': 'green-tint', 'D1D1D6': 'line2', 'D70015': 'red', 'E3E3E8': 'fill2', 'E4E6EE': 'fill',
    'E6F4FA': 'fill', 'E8F6EC': 'green-tint', 'E9EAF4': 'fill', 'E9EFEA': 'fill', 'ECEBF6': 'fill',
    'EDEDF2': 'fill', 'EEF0FF': 'tint', 'F0F0F4': 'fill', 'F1EEE9': 'fill', 'F5D9A8': 'fill', 'F5F5FF': 'tint',
    'F6F6F9': 'page', 'F7F7FA': 'fill', 'FAFAFC': 'fill', 'FDF2F8': 'tint', 'FF3B30': 'badge', 'FF9500': 'red',
    'FFEFEE': 'red-tint', 'FFF4E5': 'fill', 'FFF9F0': 'fill', 'FFFFFF': 'surface',
}
T = {  # text
    '0071A4': 'accent-t', '1B6B30': 'green-t', '1D1D1F': 'ink', '1E7B34': 'green-t', '3730A3': 'accent-t',
    '3A3A3C': 'ink', '4F46E5': 'accent-t', '636366': 'sec', '8A3B00': 'sec', '8E8E93': 'ter', '9D174D': 'accent-t',
    'A34700': 'sec', 'AEAEB2': 'off', 'B3261E': 'red-t', 'BE185D': 'accent-t', 'BFE5CB': 'white', 'C7D2FE': 'onaccent',
    'D1D1D6': 'ondark', 'D70015': 'red-t', 'E0E7FF': 'onaccent', 'EEF0FF': 'white', 'FCD34D': 'white', 'FDF2F8': 'white',
    'FFEFEE': 'white',
}
L = {  # lines
    '1D1D1F': 'ink', '1E7B34': 'green', '4F46E5': 'accent', '9FC6FF': 'line', 'A34700': 'line', 'AEAEB2': 'line2',
    'BE185D': 'accent', 'BFE5CB': 'line', 'C7C7CC': 'line2', 'D1D1D6': 'line2', 'D70015': 'red', 'E3D3CE': 'line',
    'E3E3E8': 'line', 'E5E5EA': 'line', 'F0F0F4': 'line', 'F5D9A8': 'line', 'F7C5C1': 'line', 'FBCFE8': 'line',
    'FFFFFF': 'line',
}


def value(prefix, hx, dark):
    table = {'b': B, 't': T, 'l': L}[prefix]
    role = table.get(hx)
    if role is None:
        return None
    return ROLE[role][1 if dark else 0]


def run():
    css = THEME.read_text()
    out = []
    for line in css.split('\n'):
        dark = line.startswith('html[data-theme=dark]')
        def sub(m):
            v = value(m.group(1), m.group(2), dark)
            return f'--{m.group(1)}{m.group(2)}:{v or m.group(3)}'
        line = re.sub(r'--([btl])([0-9A-F]{6}):(#[0-9A-Fa-f]{3,8})', sub, line)
        if not dark:
            line = line.replace('--sd-bar:rgba(250,250,252,0.94)', '--sd-bar:rgba(255,255,255,0.96)')
        out.append(line)
    THEME.write_text('\n'.join(out))
    used = set(re.findall(r'--[btl][0-9A-F]{6}:(#[0-9A-Fa-f]{6})', THEME.read_text().split('\n')[1]))
    print('light colours now in use:', len(used), sorted(used))


if __name__ == '__main__':
    run()
