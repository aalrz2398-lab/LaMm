(function () {
  if (document.getElementById('lam-chat-btn')) return;
  var PHONE = '0580110139';
  var FALLBACK = [
    { id: 'lam', ar: 'برجر لام سماش', en: 'LAM SMASH Burger', options: [['وجبة', 35], ['برقر', 25]] },
    { id: 'bacon', ar: 'برجر لام سماش بيكن', en: 'LAM SMASH Bacon Burger', options: [['وجبة', 36], ['برقر', 27]] },
    { id: 'maple', ar: 'برجر ميبل دجاج', en: 'Maple Chicken Burger', options: [['وجبة', 36], ['برقر', 27]] },
    { id: 'classic', ar: 'برجر دجاج كلاسيك', en: 'Classic Chicken Burger', options: [['وجبة', 30], ['برقر', 20]] },
    { id: 'steak', ar: 'استيك', en: 'Steak', options: [['وجبة', 37], ['سندوتش', 27]] },
    { id: 'spiced', ar: 'فرايز مبهر', en: 'Spiced Fries', options: [['طلب', 8]] },
    { id: 'truffle', ar: 'فرايز ترافل', en: 'Truffle Fries', options: [['طلب', 26]] },
    { id: 'parmesan', ar: 'برميزان فرايز', en: 'Parmesan Fries', options: [['طلب', 26]] },
    { id: 'sauces', ar: 'صوص لام سماش + صوص كلاسيك', en: 'LAM SMASH Sauce + Classic Sauce', options: [['طلب', 3]] }
  ];
  function siteLang() {
    try { if (typeof lang !== 'undefined' && lang) return lang; } catch (e) {}
    try { var s = localStorage.getItem('lam-lang'); if (s) return s; } catch (e) {}
    return document.documentElement.lang === 'en' ? 'en' : 'ar';
  }
  function menuItems() {
    try {
      if (typeof menu !== 'undefined' && Array.isArray(menu) && menu.length &&
          menu.every(function (m) { return m && m.id && (m.ar || m.en) && Array.isArray(m.options) && m.options.length; })) return menu;
    } catch (e) {}
    return FALLBACK;
  }
  var T = {
    ar: { btn: '💬 اسألنا', title: 'مساعد LAM SMASH', sub: 'اسأل عن المنيو والأسعار', ph: 'اكتب سؤالك هنا…', send: 'إرسال',
      welcome: 'أهلاً بك في LAM SMASH 🍔 اسألني عن الأسعار، أوقات الدوام، التوصيل، أو كيف تطلب عبر واتساب.',
      chips: ['المنيو والأسعار', 'أوقات الدوام', 'هل يوجد توصيل؟', 'كيف أطلب عبر واتساب؟'] },
    en: { btn: '💬 Ask us', title: 'LAM SMASH Assistant', sub: 'Ask about the menu and prices', ph: 'Type your question…', send: 'Send',
      welcome: 'Welcome to LAM SMASH 🍔 Ask me about prices, opening hours, delivery, or how to order via WhatsApp.',
      chips: ['Menu and prices', 'Opening hours', 'Do you deliver?', 'How do I order via WhatsApp?'] }
  };
  var css = document.createElement('style');
  css.textContent =
    '#lam-chat-btn{position:fixed;bottom:104px;right:16px;left:auto;z-index:9998;background:#0a7d4f;color:#fff;border:2px solid #fff;border-radius:999px;padding:13px 22px;font:inherit;font-weight:800;font-size:16px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.45)}' +
    '#lam-chat-btn:hover{background:#0b9660}' +
    '#lam-chat-panel{position:fixed;bottom:168px;right:16px;left:auto;z-index:9999;width:min(370px,calc(100vw - 32px));height:min(500px,calc(100vh - 196px));background:#1b1b1b;color:#f5f5f5;border:1px solid #3a3a3a;border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.6);display:none;flex-direction:column;overflow:hidden;font:inherit}' +
    '#lam-chat-panel.open{display:flex}' +
    '.lam-chat-head{background:#0a7d4f;color:#fff;padding:12px 16px;display:flex;align-items:center;gap:10px}' +
    '.lam-chat-head b{font-size:16px;display:block}.lam-chat-head small{opacity:.9;display:block}' +
    '#lam-chat-close{margin-inline-start:auto;background:transparent;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1}' +
    '#lam-chat-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:9px}' +
    '.lam-msg{max-width:86%;padding:10px 13px;border-radius:15px;line-height:1.65;white-space:pre-line;word-break:break-word;font-size:15px}' +
    '.lam-msg.bot{background:#2c2c2c;align-self:flex-start;border-bottom-left-radius:4px}' +
    '.lam-msg.user{background:#0a7d4f;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}' +
    '#lam-chat-chips{display:flex;flex-wrap:wrap;gap:7px;padding:0 12px 10px}' +
    '.lam-chip{background:#2c2c2c;color:#ffd54a;border:1px solid #4a4a4a;border-radius:999px;padding:7px 12px;cursor:pointer;font:inherit;font-size:13px}' +
    '#lam-chat-form{display:flex;gap:8px;padding:12px;border-top:1px solid #333;background:#161616}' +
    '#lam-chat-input{flex:1;background:#262626;color:#fff;border:1px solid #444;border-radius:999px;padding:11px 15px;font:inherit;min-width:0}' +
    '#lam-chat-send{background:#f5b301;color:#111;border:0;border-radius:999px;padding:11px 18px;font:inherit;font-weight:800;cursor:pointer}';
  document.head.appendChild(css);
  var btn = document.createElement('button');
  btn.id = 'lam-chat-btn'; btn.type = 'button'; btn.setAttribute('aria-label', 'Chat');
  var panel = document.createElement('section');
  panel.id = 'lam-chat-panel'; panel.setAttribute('aria-label', 'LAM SMASH chat');
  panel.innerHTML =
    '<div class="lam-chat-head"><div><b id="lam-chat-title"></b><small id="lam-chat-sub"></small></div>' +
    '<button id="lam-chat-close" type="button" aria-label="Close">×</button></div>' +
    '<div id="lam-chat-msgs"></div><div id="lam-chat-chips"></div>' +
    '<form id="lam-chat-form"><input id="lam-chat-input" autocomplete="off"><button id="lam-chat-send" type="submit"></button></form>';
  document.body.appendChild(btn);
  document.body.appendChild(panel);
  var msgs = panel.querySelector('#lam-chat-msgs');
  var input = panel.querySelector('#lam-chat-input');
  var chipsBox = panel.querySelector('#lam-chat-chips');
  var welcomed = false, userSpoke = false;
  function addMsg(text, who) {
    var d = document.createElement('div');
    d.className = 'lam-msg ' + who; d.textContent = String(text == null ? '' : text).replace(/undefined/g, '').trim();
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
  }
  function applyLang() {
    var l = siteLang() === 'en' ? 'en' : 'ar', t = T[l];
    btn.textContent = t.btn;
    panel.querySelector('#lam-chat-title').textContent = t.title;
    panel.querySelector('#lam-chat-sub').textContent = t.sub;
    input.placeholder = t.ph;
    panel.querySelector('#lam-chat-send').textContent = t.send;
    panel.dir = l === 'ar' ? 'rtl' : 'ltr';
    chipsBox.innerHTML = '';
    t.chips.forEach(function (c) {
      var ch = document.createElement('button');
      ch.type = 'button'; ch.className = 'lam-chip'; ch.textContent = c;
      ch.addEventListener('click', function () { ask(c); });
      chipsBox.appendChild(ch);
    });
    if (welcomed && !userSpoke && msgs.firstChild) msgs.firstChild.textContent = t.welcome;
  }
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[إأآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[ً-ٰٟ]/g, '').replace(/\s+/g, ' ').trim();
  }
  function has(q, words) { return words.some(function (w) { return q.indexOf(norm(w)) !== -1; }); }
  var ALIASES = [
    ['bacon', ['بيكن', 'bacon']],
    ['maple', ['ميبل', 'maple']],
    ['steak', ['ستيك', 'استيك', 'steak']],
    ['parmesan', ['برميزان', 'بارميزان', 'parmesan']],
    ['truffle', ['ترافل', 'truffle']],
    ['spiced', ['مبهر', 'seasoned', 'spiced']],
    ['sauces', ['صوص', 'sauce']],
    ['classic', ['كلاسيك', 'classic']],
    ['lam', ['لام سماش', 'lam smash', 'لام']]
  ];
  function findItem(q) {
    var items = menuItems();
    for (var i = 0; i < ALIASES.length; i++) {
      if (has(q, ALIASES[i][1])) {
        for (var j = 0; j < items.length; j++) if (items[j] && items[j].id === ALIASES[i][0]) return items[j];
      }
    }
    for (var k = 0; k < items.length; k++) {
      if (!items[k]) continue;
      if ((items[k].ar && q.indexOf(norm(items[k].ar)) !== -1) || (items[k].en && q.indexOf(norm(items[k].en)) !== -1)) return items[k];
    }
    return null;
  }
  var LABEL_EN = { 'وجبة': 'Meal', 'برقر': 'Burger', 'سندوتش': 'Sandwich', 'طلب': 'Order' };
  function itemLine(item, l) {
    if (!item) return '';
    var name = (l === 'ar' ? (item.ar || item.en) : (item.en || item.ar)) || '';
    var options = Array.isArray(item.options) ? item.options : [];
    var opts = options.map(function (o) {
      if (!o) return '';
      var rawLabel = Array.isArray(o) ? o[0] : (o.label_ar || o.label_en || o.label);
      var price = Array.isArray(o) ? o[1] : o.price;
      if (price == null || price === '') return '';
      var label = l === 'ar' ? (rawLabel || '') : (LABEL_EN[rawLabel] || rawLabel || '');
      return (label ? label + ': ' : '') + price + (l === 'ar' ? ' ر.س' : ' SAR');
    }).filter(Boolean).join(l === 'ar' ? '، ' : ', ');
    return opts ? (name + ' — ' + opts) : name;
  }
  function answer(raw) {
    var isAr = /[\u0600-\u06FF]/.test(raw);
    var l = isAr ? 'ar' : (/[a-zA-Z]/.test(raw) ? 'en' : (siteLang() === 'en' ? 'en' : 'ar'));
    var q = norm(raw);
    if (has(q, ['فرق', 'difference', 'different', 'diff'])) {
      return l === 'ar'
        ? 'الفرق بسيط 🥓 برجر البيكن هو نفس برجر لام سماش، لكن مع لحم مقدد (بيكن) وصوص مختلف. لام سماش: وجبة 35 ر.س / برقر 25 ر.س، والبيكن: وجبة 36 ر.س / برقر 27 ر.س.'
        : 'The difference is simple 🥓 The Bacon burger is the same as the LAM SMASH burger, but with bacon and a different sauce. LAM SMASH: meal 35 SAR / burger 25 SAR; Bacon: meal 36 SAR / burger 27 SAR.';
    }
    var item = findItem(q);
    if (item) return (l === 'ar' ? 'سعر ' : 'Price of ') + itemLine(item, l) + '.';
    if (has(q, ['توصيل', 'دليفري', 'delivery', 'deliver'])) {
      return l === 'ar'
        ? 'لا يتوفر توصيل حالياً 🚫 لتأكيد طلبك يرجى الاتصال على 📱 ' + PHONE + '.'
        : 'Delivery is not available at the moment 🚫 To confirm your order, please call 📱 ' + PHONE + '.';
    }
    if (has(q, ['دوام', 'ساعات', 'يفتح', 'يقفل', 'متى', 'مواعيد', 'اوقات', 'أوقات', 'hours', 'open', 'close', 'when'])) {
      return l === 'ar'
        ? 'أوقات الدوام 🕐 من 1 ظهراً إلى 3 صباحاً.'
        : 'Opening hours 🕐 from 1 PM to 3 AM.';
    }
    if (has(q, ['واتساب', 'whatsapp', 'اطلب', 'طلب', 'order', 'سلة', 'cart'])) {
      return l === 'ar'
        ? 'للطلب عبر واتساب 🛒 اختر الصنف من المنيو واضغط «أضف» لإضافته إلى السلة، ثم افتح السلة وأكّد الطلب عبر واتساب. ولتأكيد الطلب اتصل على 📱 ' + PHONE + ' (لا يوجد توصيل حالياً).'
        : 'To order via WhatsApp 🛒 pick an item from the menu, tap Add to put it in the cart, then open the cart and confirm via WhatsApp. To confirm your order call 📱 ' + PHONE + ' (no delivery at the moment).';
    }
    if (has(q, ['منيو', 'قائمه', 'قائمة', 'اسعار', 'أسعار', 'سعر', 'بكم', 'menu', 'price', 'prices', 'cost'])) {
      var lines = menuItems().map(function (it) { return '• ' + itemLine(it, l); }).filter(function (s) { return s.length > 2; });
      return (l === 'ar' ? 'هذا منيونا وأسعارنا 🍔\n' : 'Here is our menu and prices 🍔\n') + lines.join('\n');
    }
    if (has(q, ['رقم', 'اتصال', 'جوال', 'هاتف', 'phone', 'call', 'number', 'contact'])) {
      return l === 'ar' ? 'رقمنا 📱 ' + PHONE + ' — اتصل لتأكيد طلبك.' : 'Our number 📱 ' + PHONE + ' — call to confirm your order.';
    }
    if (has(q, ['سلام', 'مرحبا', 'هلا', 'hello', 'hi', 'hey'])) return T[l].welcome;
    return l === 'ar'
      ? 'أقدر أساعدك في الأسعار والمنيو، أوقات الدوام (1 ظهراً إلى 3 صباحاً)، التوصيل، والطلب عبر واتساب. ولأي استفسار آخر اتصل على 📱 ' + PHONE + '.'
      : 'I can help with menu prices, opening hours (1 PM to 3 AM), delivery, and ordering via WhatsApp. For anything else, call 📱 ' + PHONE + '.';
  }
  function ask(text) {
    var q = String(text == null ? '' : text).trim(); if (!q) return;
    userSpoke = true;
    addMsg(q, 'user');
    setTimeout(function () {
      var reply;
      try { reply = answer(q); } catch (e) { reply = ''; }
      reply = String(reply == null ? '' : reply).replace(/undefined/g, '').trim();
      if (!reply) reply = /[\u0600-\u06FF]/.test(q)
        ? 'عذراً، جرّب تسألني عن الأسعار أو أوقات الدوام أو التوصيل، أو اتصل على 📱 ' + PHONE + '.'
        : 'Sorry, please ask me about prices, opening hours or delivery, or call 📱 ' + PHONE + '.';
      addMsg(reply, 'bot');
    }, 250);
  }
  btn.addEventListener('click', function () {
    panel.classList.toggle('open');
    if (panel.classList.contains('open')) {
      applyLang();
      if (!welcomed) { welcomed = true; addMsg(T[siteLang() === 'en' ? 'en' : 'ar'].welcome, 'bot'); }
      input.focus();
    }
  });
  panel.querySelector('#lam-chat-close').addEventListener('click', function () { panel.classList.remove('open'); });
  panel.querySelector('#lam-chat-form').addEventListener('submit', function (e) {
    e.preventDefault(); ask(input.value); input.value = '';
  });
  var toggle = document.getElementById('lang-toggle');
  if (toggle) toggle.addEventListener('click', function () { setTimeout(applyLang, 60); });
  new MutationObserver(applyLang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  applyLang();
})();
