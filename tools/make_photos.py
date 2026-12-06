"""Illustrated, gently animated class photos for the Sunnydale demo.

Writes SVG files to design/photos/. Each one reads like a warm classroom
snapshot: wall, window light, table, children in uniform, plus one small
looping motion (lava, bubbles, orbit, rain, a glowing bulb...).
Motion stops for people who ask for reduced motion.
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / 'design' / 'photos'
OUT.mkdir(parents=True, exist_ok=True)

SKIN = ['#8D5524', '#C68642', '#A0673C', '#E0AC69', '#7A4A2A', '#B97A4B']
HAIR = ['#1B1210', '#2B1B14', '#3A2418', '#120D0B']
NAVY = '#24305E'
SHIRT = '#F7F7F2'
WAVE = '<animateTransform attributeName="transform" type="rotate" values="0 -16 4;-12 -16 4;0 -16 4" dur="1.6s" repeatCount="indefinite"/>'

STYLE = '''<style>
.a{transform-box:fill-box;transform-origin:center}
@keyframes rise{0%{transform:translateY(0) scale(.6);opacity:0}20%{opacity:1}100%{transform:translateY(-38px) scale(1.15);opacity:0}}
@keyframes fall{0%{transform:translateY(-6px);opacity:0}25%{opacity:1}100%{transform:translateY(34px);opacity:0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@keyframes glow{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes bounce{0%,100%{transform:translate(0,0)}50%{transform:translate(-26px,-30px)}}
@keyframes cheer{0%,100%{transform:rotate(0)}50%{transform:rotate(-10deg)}}
@keyframes shimmer{0%{opacity:.0}50%{opacity:.55}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}
</style>'''


def svg(body, wall='#F3E9DA', light=True):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="300" height="200">{STYLE}
<defs>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{wall}"/><stop offset="1" stop-color="{shade(wall, .9)}"/></linearGradient>
<radialGradient id="sun" cx=".15" cy=".1" r=".9"><stop offset="0" stop-color="#FFF6DF" stop-opacity=".3"/><stop offset=".6" stop-color="#FFF6DF" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98F5A"/><stop offset="1" stop-color="#9E6B3E"/></linearGradient>
</defs>
<rect width="300" height="200" fill="url(#wall)"/>
{body}
{'<rect width="300" height="200" fill="url(#sun)"/>' if light else ''}
<rect width="300" height="200" fill="url(#vig)"/>
</svg>'''


def shade(hex_, f):
    h = hex_.lstrip('#')
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return '#%02X%02X%02X' % (int(r * f), int(g * f), int(b * f))


def window(x, y, w=70, h=60):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="#CFE6F5" stroke="#FFFFFF" stroke-width="5"/>'
            f'<path d="M{x + w / 2} {y}V{y + h}M{x} {y + h / 2}H{x + w}" stroke="#FFFFFF" stroke-width="3"/>'
            f'<circle cx="{x + w * .72}" cy="{y + h * .3}" r="7" fill="#FFF3C4"/>'
            f'<path d="M{x} {y + h}L{x + w * .35} {y + h * .62}L{x + w * .6} {y + h * .8}L{x + w} {y + h * .55}V{y + h}Z" fill="#A9D3A0"/>')


def table(y=150, color='url(#wood)'):
    return (f'<rect x="-5" y="{y}" width="310" height="10" rx="2" fill="{color}"/>'
            f'<rect x="-5" y="{y + 10}" width="310" height="{200 - y}" fill="#2D3A55" opacity=".9"/>'
            f'<rect x="-5" y="{y + 10}" width="310" height="4" fill="#000" opacity=".12"/>')


def kid(x, y, s=1.0, skin=0, hair=0, girl=False, arms='down', goggles=False, extra=''):
    """A child from the waist up, standing behind a table. (x, y) = shoulders centre."""
    sk, hr = SKIN[skin % len(SKIN)], HAIR[hair % len(HAIR)]
    t = f'translate({x} {y}) scale({s})'
    a_l = {'down': 'M-16 4C-24 18 -24 30 -20 44', 'up': 'M-16 4C-26 -6 -30 -20 -28 -34', 'point': 'M-16 4C-30 6 -42 0 -52 -8', 'hold': 'M-16 4C-22 18 -14 30 0 32'}
    a_r = {'down': 'M16 4C24 18 24 30 20 44', 'up': 'M16 4C26 -6 30 -20 28 -34', 'point': 'M16 4C30 6 42 0 52 -8', 'hold': 'M16 4C22 18 14 30 0 32'}
    al, ar = (arms if isinstance(arms, tuple) else (arms, arms))
    hand = lambda d: d.split(' ')[-2:]  # last point
    hl, hr_ = hand(a_l[al]), hand(a_r[ar])
    hair_shape = (f'<path d="M-19 -38C-21 -61 21 -61 19 -38C21 -30 23 -14 20 -6L16 -32C7 -42 -7 -42 -16 -32L-20 -6C-23 -14 -21 -30 -19 -38Z" fill="{hr}"/>'
                  if girl else f'<path d="M-18 -34C-20 -57 20 -57 18 -34C13 -43 -5 -45 -18 -34Z" fill="{hr}"/>')
    g = (f'<rect x="-15" y="-36" width="30" height="9" rx="4.5" fill="#BEE3F8" stroke="#2B6CB0" stroke-width="2" opacity=".9"/>' if goggles else
         f'<circle cx="-6" cy="-31" r="1.8" fill="#1B1210"/><circle cx="6" cy="-31" r="1.8" fill="#1B1210"/>')
    return (f'<g transform="{t}">'
            f'<path d="M-19 4C-19 -6 19 -6 19 4V60H-19Z" fill="{SHIRT}" stroke="#D5DAE2" stroke-width="1"/>'
            f'<path d="M-15 2C-14 -4 -8 -5 -6 -5L0 14L6 -5C8 -5 14 -4 15 2V60H-15Z" fill="{NAVY}" opacity=".95"/>'
            f'<path d="M-6 -6L0 14L6 -6Z" fill="{SHIRT}"/><path d="M-2 -2H2L3 12L0 16L-3 12Z" fill="#B91C1C"/>'
            f'<rect x="-5" y="-14" width="10" height="9" fill="{sk}"/>'
            f'<circle cx="0" cy="-30" r="17" fill="{sk}"/>{hair_shape}{g}'
            f'<path d="M-4 -24Q0 -21 4 -24" stroke="#5A2E1E" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
            f'<g><path d="{a_l[al]}" stroke="#C9D0DA" stroke-width="11" fill="none" stroke-linecap="round"/><path d="{a_l[al]}" stroke="{SHIRT}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="{hl[0]}" cy="{hl[1]}" r="5" fill="{sk}"/>{WAVE if al == "up" else ""}</g>'
            f'<path d="{a_r[ar]}" stroke="#C9D0DA" stroke-width="11" fill="none" stroke-linecap="round"/><path d="{a_r[ar]}" stroke="{SHIRT}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="{hr_[0]}" cy="{hr_[1]}" r="5" fill="{sk}"/>'
            f'{extra}</g>')


def bunting(y=14):
    cols = ['#F87171', '#FBBF24', '#34D399', '#60A5FA', '#A78BFA', '#F472B6']
    s = f'<path d="M0 {y}Q150 {y + 18} 300 {y}" stroke="#8B7355" stroke-width="1.2" fill="none"/>'
    for i in range(12):
        x = 12 + i * 25
        yy = y + 18 * (1 - ((x - 150) / 150) ** 2) * .9
        s += f'<path d="M{x - 7} {yy}L{x + 7} {yy}L{x} {yy + 13}Z" fill="{cols[i % 6]}"/>'
    return s


def label(x, y, text, w=None, bg='#FFFFFF', fg='#1D1D1F'):
    w = w or (len(text) * 6.4 + 16)
    return (f'<g transform="translate({x} {y}) rotate(-2)"><rect x="0" y="0" width="{w}" height="18" rx="3" fill="{bg}" stroke="#00000014"/>'
            f'<text x="{w / 2}" y="12.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="{fg}">{text}</text></g>')


# 1. Volcano model, lava bubbling
lava = ''.join(f'<circle class="a" cx="{150 + dx}" cy="104" r="{r}" fill="{c}" style="animation:rise {d}s ease-out {dl}s infinite"/>'
               for dx, r, c, d, dl in [(-4, 5, '#F97316', 1.8, 0), (3, 4, '#EF4444', 2.1, .5), (0, 6, '#FB923C', 2.4, 1.0), (-2, 3.5, '#FCD34D', 1.6, 1.3), (5, 4.5, '#F97316', 2.0, .8)])
p1 = (window(24, 30) + bunting() + kid(80, 92, 1.0, 0, 0, True, ('up', 'down')) + kid(226, 96, .95, 3, 1, False, 'hold')
      + table() + '<path d="M112 150L140 104H160L188 150Z" fill="#7C5A3A"/><path d="M118 150L140 112H160L182 150Z" fill="#8F6A45"/>'
      + '<path d="M140 104Q150 98 160 104L156 112Q150 108 144 112Z" fill="#EF4444"/><path d="M146 106Q150 118 147 130" stroke="#F97316" stroke-width="4" fill="none" stroke-linecap="round"/>'
      + lava + label(196, 132, 'VOLCANO'))

# 2. Solar system model, planets orbiting
orbits = ''
for r, pr, c, d in [(26, 4, '#93C5FD', 6), (40, 5, '#F59E0B', 9), (54, 6, '#34D399', 13), (68, 4.5, '#F87171', 17)]:
    orbits += f'<ellipse cx="0" cy="0" rx="{r}" ry="{r * .38}" fill="none" stroke="#FFFFFF" stroke-opacity=".35"/>'
    ry = r * .38
    orbits += f'<circle r="{pr}" fill="{c}"><animateMotion dur="{d}s" repeatCount="indefinite" path="M{r} 0A{r} {ry} 0 1 1 {-r} 0A{r} {ry} 0 1 1 {r} 0"/></circle>'
p2 = (bunting() + '<rect x="70" y="28" width="160" height="112" rx="6" fill="#1E1B4B"/>'
      + ''.join(f'<circle cx="{x}" cy="{y}" r=".9" fill="#FFF"/>' for x, y in [(84, 40), (110, 60), (205, 46), (220, 120), (90, 118), (180, 132), (130, 36), (214, 84)])
      + '<g transform="translate(150 84)"><g transform="scale(1 1)"><circle r="12" fill="#FCD34D"/><circle r="17" fill="#FCD34D" opacity=".25"/>'
      + orbits.replace('transform="scale(1 .38) translate(0 0)"', '') + '</g></g>'
      + kid(40, 104, .95, 1, 2, True, ('down', 'point')) + kid(262, 100, 1.0, 4, 0, False, 'down') + table(152) + label(104, 130, 'OUR SOLAR SYSTEM', 112, '#FCD34D'))

# 3. Beakers with bubbles, child in goggles
def flask(x, color, h=34):
    return (f'<path d="M{x - 6} {150 - h - 16}V{150 - h}L{x - 18} 148Q{x} 152 {x + 18} 148L{x + 6} {150 - h}V{150 - h - 16}Z" fill="#E6F4FF" fill-opacity=".55" stroke="#9CC6E8" stroke-width="2"/>'
            f'<path d="M{x - 12} {150 - h * .45}L{x - 18} 148Q{x} 152 {x + 18} 148L{x + 12} {150 - h * .45}Z" fill="{color}" opacity=".85"/>')
bub = ''.join(f'<circle class="a" cx="{x}" cy="{y}" r="{r}" fill="#FFFFFF" fill-opacity=".8" style="animation:rise {d}s ease-in {dl}s infinite"/>'
              for x, y, r, d, dl in [(110, 140, 2.4, 2.2, 0), (114, 144, 1.8, 1.9, .7), (150, 142, 2.6, 2.5, .3), (147, 146, 1.6, 2.0, 1.1), (190, 140, 2.2, 2.3, .5), (194, 144, 1.5, 1.8, 1.4)])
p3 = (window(212, 26) + '<rect x="20" y="40" width="70" height="46" rx="3" fill="#FFFFFF" stroke="#E5E5EA"/><path d="M28 52H80M28 62H70M28 72H76" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>'
      + kid(150, 84, 1.05, 2, 1, True, 'down', goggles=True) + table()
      + flask(112, '#34D399') + flask(150, '#A78BFA', 40) + flask(190, '#FB7185') + bub)

# 4. Water cycle poster, rain falling
drops = ''.join(f'<path class="a" d="M{x} 70q-3 5 0 7q3-2 0-7z" fill="#3B82F6" style="animation:fall 1.4s linear {dl}s infinite"/>'
                for x, dl in [(176, 0), (186, .45), (196, .9), (206, .25), (216, .7)])
p4 = (bunting(10) + '<rect x="120" y="30" width="150" height="104" rx="4" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>'
      + '<rect x="120" y="118" width="150" height="16" fill="#93C5FD" opacity=".7"/><path d="M120 120Q150 112 180 120T240 120T270 120V134H120Z" fill="#60A5FA"/>'
      + '<circle cx="142" cy="52" r="11" fill="#FCD34D"/>'
      + '<g style="animation:bob 3s ease-in-out infinite"><path d="M176 62a10 10 0 0 1 8-15a13 13 0 0 1 24 2a9 9 0 0 1 10 13z" fill="#CBD5E1"/></g>' + drops
      + '<path d="M146 108C140 92 150 76 166 70" stroke="#94A3B8" stroke-width="2" fill="none" stroke-dasharray="4 3"/><path d="M162 68l6 1-3 5" stroke="#94A3B8" stroke-width="2" fill="none"/>'
      + '<text x="195" y="44" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#1E3A8A">THE WATER CYCLE</text>'
      + kid(62, 96, 1.0, 5, 3, True, ('down', 'point')) + kid(32, 116, .8, 0, 0, False, 'down') + table(160, '#8B6B4A'))

# 5. Seedling and magnifying glass
p5 = (window(200, 28) + bunting()
      + kid(110, 92, 1.0, 3, 2, False, ('down', 'hold'),
            extra='<g transform="translate(0 32)"><circle cx="16" cy="-6" r="13" fill="#E0F2FE" fill-opacity=".45" stroke="#334155" stroke-width="4"/><path d="M6 4L-4 16" stroke="#334155" stroke-width="5" stroke-linecap="round"/><path d="M10 -12a8 8 0 0 1 8 -2" stroke="#FFF" stroke-width="2" fill="none" opacity=".8"/></g>')
      + table()
      + '<path d="M158 150L162 126H194L198 150Z" fill="#C2410C"/><rect x="158" y="122" width="40" height="7" rx="2" fill="#EA580C"/>'
      + '<g style="animation:sway 3.4s ease-in-out infinite;transform-origin:178px 124px;transform-box:view-box"><path d="M178 124V92" stroke="#15803D" stroke-width="3"/>'
      + '<path d="M178 108C166 104 160 96 162 90C172 92 178 98 178 108Z" fill="#22C55E"/><path d="M178 100C190 96 196 88 194 82C184 84 178 90 178 100Z" fill="#4ADE80"/></g>'
      + kid(250, 100, .9, 1, 0, True, 'down') + label(206, 132, 'DAY 9', 44, '#FEF3C7'))

# 6. Simple circuit, bulb glowing
p6 = (bunting() + '<rect x="24" y="34" width="80" height="56" rx="3" fill="#FFFFFF" stroke="#E5E5EA"/><path d="M34 62H54L60 52L68 72L74 62H94" stroke="#6366F1" stroke-width="3" fill="none" stroke-linejoin="round"/>'
      + kid(150, 86, 1.05, 4, 1, False, 'hold') + kid(236, 98, .9, 2, 3, True, ('down', 'down')) + table()
      + '<rect x="104" y="134" width="96" height="16" rx="3" fill="#166534"/><rect x="114" y="122" width="26" height="14" rx="2" fill="#1F2937"/><rect x="138" y="125" width="3" height="8" fill="#9CA3AF"/>'
      + '<path d="M127 122V112H170V124" stroke="#DC2626" stroke-width="2.5" fill="none"/><path d="M140 129H178V124" stroke="#111827" stroke-width="2.5" fill="none"/>'
      + '<circle cx="174" cy="112" r="20" fill="#FDE68A" class="a" style="animation:glow 2.2s ease-in-out infinite"/>'
      + '<circle cx="174" cy="114" r="9" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/><rect x="169" y="121" width="10" height="5" fill="#9CA3AF"/>')

# Art week: easels and paintings
p7 = ('<rect x="0" y="0" width="300" height="200" fill="#F7EEE3"/>' + bunting()
      + ''.join(f'<rect x="{x}" y="40" width="44" height="34" rx="2" fill="{c}" stroke="#FFFFFF" stroke-width="3"/>' for x, c in [(18, '#FDE68A'), (240, '#BFDBFE')])
      + '<circle cx="40" cy="56" r="8" fill="#F97316"/><path d="M242 70L256 52L268 64L282 50V74H242Z" fill="#22C55E"/>'
      + kid(78, 100, .95, 1, 0, True, ('down', 'point'))
      + '<path d="M150 170L170 56M220 170L200 56M185 56V170" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>'
      + '<rect x="146" y="64" width="78" height="64" rx="2" fill="#FFFFFF" stroke="#E7E5E4" stroke-width="2"/>'
      + '<rect x="150" y="68" width="70" height="56" fill="#E0F2FE"/><circle cx="202" cy="82" r="9" fill="#FBBF24"/>'
      + '<path d="M150 124L168 98L184 112L200 94L220 116V124Z" fill="#16A34A"/>'
      + '<path class="a" d="M156 120q10 -8 20 0" stroke="#EC4899" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="30" style="animation:shimmer 2.6s ease-in-out infinite"/>'
      + '<rect x="0" y="170" width="300" height="30" fill="#D6C3A5"/><circle cx="60" cy="182" r="5" fill="#EF4444"/><circle cx="74" cy="186" r="4" fill="#3B82F6"/><circle cx="88" cy="181" r="4.5" fill="#F59E0B"/>'
      + kid(262, 118, .85, 5, 2, False, 'down'))

# Football practice: green field, bouncing ball
p8 = ('<rect width="300" height="200" fill="#BFE3F7"/><circle cx="250" cy="34" r="16" fill="#FFF3C4"/>'
      + '<path d="M0 70Q80 58 160 68T300 64V200H0Z" fill="#7FB86A"/><path d="M0 92H300V200H0Z" fill="#4CA65A"/>'
      + ''.join(f'<rect x="{i * 60}" y="92" width="30" height="108" fill="#FFFFFF" opacity=".06"/>' for i in range(5))
      + '<path d="M0 150H300" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="2"/>'
      + '<rect x="200" y="70" width="80" height="44" fill="none" stroke="#FFFFFF" stroke-width="4"/><path d="M204 74H276V110H204Z" fill="none" stroke="#FFFFFF" stroke-opacity=".5" stroke-dasharray="2 4"/>'
      + kid(90, 110, .9, 0, 0, False, 'up').replace(f'fill="{NAVY}" opacity=".95"', 'fill="#1D4ED8" opacity=".95"')
      + kid(160, 112, .85, 2, 1, True, 'down').replace(f'fill="{NAVY}" opacity=".95"', 'fill="#1D4ED8" opacity=".95"')
      + '<g style="animation:bounce 1.6s ease-in-out infinite"><circle cx="196" cy="160" r="9" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/><path d="M196 154l4 3-1.5 5h-5L192 157z" fill="#111827"/></g>')

for name, body, wall in [('science-1', p1, '#F3E9DA'), ('science-2', p2, '#EAE4F3'), ('science-3', p3, '#E8F0EC'),
                         ('science-4', p4, '#F4ECDF'), ('science-5', p5, '#EEF2E6'), ('science-6', p6, '#F1E8E0'),
                         ('art-week', p7, '#F7EEE3'), ('football', p8, '#BFE3F7')]:
    (OUT / f'{name}.svg').write_text(svg(body, wall))
print('wrote', sorted(p.name for p in OUT.glob('*.svg')))
