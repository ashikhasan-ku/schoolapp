"""Illustrated, gently animated profile pictures for the Sunnydale demo.

Writes one SVG per person to design/avatars/<slug>.svg, plus the lunch
illustration to design/photos/lunch.svg. Each face blinks now and then
(and stays still for people who ask for reduced motion), so the app feels
alive without using real photos of real children.

Run: python3 tools/make_avatars.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / 'design'
AV = ROOT / 'avatars'
AV.mkdir(exist_ok=True)

SKIN = {'a': '#8D5524', 'b': '#A0673C', 'c': '#C68642', 'd': '#B97A4B', 'e': '#E0AC69', 'f': '#7A4A2A'}
HAIR = {'k': '#1B1210', 'b': '#3A2418', 'g': '#9A948C', 'w': '#C9C3BA'}
BG = ['#E8E5FF', '#DDEFE3', '#FDE8D8', '#E3EEF9', '#F6E3EC', '#EFEBDD', '#E0F2F1', '#F3E8FF']

# name: (kind, skin, hair colour, clothes, extras)
# kind: girl, boy, woman, hijab, man
PEOPLE = {
    # children
    'Aanya Rahman': ('girl', 'c', 'k', 'uniform', ''), 'Rayan Rahman': ('boy', 'c', 'k', 'uniform', ''),
    'Arif Karim': ('boy', 'b', 'k', 'uniform', ''), 'Fahim Uddin': ('boy', 'a', 'k', 'uniform', ''),
    'Ishrat Jahan': ('girl', 'd', 'b', 'uniform', ''), 'Labiba Sultana': ('girl', 'b', 'k', 'uniform', 'braid'),
    'Mahir Chowdhury': ('boy', 'e', 'b', 'uniform', ''), 'Maliha Akter': ('girl', 'a', 'k', 'uniform', 'braid'),
    'Nafis Ahmed': ('boy', 'c', 'k', 'uniform', 'glasses'), 'Nusrat Jahan': ('girl', 'e', 'k', 'uniform', ''),
    'Rafsan Kabir': ('boy', 'd', 'k', 'uniform', ''), 'Riya Das': ('girl', 'c', 'k', 'uniform', 'braid'),
    'Samira Islam': ('girl', 'b', 'b', 'uniform', ''), 'Sadman Sakib': ('boy', 'f', 'k', 'uniform', ''),
    'Tahmid Hasan': ('boy', 'c', 'b', 'uniform', ''), 'Tasnim Ara': ('girl', 'd', 'k', 'uniform', 'braid'),
    'Zayan Ahmed': ('boy', 'e', 'k', 'uniform', 'glasses'),
    # adults
    'Nadia Rahman': ('hijab', 'c', 'k', '#7C3AED', ''), 'Karim Rahman': ('man', 'c', 'k', '#2563EB', 'beard'),
    'Salma Begum': ('hijab', 'd', 'g', '#0F766E', ''), 'Rafiq Hasan': ('man', 'b', 'k', '#475569', 'glasses'),
    'Jamal Mia': ('man', 'a', 'k', '#B45309', 'cap'), 'Farzana Ahmed': ('woman', 'c', 'k', '#BE185D', ''),
    'Imran Hossain': ('man', 'e', 'b', '#0369A1', 'glasses'), 'Shahed Rahim': ('man', 'b', 'k', '#15803D', 'beard'),
    'Karim Hossain': ('man', 'd', 'k', '#334155', ''), 'Farhana Islam': ('hijab', 'b', 'k', '#DB2777', ''),
    'Rupa Akter': ('woman', 'a', 'k', '#EA580C', ''), 'Abdul Karim': ('man', 'b', 'g', '#1E40AF', 'beard cap'),
    'Tasnim Ahmed': ('hijab', 'e', 'k', '#4F46E5', ''),
}


def slug(name):
    return re.sub(r'[^a-z]+', '-', name.lower()).strip('-')


def avatar(name, kind, skin, hair, clothes, extra, i):
    sk, hr, bg = SKIN[skin], HAIR[hair], BG[i % len(BG)]
    kid = kind in ('girl', 'boy')
    delay = (i * 0.73) % 4
    hx, hy, hrad = 48, (46 if kid else 44), (19 if kid else 18)
    parts = []
    # clothes
    if clothes == 'uniform':
        parts.append('<path d="M14 96C14 74 30 66 48 66C66 66 82 74 82 96Z" fill="#F7F7F2"/>')
        parts.append('<path d="M24 96C24 78 34 70 40 69L48 84L56 69C62 70 72 78 72 96Z" fill="#24305E"/>')
        parts.append('<path d="M45 70H51L52 82L48 87L44 82Z" fill="#B91C1C"/>')
    else:
        parts.append(f'<path d="M12 96C12 74 30 66 48 66C66 66 84 74 84 96Z" fill="{clothes}"/>')
        parts.append('<path d="M40 67L48 78L56 67" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="2"/>')
    # back hair / hijab drape
    if kind == 'hijab':
        drape = {'#7C3AED': '#B9A6E8', '#0F766E': '#9CC9C2', '#DB2777': '#E7A9C6', '#4F46E5': '#B9C0EE'}.get(clothes, '#D6D3D1')
        parts.append(f'<path d="M{hx - 27} 96C{hx - 30} 60 {hx - 26} {hy - 30} {hx} {hy - 30}C{hx + 26} {hy - 30} {hx + 30} 60 {hx + 27} 96Z" fill="{drape}"/>')
    elif kind in ('woman', 'girl') and 'braid' not in extra:
        parts.append(f'<path d="M{hx - 22} {hy + 22}C{hx - 26} {hy - 10} {hx - 18} {hy - 24} {hx} {hy - 24}C{hx + 18} {hy - 24} {hx + 26} {hy - 10} {hx + 22} {hy + 22}Z" fill="{hr}"/>')
    # neck and head
    parts.append(f'<rect x="{hx - 6}" y="{hy + 12}" width="12" height="12" rx="4" fill="{sk}"/>')
    parts.append(f'<circle cx="{hx}" cy="{hy}" r="{hrad}" fill="{sk}"/>')
    # hair on top
    if kind == 'hijab':
        parts.append(f'<path d="M{hx - hrad - 3} {hy + 4}C{hx - hrad - 4} {hy - 26} {hx + hrad + 4} {hy - 26} {hx + hrad + 3} {hy + 4}C{hx + 12} {hy - 12} {hx - 12} {hy - 12} {hx - hrad - 3} {hy + 4}Z" fill="{drape}"/>')
    elif kind in ('girl', 'woman'):
        parts.append(f'<path d="M{hx - hrad - 1} {hy}C{hx - hrad - 2} {hy - 24} {hx + hrad + 2} {hy - 24} {hx + hrad + 1} {hy}C{hx + 8} {hy - 12} {hx - 6} {hy - 14} {hx - hrad - 1} {hy}Z" fill="{hr}"/>')
        if 'braid' in extra:
            for s in (-1, 1):
                parts.append(f'<circle cx="{hx + s * (hrad + 3)}" cy="{hy + 4}" r="6" fill="{hr}"/><circle cx="{hx + s * (hrad + 4)}" cy="{hy + 14}" r="5" fill="{hr}"/>')
    else:
        parts.append(f'<path d="M{hx - hrad} {hy - 2}C{hx - hrad - 1} {hy - 24} {hx + hrad + 1} {hy - 24} {hx + hrad} {hy - 2}C{hx + 12} {hy - 12} {hx - 6} {hy - 14} {hx - hrad} {hy - 2}Z" fill="{hr}"/>')
    if 'beard' in extra:
        parts.append(f'<path d="M{hx - 15} {hy + 4}C{hx - 14} {hy + 20} {hx + 14} {hy + 20} {hx + 15} {hy + 4}C{hx + 8} {hy + 12} {hx - 8} {hy + 12} {hx - 15} {hy + 4}Z" fill="{hr}" opacity=".9"/>')
    if 'cap' in extra:
        parts.append(f'<path d="M{hx - hrad} {hy - 6}C{hx - hrad} {hy - 26} {hx + hrad} {hy - 26} {hx + hrad} {hy - 6}Z" fill="#1E3A8A"/><path d="M{hx - 4} {hy - 7}H{hx + hrad + 10}Q{hx + hrad + 6} {hy - 3} {hx - 4} {hy - 4}Z" fill="#172554"/>')
    # face
    ey = hy - 1
    parts.append(f'<g class="blink" style="animation-delay:{delay:.2f}s"><ellipse cx="{hx - 7}" cy="{ey}" rx="2.2" ry="2.6" fill="#1B1210"/><ellipse cx="{hx + 7}" cy="{ey}" rx="2.2" ry="2.6" fill="#1B1210"/></g>')
    if 'glasses' in extra:
        parts.append(f'<g fill="none" stroke="#1F2937" stroke-width="1.6"><circle cx="{hx - 7}" cy="{ey}" r="5"/><circle cx="{hx + 7}" cy="{ey}" r="5"/><path d="M{hx - 2} {ey}H{hx + 2}"/></g>')
    parts.append(f'<path d="M{hx - 5} {hy + 8}Q{hx} {hy + 12} {hx + 5} {hy + 8}" stroke="#5A2E1E" stroke-width="1.8" fill="none" stroke-linecap="round"/>')
    parts.append(f'<circle cx="{hx - 11}" cy="{hy + 6}" r="3" fill="#F87171" opacity=".18"/><circle cx="{hx + 11}" cy="{hy + 6}" r="3" fill="#F87171" opacity=".18"/>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96" role="img" aria-label="{name}">'
            '<style>.blink{transform-box:fill-box;transform-origin:center;animation:b 5s infinite}'
            '@keyframes b{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}'
            '@media (prefers-reduced-motion: reduce){.blink{animation:none}}</style>'
            f'<clipPath id="c"><circle cx="48" cy="48" r="48"/></clipPath><g clip-path="url(#c)"><rect width="96" height="96" fill="{bg}"/>'
            + ''.join(parts) + '</g></svg>')


LUNCH = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" width="160" height="120" role="img" aria-label="Rice, dal and fish curry">
<style>.s{animation:st 3s ease-in-out infinite;opacity:0}.s2{animation-delay:1s}.s3{animation-delay:2s}
@keyframes st{0%{transform:translateY(6px);opacity:0}40%{opacity:.7}100%{transform:translateY(-14px);opacity:0}}
@media (prefers-reduced-motion: reduce){.s{animation:none;opacity:.5}}</style>
<rect width="160" height="120" fill="#F6EFE4"/>
<path d="M0 86H160V120H0Z" fill="#E9DCC6"/>
<g fill="none" stroke="#9CA3AF" stroke-width="3" stroke-linecap="round">
<path class="s" d="M62 30q-5-7 0-14q5-7 0-14"/><path class="s s2" d="M80 28q-5-7 0-14q5-7 0-14"/><path class="s s3" d="M98 30q-5-7 0-14q5-7 0-14"/></g>
<ellipse cx="80" cy="78" rx="62" ry="24" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
<ellipse cx="80" cy="76" rx="48" ry="17" fill="#F8FAFC"/>
<ellipse cx="64" cy="72" rx="20" ry="10" fill="#FFFFFF" stroke="#E5E7EB"/>
<g fill="#F3F4F6"><circle cx="58" cy="70" r="2"/><circle cx="64" cy="68" r="2"/><circle cx="70" cy="71" r="2"/><circle cx="62" cy="74" r="2"/></g>
<ellipse cx="97" cy="70" rx="13" ry="7" fill="#EAB308"/><ellipse cx="97" cy="69" rx="10" ry="5" fill="#FACC15"/>
<path d="M82 82C90 76 108 76 116 82C108 88 90 88 82 82Z" fill="#C2410C"/><path d="M90 82C96 79 104 79 110 82" stroke="#FDBA74" stroke-width="2" fill="none"/>
<circle cx="52" cy="84" r="3" fill="#22C55E"/><circle cx="57" cy="86" r="2.5" fill="#16A34A"/>
</svg>'''

# Offices and channels get a plain icon instead of a face (Material Symbols, Apache 2.0)
ORGS = {
    'School office': ('school', '#EEF0FF', '#4F46E5'), 'Accounts office': ('account_balance_wallet', '#EEF0FF', '#4F46E5'),
    'Class IV-B updates': ('campaign', '#EEF0FF', '#4F46E5'), 'Transport desk': ('directions_bus', '#EEF0FF', '#4F46E5'),
    'Unknown': ('person', '#F2F2F7', '#8E8E93'),
}
ICONS = Path(__file__).resolve().parent.parent.parent / 'work' / 'mi' / 'node_modules' / '@material-symbols' / 'svg-400' / 'rounded'


def org(name, icon, bg, fg, src):
    d = ' '.join(re.findall(r'd="([^"]+)"', (src / f'{icon}.svg').read_text()))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96" role="img" aria-label="{name}">'
            f'<circle cx="48" cy="48" r="48" fill="{bg}"/><svg x="26" y="26" width="44" height="44" viewBox="0 -960 960 960"><path d="{d}" fill="{fg}"/></svg></svg>')


if __name__ == '__main__':
    import sys
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else ICONS
    for name, spec in ORGS.items():
        if (src / f'{spec[0]}.svg').exists():
            (AV / f'{slug(name)}.svg').write_text(org(name, *spec, src))
    for i, (name, spec) in enumerate(PEOPLE.items()):
        (AV / f'{slug(name)}.svg').write_text(avatar(name, *spec, i))
    (ROOT / 'photos' / 'lunch.svg').write_text(LUNCH)
    print(len(PEOPLE), 'avatars written')
