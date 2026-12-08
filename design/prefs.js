/*
  Shared preferences for every screen (December 2026 refresh):
  - Language: English or Bangla on the main parent screens, remembered across screens.
  - Theme: light or dark, remembered across screens.
  Both only change how a screen looks. What the screen does stays the same.
*/
(function () {
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var root = document.documentElement;
  var screen = (location.pathname.split('/').pop() || '').replace('.dc.html', '');

  /* ---------- Theme ---------- */
  var theme = get('sd-theme') === 'dark' ? 'dark' : 'light';
  root.setAttribute('data-theme', theme);
  window.sdSetTheme = function (t) {
    theme = t === 'dark' ? 'dark' : 'light';
    set('sd-theme', theme); root.setAttribute('data-theme', theme); paintToggles();
  };

  /* ---------- Language ---------- */
  var PARENT = /^(X(?!AdminComms|Guide)|Parent)/.test(screen);
  var lang = get('sd-lang') === 'bn' ? 'bn' : 'en';
  if (PARENT && lang === 'bn') root.setAttribute('lang', 'bn');

  var DICT = {
    'Today': 'আজ', 'Arrived': 'এসেছে', 'School closed tomorrow': 'আগামীকাল স্কুল বন্ধ', 'Science fair trip': 'বিজ্ঞান মেলার ভ্রমণ',
    '6 class photos': 'ক্লাসের ৬টি ছবি', '2 homework due': '২টি বাড়ির কাজ বাকি', '1 homework due': '১টি বাড়ির কাজ বাকি', 'Maths and science · Thursday': 'গণিত ও বিজ্ঞান · বৃহস্পতিবার',
    'English · Wednesday': 'ইংরেজি · বুধবার', 'Science fair practice · 2:30 pm': 'বিজ্ঞান মেলার অনুশীলন · দুপুর ২:৩০', 'Your answer needed · by 17 Nov': 'আপনার উত্তর দরকার · ১৭ নভেম্বরের মধ্যে',
    'November fee · due 30 Nov': 'নভেম্বরের ফি · শেষ তারিখ ৩০ নভেম্বর',
    'Home': 'হোম', 'Messages': 'বার্তা', 'Calendar': 'ক্যালেন্ডার', 'Fees': 'ফি', 'Services': 'সেবা',
    'Read': 'পড়ুন', 'Today at school': 'আজ স্কুলে', 'Gate scan': 'গেটে স্ক্যান', 'Homework': 'বাড়ির কাজ', 'Picked up': 'নেওয়া হয়েছে', 'Bus home': 'বাসে বাড়ি',
    'Today’s lunch': 'আজকের দুপুরের খাবার', 'Sunday’s lunch': 'রবিবারের দুপুরের খাবার', 'Rice, dal and fish curry': 'ভাত, ডাল ও মাছের তরকারি', 'Snack: Fruit cup': 'নাশতা: ফলের কাপ',
    'Pay': 'পরিশোধ', 'See all': 'সব দেখুন', 'Updates': 'আপডেট', 'All': 'সব', 'Class': 'ক্লাস', 'School': 'স্কুল',
    'Attendance': 'উপস্থিতি', 'Results': 'ফলাফল', 'Routine': 'রুটিন', 'Pickup': 'পিকআপ', 'Leave': 'ছুটি', 'Bus': 'বাস', 'Feedback': 'মতামত',
    'Safe pickup': 'নিরাপদ পিকআপ', 'Main gate': 'প্রধান ফটক', 'See pickup details': 'পিকআপের বিস্তারিত দেখুন',
    'Family friend · one-time code you made, checked with her ID at the main gate.': 'পারিবারিক বন্ধু · আপনার তৈরি এককালীন কোড, প্রধান ফটকে পরিচয়পত্র দেখে যাচাই করা হয়েছে।',
    'Message from class teacher': 'শ্রেণিশিক্ষকের বার্তা', 'Aanya did very well in today’s maths quiz': 'আজকের গণিত কুইজে আনিয়া খুব ভালো করেছে',
    'Please help her practise fractions at home this week.': 'এই সপ্তাহে বাসায় ভগ্নাংশ অনুশীলনে তাকে সাহায্য করুন।', 'Reply': 'উত্তর দিন',
    'Class photos': 'ক্লাসের ছবি', 'School office': 'স্কুল অফিস', 'Our science fair practice': 'আমাদের বিজ্ঞান মেলার প্রস্তুতি', '12 new photos from today’s class.': 'আজকের ক্লাসের ১২টি নতুন ছবি।',
    'Your answer needed': 'আপনার উত্তর দরকার', 'Can Aanya join the science fair trip on 18 November?': '১৮ নভেম্বর বিজ্ঞান মেলার ভ্রমণে আনিয়া কি যেতে পারবে?',
    'Please reply by 17 November.': '১৭ নভেম্বরের মধ্যে উত্তর দিন।', 'Answer yes or no': 'হ্যাঁ বা না জানান', 'Science: draw the water cycle': 'বিজ্ঞান: পানিচক্র আঁকো',
    'Due Thursday.': 'জমা বৃহস্পতিবার।', 'View homework': 'বাড়ির কাজ দেখুন', 'Notice': 'নোটিশ', 'Half-yearly exams begin on 22 November': '২২ নভেম্বর থেকে অর্ধবার্ষিক পরীক্ষা শুরু',
    'The full exam routine is in Notices.': 'পুরো পরীক্ষার রুটিন নোটিশে আছে।', 'Read notice': 'নোটিশ পড়ুন', 'Yesterday': 'গতকাল',
    'Emergency alert · 4:10 pm': 'জরুরি সতর্কবার্তা · বিকেল ৪:১০', 'School closed tomorrow, 17 Nov': 'আগামীকাল ১৭ নভেম্বর স্কুল বন্ধ',
    'Search fees, bus, বাড়ির কাজ': 'ফি, বাস, বাড়ির কাজ খুঁজুন',
    'Lunch': 'দুপুরের খাবার', 'Fish curry': 'মাছের তরকারি', 'Maths and science · Thu': 'গণিত ও বিজ্ঞান · বৃহস্পতি', 'November · due 30 Nov': 'নভেম্বর · শেষ তারিখ ৩০ নভেম্বর',
    'Salma Begum · one-time code': 'সালমা বেগম · এককালীন কোড', 'Rice and dal · 12:30 pm': 'ভাত ও ডাল · দুপুর ১২:৩০', 'Class test 2 · 412 of 500': 'ক্লাস টেস্ট ২ · ৫০০-এর মধ্যে ৪১২',
    'Pay fees': 'ফি দিন', 'Card or bank, 2 taps': 'কার্ড বা ব্যাংক, ২ ট্যাপে', 'Request leave': 'ছুটির আবেদন', 'Goes to the class teacher': 'শ্রেণিশিক্ষকের কাছে যাবে',
    'Pickup code': 'পিকআপ কোড', 'For someone else today': 'আজ অন্য কেউ নিতে এলে', 'Message teacher': 'শিক্ষককে বার্তা', 'Replies 8 am to 4 pm': 'সকাল ৮টা থেকে বিকেল ৪টায় উত্তর',
    'Every day': 'প্রতিদিন', 'Learning': 'পড়াশোনা', 'Talk to school': 'স্কুলের সাথে কথা', 'Payments': 'পেমেন্ট', 'Campus life': 'ক্যাম্পাস জীবন',
    'Notices': 'নোটিশ', 'Meals': 'খাবার', 'Meetings': 'মিটিং', 'Receipts': 'রসিদ', 'Event fees': 'ইভেন্ট ফি', 'Settings': 'সেটিংস',
    'Try fees, bus, homework or results. You can also search in Bangla.': 'ফি, বাস, বাড়ির কাজ বা ফলাফল লিখে দেখুন।',
    'Present': 'উপস্থিত', 'Absent': 'অনুপস্থিত', 'On leave': 'ছুটিতে', '· Fri and Sat are weekends': '· শুক্র ও শনি সাপ্তাহিক ছুটি',
    'Absent on Tuesday, 3 November': '৩ নভেম্বর মঙ্গলবার অনুপস্থিত', 'Reason needed': 'কারণ জানান', 'Reason sent': 'কারণ পাঠানো হয়েছে',
    'Tell the class teacher why, so the record shows the right reason.': 'শ্রেণিশিক্ষককে কারণ জানান, যাতে রেকর্ডে সঠিক কারণ থাকে।',
    'Sick': 'অসুস্থ', 'Family reason': 'পারিবারিক কারণ', 'Other': 'অন্যান্য', 'Request leave for a future day': 'সামনের কোনো দিনের জন্য ছুটি চান',
    'S': 'র', 'M': 'সো', 'T': 'ম', 'W': 'বু', 'F': 'শু',
    'This week': 'এই সপ্তাহ', 'Teacher’s diary · Today': 'শিক্ষকের ডায়েরি · আজ',
    'We started fractions in maths. Please bring an empty bottle for science on Thursday.': 'গণিতে ভগ্নাংশ শুরু হয়েছে। বৃহস্পতিবার বিজ্ঞানের জন্য একটি খালি বোতল আনবে।',
    'Mathematics': 'গণিত', 'Science': 'বিজ্ঞান', 'Bangla': 'বাংলা', 'English': 'ইংরেজি', 'Due Thursday': 'জমা বৃহস্পতিবার', 'Due today': 'জমা আজ',
    'Fractions worksheet, questions 1 to 10': 'ভগ্নাংশের ওয়ার্কশিট, প্রশ্ন ১ থেকে ১০', 'Draw and label the water cycle': 'পানিচক্র এঁকে নাম লেখো', 'Read pages 24 to 26 aloud': '২৪ থেকে ২৬ পৃষ্ঠা জোরে পড়ো',
    'Mark as done': 'শেষ হয়েছে', 'Done ✓': 'শেষ ✓',
    'See fee breakdown and receipts': 'ফির বিবরণ ও রসিদ দেখুন', 'Choose how to pay': 'কীভাবে দেবেন বেছে নিন', 'Debit or credit card': 'ডেবিট বা ক্রেডিট কার্ড',
    'Visa, Mastercard or Amex from any bank': 'যেকোনো ব্যাংকের Visa, Mastercard বা Amex', 'Internet banking': 'ইন্টারনেট ব্যাংকিং', 'Pick your bank on the next screen': 'পরের স্ক্রিনে ব্যাংক বেছে নিন',
    'You get a receipt in the app and by SMS. Payments go through the school’s bank. If one is interrupted, we show its status so you never pay twice.': 'অ্যাপে ও এসএমএসে রসিদ পাবেন। টাকা সরাসরি স্কুলের ব্যাংকে যায়। পেমেন্ট আটকে গেলে অবস্থা দেখানো হয়, তাই দুবার দিতে হবে না।',
    'Rayan’s bus home': 'রায়ানের বাড়ি ফেরার বাস', 'Your stop': 'আপনার স্টপ', 'Not started': 'শুরু হয়নি', 'On the way': 'পথে', 'Dropped off': 'নামানো হয়েছে',
    'Not taking the bus today?': 'আজ বাসে যাবে না?', 'Tell the bus, the gate and the teacher in one tap': 'এক ট্যাপে বাস, গেট ও শিক্ষককে জানান',
    'Alert me 10 minutes before': '১০ মিনিট আগে জানান', 'Call bus attendant': 'বাসের সহকারীকে কল', 'Transport desk': 'পরিবহন ডেস্ক', 'On time': 'সময়মতো',
    'Not live yet': 'এখনো লাইভ নয়', '● Live · updated just now': '● লাইভ · এইমাত্র হালনাগাদ', 'Rayan boarded at 3:02 pm': 'রায়ান বাসে উঠেছে বিকেল ৩:০২',
    'Arrives in 9 min · 3:24 pm': '৯ মিনিটে পৌঁছাবে · বিকেল ৩:২৪', 'Leaves school at 3:05 pm': 'স্কুল থেকে ছাড়বে বিকেল ৩:০৫', 'School': 'স্কুল',
    'Fee details': 'ফির বিবরণ', 'Tuition': 'বেতন', 'Exam fee': 'পরীক্ষার ফি', 'Activities': 'কার্যক্রম', 'Total': 'মোট',
    'Services': 'সেবা',
    'Good morning': 'শুভ সকাল', 'Good afternoon': 'শুভ অপরাহ্ন', 'Good evening': 'শুভ সন্ধ্যা', 'Aanya Rahman': 'আনিয়া রহমান', 'Rayan Rahman': 'রায়ান রহমান',
    'of 3 done': '/৩ শেষ', 'Posted by': 'পোস্ট করেছেন', 'Card': 'কার্ড', 'Bank': 'ব্যাংক', 'Trip started at 3:05 pm by driver Abdul Karim. The map follows the driver’s phone, so it stays live without a GPS box on the bus.': 'চালক আব্দুল করিম বিকেল ৩:০৫-এ যাত্রা শুরু করেছেন। চালকের ফোন থেকে মানচিত্র লাইভ থাকে, বাসে আলাদা জিপিএস লাগে না।',
    'Bus 4 · Route 4 · driver Abdul Karim · attendant Rupa Akter': 'বাস ৪ · রুট ৪ · চালক আব্দুল করিম · সহকারী রুপা আক্তার'
  };
  var MONTHS = { January: 'জানুয়ারি', February: 'ফেব্রুয়ারি', March: 'মার্চ', April: 'এপ্রিল', May: 'মে', June: 'জুন', July: 'জুলাই', August: 'আগস্ট', September: 'সেপ্টেম্বর', October: 'অক্টোবর', November: 'নভেম্বর', December: 'ডিসেম্বর', Nov: 'নভেম্বর', Dec: 'ডিসেম্বর', Oct: 'অক্টোবর', Sep: 'সেপ্টেম্বর' };
  var DAYS = { Monday: 'সোমবার', Tuesday: 'মঙ্গলবার', Wednesday: 'বুধবার', Thursday: 'বৃহস্পতিবার', Friday: 'শুক্রবার', Saturday: 'শনিবার', Sunday: 'রবিবার' };
  var RULES = [
    [/^Good morning, (.+)$/, 'শুভ সকাল, $1'], [/^Good afternoon, (.+)$/, 'শুভ অপরাহ্ন, $1'], [/^Good evening, (.+)$/, 'শুভ সন্ধ্যা, $1'],
    [/^(\w+) was picked up by (.+)$/, '$2 $1-কে নিয়ে গেছেন'], [/^Picked up by (\w+) at (.+)$/, '$2-এ $1 নিয়ে গেছেন'], [/^Picked up safely at (.+)$/, '$1-এ নিরাপদে নেওয়া হয়েছে'], [/^On Bus (\d+), home at (.+)$/, 'বাস $1-এ, বাড়ি পৌঁছাবে $2'],
    [/^Today for (.+)$/, 'আজ $1-এর জন্য'], [/^(\d+) due$/, '$1টি বাকি'], [/^(\d+) of (\d+) done$/, '$2টির মধ্যে $1টি শেষ'], [/^Posted by the school office$/, 'পোস্ট করেছে স্কুল অফিস'],
    [/^Posted by (.+)$/, 'পোস্ট করেছেন $1'], [/^Pay (BDT [\d,]+) by card$/, 'কার্ডে $1 দিন'], [/^Pay (BDT [\d,]+) by internet banking$/, 'ইন্টারনেট ব্যাংকিংয়ে $1 দিন'],
    [/^Pay (BDT [\d,]+)$/, '$1 দিন'], [/^No service called “(.+)”$/, '“$1” নামে কোনো সেবা নেই'], [/^Salma, (.+)$/, 'সালমা, $1'], [/^Left (.+)$/, 'ছেড়েছে $1'], [/^Stop (\d) · (.+)$/, 'স্টপ $1 · $2'], [/^Your stop · (.+)$/, 'আপনার স্টপ · $1']
  ];
  var PHRASES = [[/\bBDT /g, '৳ '], [/\bClass /g, 'শ্রেণি '], [/\bRoll /g, 'রোল '], [/\bdue /g, 'শেষ তারিখ '], [/\bDue /g, 'শেষ তারিখ '], [/ fee\b/g, ' ফি'], [/\bAanya\b/g, 'আনিয়া'], [/\bRayan\b/g, 'রায়ান']];
  var DIG = '০১২৩৪৫৬৭৮৯';
  function digits(s) { return s.replace(/[0-9]/g, function (d) { return DIG[d]; }); }
  function times(s) { return s.replace(/(\d{1,2}:\d{2}) ?am\b/g, 'সকাল $1').replace(/(\d{1,2}):(\d{2}) ?pm\b/g, function (m, h, mm) { h = +h; return (h >= 5 && h < 12 ? 'সন্ধ্যা ' : h === 12 || h < 3 ? 'দুপুর ' : 'বিকেল ') + h + ':' + mm; }); }
  function tr(s) {
    var t = s.trim(); if (!t) return s;
    var out = DICT[t];
    if (out === undefined) {
      for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(t)) { out = t.replace(RULES[i][0], RULES[i][1]); break; }
    }
    if (out === undefined && t.length <= 48 && !/[.!?]$/.test(t)) {
      var x = t;
      Object.keys(DAYS).forEach(function (k) { x = x.replace(new RegExp('\\b' + k + '\\b', 'g'), DAYS[k]); });
      Object.keys(MONTHS).forEach(function (k) { x = x.replace(new RegExp('\\b' + k + '\\b', 'g'), MONTHS[k]); });
      PHRASES.forEach(function (p) { x = x.replace(p[0], p[1]); });
      if (x !== t || /\d/.test(t)) out = x;
    }
    if (out === undefined) return s;
    out = digits(times(out.replace(/\bBDT /g, '৳ ')));
    return s.replace(t, out);
  }
  var ORIG = new WeakMap(), MINE = new WeakMap(), working = false;
  function skip(el) { return !el || el.closest('script,style,svg,[data-lang-toggle],[data-theme-label],[data-no-i18n],.m-toast,.splash') || /^(SCRIPT|STYLE|TEXTAREA)$/.test(el.tagName); }
  function apply(node) {
    if (MINE.get(node) === node.nodeValue) return;
    ORIG.set(node, node.nodeValue);
    var v = lang === 'bn' ? tr(node.nodeValue) : node.nodeValue;
    if (v !== node.nodeValue) { MINE.set(node, v); node.nodeValue = v; }
  }
  function walk(rootEl) {
    if (!PARENT) return;
    working = true;
    var w = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (!skip(n.parentElement)) apply(n);
    var inputs = rootEl.querySelectorAll ? rootEl.querySelectorAll('input[placeholder]') : [];
    for (var i = 0; i < inputs.length; i++) {
      var inp = inputs[i]; if (!inp.dataset.ph) inp.dataset.ph = inp.getAttribute('placeholder');
      inp.setAttribute('placeholder', lang === 'bn' ? tr(inp.dataset.ph) : inp.dataset.ph);
    }
    working = false;
  }
  function restore() {
    working = true;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { if (ORIG.has(n) && MINE.get(n) === n.nodeValue) { n.nodeValue = ORIG.get(n); MINE.delete(n); } }
    var inputs = document.querySelectorAll('input[data-ph]');
    for (var i = 0; i < inputs.length; i++) inputs[i].setAttribute('placeholder', inputs[i].dataset.ph);
    working = false;
  }
  window.sdSetLang = function (l) {
    lang = l === 'bn' ? 'bn' : 'en'; set('sd-lang', lang);
    if (PARENT) { if (lang === 'bn') root.setAttribute('lang', 'bn'); else root.setAttribute('lang', 'en'); }
    if (lang === 'bn') walk(document.body); else restore();
    paintToggles();
  };

  /* ---------- Toggles anywhere on a screen ---------- */
  // Profile pictures: <span data-avatar="Full Name"> gets avatars/full-name.svg (see tools/make_avatars.py)
  var AVATARS = ['aanya-rahman', 'abdul-karim', 'accounts-office', 'arif-karim', 'class-iv-b-updates', 'fahim-uddin', 'farhana-islam', 'farzana-ahmed', 'imran-hossain', 'ishrat-jahan', 'jamal-mia', 'karim-hossain', 'karim-rahman', 'labiba-sultana', 'mahir-chowdhury', 'maliha-akter', 'nadia-rahman', 'nafis-ahmed', 'nusrat-jahan', 'rafiq-hasan', 'rafsan-kabir', 'rayan-rahman', 'riya-das', 'rupa-akter', 'sadman-sakib', 'salma-begum', 'samira-islam', 'school-office', 'shahed-rahim', 'tahmid-hasan', 'tasnim-ahmed', 'tasnim-ara', 'transport-desk', 'unknown', 'zayan-ahmed'];
  function paintAvatars() {
    var els = document.querySelectorAll('[data-avatar]');
    for (var i = 0; i < els.length; i++) {
      var raw = els[i].getAttribute('data-avatar') || '';
      if (raw.indexOf('{{') >= 0 || els[i].getAttribute('data-av-done') === raw) continue;
      var name = raw.replace(/^(Ms|Mr|Mrs)\. /, '').split(' · ')[0];
      var slug = name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-+|-+$/g, '');
      if (AVATARS.indexOf(slug) < 0) slug = 'unknown';
      els[i].style.backgroundImage = 'url(avatars/' + slug + '.svg)';
      els[i].style.backgroundSize = 'cover';
      els[i].style.backgroundPosition = 'center';
      els[i].setAttribute('data-av-done', raw);
    }
  }
  function paintToggles() {
    paintAvatars();
    var a = document.querySelectorAll('[data-lang-toggle]');
    for (var i = 0; i < a.length; i++) { var want = lang === 'bn' ? 'English' : 'বাংলা'; if (a[i].textContent !== want) a[i].textContent = want; var al = lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'; if (a[i].getAttribute('aria-label') !== al) a[i].setAttribute('aria-label', al); }
    var s = document.querySelectorAll('[data-lang-set]');
    for (var j = 0; j < s.length; j++) { var v = s[j].getAttribute('data-lang-set') === lang ? 'true' : 'false'; if (s[j].getAttribute('aria-pressed') !== v) s[j].setAttribute('aria-pressed', v); }
    var tl = document.querySelectorAll('[data-theme-label]');
    for (var q = 0; q < tl.length; q++) { var lab = theme === 'dark' ? 'Light mode' : 'Dark mode'; if (tl[q].textContent !== lab) tl[q].textContent = lab; }
    var th = document.querySelectorAll('[data-theme-set]');
    for (var k = 0; k < th.length; k++) { var w2 = th[k].getAttribute('data-theme-set') === theme ? 'true' : 'false'; if (th[k].getAttribute('aria-pressed') !== w2) th[k].setAttribute('aria-pressed', w2); }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-lang-toggle],[data-lang-set],[data-theme-set],[data-theme-toggle]');
    if (!t) return;
    if (t.hasAttribute('data-lang-toggle')) { e.preventDefault(); window.sdSetLang(lang === 'bn' ? 'en' : 'bn'); }
    else if (t.hasAttribute('data-lang-set')) window.sdSetLang(t.getAttribute('data-lang-set'));
    else if (t.hasAttribute('data-theme-set')) window.sdSetTheme(t.getAttribute('data-theme-set'));
    else window.sdSetTheme(theme === 'dark' ? 'light' : 'dark');
  }, true);
  window.addEventListener('storage', function (e) {
    if (e.key === 'sd-theme') { theme = e.newValue === 'dark' ? 'dark' : 'light'; root.setAttribute('data-theme', theme); paintToggles(); }
    if (e.key === 'sd-lang' && (e.newValue === 'bn') !== (lang === 'bn')) window.sdSetLang(e.newValue);
  });

  function boot() {
    paintToggles();
    if (PARENT && lang === 'bn') walk(document.body);
    new MutationObserver(function (muts) {
      if (working) return;
      var again = false;
      muts.forEach(function (m) {
        if (m.type === 'characterData') { if (!skip(m.target.parentElement) && PARENT && lang === 'bn') apply(m.target); }
        else if (m.addedNodes.length && !(m.target.closest && m.target.closest('[data-lang-toggle],[data-theme-label]'))) again = true;
      });
      if (again) { working = true; paintToggles(); working = false; if (PARENT && lang === 'bn') walk(document.body); }
      if (muts.some(function (m) { return m.type === 'attributes'; })) paintAvatars();
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['data-avatar'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
