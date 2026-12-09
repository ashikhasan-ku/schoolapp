/*
  Motion and feedback layer for every screen (December 2026 refresh).
  It only adds visual polish: page transitions, staggered entry, brief loading
  placeholders, confirmation toasts, count-up numbers, filling progress bars,
  a pulsing "Live" dot and gentle entry for anything that appears after a tap.
  It never changes what a screen does. Everything is off when the device asks
  for reduced motion.
*/
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var screen = (location.pathname.split('/').pop() || '').replace('.dc.html', '');
  var isAdmin = /^A[A-Z]|^Admin|^XAdminComms/.test(screen);
  var SKELETON_SCREENS = ['XHome', 'AdminDashboard', 'TeacherToday', 'ATransport', 'AdminFees', 'APlan'];
  function cards() {
    var out = [], els = document.body.querySelectorAll('div, section, article, a, form, aside');
    for (var i = 0; i < els.length && out.length < 40; i++) {
      var e = els[i];
      if (e.offsetHeight < 40) continue;
      var cs = getComputedStyle(e);
      if (cs.boxShadow.indexOf('0.5px') >= 0 || e.hasAttribute('data-sec') || e.classList.contains('card') || e.classList.contains('panel')) out.push(e);
    }
    return out;
  }
  function rendered() {
    var kids = document.body ? document.body.children : [];
    for (var i = 0; i < kids.length; i++) if (kids[i].tagName !== 'X-DC' && kids[i].tagName !== 'SCRIPT' && kids[i].offsetHeight > 100) return true;
    return false;
  }
  var TOAST = /^(Posted|Sent to|Sent|Saved|Reminder sent|Released|Approved|Published|Linked to|Asked again|Diary sent|Meeting booked|Request sent|Delay reported|Done\. |Confirmed|Booked|Reply sent|Replied)/;

  var css = [
    '@view-transition{navigation:auto}',
    '::view-transition-old(root){animation:m-vt-out .2s ease both}',
    '::view-transition-new(root){animation:m-vt-in .32s cubic-bezier(.2,.8,.2,1) both}',
    '@keyframes m-vt-out{to{opacity:0;transform:translateX(-10px)}}',
    '@keyframes m-vt-in{from{opacity:0;transform:translateX(16px)}}',
    '@keyframes m-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '@keyframes m-sheet{from{opacity:0;transform:translateY(18px) scale(.99)}to{opacity:1;transform:none}}',
    '@keyframes m-shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}',
    '@keyframes m-pulse{0%,100%{opacity:1}50%{opacity:.45}}',
    '.m-rise{animation:m-rise .42s cubic-bezier(.2,.8,.2,1) both}',
    '.m-sheet{animation:m-sheet .36s cubic-bezier(.2,.8,.2,1) both}',
    'html.m-loading .m-skel{background-image:linear-gradient(90deg,#F0F0F4 0%,#FAFAFC 50%,#F0F0F4 100%)!important;background-size:200% 100%!important;animation:m-shimmer 1.1s linear infinite}',
    'html.m-loading .m-skel>*{opacity:0}',
    'html:not(.m-loading) .m-skel>*{transition:opacity .28s ease}',
    'button,a,[role=tab],input,textarea,select{transition:transform .12s ease,background-color .2s ease,color .2s ease,box-shadow .2s ease,border-color .2s ease,opacity .2s ease}',
    '.m-live{animation:m-pulse 1.6s ease-in-out infinite}',
    '.m-bar{transition:width .9s cubic-bezier(.2,.8,.2,1)}',
    '.m-toast{position:fixed;left:50%;bottom:96px;z-index:1000;display:flex;align-items:center;gap:8px;max-width:calc(100% - 40px);padding:11px 18px;background:rgba(29,29,31,.92);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);color:#fff;border-radius:999px;font:500 14px/1.3 -apple-system,BlinkMacSystemFont,Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.2);opacity:0;transform:translate(-50%,14px);transition:opacity .25s ease,transform .32s cubic-bezier(.2,.8,.2,1);pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.m-toast.show{opacity:1;transform:translate(-50%,0)}',
    '.m-toast.wide{left:auto;right:28px;bottom:84px;transform:translateY(14px)}',
    '.m-toast.wide.show{transform:none}',
    '.m-toast i{flex-shrink:0;width:18px;height:18px;border-radius:50%;background:#34C759;display:flex;align-items:center;justify-content:center}',
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after,::view-transition-old(root),::view-transition-new(root){animation:none!important;transition:none!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.textContent = css + (reduce ? '' : '\nhtml:not(.m-ready) body>*:not(x-dc):not(script):not(style):not(.sd-splash){opacity:0}');
  if (!reduce) setTimeout(function () { document.documentElement.classList.add('m-ready'); }, 1500);
  (document.head || document.documentElement).appendChild(style);
  if (reduce) return;

  var ready = false, quietUntil = 0, busy = false;

  function toast(text) {
    var el = document.createElement('div');
    el.className = 'm-toast' + (isAdmin ? ' wide' : '');
    el.setAttribute('role', 'status');
    el.innerHTML = '<i aria-hidden="true"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></i><span></span>';
    el.lastChild.textContent = text;
    document.body.appendChild(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('show'); }); });
    setTimeout(function () { el.classList.remove('show'); setTimeout(function () { el.remove(); }, 400); }, 2200);
  }

  function blocks() {
    var host = document.querySelector('.scroll') || document.querySelector('main');
    var list = host ? Array.prototype.slice.call(host.children) : [];
    if (list.length < 2) list = cards();
    return list.filter(function (e) { return e.offsetHeight > 0; }).slice(0, 14);
  }

  function countUp(el) {
    var text = el.textContent.trim();
    var m = text.match(/^(BDT )?([\d,]+(?:\.\d+)?)( lakh|%)?$/);
    if (!m) return;
    var target = parseFloat(m[2].replace(/,/g, ''));
    if (!(target > 3)) return;
    var dec = (m[2].split('.')[1] || '').length, comma = m[2].indexOf(',') >= 0;
    var node = el.firstChild; if (!node || node.nodeType !== 3) return;
    var t0 = performance.now(), dur = 700;
    busy = true;
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      var v = (target * e).toFixed(dec);
      if (comma) v = Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      node.nodeValue = (m[1] || '') + v + (m[3] || '');
      if (k < 1) requestAnimationFrame(step); else { node.nodeValue = text; busy = false; }
    })(t0);
  }

  function polish(root) {
    var all = root.querySelectorAll ? root.querySelectorAll('*') : [];
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.children.length === 0 && /^● ?Live/.test((e.textContent || '').trim())) e.classList.add('m-live');
      var w = e.style && e.style.width;
      if (w && /%$/.test(w) && e.offsetHeight > 0 && e.offsetHeight <= 10 && !e.classList.contains('m-bar')) {
        e.classList.add('m-bar');
        if (!ready) { e.style.width = '0%'; (function (el, full) { setTimeout(function () { el.style.width = full; }, 260); })(e, w); }
      }
    }
  }

  function start() {
    document.documentElement.classList.add('m-ready');
    ready = true;
    var skeleton = SKELETON_SCREENS.indexOf(screen) >= 0;
    var delay = 0;
    if (skeleton) {
      cards().slice(0, 10).forEach(function (c) { c.classList.add('m-skel'); });
      document.documentElement.classList.add('m-loading');
      setTimeout(function () { document.documentElement.classList.remove('m-loading'); }, 340);
      delay = 300;
    }
    ready = false; polish(document.body); ready = true;
    blocks().filter(function (b) { return !b.classList.contains('m-skel') && !b.querySelector('.m-skel'); }).forEach(function (b, i) { b.style.animationDelay = (i * 40) + 'ms'; b.classList.add('m-rise'); });
    if (isAdmin) setTimeout(function () {
      Array.prototype.slice.call(document.querySelectorAll('p, span, b')).forEach(function (el) {
        if (el.children.length === 0 && parseFloat(getComputedStyle(el).fontSize) >= 20) countUp(el);
      });
    }, delay + 80);
    quietUntil = performance.now() + delay + 1200;

    var seen = {};
    new MutationObserver(function (muts) {
      if (busy) return;
      var now = performance.now();
      muts.forEach(function (mu) {
        if (mu.type === 'childList') {
          Array.prototype.forEach.call(mu.addedNodes, function (n) {
            if (n.nodeType === 1 && !n.classList.contains('m-toast') && now > quietUntil && n.offsetHeight > 36) n.classList.add('m-sheet');
            if (n.nodeType === 1) polish(n);
          });
        }
        if (now < quietUntil) return;
        var host = mu.type === 'characterData' ? mu.target.parentElement : mu.target;
        if (!host || host.closest('.m-toast')) return;
        var label = (host.textContent || '').trim();
        if (label.length < 4 || label.length > 64 || !TOAST.test(label)) return;
        if (seen[label] && now - seen[label] < 2500) return;
        seen[label] = now;
        toast(label);
      });
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
  }

  function waitForScreen(tries) {
    if (rendered() || tries > 100) requestAnimationFrame(start);
    else setTimeout(function () { waitForScreen(tries + 1); }, 16);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { waitForScreen(0); });
  else waitForScreen(0);
})();
