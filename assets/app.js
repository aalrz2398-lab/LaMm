// منيو LAM SMASH الحديث — سلة وطلب واتساب 0580110139
const WHATSAPP = '966580110139';
const menu = [
  { id:'lam', cat:'برجر', en:'LAM SMASH BURGER', ar:'برجر لام سماش', img:'sh.jpg', options:[['وجبة',35],['برقر',25]] },
  { id:'bacon', cat:'برجر', en:'LAM SMASH BACON BURGER', ar:'برجر لام سماش بيكن', img:'bk.jpg', options:[['وجبة',36],['برقر',27]] },
  { id:'maple', cat:'برجر', en:'MAPLE CHICKEN BURGER', ar:'برجر ميبل دجاج', img:'me.jpg', options:[['وجبة',36],['برقر',27]] },
  { id:'classic', cat:'برجر', en:'CLASSIC CHICKEN BURGER', ar:'برجر دجاج كلاسيك', img:'cl.jpg', options:[['وجبة',30],['برقر',20]] },
  { id:'steak', cat:'برجر', en:'Steak', ar:'استيك | Steak', img:'steak.jpg', options:[['وجبة',37],['سندوتش',27]] },
  { id:'spiced', cat:'فرايز وإضافات', en:'SPICED FRIES', ar:'فرايز مبهر', img:'fr.jpg', options:[['طلب',8]] },
  { id:'truffle', cat:'فرايز وإضافات', en:'TRUFFLE FRIES', ar:'فرايز ترافل', img:'tr.jpg', options:[['طلب',26]] },
  { id:'parmesan', cat:'فرايز وإضافات', en:'PARMESAN', ar:'برميزان', img:'parmesan.jpg', options:[['طلب',26]] },
  { id:'sauces', cat:'فرايز وإضافات', en:'SAUCES', ar:'صوص لام سماش + صوص كلاسيك', img:'so.jpg', options:[['طلب',3]] },
];
const cart = {};
const $ = (s) => document.querySelector(s);

function renderMenu() {
  const cats = [...new Set(menu.map(m => m.cat))];
  $('#menu').innerHTML = cats.map(cat => `
    <section><h2 class="section reveal">${cat}</h2><div class="grid">
    ${menu.filter(m => m.cat === cat).map((item, i) => `
      <article class="card reveal" style="transition-delay:${(i % 3) * 90}ms">
        ${item.img ? `<div class="img-wrap"><img src="${item.img}" alt="${item.en}" loading="lazy"></div>` : `<div class="no-img">🧀<span>${item.ar}</span></div>`}
        <h3>${item.en}</h3><h4>${item.ar}</h4>
        <div class="options">${item.options.map(([label, price]) => `<button class="add-btn" data-id="${item.id}" data-label="${label}" data-price="${price}"><span>${label} · ${price} ر.س</span><span class="plus">+ أضف</span></button>`).join('')}</div>
      </article>`).join('')}
    </div></section>`).join('');
  document.querySelectorAll('.add-btn').forEach(btn => btn.addEventListener('click', () => add(btn)));
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('visible')), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
function add(btn) {
  const item = menu.find(m => m.id === btn.dataset.id);
  const key = item.id + '-' + btn.dataset.label;
  cart[key] = cart[key] || { name: item.ar, label: btn.dataset.label, price: +btn.dataset.price, qty: 0 };
  cart[key].qty++;
  renderCart();
  const t = $('#toast'); t.textContent = `أُضيف ${item.ar} (${btn.dataset.label}) إلى السلة 🛒`; t.hidden = false;
  clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 1800);
}
function renderCart() {
  const lines = Object.entries(cart);
  const count = lines.reduce((s, [, v]) => s + v.qty, 0);
  const total = lines.reduce((s, [, v]) => s + v.qty * v.price, 0);
  $('#cart-count').textContent = count;
  $('#cart-count').style.display = count ? '' : 'none';
  $('#cart-body').innerHTML = lines.length === 0 ? '<p class="empty">السلة فارغة — أضف صنفاً من المنيو</p>' :
    lines.map(([key, v]) => `<div class="cart-line"><div><strong>${v.name}</strong><small>${v.label} · ${v.price} ر.س</small></div><div class="qty"><button data-k="${key}" data-d="1">+</button><span>${v.qty}</span><button data-k="${key}" data-d="-1">−</button></div><strong>${v.qty * v.price} ر.س</strong></div>`).join('') +
    `<div class="total"><span>الإجمالي</span><strong>${total} ر.س</strong></div>`;
  document.querySelectorAll('.qty button').forEach(b => b.addEventListener('click', () => {
    cart[b.dataset.k].qty += +b.dataset.d;
    if (cart[b.dataset.k].qty <= 0) delete cart[b.dataset.k];
    renderCart();
  }));
  const text = ['طلب جديد من منيو LAM SMASH 🍔', ...lines.map(([, v]) => `• ${v.name} (${v.label}) × ${v.qty} = ${v.qty * v.price} ر.س`), `الإجمالي: ${total} ر.س`].join('\n');
  const order = $('#order-btn');
  order.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  order.style.display = lines.length ? '' : 'none';
}
$('#cart-fab').addEventListener('click', () => $('#overlay').hidden = false);
$('#close-cart').addEventListener('click', () => $('#overlay').hidden = true);
$('#overlay').addEventListener('click', (e) => { if (e.target.id === 'overlay') e.target.hidden = true; });
renderMenu();
renderCart();
