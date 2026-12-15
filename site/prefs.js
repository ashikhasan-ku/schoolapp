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
  if (/^(A|XAdminComms)/.test(screen)) root.classList.add('sd-admin');
  var lang = get('sd-lang') === 'bn' ? 'bn' : 'en';
  if (PARENT && lang === 'bn') root.setAttribute('lang', 'bn');

  var DICT = {
    // January 2027 demo additions
    'Confirm payment': 'পেমেন্ট নিশ্চিত করুন', 'Cancel': 'বাতিল', 'Confirm and pay': 'নিশ্চিত করে দিন', 'Amount': 'পরিমাণ', 'For': 'কিসের জন্য', 'Paid to': 'যাবে',
    'Sunnydale School’s bank': 'সানিডেল স্কুলের ব্যাংকে', 'Aanya · January fee': 'আনিয়া · জানুয়ারির ফি',
    'Next you confirm on your bank’s secure page. We never see your card or bank password.': 'এরপর আপনার ব্যাংকের নিরাপদ পেজে নিশ্চিত করবেন। আমরা আপনার কার্ড বা ব্যাংকের পাসওয়ার্ড দেখি না।',
    'Pay at the school’s bank or the accounts office. Accounts records it and your receipt appears here.': 'স্কুলের ব্যাংকে বা হিসাব অফিসে ফি দিন। হিসাব অফিস তা লিখে রাখবে, রসিদ এখানে দেখাবে।',
    'Trip not started yet': 'ট্রিপ এখনো শুরু হয়নি', 'Bus left school at 3:05 pm': 'বাস বিকেল ৩:০৫-এ স্কুল ছেড়েছে', 'Reached Road 11, Banani': 'বনানী রোড ১১-এ পৌঁছেছে',
    'Bus 4 reached your stop at 3:24 pm': 'বাস ৪ বিকেল ৩:২৪-এ আপনার স্টপে পৌঁছেছে', 'Arrived': 'পৌঁছেছে', 'At your stop': 'আপনার স্টপে', 'Trip ended': 'ট্রিপ শেষ',
    'Call transport staff': 'পরিবহন কর্মীকে কল', 'Bus 4 · transport staff Jamal Mia': 'বাস ৪ · পরিবহন কর্মী জামাল মিয়া', 'About 10 min late': 'প্রায় ১০ মিনিট দেরি',
    'The map goes live when the transport staff on Bus 4 taps Start trip.': 'বাস ৪-এর পরিবহন কর্মী ট্রিপ শুরু করলেই ম্যাপ লাইভ হবে।',
    'Live from the transport staff’s phone. Checkpoints are set by the school.': 'পরিবহন কর্মীর ফোন থেকে লাইভ। চেকপয়েন্ট ঠিক করে স্কুল।',
    // more screens, Dec 2026 (tools/bn_more.json)
    'BDT': '৳',
    '(optional)': '(ঐচ্ছিক)',
    '1 day': '১ দিন',
    '2 homework due Thursday': 'বৃহস্পতিবার ২টি বাড়ির কাজ জমা',
    '23 families said thanks': '২৩টি পরিবার ধন্যবাদ জানিয়েছে',
    '412 of 500': '৫০০-এর মধ্যে ৪১২',
    '6 new class photos': 'ক্লাসের ৬টি নতুন ছবি',
    '9 am – 1 pm': 'সকাল ৯টা – দুপুর ১টা',
    'A one-time code for today. Open until 2:15 pm.': 'শুধু আজকের জন্য একবার ব্যবহারযোগ্য কোড। দুপুর ২:১৫ পর্যন্ত খোলা।',
    'Aanya did very well in today’s maths quiz.': 'আজকের গণিত কুইজে আনিয়া খুব ভালো করেছে।',
    'Aanya did very well in today’s maths quiz. Please help her practise fractions at home this week.': 'আজকের গণিত কুইজে আনিয়া খুব ভালো করেছে। এই সপ্তাহে বাসায় ওকে ভগ্নাংশ অনুশীলনে সাহায্য করবেন।',
    'Aanya did very well in today’s maths quiz…': 'আজকের গণিত কুইজে আনিয়া খুব ভালো করেছে…',
    'Aanya is improving steadily. More reading practice will help in English.': 'আনিয়া ধীরে ধীরে উন্নতি করছে। বেশি পড়ার অনুশীলন ইংরেজিতে সাহায্য করবে।',
    'Aanya is present at school today.': 'আনিয়া আজ স্কুলে উপস্থিত।',
    'Aanya was picked up': 'আনিয়াকে নিয়ে যাওয়া হয়েছে',
    'Aanya will be absent tomorrow': 'আনিয়া আগামীকাল অনুপস্থিত থাকবে',
    'Accounts office': 'হিসাব অফিস',
    'Add a guardian': 'অভিভাবক যোগ করুন',
    'Add a person': 'একজনকে যোগ করুন',
    'Add all dates to my phone calendar': 'সব তারিখ ফোনের ক্যালেন্ডারে যোগ করুন',
    'Add doctor’s note photo': 'ডাক্তারের চিঠির ছবি যোগ করুন',
    'Allergies or food needs? Tell us in Feedback and the kitchen will see it.': 'অ্যালার্জি বা খাবারের বিশেষ প্রয়োজন? মতামতে জানান, রান্নাঘর দেখতে পাবে।',
    'Allergy or food need': 'অ্যালার্জি বা খাবারের প্রয়োজন',
    'Also sent by SMS.': 'এসএমএসেও পাঠানো হয়েছে।',
    'Announcements only': 'শুধু ঘোষণা',
    'Annual sports day': 'বার্ষিক ক্রীড়া দিবস',
    'Appearance': 'দেখার ধরন',
    'Approved': 'অনুমোদিত',
    'Approved to collect': 'নিয়ে যাওয়ার অনুমতি আছে',
    'Art': 'চারুকলা',
    'BDT 1,800 a month · billed separately, with its own receipt': 'মাসে ৳ ১,৮০০ · আলাদা বিল, আলাদা রসিদ',
    'BDT 7,800 for Aanya · due 31 Jan': 'আনিয়ার জন্য ৳ ৭,৮০০ · শেষ তারিখ ৩১ জানুয়ারি',
    'BDT 7,800 for Class IV. Pay in the app and get your receipt instantly.': 'শ্রেণি IV-এর জন্য ৳ ৭,৮০০। অ্যাপে পরিশোধ করুন, সঙ্গে সঙ্গে রসিদ পাবেন।',
    'BDT 7,800 is paid for Aanya’s January fee. A receipt is in the app and was sent by SMS.': 'আনিয়ার জানুয়ারিের ফি ৳ ৭,৮০০ পরিশোধ হয়েছে। রসিদ অ্যাপে আছে এবং এসএমএসে পাঠানো হয়েছে।',
    'Back to home': 'হোমে ফিরে যান',
    'Because of heavy rain and waterlogging on roads near the school, classes are cancelled tomorrow. Homework for tomorrow will be posted in the app by 9 am.': 'স্কুলের কাছের রাস্তায় ভারী বৃষ্টি ও জলাবদ্ধতার কারণে আগামীকাল ক্লাস বন্ধ থাকবে। আগামীকালের বাড়ির কাজ সকাল ৯টার মধ্যে অ্যাপে দেওয়া হবে।',
    'Book': 'বুক করুন',
    'Breakdown and receipts': 'বিস্তারিত ও রসিদ',
    'Bus 3 often arrives late in the morning': 'সকালে বাস ৩ প্রায়ই দেরিতে আসে',
    'Bus 4 will leave 10 minutes late today': 'আজ বাস ৪ ১০ মিনিট দেরিতে ছাড়বে',
    'Bus 4 · Rayan': 'বাস ৪ · রায়ান',
    'Bus 4 · driver Abdul Karim': 'বাস ৪ · চালক আব্দুল করিম',
    'By Salma Begum at the main gate': 'মূল গেট থেকে সালমা বেগম',
    'Call the school': 'স্কুলে ফোন করুন',
    'Can we talk by phone?': 'ফোনে কথা বলা যাবে?',
    'Changes to today’s bus closed at 2:05 pm. Call the transport desk.': 'আজকের বাসে পরিবর্তনের সময় দুপুর ২:০৫-এ শেষ। পরিবহন ডেস্কে ফোন করুন।',
    'Choose your bank next': 'পরের ধাপে ব্যাংক বেছে নিন',
    'Class IV science fair on 20 January': '২০ জানুয়ারি শ্রেণি IV-এর বিজ্ঞান মেলা',
    'Class IV-B updates': 'শ্রেণি IV-B-এর খবর',
    'Class IV-B · 6 photos': 'শ্রেণি IV-B · ৬টি ছবি',
    'Class routine': 'ক্লাস রুটিন',
    'Class teacher · Aanya': 'শ্রেণি শিক্ষক · আনিয়া',
    'Class teacher · Mathematics': 'শ্রেণি শিক্ষক · গণিত',
    'Class teacher · Rayan': 'শ্রেণি শিক্ষক · রায়ান',
    'Class teacher · Replies 8 am–4 pm': 'শ্রেণি শিক্ষক · সকাল ৮টা–বিকেল ৪টা উত্তর দেন',
    'Class teacher’s comment': 'শ্রেণি শিক্ষকের মন্তব্য',
    'Class test 2': 'ক্লাস টেস্ট ২',
    'Classes continue on the next school day.': 'পরের স্কুল দিবসে ক্লাস চলবে।',
    'Collects Aanya (IV-B) and Rayan (VII-A) · changes every day': 'আনিয়া (IV-B) ও রায়ানকে (VII-A) নেন · প্রতিদিন বদলায়',
    'Coming up for Aanya': 'আনিয়ার সামনের দিনগুলো',
    'Contains: fish': 'আছে: মাছ',
    'Create a pickup code': 'পিকআপ কোড তৈরি করুন',
    'Create pickup code': 'পিকআপ কোড তৈরি করুন',
    'Cancel code': 'কোড বাতিল করুন',
    'Code cancelled. It no longer works at the gate.': 'কোড বাতিল হয়েছে। গেটে আর কাজ করবে না।',
    'DEC': 'ডিসে',
    'NOV': 'নভে',
    'Dark': 'ডার্ক',
    'Light': 'লাইট',
    'Done': 'সম্পন্ন',
    'Download report card': 'রিপোর্ট কার্ড ডাউনলোড করুন',
    'Dues, payments and receipts': 'বকেয়া, পরিশোধ ও রসিদ',
    'Emergency alert from the Principal’s office': 'প্রধান শিক্ষকের অফিস থেকে জরুরি সতর্কবার্তা',
    'Emergency alert from the school': 'স্কুল থেকে জরুরি সতর্কবার্তা',
    'Exam routine': 'পরীক্ষার রুটিন',
    'Exam routine published': 'পরীক্ষার রুটিন প্রকাশিত',
    'Exams': 'পরীক্ষা',
    'Exams begin on 24 January. Each paper starts at 9 am.': '২৪ জানুয়ারি পরীক্ষা শুরু। প্রতিটি পরীক্ষা সকাল ৯টায় শুরু।',
    'Family driver · added 14 Jan': 'পারিবারিক চালক · ১৪ জানুয়ারি যোগ করা',
    'Family event': 'পারিবারিক অনুষ্ঠান',
    'Family on this account': 'এই অ্যাকাউন্টের পরিবার',
    'Father': 'বাবা',
    'Mother': 'মা',
    'Fees and receipts': 'ফি ও রসিদ',
    'Final 2025': 'বার্ষিক ২০২৫',
    'Food was cold': 'খাবার ঠান্ডা ছিল',
    'From teachers and the office': 'শিক্ষক ও অফিস থেকে',
    'Fruit cup': 'ফলের কাপ',
    'Got it': 'বুঝেছি',
    'Half-yearly exam routine for Class IV': 'শ্রেণি IV-এর অর্ধবার্ষিক পরীক্ষার রুটিন',
    'Half-yearly exams begin': 'অর্ধবার্ষিক পরীক্ষা শুরু',
    'Half-yearly exams from 24 January': '২৪ জানুয়ারি থেকে অর্ধবার্ষিক পরীক্ষা',
    'How do you want to meet?': 'কীভাবে দেখা করতে চান?',
    'How was today’s lunch for Aanya?': 'আনিয়ার আজকের দুপুরের খাবার কেমন ছিল?',
    'I have seen this': 'আমি দেখেছি',
    'In person': 'সরাসরি',
    'In progress': 'চলছে',
    'Interrupted': 'বাধাগ্রস্ত',
    'It was okay': 'মোটামুটি',
    'Kitchen team': 'রান্নাঘরের দল',
    'Language and alerts': 'ভাষা ও সতর্কবার্তা',
    'Language · ভাষা': 'ভাষা',
    'Large': 'বড়',
    'Normal': 'সাধারণ',
    'Learning with care since 1998': '১৯৯৮ সাল থেকে যত্নে শেখা',
    'Live from the driver’s phone.': 'চালকের ফোন থেকে সরাসরি।',
    'Loved it': 'খুব ভালো লেগেছে',
    'Loved the menu': 'মেনু খুব ভালো লেগেছে',
    'Lunch plan (BDT 1,800) is billed separately each month.': 'দুপুরের খাবারের প্ল্যান (৳ ১,৮০০) প্রতি মাসে আলাদা বিল হয়।',
    'Lunch was cold on Monday': 'সোমবার দুপুরের খাবার ঠান্ডা ছিল',
    'Mark all as read': 'সব পড়া হয়েছে',
    'Maths and science · Class IV-B': 'গণিত ও বিজ্ঞান · শ্রেণি IV-B',
    'Meals and canteen': 'খাবার ও ক্যান্টিন',
    'Message': 'বার্তা',
    'Mild spice': 'হালকা ঝাল',
    'Mobile number': 'মোবাইল নম্বর',
    'Monthly lunch and snack plan': 'মাসিক দুপুরের খাবার ও নাশতার প্ল্যান',
    'Mother · you': 'মা · আপনি',
    'Ms. Farzana Ahmed replied': 'মিস ফারজানা আহমেদ উত্তর দিয়েছেন',
    'Nadia Rahman (mother) · Karim Rahman (father)': 'নাদিয়া রহমান (মা) · করিম রহমান (বাবা)',
    'Nadia Rahman · Mother': 'নাদিয়া রহমান · মা',
    'No': 'না',
    'Not good': 'ভালো না',
    'Note for the teacher': 'শিক্ষকের জন্য নোট',
    'Notifications': 'বিজ্ঞপ্তি',
    'January fee is due': 'জানুয়ারিের ফি বাকি',
    'January fee is due by 31 January': 'জানুয়ারিের ফি ৩১ জানুয়ারিের মধ্যে দিতে হবে',
    'December lunch plan · BDT 1,800': 'ডিসেম্বরের খাবারের প্ল্যান · ৳ ১,৮০০',
    'Only Class IV-B families can see these. Saving is off.': 'শুধু শ্রেণি IV-B-এর পরিবাররা দেখতে পায়। সেভ করা বন্ধ।',
    'Only numbers registered with the school can sign in. New number? Ask the office to update it.': 'স্কুলে নিবন্ধিত নম্বর দিয়েই শুধু সাইন ইন করা যায়। নতুন নম্বর? অফিসকে হালনাগাদ করতে বলুন।',
    'Only people you approve can collect Aanya. You get an alert when she leaves.': 'আপনার অনুমোদিত মানুষরাই আনিয়াকে নিতে পারবেন। ও বের হলে আপনি সতর্কবার্তা পাবেন।',
    'Paid': 'পরিশোধিত',
    'Paid with': 'পরিশোধের মাধ্যম',
    'Parent-teacher meeting': 'অভিভাবক-শিক্ষক সভা',
    'Past requests': 'আগের আবেদন',
    'Pause plan from next month': 'পরের মাস থেকে প্ল্যান বন্ধ রাখুন',
    'Pay with': 'যেভাবে পরিশোধ করবেন',
    'Payment successful': 'পরিশোধ সফল',
    'Phone call': 'ফোন কল',
    'Pick dates': 'তারিখ বাছুন',
    'Picked up by you': 'আপনি নিয়ে গেছেন',
    'Please add a dark mode': 'দয়া করে ডার্ক মোড যোগ করুন',
    'Portion too small': 'পরিমাণ খুব কম',
    'Preview': 'নমুনা',
    'Published 4 December': '৪ ডিসেম্বর প্রকাশিত',
    'Quick choices': 'দ্রুত বাছাই',
    'Reason': 'কারণ',
    'Receipt in the app and by SMS · charge [AS SET BY THE SCHOOL]': 'রসিদ অ্যাপে ও এসএমএসে · চার্জ [স্কুল যেমন নির্ধারণ করে]',
    'Received': 'গৃহীত',
    'Recent pickups': 'সাম্প্রতিক পিকআপ',
    'Reference': 'রেফারেন্স',
    'Resolved': 'সমাধান হয়েছে',
    'Routine in Notices': 'রুটিন নোটিশে',
    'SMS backup': 'এসএমএস ব্যাকআপ',
    'Sat 30 Jan · 15 min each': 'শনি ৩০ জানুয়ারি · প্রতিটি ১৫ মিনিট',
    'Say thanks': 'ধন্যবাদ জানান',
    'Thanked': 'ধন্যবাদ জানানো হয়েছে',
    'You and 23 other families': 'আপনি ও আরও ২৩টি পরিবার',
    'School bus, route 4': 'স্কুল বাস, রুট ৪',
    'School checking': 'স্কুল যাচাই করছে',
    'School closed': 'স্কুল বন্ধ',
    'School closed on 21 February for Language Day': 'শহীদ দিবস উপলক্ষে ২১ ফেব্রুয়ারি স্কুল বন্ধ',
    'School closed tomorrow, Tuesday 19 January': 'আগামীকাল, মঙ্গলবার ১৯ জানুয়ারি স্কুল বন্ধ',
    'Science fair practice · Class IV-B': 'বিজ্ঞান মেলার অনুশীলন · শ্রেণি IV-B',
    'Search services': 'সেবা খুঁজুন',
    'See homework': 'বাড়ির কাজ দেখুন',
    'Send me a code': 'আমাকে কোড পাঠান',
    'Send to class teacher': 'শ্রেণি শিক্ষকের কাছে পাঠান',
    'Send to the school': 'স্কুলে পাঠান',
    'Sent by the Principal’s office · 4:10 pm today': 'প্রধান শিক্ষকের অফিস থেকে পাঠানো · আজ বিকেল ৪:১০',
    'Sick · 11 January': 'অসুস্থ · ১১ জানুয়ারি',
    'Snack, 10:30 am': 'নাশতা, সকাল ১০:৩০',
    'Snack:': 'নাশতা:',
    'Social studies': 'সমাজবিজ্ঞান',
    'Someone else picking up today?': 'আজ অন্য কেউ নিতে আসবেন?',
    'Sorry about that. We now serve Class IV first, at 12:30 pm sharp.': 'দুঃখিত। এখন আমরা শ্রেণি IV-কে আগে দিই, ঠিক দুপুর ১২:৩০-এ।',
    'Sports uniform is needed on Thursday': 'বৃহস্পতিবার খেলার পোশাক লাগবে',
    'Students should bring their project files on the day.': 'শিক্ষার্থীরা সেদিন প্রজেক্ট ফাইল নিয়ে আসবে।',
    'Subjects': 'বিষয়',
    'Subscribed': 'সাবস্ক্রাইব করা',
    'Successful': 'সফল',
    'Sun': 'রবি',
    'Mon': 'সোম',
    'Tue': 'মঙ্গল',
    'Wed': 'বুধ',
    'Thu': 'বৃহঃ',
    'Teacher': 'শিক্ষক',
    'Teachers': 'শিক্ষক',
    'Teachers reply 8 am – 4 pm on school days.': 'স্কুলের দিনে শিক্ষকরা সকাল ৮টা – বিকেল ৪টা উত্তর দেন।',
    'Tell me about': 'যা জানাবে',
    'Tell us more': 'আরও লিখুন',
    'Text size': 'লেখার আকার',
    'Thank you': 'ধন্যবাদ',
    'Thank you. I will send a practice sheet tomorrow.': 'ধন্যবাদ। আগামীকাল একটি অনুশীলনী পাঠাব।',
    'The right team sees it. You will get a reply here.': 'সংশ্লিষ্ট দল দেখবে। উত্তর এখানেই পাবেন।',
    'This app': 'এই অ্যাপ',
    'Thu 14 Jan': 'বৃহঃ ১৪ জানুয়ারি',
    'Tue 12 Jan': 'মঙ্গল ১২ জানুয়ারি',
    'Wed 13 Jan': 'বুধ ১৩ জানুয়ারি',
    'Time': 'সময়',
    'Today’s update': 'আজকের খবর',
    'Tomorrow': 'আগামীকাল',
    'Transport': 'পরিবহন',
    'Travel': 'ভ্রমণ',
    'Uncle · daily pass · photo checked': 'চাচা · দৈনিক পাস · ছবি যাচাই করা',
    'Urgent alerts by SMS too': 'জরুরি সতর্কবার্তা এসএমএসেও',
    'Use the mobile number you gave the school. No password to remember.': 'স্কুলকে দেওয়া মোবাইল নম্বর ব্যবহার করুন। কোনো পাসওয়ার্ড মনে রাখতে হবে না।',
    'Victory Day': 'শহীদ দিবস',
    'Video': 'ভিডিও',
    'View receipt': 'রসিদ দেখুন',
    'Visa card ending 4417': 'Visa কার্ড, শেষ ৪৪১৭',
    'Voice message · 0:24': 'ভয়েস বার্তা · ০:২৪',
    'Voice · 0:18': 'ভয়েস · ০:১৮',
    'We are testing a new route from next week.': 'আগামী সপ্তাহ থেকে আমরা নতুন রুট পরীক্ষা করছি।',
    'Welcome. Sign in with your phone.': 'স্বাগতম। ফোন দিয়ে সাইন ইন করুন।',
    'What is it about?': 'বিষয় কী?',
    'When the bus is 10 minutes away': 'বাস ১০ মিনিট দূরে থাকলে',
    'When your child arrives or is absent': 'সন্তান পৌঁছালে বা অনুপস্থিত থাকলে',
    'When?': 'কবে?',
    'Which child?': 'কোন সন্তান?',
    'Worksheet.pdf · 240 KB': 'Worksheet.pdf · ২৪০ KB',
    'Write detailed feedback': 'বিস্তারিত মতামত লিখুন',
    'Yes, she can go': 'হ্যাঁ, ও যেতে পারবে',
    'Your December receipt is ready to download': 'আপনার ডিসেম্বরের রসিদ ডাউনলোডের জন্য তৈরি',
    'Your feedback': 'আপনার মতামত',
    'Your gate pass': 'আপনার গেট পাস',
    'Your school app': 'আপনার স্কুলের অ্যাপ',
    'the school office': 'স্কুল অফিস',
    'Posted by the school office': 'স্কুল অফিস দিয়েছে',
    '· Lunch, 12:30 pm': '· দুপুরের খাবার, দুপুর ১২:৩০',
    '· Roll': '· রোল',
    'Mr. Rafiq Alam': 'জনাব রফিক আলম',
    'Mark as done': 'সম্পন্ন চিহ্নিত করুন',
    'All done this week': 'এই সপ্তাহের সব শেষ',
    'Nothing left to hand in': 'জমা দেওয়ার কিছু বাকি নেই',
    'This week': 'এই সপ্তাহ',
    'You’re all caught up': 'সব দেখা হয়ে গেছে',
    'New updates from the school will show here.': 'স্কুলের নতুন খবর এখানে দেখাবে।',
    'All': 'সব',
    'Unread': 'না-পড়া',
    'You’re offline. Showing what was saved.': 'আপনি অফলাইনে। সেভ করা তথ্য দেখানো হচ্ছে।',
    'Lunch': 'দুপুরের খাবার',
    'Picked up': 'নিয়ে গেছেন',
    'Bus home': 'বাসে বাড়ি',
    'Homework': 'বাড়ির কাজ',
    'Pay': 'পরিশোধ',
    'School': 'স্কুল',
    'Sick': 'অসুস্থ',
    'Other': 'অন্যান্য',
    'Today': 'আজ',
    'Light mode': 'হালকা মোড',
    'Dark mode': 'ডার্ক মোড',
    'Today': 'আজ', 'Arrived': 'এসেছে', 'School closed tomorrow': 'আগামীকাল স্কুল বন্ধ', 'Science fair trip': 'বিজ্ঞান মেলার ভ্রমণ',
    '6 class photos': 'ক্লাসের ৬টি ছবি', '2 homework due': '২টি বাড়ির কাজ বাকি', '1 homework due': '১টি বাড়ির কাজ বাকি', 'Maths and science · Thursday': 'গণিত ও বিজ্ঞান · বৃহস্পতিবার',
    'English · Wednesday': 'ইংরেজি · বুধবার', 'Science fair practice · 2:30 pm': 'বিজ্ঞান মেলার অনুশীলন · দুপুর ২:৩০', 'Your answer needed · by 19 Jan': 'আপনার উত্তর দরকার · ১৯ জানুয়ারিের মধ্যে',
    'January fee · due 31 Jan': 'জানুয়ারিের ফি · শেষ তারিখ ৩১ জানুয়ারি',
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
    'Your answer needed': 'আপনার উত্তর দরকার', 'Can Aanya join the science fair trip on 20 January?': '২০ জানুয়ারি বিজ্ঞান মেলার ভ্রমণে আনিয়া কি যেতে পারবে?',
    'Please reply by 19 January.': '১৯ জানুয়ারিের মধ্যে উত্তর দিন।', 'Answer yes or no': 'হ্যাঁ বা না জানান', 'Science: draw the water cycle': 'বিজ্ঞান: পানিচক্র আঁকো',
    'Due Thursday.': 'জমা বৃহস্পতিবার।', 'View homework': 'বাড়ির কাজ দেখুন', 'Notice': 'নোটিশ', 'Half-yearly exams begin on 24 January': '২৪ জানুয়ারি থেকে অর্ধবার্ষিক পরীক্ষা শুরু',
    'The full exam routine is in Notices.': 'পুরো পরীক্ষার রুটিন নোটিশে আছে।', 'Read notice': 'নোটিশ পড়ুন', 'Yesterday': 'গতকাল',
    'Emergency alert · 4:10 pm': 'জরুরি সতর্কবার্তা · বিকেল ৪:১০', 'School closed tomorrow, 19 Jan': 'আগামীকাল ১৯ জানুয়ারি স্কুল বন্ধ',
    'Search fees, bus, বাড়ির কাজ': 'ফি, বাস, বাড়ির কাজ খুঁজুন',
    'Lunch': 'দুপুরের খাবার', 'Fish curry': 'মাছের তরকারি', 'Maths and science · Thu': 'গণিত ও বিজ্ঞান · বৃহস্পতি', 'January · due 31 Jan': 'জানুয়ারি · শেষ তারিখ ৩১ জানুয়ারি',
    'Salma Begum · one-time code': 'সালমা বেগম · এককালীন কোড', 'Rice and dal · 12:30 pm': 'ভাত ও ডাল · দুপুর ১২:৩০', 'Class test 2 · 412 of 500': 'ক্লাস টেস্ট ২ · ৫০০-এর মধ্যে ৪১২',
    'Pay fees': 'ফি দিন', 'Card or bank, 2 taps': 'কার্ড বা ব্যাংক, ২ ট্যাপে', 'Request leave': 'ছুটির আবেদন', 'Goes to the class teacher': 'শ্রেণিশিক্ষকের কাছে যাবে',
    'Pickup code': 'পিকআপ কোড', 'For someone else today': 'আজ অন্য কেউ নিতে এলে', 'Message teacher': 'শিক্ষককে বার্তা', 'Replies 8 am to 4 pm': 'সকাল ৮টা থেকে বিকেল ৪টায় উত্তর',
    'Every day': 'প্রতিদিন', 'Learning': 'পড়াশোনা', 'Talk to school': 'স্কুলের সাথে কথা', 'Payments': 'পেমেন্ট', 'Campus life': 'ক্যাম্পাস জীবন',
    'Notices': 'নোটিশ', 'Meals': 'খাবার', 'Meetings': 'মিটিং', 'Receipts': 'রসিদ', 'Event fees': 'ইভেন্ট ফি', 'Settings': 'সেটিংস',
    'Try fees, bus, homework or results. You can also search in Bangla.': 'ফি, বাস, বাড়ির কাজ বা ফলাফল লিখে দেখুন।',
    'Present': 'উপস্থিত', 'Absent': 'অনুপস্থিত', 'On leave': 'ছুটিতে', '· Fri and Sat are weekends': '· শুক্র ও শনি সাপ্তাহিক ছুটি',
    'Absent on Tuesday, 5 January': '৫ জানুয়ারি মঙ্গলবার অনুপস্থিত', 'Reason needed': 'কারণ জানান', 'Reason sent': 'কারণ পাঠানো হয়েছে',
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
    [/^Unread · (\d+)$/, 'না-পড়া · $1'],
    [/^Good morning, (.+)$/, 'শুভ সকাল, $1'], [/^Good afternoon, (.+)$/, 'শুভ অপরাহ্ন, $1'], [/^Good evening, (.+)$/, 'শুভ সন্ধ্যা, $1'],
    [/^(\w+) was picked up by (.+)$/, '$2 $1-কে নিয়ে গেছেন'], [/^Picked up by Salma at (.+)$/, '$1-এ সালমা নিয়ে গেছেন'], [/^Picked up safely at (.+)$/, '$1-এ নিরাপদে নেওয়া হয়েছে'], [/^On Bus (\d+), home at (.+)$/, 'বাস $1-এ, বাড়ি পৌঁছাবে $2'],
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
      var rest = x.replace(/\b(Ms|Mr|Mrs|IV|VII|VI|V|III|II|A|B|C|SMS|PDF|KB|BDT|Visa|Sunnydale)\b/g, '').replace(/\b[A-Z][a-z]+ [A-Z][a-z]+\b/g, '');
      if ((x !== t || /\d/.test(t)) && !/[a-z]{3,}/.test(rest)) out = x;
    }
    if (out === undefined) return s;
    out = digits(times(out.replace(/\bBDT /g, '৳ ')));
    return s.replace(t, out);
  }
  var ORIG = new WeakMap(), MINE = new WeakMap(), working = false;
  function skip(el) { return !el || el.closest('script,style,svg,[data-lang-toggle],[data-theme-label],[data-no-i18n],.m-toast,.splash,.sd-splash') || /^(SCRIPT|STYLE|TEXTAREA)$/.test(el.tagName); }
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
  window.sdTr = tr;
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
  // Demo controls (trip stage, payment result, staff role) stay hidden until the presenter taps "Demo"
  function closeSplash() {
    var sp = document.querySelector('.sd-splash');
    if (!sp) return;
    var wait = Math.max(0, 2000 - (window.performance ? performance.now() : 0));
    setTimeout(function () { sp.classList.add('sd-splash-done'); }, wait);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', closeSplash); else closeSplash();
  window.sdSetDemo = function (v) {
    set('sd-demo', v ? '1' : '0'); root.classList.toggle('sd-demo-on', !!v);
    var c = document.querySelector('.sd-demo-chip');
    if (c) { c.textContent = v ? 'Hide demo' : 'Demo'; c.setAttribute('aria-pressed', v ? 'true' : 'false'); }
  };
  try { if (window.top !== window) root.classList.add('sd-in-viewer'); } catch (e) { root.classList.add('sd-in-viewer'); }
  function demoChip() {
    if (!document.querySelector('[data-demo]') || document.querySelector('.sd-demo-chip')) return;
    var on = get('sd-demo') === '1';
    root.classList.toggle('sd-demo-on', on);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'sd-demo-chip'; b.setAttribute('data-no-i18n', '1');
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.textContent = on ? 'Hide demo' : 'Demo';
    b.addEventListener('click', function () {
      on = !root.classList.contains('sd-demo-on'); set('sd-demo', on ? '1' : '0'); root.classList.toggle('sd-demo-on', on);
      b.textContent = on ? 'Hide demo' : 'Demo'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.body.appendChild(b);
  }
  // Offline banner: shows when the device loses its connection
  function offlineBanner() {
    if (document.querySelector('.sd-offline') || !document.querySelector('x-dc,[data-dc-root],.scroll,script[data-dc-script]')) return;
    var d = document.createElement('div');
    d.className = 'sd-offline'; d.setAttribute('role', 'status'); d.setAttribute('aria-live', 'polite');
    d.textContent = 'You’re offline. Showing what was saved.';
    document.body.appendChild(d);
    function upd() { d.classList.toggle('on', navigator.onLine === false); }
    window.addEventListener('online', upd); window.addEventListener('offline', upd); upd();
  }
  function paintToggles() {
    offlineBanner();
    demoChip();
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

/*
  Demo behaviour shared by every screen (January 2027):
  - Plan modules: switches on Admin > Plan and modules hide their screens, tiles and menu items everywhere.
  - Back arrows return to the screen you came from (Services, Home or a card).
  - Links that only exist in the real product show a short note instead of doing nothing.
  - Admin pages get a menu button on phones.
  - Bus trip: Transport staff starts a trip in staff mode and the parent's bus map follows it (same browser, demo only).
*/
(function () {
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var root = document.documentElement;
  var screen = (location.pathname.split('/').pop() || '').replace(/\.dc(\.html)?$/, '').replace('.html', '');
  var APP = /^(X(?!Guide)|Parent|T|A)/.test(screen) && !/^(Main|FlowMap|XGuide)$/.test(screen);

  var css = document.createElement('style');
  css.textContent = [
    '.sd-mod-hide{display:none!important}',
    'html.sd-off-teacher [data-mod="teacher"],html.sd-off-transport [data-mod="transport"],html.sd-off-pickup [data-mod="pickup"],html.sd-off-meals [data-mod="meals"],html.sd-off-pay [data-mod="pay"]{display:none!important}',
    'html:not(.sd-off-teacher) [data-mod-off="teacher"],html:not(.sd-off-transport) [data-mod-off="transport"],html:not(.sd-off-pickup) [data-mod-off="pickup"],html:not(.sd-off-meals) [data-mod-off="meals"],html:not(.sd-off-pay) [data-mod-off="pay"]{display:none!important}',
    '.sd-modwall{position:fixed;inset:0;z-index:900;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(246,246,249,.96);font:15px/1.45 -apple-system,BlinkMacSystemFont,Inter,"Hind Siliguri",sans-serif;color:#1D1D1F}',
    '.sd-modwall div{max-width:320px;padding:22px;background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(17,17,40,.12);text-align:center}',
    '.sd-modwall b{display:block;font-size:18px;margin-bottom:6px}.sd-modwall button{margin-top:14px;min-height:46px;padding:0 20px;background:#4F46E5;color:#fff;border:0;border-radius:999px;font:inherit;font-weight:600;cursor:pointer}',
    '.sd-note{position:fixed;left:50%;bottom:96px;z-index:1000;max-width:calc(100% - 40px);padding:11px 18px;background:rgba(29,29,31,.92);color:#fff;border-radius:16px;font:500 14px/1.35 -apple-system,BlinkMacSystemFont,Inter,"Hind Siliguri",sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.2);transform:translateX(-50%);opacity:0;transition:opacity .2s ease;pointer-events:none;text-align:center}',
    '.sd-note.show{opacity:1}',
    '.sd-burger{display:none}',
    '@media (max-width: 820px){',
    ' nav[aria-label="Admin menu"]{position:fixed!important;top:0;bottom:0;left:0;z-index:950;width:280px;overflow-y:auto;transform:translateX(-105%);transition:transform .25s ease;box-shadow:none}',
    ' html.sd-menu-open nav[aria-label="Admin menu"]{transform:none;box-shadow:0 0 40px rgba(0,0,0,.25)}',
    ' nav[aria-label="Admin menu"] ~ main{flex-basis:100%!important;padding-top:68px!important}',
    ' .sd-burger{display:flex;position:fixed;top:12px;left:12px;z-index:940;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 10px;background:var(--bFFFFFF,#fff);color:var(--t1D1D1F,#1D1D1F);border:0;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.12);font:600 15px -apple-system,BlinkMacSystemFont,Inter,sans-serif;cursor:pointer}',
    ' .sd-scrim{position:fixed;inset:0;z-index:945;background:rgba(0,0,0,.3);display:none}',
    ' html.sd-menu-open .sd-scrim{display:block}',
    '}'
  ].join('\n');
  (document.head || root).appendChild(css);

  /* ---------- Plan modules ---------- */
  var MODS = { teacher: 'Teacher tools', transport: 'Transport', pickup: 'Safe pickup', meals: 'Meals', pay: 'Online fee payment' };
  var SCREENS = {
    transport: ['XBus', 'TBus', 'ATransport'], pickup: ['XPickup', 'APickup'], meals: ['XMeals', 'AMeals'], pay: ['ParentPayment'],
    teacher: ['XLeave', 'XMeetings', 'TeacherToday', 'TeacherAttendance', 'TeacherHomework', 'TMarks', 'TLeave', 'TMoments', 'TSlots', 'TMessages']
  };
  function mods() { var m = {}; try { m = JSON.parse(get('sd-modules') || '{}') || {}; } catch (e) {} for (var k in MODS) if (m[k] !== false) m[k] = true; return m; }
  window.sdModules = { names: MODS, get: mods, set: function (k, v) { var m = mods(); m[k] = !!v; set('sd-modules', JSON.stringify(m)); applyMods(); } };
  function applyMods() {
    var m = mods();
    for (var k in MODS) root.classList.toggle('sd-off-' + k, !m[k]);
    var old = document.querySelectorAll('.sd-mod-hide');
    for (var i = 0; i < old.length; i++) old[i].classList.remove('sd-mod-hide');
    if (!APP || screen === 'APlan' || !document.body) return;
    var mine = null;
    for (var key in SCREENS) {
      if (m[key]) continue;
      SCREENS[key].forEach(function (f) {
        if (f === screen) mine = key;
        var a = document.querySelectorAll('a[href^="' + f + '.dc"],a[href^="./' + f + '.dc"]');
        for (var j = 0; j < a.length; j++) a[j].classList.add('sd-mod-hide');
      });
    }
    var wall = document.querySelector('.sd-modwall');
    if (mine && !wall) {
      wall = document.createElement('div'); wall.className = 'sd-modwall'; wall.setAttribute('data-no-i18n', '1');
      wall.innerHTML = '<div><b>' + MODS[mine] + ' is switched off</b>Sunnydale’s plan does not include this module, so nobody sees this screen. Switch it on in Admin › Plan and modules.<br><button type="button">Go back</button></div>';
      wall.querySelector('button').onclick = function () { if (history.length > 1) history.back(); else location.href = 'XHome.dc.html'; };
      document.body.appendChild(wall);
    } else if (!mine && wall) wall.remove();
  }

  /* ---------- Short notes for demo-only links ---------- */
  var noteT;
  window.sdNote = function (text) {
    var n = document.querySelector('.sd-note');
    if (!n) { n = document.createElement('div'); n.className = 'sd-note'; n.setAttribute('role', 'status'); document.body.appendChild(n); }
    n.textContent = text; n.classList.add('show'); clearTimeout(noteT); noteT = setTimeout(function () { n.classList.remove('show'); }, 2600);
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement;
    if (!t || !t.closest) return;
    var dead = t.closest('a[href="#"],a[data-note]');
    if (dead) { e.preventDefault(); window.sdNote(dead.getAttribute('data-note') || 'This opens in the full product.'); return; }
    var back = t.closest('a[aria-label^="Back"]');
    if (back) {
      try {
        var r = new URL(document.referrer);
        if (r.origin === location.origin && r.pathname !== location.pathname && history.length > 1) { e.preventDefault(); history.back(); }
      } catch (x) {}
      return;
    }
    if (t.closest('.sd-burger')) { root.classList.toggle('sd-menu-open'); return; }
    if (t.closest('.sd-scrim') || (root.classList.contains('sd-menu-open') && t.closest('nav[aria-label="Admin menu"] a'))) root.classList.remove('sd-menu-open');
  }, true);

  /* ---------- Admin menu button on phones ---------- */
  function burger() {
    if (!document.querySelector('nav[aria-label="Admin menu"]') || document.querySelector('.sd-burger')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sd-burger'; b.setAttribute('aria-label', 'Open menu'); b.setAttribute('data-no-i18n', '1');
    b.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>Menu';
    var s = document.createElement('div'); s.className = 'sd-scrim';
    document.body.appendChild(s); document.body.appendChild(b);
  }

  /* ---------- Bus trip (demo-live) ---------- */
  var LEG = 25000;
  var STOPS = [
    { name: 'School · Gate 2', lat: 23.7936, lng: 90.4136, time: '3:05', m: 5, note: 'Leave by 3:05 pm. The gate guard waves the bus out.' },
    { name: 'Stop 1 · Road 27, Gulshan', lat: 23.7897, lng: 90.4101, time: '3:14', m: 14, note: 'Wait up to 2 minutes.' },
    { name: 'Stop 2 · Road 11, Banani', lat: 23.7931, lng: 90.4061, time: '3:24', m: 24, note: 'Narrow lane. Stop at the mosque corner.' },
    { name: 'Stop 3 · Kamal Ataturk Ave', lat: 23.7903, lng: 90.4031, time: '3:31', m: 31, note: 'Busy road. Use the service lane.' },
    { name: 'Stop 4 · Mohakhali DOHS', lat: 23.7862, lng: 90.4010, time: '3:42', m: 42, note: 'Last stop. Show the bus pass at the DOHS gate.' }
  ];
  function fire() { try { window.dispatchEvent(new Event('sd-trip')); } catch (e) {} }
  function tget() { try { return JSON.parse(get('sd-trip') || 'null'); } catch (e) { return null; } }
  function tsave(o) { set('sd-trip', JSON.stringify(o)); fire(); }
  window.sdTrip = {
    stops: STOPS, leg: LEG,
    get: tget,
    start: function (ago) { tsave({ state: 'running', start: Date.now() - (ago || 0) }); },
    end: function () { var t = tget() || {}; t.state = 'ended'; tsave(t); },
    reset: function () { try { localStorage.removeItem('sd-trip'); } catch (e) {} fire(); },
    patch: function (o) { var t = tget(); if (!t) return; for (var k in o) t[k] = o[k]; tsave(t); },
    askGps: function () {
      var self = this;
      if (!navigator.geolocation) { self.patch({ gps: false }); return; }
      navigator.geolocation.getCurrentPosition(function () { self.patch({ gps: true }); }, function () { self.patch({ gps: false }); }, { timeout: 8000 });
    },
    progress: function () {
      var t = tget(), n = STOPS.length - 1;
      if (!t) return { phase: 'wait', pos: 0 };
      var p = t.state === 'ended' ? n : Math.max(0, Math.min(n, (Date.now() - t.start) / LEG));
      return { phase: (t.state === 'ended' || p >= n) ? 'done' : 'way', pos: p, gps: t.gps, delayed: t.delayed };
    },
    point: function (p) {
      var i = Math.min(STOPS.length - 2, Math.floor(p)), f = Math.max(0, Math.min(1, p - i)), a = STOPS[i], b = STOPS[i + 1];
      return { lat: a.lat + (b.lat - a.lat) * f, lng: a.lng + (b.lng - a.lng) * f };
    },
    minute: function (p) {
      var i = Math.min(STOPS.length - 2, Math.floor(p)), f = Math.max(0, Math.min(1, p - i));
      return STOPS[i].m + (STOPS[i + 1].m - STOPS[i].m) * f;
    }
  };
  window.addEventListener('storage', function (e) {
    if (e.key === 'sd-trip') fire();
    if (e.key === 'sd-modules') applyMods();
  });

  var pending = false;
  function tick() { pending = false; applyMods(); burger(); }
  function later() { if (!pending) { pending = true; (window.requestAnimationFrame || setTimeout)(tick); } }
  function start() {
    tick();
    new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { later(); return; } }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
