/* Hishabi - static frontend prototype.
   Everything here is hard-coded sample data and UI behaviour.
   There is no backend, database, AI model or SMS sending in this file. */
(() => {
'use strict';

// ---------- text (English / Bangla) ----------
const D = {
  en: {
    ribbon: 'Prototype · sample data only · no real SMS or AI',
    shop: 'Mamun Store', tagline: 'Keep writing your khata. We track the dues.',
    home: 'Home', scan: 'Scan', voice: 'Voice', cust: 'Customers',
    totalDue: 'Total due', over60: 'Over 60 days', custCount: 'Customers with dues',
    collect: 'Collect today', scanBtn: 'Scan a khata page', voiceBtn: 'Add by voice',
    sampleNote: 'Sample data. All names are fictional.',
    low: 'Pays on time', med: 'Gentle reminder', high: 'Remind today',
    scanTitle: 'Scan a khata page', scanSub: 'Take a photo of your page. We read it, you confirm.',
    samplePage: 'Sample khata page', read: 'Read this page',
    reviewTitle: 'Check before saving', allChecked: 'All checked',
    checkAmt: 'Is this amount right?', checkName: 'Which customer is this?', newCust: 'Someone new',
    merge: 'Merge', keep: 'Keep separate', merged: 'Merged', skipped: 'Crossed out, skipped (paid)',
    custTitle: 'Customers', search: 'Search by name', fAll: 'All', fOver: 'Overdue', fOk: 'On time',
    balance: 'Balance due', last: 'since last payment', history: 'History', today: 'Today',
    remind: 'Send reminder', whyTitle: 'Why this advice', back: 'Back',
    sheetTitle: 'Reminder SMS', approve: 'Approve and send', cancel: 'Cancel',
    approveNote: 'Nothing is sent until you approve.', smsProto: 'Prototype: no SMS was sent',
    voiceTitle: 'Add by voice', voiceSub: 'Tap and say who took what, and how much.',
    listening: 'Listening...', heard: 'We heard',
    transcript: '"Karim bhai took 2 kg rice on credit, 140 taka"',
    fCust: 'Customer', fItem: 'Item', fAmt: 'Amount', confirm: 'Confirm entry', again: 'Try again',
    voiceDone: 'Added to Karim Mia\'s khata',
    ago: n => n + ' days ago', days: n => n + ' days',
    toCheck: n => n + ' to check',
    totalOk: s => 'Page total matches: ' + s,
    totalBad: (w, s) => 'Page total says ' + w + ', but the rows add up to ' + s + '. Check the highlighted row.',
    mergeQ: (a, b) => '"' + a + '" and "' + b + '" look like one person.',
    saveN: n => 'Save ' + n + ' entries', savedN: n => n + ' entries added to the ledger',
    msg: (n, b, s) => 'Dear ' + n + ', your due at ' + s + ' is ' + b + '. Please pay when you can. Thank you.'
  },
  bn: {
    ribbon: 'প্রোটোটাইপ · শুধু নমুনা তথ্য · আসল এসএমএস বা এআই নেই',
    shop: 'মামুন স্টোর', tagline: 'খাতা আগের মতোই লিখুন। বাকির হিসাব আমরা রাখব।',
    home: 'হোম', scan: 'স্ক্যান', voice: 'ভয়েস', cust: 'গ্রাহক',
    totalDue: 'মোট বাকি', over60: '৬০ দিনের বেশি', custCount: 'বাকিদার গ্রাহক',
    collect: 'আজ তাগাদা দিন', scanBtn: 'খাতার পাতা স্ক্যান', voiceBtn: 'ভয়েসে লিখুন',
    sampleNote: 'নমুনা তথ্য। সব নাম কাল্পনিক।',
    low: 'সময়মতো দেয়', med: 'নরম তাগাদা', high: 'আজই তাগাদা',
    scanTitle: 'খাতার পাতা স্ক্যান করুন', scanSub: 'পাতার ছবি তুলুন। আমরা পড়ব, আপনি নিশ্চিত করবেন।',
    samplePage: 'নমুনা খাতার পাতা', read: 'পাতাটি পড়ুন',
    reviewTitle: 'সেভ করার আগে দেখে নিন', allChecked: 'সব দেখা হয়েছে',
    checkAmt: 'টাকার অঙ্কটি ঠিক আছে?', checkName: 'এটি কোন গ্রাহক?', newCust: 'নতুন কেউ',
    merge: 'এক করুন', keep: 'আলাদা রাখুন', merged: 'এক করা হয়েছে', skipped: 'কাটা আছে, বাদ দেওয়া হয়েছে (পরিশোধিত)',
    custTitle: 'গ্রাহক', search: 'নাম দিয়ে খুঁজুন', fAll: 'সব', fOver: 'মেয়াদ পার', fOk: 'ঠিক আছে',
    balance: 'মোট বাকি', last: 'শেষ পেমেন্টের পর', history: 'লেনদেন', today: 'আজ',
    remind: 'তাগাদা পাঠান', whyTitle: 'এই পরামর্শ কেন', back: 'পিছনে',
    sheetTitle: 'তাগাদার এসএমএস', approve: 'অনুমোদন দিয়ে পাঠান', cancel: 'বাতিল',
    approveNote: 'আপনি অনুমোদন না দিলে কিছু পাঠানো হয় না।', smsProto: 'প্রোটোটাইপ: কোনো এসএমএস পাঠানো হয়নি',
    voiceTitle: 'ভয়েসে লিখুন', voiceSub: 'চাপ দিয়ে বলুন কে কী নিল, কত টাকা।',
    listening: 'শুনছি...', heard: 'আমরা শুনেছি',
    transcript: '"করিম ভাই ২ কেজি চাল বাকিতে নিল, ১৪০ টাকা"',
    fCust: 'গ্রাহক', fItem: 'পণ্য', fAmt: 'টাকা', confirm: 'এন্ট্রি নিশ্চিত করুন', again: 'আবার বলুন',
    voiceDone: 'করিম মিয়ার খাতায় যোগ হয়েছে',
    ago: n => n + ' দিন আগে', days: n => n + ' দিন',
    toCheck: n => n + 'টি দেখুন',
    totalOk: s => 'পাতার যোগফল মিলেছে: ' + s,
    totalBad: (w, s) => 'পাতায় যোগফল ' + w + ', কিন্তু লাইনগুলো যোগ করলে ' + s + '। চিহ্নিত লাইনটি দেখুন।',
    mergeQ: (a, b) => '"' + a + '" আর "' + b + '" মনে হচ্ছে একই মানুষ।',
    saveN: n => n + 'টি এন্ট্রি সেভ করুন', savedN: n => 'খাতায় ' + n + 'টি এন্ট্রি যোগ হয়েছে',
    msg: (n, b, s) => n + ', ' + s + '-এ আপনার ' + b + ' বাকি আছে। সুবিধামতো পরিশোধ করলে কৃতজ্ঞ থাকব। ধন্যবাদ।'
  }
};

// ---------- sample data (fictional) ----------
const W = (en, bn) => ({ en, bn });
const C = (id, en, bn, bal, days, risk, prio, why) => ({ id, name: W(en, bn), bal, days, risk, prio, why, entries: [] });
const customers = [
  C(1, 'Karim Mia', 'করিম মিয়া', 3200, 45, 'med', 4, [W('45 days since last payment', 'শেষ পেমেন্টের ৪৫ দিন হয়েছে'), W('Paid in full twice before', 'আগে দুইবার পুরো টাকা দিয়েছে'), W('Balance is above his usual ৳1,500', 'বাকি তার স্বাভাবিক ১,৫০০ টাকার বেশি')]),
  C(2, 'Rina Begum', 'রিনা বেগম', 5800, 72, 'high', 2, [W('72 days since last payment', 'শেষ পেমেন্টের ৭২ দিন হয়েছে'), W('No payment in 3 months', '৩ মাসে কোনো পেমেন্ট নেই'), W('Balance is still growing', 'বাকি এখনও বাড়ছে')]),
  C(3, 'Jahangir Hossain', 'জাহাঙ্গীর হোসেন', 1450, 12, 'low', 9, [W('Usually pays within 2 weeks', 'সাধারণত ২ সপ্তাহের মধ্যে দেয়')]),
  C(4, 'Nasima Khatun', 'নাসিমা খাতুন', 2100, 30, 'med', 5, [W('30 days since last payment', 'শেষ পেমেন্টের ৩০ দিন হয়েছে'), W('Usually pays after a reminder', 'তাগাদা পেলে সাধারণত দেয়')]),
  C(5, 'Abdul Malek', 'আবদুল মালেক', 900, 5, 'low', 10, [W('Small balance, recent payment', 'বাকি অল্প, সম্প্রতি টাকা দিয়েছে')]),
  C(6, 'Shahida Akter', 'শাহিদা আক্তার', 4300, 61, 'high', 3, [W('61 days since last payment', 'শেষ পেমেন্টের ৬১ দিন হয়েছে'), W('Two promised dates were missed', 'দুইবার কথা দিয়েও দেয়নি')]),
  C(7, 'Taslima Akter', 'তাসলিমা আক্তার', 1800, 20, 'low', 8, [W('Pays every month', 'প্রতি মাসে দেয়')]),
  C(8, 'Mofiz Uddin', 'মফিজ উদ্দিন', 6500, 90, 'high', 1, [W('90 days since last payment', 'শেষ পেমেন্টের ৯০ দিন হয়েছে'), W('Largest balance in the book', 'খাতায় সবচেয়ে বেশি বাকি'), W('Remind before it becomes a loss', 'ক্ষতি হওয়ার আগে তাগাদা দিন')])
];
const ITEMS = [W('Rice', 'চাল'), W('Oil', 'তেল'), W('Sugar', 'চিনি'), W('Dal', 'ডাল'), W('Flour', 'আটা')];
customers.forEach((c, i) => {
  const a = Math.round(c.bal * 0.55 / 10) * 10;
  c.entries = [
    { ago: Math.max(1, Math.round(c.days / 4)), item: ITEMS[i % 5], amt: c.bal - a },
    { ago: Math.max(2, Math.round(c.days / 2)), item: ITEMS[(i + 2) % 5], amt: a }
  ];
});

const mkReview = () => ({
  merge: null, written: 1760,
  rows: [
    { cid: 1, item: W('Rice 2 kg', 'চাল ২ কেজি'), amt: 140 },
    { cid: 2, item: W('Oil 1 L', 'তেল ১ লিটার'), amt: 190 },
    { cid: 3, item: W('Sugar 1 kg', 'চিনি ১ কেজি'), amt: 125 },
    { cid: 1, alias: W('Karim bhai', 'করিম ভাই'), item: W('Dal 1 kg', 'ডাল ১ কেজি'), amt: 150 },
    { cid: 4, item: W('Rice 5 kg', 'চাল ৫ কেজি'), amt: 650 },
    { cid: 5, item: W('Soap', 'সাবান'), amt: 45, flag: 'amt', opts: [45, 95], done: false },
    { cid: 6, item: W('Tea 500 g', 'চা ৫০০ গ্রাম'), amt: 320 },
    { cid: 8, item: W('Biscuits', 'বিস্কুট'), amt: 90, flag: 'name', done: false }
  ]
});

// ---------- state and helpers ----------
let lang = 'en';
try { lang = localStorage.getItem('hishabi-lang') || 'en'; } catch (e) { /* storage may be blocked */ }
const S = { screen: 'home', id: null, filter: 'all', q: '', rev: mkReview(), voice: 'idle', toast: '', sheet: null };
const app = document.getElementById('app');
const t = k => D[lang][k];
const nf = n => Number(n).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-IN');
const money = n => '৳' + nf(n);
const nm = c => c.name[lang];
const cust = id => customers.find(c => c.id === id);
const sum = a => a.reduce((x, y) => x + y, 0);
const icon = p => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
const ICONS = {
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M8 12h8"/>',
  voice: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  cust: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>'
};
const badge = r => '<span class="badge b-' + r + '">' + t(r) + '</span>';
const withDues = () => customers.filter(c => c.bal > 0);
const rowName = r => (r.alias && S.rev.merge !== true) ? r.alias[lang] : (r.cid === 0 ? t('newCust') : nm(cust(r.cid)));
const unresolved = () => S.rev.rows.filter(r => r.flag && !r.done).length;
const revTotal = () => sum(S.rev.rows.map(r => r.amt));

// ---------- screens ----------
function home() {
  const d = withDues(), total = sum(d.map(c => c.bal)), old = sum(d.filter(c => c.days > 60).map(c => c.bal));
  const top = d.filter(c => c.prio <= 3).sort((a, b) => a.prio - b.prio);
  return '<h1>' + t('shop') + '</h1><p class="sub">' + t('tagline') + '</p>' +
    '<div class="hero"><div class="lbl">' + t('totalDue') + '</div><div class="big">' + money(total) + '</div></div>' +
    '<div class="grid2"><div class="stat warn"><b>' + money(old) + '</b><span>' + t('over60') + '</span></div>' +
    '<div class="stat"><b>' + nf(d.length) + '</b><span>' + t('custCount') + '</span></div></div>' +
    '<div class="btns two"><button class="btn" data-act="go" data-to="scan">' + t('scanBtn') + '</button>' +
    '<button class="btn sec" data-act="go" data-to="voice">' + t('voiceBtn') + '</button></div>' +
    '<h2>' + t('collect') + '</h2>' +
    top.map(c => '<button class="item-btn" data-act="open" data-id="' + c.id + '"><div class="row"><div><div class="nm">' + nm(c) + '</div>' +
      '<div class="mt">' + t('days')(nf(c.days)) + ' · ' + badge(c.risk) + '</div></div><div class="amt">' + money(c.bal) + '</div></div></button>').join('') +
    '<p class="note">' + t('sampleNote') + '</p>';
}

function scan() {
  const p = (cls, a, b, c) => '<div class="' + cls + '">' + a + ' — ' + b + ' — ' + c + '</div>';
  return '<h1>' + t('scanTitle') + '</h1><p class="sub">' + t('scanSub') + '</p>' +
    '<div class="paper" role="img" aria-label="' + t('samplePage') + '">' +
    p('', 'করিম মিয়া', 'চাল ২ কেজি', '১৪০') + p('', 'রিনা বেগম', 'তেল ১ লিটার', '১৯০') +
    p('', 'জাহাঙ্গীর', 'চিনি ১ কেজি', '১২৫') + p('', 'করিম ভাই', 'ডাল ১ কেজি', '১৫০') +
    p('', 'নাসিমা', 'চাল ৫ কেজি', '৬৫০') + p('', 'মালেক', 'সাবান', '৪৫') +
    p('', 'শাহিদা', 'চা ৫০০ গ্রাম', '৩২০') + p('x', 'তাসলিমা', 'ডিম ১ ডজন', '১৫০') +
    p('', 'মফিজ?', 'বিস্কুট', '৯০') + '<div class="tot">মোট ১৭৬০</div></div>' +
    '<div class="center mt" style="color:var(--mut);font-size:13px">' + t('samplePage') + '</div>' +
    '<div class="btns"><button class="btn" data-act="read">' + t('read') + '</button></div>';
}

function review() {
  const R = S.rev, need = unresolved(), tot = revTotal(), ok = tot === R.written;
  const banner = ok ? '<div class="banner ok">' + t('totalOk')(money(tot)) + '</div>'
    : '<div class="banner bad">' + t('totalBad')(money(R.written), money(tot)) + '</div>';
  const rows = R.rows.map((r, i) => {
    // a picked amount stays open to change while the page total still disagrees
    const open = r.flag && (!r.done || (r.flag === 'amt' && !ok));
    let extra = '';
    if (open) {
      if (r.flag === 'amt') extra = '<div class="q">' + t('checkAmt') + '</div><div class="chips">' + r.opts.map(o => '<button class="chip' + (r.done && r.amt === o ? ' on' : '') + '" data-act="pick" data-i="' + i + '" data-v="' + o + '">' + money(o) + '</button>').join('') + '</div>';
      else extra = '<div class="q">' + t('checkName') + '</div><div class="chips"><button class="chip" data-act="pick" data-i="' + i + '" data-v="8">' + nm(cust(8)) + '</button><button class="chip" data-act="pick" data-i="' + i + '" data-v="0">' + t('newCust') + '</button></div>';
    }
    return '<div class="rv' + (open ? ' flag' : '') + '"><div class="row"><div><div class="nm">' + rowName(r) + '</div><div class="mt">' + r.item[lang] + '</div></div><div class="amt">' + money(r.amt) + '</div></div>' + extra + '</div>';
  }).join('');
  let mergeBox = '';
  if (R.merge === null) mergeBox = '<div class="card"><div>' + t('mergeQ')(lang === 'bn' ? 'করিম ভাই' : 'Karim bhai', nm(cust(1))) + '</div><div class="btns two"><button class="btn" data-act="merge" data-v="1">' + t('merge') + '</button><button class="btn ghost" data-act="merge" data-v="0">' + t('keep') + '</button></div></div>';
  else if (R.merge) mergeBox = '<div class="banner ok">' + t('merged') + ': ' + (lang === 'bn' ? 'করিম ভাই' : 'Karim bhai') + ' → ' + nm(cust(1)) + '</div>';
  return '<button class="back" data-act="go" data-to="scan">← ' + t('back') + '</button><h1>' + t('reviewTitle') + '</h1>' +
    '<p class="sub">' + (need ? t('toCheck')(nf(need)) : t('allChecked')) + '</p>' + banner + mergeBox + rows +
    '<div class="rv skip"><div class="row"><div><div class="nm">' + (lang === 'bn' ? 'তাসলিমা আক্তার' : 'Taslima Akter') + '</div><div class="mt">' + t('skipped') + '</div></div><div class="amt"><s>' + money(150) + '</s></div></div></div>' +
    '<div class="btns"><button class="btn" data-act="save"' + (need ? ' disabled' : '') + '>' + t('saveN')(nf(R.rows.length)) + '</button></div>';
}

function listHtml() {
  const q = S.q.trim().toLowerCase();
  const rows = withDues().filter(c => (S.filter === 'all' || (S.filter === 'over' && c.days >= 30) || (S.filter === 'ok' && c.days < 30)) &&
    (!q || c.name.en.toLowerCase().includes(q) || c.name.bn.includes(q))).sort((a, b) => a.prio - b.prio);
  return rows.map(c => '<button class="item-btn" data-act="open" data-id="' + c.id + '"><div class="row"><div><div class="nm">' + nm(c) + '</div>' +
    '<div class="mt">' + t('days')(nf(c.days)) + ' · ' + badge(c.risk) + '</div></div><div class="amt">' + money(c.bal) + '</div></div></button>').join('');
}
function customersScreen() {
  const f = (k, l) => '<button class="chip' + (S.filter === k ? ' on' : '') + '" data-act="filter" data-v="' + k + '">' + t(l) + '</button>';
  return '<h1>' + t('custTitle') + '</h1><input type="search" id="q" placeholder="' + t('search') + '" aria-label="' + t('search') + '" value="' + S.q.replace(/"/g, '&quot;') + '">' +
    '<div class="chips" style="margin:0 0 12px">' + f('all', 'fAll') + f('over', 'fOver') + f('ok', 'fOk') + '</div><div id="list">' + listHtml() + '</div>';
}

function detail() {
  const c = cust(S.id);
  const ents = c.entries.slice().sort((a, b) => a.ago - b.ago).map(e => '<div class="row" style="padding:8px 0;border-top:1px solid var(--line)"><div><div class="nm">' + e.item[lang] + '</div><div class="mt">' + (e.ago === 0 ? t('today') : t('ago')(nf(e.ago))) + '</div></div><div class="amt">' + money(e.amt) + '</div></div>').join('');
  return '<button class="back" data-act="go" data-to="customers">← ' + t('back') + '</button><h1>' + nm(c) + '</h1>' +
    '<div class="hero"><div class="lbl">' + t('balance') + '</div><div class="big">' + money(c.bal) + '</div><div class="lbl">' + t('days')(nf(c.days)) + ' ' + t('last') + '</div></div>' +
    '<div class="card"><div class="row"><b>' + t('whyTitle') + '</b>' + badge(c.risk) + '</div><ul class="why">' + c.why.map(w => '<li>' + w[lang] + '</li>').join('') + '</ul></div>' +
    '<div class="btns"><button class="btn" data-act="remind">' + t('remind') + '</button></div>' +
    '<div class="card"><b>' + t('history') + '</b>' + ents + '</div>';
}

function voiceScreen() {
  const k = cust(1);
  let body;
  if (S.voice === 'idle') body = '<button class="mic" data-act="mic" aria-label="' + t('voiceBtn') + '">' + icon(ICONS.voice).replace('class="i"', 'class="i" style="width:40px;height:40px"') + '</button>';
  else if (S.voice === 'live') body = '<button class="mic live" disabled aria-label="' + t('listening') + '">' + icon(ICONS.voice).replace('class="i"', 'class="i" style="width:40px;height:40px"') + '</button><p class="center" role="status">' + t('listening') + '</p>';
  else body = '<div class="card"><div class="mt">' + t('heard') + '</div><div class="quote">' + t('transcript') + '</div>' +
    '<dl class="kv"><dt>' + t('fCust') + '</dt><dd>' + nm(k) + '</dd><dt>' + t('fItem') + '</dt><dd>' + (lang === 'bn' ? 'চাল ২ কেজি' : 'Rice 2 kg') + '</dd><dt>' + t('fAmt') + '</dt><dd>' + money(140) + '</dd></dl></div>' +
    '<div class="btns two"><button class="btn" data-act="vconfirm">' + t('confirm') + '</button><button class="btn ghost" data-act="again">' + t('again') + '</button></div>';
  return '<h1>' + t('voiceTitle') + '</h1><p class="sub">' + t('voiceSub') + '</p>' + body;
}

function sheet() {
  if (!S.sheet) return '';
  return '<div class="scrim"><div class="sheet" role="dialog" aria-modal="true" aria-label="' + t('sheetTitle') + '"><h2 style="margin-top:0">' + t('sheetTitle') + '</h2>' +
    '<textarea id="msg" aria-label="' + t('sheetTitle') + '">' + S.sheet.text + '</textarea><p class="sub" style="margin:8px 0">' + t('approveNote') + '</p>' +
    '<div class="btns two"><button class="btn" data-act="send">' + t('approve') + '</button><button class="btn ghost" data-act="close">' + t('cancel') + '</button></div></div></div>';
}

// ---------- render ----------
function render() {
  const prev = document.getElementById('main');
  const keep = prev ? prev.scrollTop : 0;
  const fn = { home, scan, review, customers: customersScreen, detail, voice: voiceScreen }[S.screen];
  const tab = { home: 'home', scan: 'scan', review: 'scan', voice: 'voice', customers: 'cust', detail: 'cust' }[S.screen];
  const nav = [['home', 'home', 'home'], ['scan', 'scan', 'scan'], ['voice', 'voice', 'voice'], ['customers', 'cust', 'cust']]
    .map(([to, ic, l]) => '<button class="' + (tab === ic ? 'on' : '') + '" data-act="go" data-to="' + to + '"' + (tab === ic ? ' aria-current="page"' : '') + '>' + icon(ICONS[ic]) + t(l) + '</button>').join('');
  app.innerHTML = '<div class="ribbon">' + t('ribbon') + '</div>' +
    '<header class="top"><div class="brand"><img src="assets/logo-mark.svg" width="36" height="36" alt="" style="border-radius:10px"><div>Hishabi<small>' + t('shop') + '</small></div></div>' +
    '<button class="lang" data-act="lang" aria-label="Language / ভাষা">' + (lang === 'en' ? 'বাংলা' : 'English') + '</button></header>' +
    '<main id="main">' + fn() + '</main><nav aria-label="Main">' + nav + '</nav>' +
    (S.toast ? '<div class="toast" role="status">' + S.toast + '</div>' : '') + sheet();
  document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  const m = document.getElementById('main');
  if (m) m.scrollTop = S._last === S.screen ? keep : 0;
  S._last = S.screen;
}
// the message is removed on its own, without redrawing, so typing in a field is not interrupted
let toastTimer = 0, micTimer = 0;
function say(msg) {
  clearTimeout(toastTimer); S.toast = msg; render();
  toastTimer = setTimeout(() => { S.toast = ''; const e = app.querySelector('.toast'); if (e) e.remove(); }, 2600);
}

// ---------- actions ----------
const A = {
  go: d => { clearTimeout(micTimer); S.screen = d.to; if (d.to === 'scan') S.rev = mkReview(); if (d.to === 'voice') S.voice = 'idle'; render(); },
  open: d => { S.id = Number(d.id); S.screen = 'detail'; render(); },
  lang: () => { lang = lang === 'en' ? 'bn' : 'en'; try { localStorage.setItem('hishabi-lang', lang); } catch (e) { /* ignore */ } render(); },
  filter: d => { S.filter = d.v; render(); },
  read: () => { S.screen = 'review'; render(); },
  merge: d => { S.rev.merge = d.v === '1'; render(); },
  pick: d => { const r = S.rev.rows[Number(d.i)]; if (r.flag === 'amt') r.amt = Number(d.v); else r.cid = Number(d.v); r.done = true; render(); },
  save: () => {
    const R = S.rev;
    R.rows.forEach(r => {
      let c = cust(r.cid);
      if (!c) { c = C(9, 'New customer', 'নতুন গ্রাহক', 0, 0, 'low', 11, [W('No history yet', 'এখনও কোনো ইতিহাস নেই')]); customers.push(c); }
      c.bal += r.amt; c.entries.push({ ago: 0, item: r.item, amt: r.amt });
    });
    S.screen = 'customers'; S.rev = mkReview(); say(t('savedN')(nf(R.rows.length)));
  },
  remind: () => { const c = cust(S.id); S.sheet = { text: t('msg')(nm(c), money(c.bal), t('shop')) }; render(); },
  close: () => { S.sheet = null; render(); },
  send: () => { S.sheet = null; say(t('smsProto')); },
  mic: () => {
    S.voice = 'live'; render(); clearTimeout(micTimer);
    micTimer = setTimeout(() => { if (S.screen === 'voice' && S.voice === 'live') { S.voice = 'done'; render(); } }, 1600);
  },
  again: () => { S.voice = 'idle'; render(); },
  vconfirm: () => { const k = cust(1); k.bal += 140; k.entries.push({ ago: 0, item: W('Rice 2 kg', 'চাল ২ কেজি'), amt: 140 }); S.voice = 'idle'; say(t('voiceDone')); }
};
// open a given screen from the URL hash, e.g. index.html#review (used for screenshots and demos)
function fromHash() {
  const h = location.hash.slice(1);
  if (!['home', 'scan', 'review', 'voice', 'customers', 'detail'].includes(h)) return false;
  clearTimeout(micTimer); S.screen = h; S.sheet = null; S.toast = '';
  if (h === 'detail') S.id = 2;
  if (h === 'scan' || h === 'review') S.rev = mkReview();
  if (h === 'voice') S.voice = 'idle';
  return true;
}
fromHash();
window.addEventListener('hashchange', () => { if (fromHash()) render(); });
// a repeated click on the same intro link should also restart that step
document.addEventListener('click', e => { const a = e.target.closest('.intro a'); if (a && a.hash === location.hash && fromHash()) render(); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b && A[b.dataset.act]) A[b.dataset.act](b.dataset);
});
document.addEventListener('input', e => {
  if (e.target.id === 'q') { S.q = e.target.value; document.getElementById('list').innerHTML = listHtml(); }
  if (e.target.id === 'msg' && S.sheet) S.sheet.text = e.target.value;
});
render();
})();
