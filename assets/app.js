// منيو LAM SMASH — عربي / English، سلة وطلب واتساب 0580110139
const WHATSAPP = '966580110139';
const store = { get(){ try { return localStorage.getItem('lam-lang'); } catch(e){ return null; } }, set(v){ try { localStorage.setItem('lam-lang', v); } catch(e){} } };
const menu = [
  { id:'lam', cat:'برجر', en:'LAM SMASH BURGER', ar:'برجر لام سماش', img:'sh.jpg', options:[['وجبة',35],['برقر',25]] },
  { id:'bacon', cat:'برجر', en:'LAM SMASH BACON BURGER', ar:'برجر لام سماش بيكن', img:'bk.jpg', options:[['وجبة',36],['برقر',27]] },
  { id:'maple', cat:'برجر', en:'MAPLE CHICKEN BURGER', ar:'برجر ميبل دجاج', img:'me.jpg', options:[['وجبة',36],['برقر',27]] },
  { id:'classic', cat:'برجر', en:'CLASSIC CHICKEN BURGER', ar:'برجر دجاج كلاسيك', img:'cl.jpg', options:[['وجبة',30],['برقر',20]] },
  { id:'steak', cat:'برجر', en:'STEAK SANDWICH', ar:'استيك', img:'steak.jpg', options:[['وجبة',37],['سندوتش',27]] },
  { id:'spiced', cat:'فرايز وإضافات', en:'SPICED FRIES', ar:'فرايز مبهر', img:'fr.jpg', options:[['طلب',8]] },
  { id:'truffle', cat:'فرايز وإضافات', en:'TRUFFLE FRIES', ar:'فرايز ترافل', img:'tr.jpg', options:[['طلب',26]] },
  { id:'parmesan', cat:'فرايز وإضافات', en:'PARMESAN FRIES', ar:'برميزان فرايز', img:'parmesan.jpg', options:[['طلب',26]] },
  { id:'sauces', cat:'فرايز وإضافات', en:'LAM SMASH SAUCE + CLASSIC SAUCE', ar:'صوص لام سماش + صوص كلاسيك', img:'so.jpg', options:[['طلب',3]] },
];
const T = {
  ar:{dir:'rtl',toggle:'English',notice:'🚫 لا يتوفر توصيل حالياً، لتأكيد الطلب يرجى الاتصال 📱 0580110139',menuWord:'MENU',hero:'منيو لام سماش برجر — اختر صنفك وأضفه للسلة ثم اطلب عبر واتساب',hours:'🕐 أوقات الدوام: من 1 ظهراً إلى 3 صباحاً',baconBtn:'🥓 تعرف وش الفرق بين البيكن ولام سماش؟',baconNote:'البيكن هو نفسه برجر لام سماش مع إضافة لحم مقدد (بيكن) وصوص مختلف يعطيه نكهة أغنى.',qrTitle:'امسح الرمز لفتح المنيو',qrSub:'شارك رمز QR أو اطبعه لوضعه على الطاولات',qrDownload:'⬇ تحميل رمز QR',qrPrint:'🖨 طباعة الرمز',cart:'🛒 السلة',call:'📱 0580110139',cartTitle:'سلة الطلب',order:'إرسال الطلب عبر واتساب 💬',add:'أضف',currency:'ر.س',empty:'السلة فارغة — أضف صنفاً من المنيو',total:'الإجمالي',cats:{'برجر':'برجر','فرايز وإضافات':'فرايز وإضافات'},labels:{'وجبة':'وجبة','برقر':'برقر','سندوتش':'سندوتش','طلب':'طلب'},added:(n,l)=>`أُضيف ${n} (${l}) إلى السلة 🛒`,waHead:'طلب جديد من منيو LAM SMASH 🍔',waTotal:'الإجمالي'},
  en:{dir:'ltr',toggle:'العربية',notice:'🚫 Delivery is not available currently. To confirm your order, please call 📱 0580110139',menuWord:'MENU',hero:'LAM SMASH BURGER menu — pick your item, add it to the cart, then order via WhatsApp',hours:'🕐 Opening hours: 1 PM to 3 AM',baconBtn:"🥓 What's the difference between Bacon and LAM SMASH?",baconNote:'The Bacon is the same LAM SMASH burger with added bacon and a different sauce for a richer flavour.',qrTitle:'Scan the code to open the menu',qrSub:'Share the QR code or print it for the tables',qrDownload:'⬇ Download QR code',qrPrint:'🖨 Print code',cart:'🛒 Cart',call:'📱 0580110139',cartTitle:'Your cart',order:'Send order via WhatsApp 💬',add:'Add',currency:'SAR',empty:'Your cart is empty — add an item from the menu',total:'Total',cats:{'برجر':'Burgers','فرايز وإضافات':'Fries & Sides'},labels:{'وجبة':'Meal','برقر':'Burger','سندوتش':'Sandwich','طلب':'Order'},added:(n,l)=>`Added ${n} (${l}) to cart 🛒`,waHead:'New order from LAM SMASH menu 🍔',waTotal:'Total'}
};
let lang = store.get() === 'en' ? 'en' : 'ar';
const cart = {};
const $ = (s) => document.querySelector(s);
const t = () => T[lang];
const nameOf = (item) => lang === 'en' ? item.en : item.ar;
const labelOf = (label) => t().labels[label] || label;
function ensureControls() {
  if (!$('#lang-toggle')) { const b = document.createElement('button'); b.id = 'lang-toggle'; b.type = 'button'; b.className = 'qr-btn notranslate'; b.style.cssText = 'display:block;margin:14px auto;position:relative;z-index:50'; document.body.prepend(b); }
  if (!$('#delivery-notice')) { const d = document.createElement('div'); d.id = 'delivery-notice'; d.setAttribute('role','alert'); d.style.cssText = 'background:#dc2626;color:#fff;font-weight:800;font-size:18px;text-align:center;padding:14px 18px;border-radius:14px;margin:14px'; document.body.prepend(d); }
  const drawer = $('.drawer');
  if (drawer && !$('#cart-notice')) { const d = document.createElement('div'); d.id = 'cart-notice'; d.setAttribute('role','alert'); d.style.cssText = 'background:#dc2626;color:#fff;font-weight:800;text-align:center;padding:12px 14px;border-radius:12px;margin-bottom:14px'; const body = $('#cart-body'); if (body) drawer.insertBefore(d, body); else drawer.appendChild(d); }
}
function renderMenu() {
  const host = $('#menu'); if (!host) return;
  const cats = [...new Set(menu.map(m => m.cat))];
  host.innerHTML = cats.map(cat => `
    <section><h2 class="section reveal">${t().cats[cat] || cat}</h2><div class="grid">
    ${menu.filter(m => m.cat === cat).map((item,i) => `
      <article class="card reveal" style="transition-delay:${(i%3)*90}ms">
        <div class="img-wrap"><img src="${item.img}" alt="${nameOf(item)}" loading="lazy"></div>
        <h3 class="notranslate" translate="no">${nameOf(item)}</h3>
        <div class="options">${item.options.map(([label,price]) => `<button type="button" class="add-btn" data-id="${item.id}" data-label="${label}" data-price="${price}"><span>${labelOf(label)} · ${price} ${t().currency}</span><span class="plus">+ ${t().add}</span></button>`).join('')}</div>
      </article>`).join('')}
    </div></section>`).join('');
  host.querySelectorAll('.add-btn').forEach(btn => btn.onclick = () => add(btn));
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('visible')), { threshold: .12 }); host.querySelectorAll('.reveal').forEach(el => io.observe(el)); } else { host.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')); }
}
function add(btn) {
  const item = menu.find(m => m.id === btn.dataset.id);
  const key = item.id + '-' + btn.dataset.label;
  cart[key] = cart[key] || { id:item.id, label:btn.dataset.label, price:+btn.dataset.price, qty:0 };
  cart[key].qty++;
  renderCart();
  const toast = $('#toast'); if (toast) { toast.textContent = t().added(nameOf(item), labelOf(btn.dataset.label)); toast.hidden = false; clearTimeout(toast._h); toast._h = setTimeout(() => toast.hidden = true, 1800); }
}
function renderCart() {
  const lines = Object.entries(cart);
  const count = lines.reduce((s,[,v]) => s + v.qty, 0);
  const total = lines.reduce((s,[,v]) => s + v.qty * v.price, 0);
  const badge = $('#cart-count'); if (badge) { badge.textContent = count; badge.style.display = count ? '' : 'none'; }
  const body = $('#cart-body');
  if (body) body.innerHTML = lines.length === 0 ? `<p class="empty">${t().empty}</p>` :
    lines.map(([key,v]) => { const item = menu.find(m => m.id === v.id); return `<div class="cart-line"><div><strong class="notranslate" translate="no">${nameOf(item)}</strong><small>${labelOf(v.label)} · ${v.price} ${t().currency}</small></div><div class="qty"><button type="button" data-k="${key}" data-d="-1">−</button><b>${v.qty}</b><button type="button" data-k="${key}" data-d="1">+</button></div></div>`; }).join('') +
    `<div class="total"><span>${t().total}</span><strong>${total} ${t().currency}</strong></div>`;
  document.querySelectorAll('.qty button').forEach(b => b.onclick = () => { cart[b.dataset.k].qty += +b.dataset.d; if (cart[b.dataset.k].qty <= 0) delete cart[b.dataset.k]; renderCart(); });
  const text = [t().waHead, ...lines.map(([,v]) => { const item = menu.find(m => m.id === v.id); return `• ${nameOf(item)} (${labelOf(v.label)}) ×${v.qty} = ${v.qty*v.price} ${t().currency}`; }), `${t().waTotal}: ${total} ${t().currency}`].join('\n');
  const order = $('#order-btn'); if (order) { order.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`; order.style.display = lines.length ? '' : 'none'; }
}
function applyLang() {
  ensureControls();
  document.documentElement.lang = lang;
  document.documentElement.dir = t().dir;
  store.set(lang);
  const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };
  set('#lang-toggle', '🌐 ' + t().toggle);
  set('#delivery-notice', t().notice);
  set('#cart-notice', t().notice);
  set('#menu-word', t().menuWord);
  set('#hero-sub', t().hero);
  set('#hours', t().hours);
  set('#bacon-btn', t().baconBtn);
  set('#bacon-note', t().baconNote);
  set('#qr-title', t().qrTitle);
  set('#qr-sub', t().qrSub);
  set('#qr-download', t().qrDownload);
  set('#qr-print', t().qrPrint);
  set('#cart-label', t().cart);
  set('#call-btn', t().call);
  set('#cart-title', t().cartTitle);
  set('#order-btn', t().order);
  renderMenu();
  renderCart();
}
ensureControls();
$('#lang-toggle').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; applyLang(); };
const baconBtn = $('#bacon-btn'); if (baconBtn) baconBtn.onclick = () => { const n = $('#bacon-note'); if (n) { n.hidden = !n.hidden; baconBtn.setAttribute('aria-expanded', String(!n.hidden)); } };
const fab = $('#cart-fab'); if (fab) fab.onclick = () => { const o = $('#overlay'); if (o) o.hidden = false; };
const closeBtn = $('#close-cart'); if (closeBtn) closeBtn.onclick = () => { const o = $('#overlay'); if (o) o.hidden = true; };
const overlay = $('#overlay'); if (overlay) overlay.onclick = (e) => { if (e.target.id === 'overlay') e.target.hidden = true; };
applyLang();
