"""One-off: move the demo from Monday 16 Nov 2026 to Monday 18 Jan 2027 (+63 days, same weekdays).
Specific dates move 63 days; month-only mentions move two months; month-end due dates stay month-end."""
import re, glob, datetime as dt, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = glob.glob(str(ROOT / 'design/*.dc.html')) + [str(ROOT / p) for p in
         ('design/prefs.js', 'tools/bn_more.json', 'tools/index.html', 'tools/phone.html', 'tools/screens.js', 'README.md')]

EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']
BD = '০১২৩৪৫৬৭৮৯'
to_bn = lambda s: ''.join(BD[int(c)] if c.isdigit() else c for c in str(s))
from_bn = lambda s: ''.join(str(BD.index(c)) if c in BD else c for c in s)
SRC = [8, 9, 10, 11]  # Sep..Dec (0-based) are the months the demo used

# Hand-picked fixes first (holidays and seasonal items that would read wrong after a plain shift)
FIXES = [
    ('School closed on 16 December for Victory Day', 'School closed on 21 February for Language Day'),
    ('১৬ ডিসেম্বর স্কুল বন্ধ', '২১ ফেব্রুয়ারি স্কুল বন্ধ'),
    ('বিজয় দিবস', 'শহীদ দিবস'),
    ('Winter uniform from 1 December', 'Summer uniform from 1 March'),
    ('শীতের ইউনিফর্ম', 'গ্রীষ্মের ইউনিফর্ম'),
    ('Routine Term 2 2026', 'Routine Term 1 2027'),
    ('new Date(2026, 10, 16, 16, 20)', 'new Date(2027, 0, 18, 15, 20)'),
    ('new Date(2026, 10, 16,', 'new Date(2027, 0, 18,'),
]

def shift(day, mon, year=None):
    if day == 30 and mon == 10:  # "due 30 Nov" stays end of month
        return dt.date(2027, 1, 31)
    y = year or (2026 if mon >= 8 else 2027)
    return dt.date(y, mon + 1, day) + dt.timedelta(days=63)

def en_fmt(d, abbr, with_year):
    m = EN[d.month - 1][:3] if abbr else EN[d.month - 1]
    return m, (f' {d.year}' if with_year else '')

def run(text):
    for a, b in FIXES:
        text = text.replace(a, b)
    # 1) "16 November 2026", "30 Nov", "Tuesday, 3 November"
    def r1(m):
        day, name, year = int(m.group(1)), m.group(2), m.group(3)
        mon = [i for i in SRC if EN[i].startswith(name[:3])][0]
        d = shift(day, mon, int(year) if year else None)
        mm, yy = en_fmt(d, len(name) == 3, bool(year))
        return f'{d.day} {mm}{yy}'
    text = re.sub(r'\b(\d{1,2}) (Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\b(?! 2025)(?: (2026))?', r1, text)
    # 2) "November 20"
    def r2(m):
        mon = [i for i in SRC if EN[i].startswith(m.group(1)[:3])][0]
        d = shift(int(m.group(2)), mon)
        return f'{EN[d.month - 1] if len(m.group(1)) > 3 else EN[d.month - 1][:3]} {d.day}'
    text = re.sub(r'\b(September|October|November|December|Nov|Dec|Oct) (\d{1,2})\b(?!:)', r2, text)
    # 3) month-only mentions ("November fee", "November 2026", "from December")
    def r3(m):
        i = EN.index(m.group(1)); j = (i + 2) % 12
        yr = m.group(2)
        if yr:
            yr = ' 2027' if (i + 2) >= 12 else ' 2026'
        return EN[j] + (yr or '')
    text = re.sub(r'(?<!\d )\b(September|October|November|December)\b(?! 2025)(?! \d)( 2026)?', r3, text)
    # Bangla: "১৬ নভেম্বর" then month-only
    BNSRC = '|'.join(BN[i] for i in SRC)
    def b1(m):
        i = BN.index(m.group(2)); d = shift(int(from_bn(m.group(1))), i)
        return f'{to_bn(d.day)} {BN[d.month - 1]}'
    text = re.sub(r'([০-৯]{1,2}) (' + BNSRC + ')', b1, text)
    def b2(m):
        return BN[(BN.index(m.group(1)) + 2) % 12]
    # month-only Bangla: not preceded by a Bangla digit + space (already handled)
    text = re.sub(r'(?<![০-৯] )(' + BNSRC + r')(?! ২০২৫)', b2, text)
    text = text.replace('২০২৬', '২০২৭')
    return text

for f in FILES:
    p = pathlib.Path(f)
    if not p.exists():
        continue
    s = p.read_text(encoding='utf-8')
    if 'prefs.js' in f:
        # keep the translation table of month names intact
        head, sep, rest = s.partition('var MONTHS = {')
        mid, sep2, tail = rest.partition('};')
        out = run(head) + sep + mid + sep2 + run(tail)
    else:
        out = run(s)
    if out != s:
        p.write_text(out, encoding='utf-8')
        print('updated', p.name)
