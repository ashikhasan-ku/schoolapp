import re
from mi import ic, path

CHK = f'<svg aria-hidden="true" width="22" height="22" viewBox="0 -960 960 960" fill="{{{{o.chk}}}}"><path d="{path("check")}"></path></svg>'
EXP = ic('arrow_drop_down', 24, 'var(--t636366)')
SHEET = f'''  <sc-if value="{{{{sheetOpen}}}}" hint-placeholder-val="{{{{ false }}}}">
    <div class="sd-sheet-bg">
      <button type="button" class="sd-scrim" aria-label="Close" onClick="{{{{closeSheet}}}}"></button>
      <div class="sd-sheet" role="dialog" aria-label="{{{{sheetTitle}}}}">
        <div class="sd-grab"></div>
        <h2>{{{{sheetTitle}}}}</h2>
        <sc-for list="{{{{sheetOpts}}}}" as="o" hint-placeholder-count="4">
          <button type="button" class="sd-opt" role="option" aria-selected="{{{{o.sel}}}}" onClick="{{{{o.pick}}}}"><span>{{{{o.v}}}}</span>{CHK}</button>
        </sc-for>
      </div>
    </div>
  </sc-if>
'''
LOGIC = '''
    const sheets = SHEETS;
    const sh = sheets[this.state.sheet];
    const sheetVals = {
      sheetOpen: !!sh, sheetTitle: sh ? sh.title : '',
      sheetOpts: sh ? sh.opts.map((v) => ({ v, sel: v === sh.cur ? 'true' : 'false', chk: v === sh.cur ? 'var(--t4F46E5)' : 'transparent', pick: () => this.setState({ [sh.key]: v, sheet: null, ...(sh.extra || {}) }) })) : [],
      closeSheet: () => this.setState({ sheet: null })
    };'''


def root_rel(t):
    i = t.index('<div style="width: 390px;')
    return t[:i] + t[i:].replace('<div style="width: 390px;', '<div style="position: relative; width: 390px;', 1)


def add_sheet(t):
    e = t.index('</x-dc>')
    r = t.rindex('</div>', 0, e)
    return t[:r] + SHEET + t[r:]


def logic(sheets):
    return LOGIC.replace('SHEETS', sheets)
