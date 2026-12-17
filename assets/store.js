const products = [
  { id: 1, name: 'سنيكرز خطوة اليوم', price: 219, category: 'رياضي', color: 'نيلي', colors: ['#5048a4', '#f4f4f1'], badge: 'الأكثر طلبًا', image: '../assets/images/evening.svg' },
  { id: 2, name: 'حذاء جلد كلاسيكي', price: 349, category: 'رجالي', color: 'بني', colors: ['#815332', '#22252c'], badge: 'جلد طبيعي', image: '../assets/images/fashion.svg' },
  { id: 3, name: 'حذاء جري خفيف', price: 279, category: 'رياضي', color: 'أخضر', colors: ['#43866d', '#dce4ef'], badge: 'خفيف الوزن', image: '../assets/images/abaya.svg' },
  { id: 4, name: 'بوت المدينة', price: 389, category: 'كاجوال', color: 'نيلي', colors: ['#343b4c', '#513d30'], badge: '', image: '../assets/images/daily.svg' },
  { id: 5, name: 'سنيكرز أبيض يومي', price: 199, category: 'كاجوال', color: 'كريمي', colors: ['#e8d8ba', '#22252c'], badge: 'جديد', image: '../assets/images/evening.svg' },
  { id: 6, name: 'حذاء رسمي بني', price: 329, category: 'رجالي', color: 'بني', colors: ['#815332', '#17191e'], badge: '', image: '../assets/images/fashion.svg' },
  { id: 7, name: 'حذاء مشي مريح', price: 249, category: 'رياضي', color: 'وردي', colors: ['#c78698', '#5048a4'], badge: 'راحة طوال اليوم', image: '../assets/images/abaya.svg' },
  { id: 8, name: 'حذاء كاجوال كلاسيكي', price: 229, category: 'كاجوال', color: 'أخضر', colors: ['#43866d', '#e8d8ba'], badge: '', image: '../assets/images/daily.svg' },
  { id: 9, name: 'كعب أنيق للمناسبات', price: 299, category: 'نسائي', color: 'وردي', colors: ['#c78698', '#17191e'], badge: 'جديد', image: '../assets/images/heels.svg' }
];

function getCart() {
  try { return JSON.parse(localStorage.getItem('layali-cart') || '[]'); }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem('layali-cart', JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = count);
}
function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart(cart);
  const button = document.querySelector(`[data-add="${id}"]`);
  if (button) {
    const old = button.textContent;
    button.textContent = 'تمت الإضافة ✓';
    setTimeout(() => button.textContent = old, 900);
  }
}
function formatPrice(value) {
  return `${value} ر.س`;
}
function renderProducts(container, filter = 'الكل', search = '') {
  const colorFilter = container.dataset.colorFilter || 'الكل';
  const filtered = products.filter(product =>
    (filter === 'الكل' || product.category === filter) &&
    (colorFilter === 'الكل' || product.color === colorFilter) &&
    product.name.includes(search)
  );
  container.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
        <button class="favorite" type="button" data-favorite="${product.id}" aria-label="أضيفي ${product.name} للمفضلة" aria-pressed="false">♡</button>
        <button class="quick-add" data-add="${product.id}">إضافة إلى السلة</button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category} · ${product.color}</span>
        <h3>${product.name}</h3>
        <div class="product-bottom"><p>${formatPrice(product.price)}</p><span class="swatches">${product.colors.map(color => `<i style="background:${color}"></i>`).join('')}</span></div>
      </div>
    </article>
  `).join('');
  container.querySelectorAll('[data-add]').forEach(button =>
    button.addEventListener('click', () => addToCart(Number(button.dataset.add)))
  );
  container.querySelectorAll('[data-favorite]').forEach(button => {
    const favorites = JSON.parse(localStorage.getItem('layali-favorites') || '[]');
    const id = Number(button.dataset.favorite);
    button.setAttribute('aria-pressed', String(favorites.includes(id)));
    if (favorites.includes(id)) button.textContent = '♥';
    button.addEventListener('click', () => {
      const current = JSON.parse(localStorage.getItem('layali-favorites') || '[]');
      const next = current.includes(id) ? current.filter(item => item !== id) : [...current, id];
      localStorage.setItem('layali-favorites', JSON.stringify(next));
      button.setAttribute('aria-pressed', String(next.includes(id)));
      button.textContent = next.includes(id) ? '♥' : '♡';
    });
  });
  if (!filtered.length) container.innerHTML = '<p class="empty">لا توجد منتجات مطابقة للبحث.</p>';
}
function renderCart(container) {
  const cart = getCart();
  if (!cart.length) {
    container.innerHTML = '<div class="empty"><h2>سلتك فارغة</h2><p>اكتشف تشكيلتنا واختار الحذاء المناسب.</p><a class="primary-btn" href="products.html" style="margin-top:18px">تصفّح الأحذية</a></div>';
    return;
  }
  let total = 0;
  const items = cart.map(entry => {
    const product = products.find(p => p.id === entry.id);
    if (!product) return '';
    total += product.price * entry.qty;
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)}</p>
          <div class="qty">
            <button data-qty="${product.id}" data-change="-1">−</button>
            <span>${entry.qty}</span>
            <button data-qty="${product.id}" data-change="1">+</button>
          </div>
        </div>
        <button class="remove" data-remove="${product.id}" aria-label="إزالة">إزالة</button>
      </div>`;
  }).join('');
  container.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">${items}</div>
      <aside class="summary">
        <h2 style="margin-top:0">ملخص الطلب</h2>
        <div class="summary-row"><span>المجموع</span><strong>${formatPrice(total)}</strong></div>
        <div class="summary-row"><span>الشحن</span><span>يحسب عند الدفع</span></div>
        <button class="primary-btn" id="checkout">متابعة الشراء</button>
      </aside>
    </div>`;
  container.querySelectorAll('[data-remove]').forEach(button =>
    button.addEventListener('click', () => {
      saveCart(getCart().filter(item => item.id !== Number(button.dataset.remove)));
      renderCart(container);
    })
  );
  container.querySelectorAll('[data-qty]').forEach(button =>
    button.addEventListener('click', () => {
      const cart = getCart();
      const entry = cart.find(item => item.id === Number(button.dataset.qty));
      entry.qty += Number(button.dataset.change);
      if (entry.qty <= 0) saveCart(cart.filter(item => item.id !== entry.id));
      else saveCart(cart);
      renderCart(container);
    })
  );
  container.querySelector('#checkout')?.addEventListener('click', () => alert('تم استلام طلبك تجريبيًا. هذه نسخة واجهة ثابتة.'));
}
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  document.querySelectorAll('[data-menu]').forEach(button =>
    button.addEventListener('click', () => {
      const isOpen = document.querySelector('[data-nav]').classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    })
  );
  const productGrid = document.querySelector('[data-product-grid]');
  if (productGrid) {
    const params = new URLSearchParams(location.search);
    let filter = params.get('category') || 'الكل';
    if (!['الكل', 'رجالي', 'نسائي', 'رياضي', 'كاجوال'].includes(filter)) filter = 'الكل';
    document.querySelectorAll('[data-filter]').forEach(button =>
      button.classList.toggle('active', button.dataset.filter === filter)
    );
    renderProducts(productGrid, filter);
    document.querySelectorAll('[data-filter]').forEach(button =>
      button.addEventListener('click', () => {
        document.querySelectorAll('[data-filter]').forEach(el => el.classList.remove('active'));
        button.classList.add('active');
        filter = button.dataset.filter;
        renderProducts(productGrid, filter, document.querySelector('[data-search]')?.value || '');
      })
    );
    document.querySelector('[data-search]')?.addEventListener('input', event =>
      renderProducts(productGrid, filter, event.target.value.trim())
    );
    document.querySelectorAll('[data-color-filter]').forEach(button => {
      button.classList.toggle('active', button.dataset.colorFilter === 'الكل');
      button.addEventListener('click', () => {
        productGrid.dataset.colorFilter = button.dataset.colorFilter;
        document.querySelectorAll('[data-color-filter]').forEach(item => item.classList.toggle('active', item === button));
        renderProducts(productGrid, filter, document.querySelector('[data-search]')?.value || '');
        document.querySelector('#popular')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }
  const cartContainer = document.querySelector('[data-cart]');
  if (cartContainer) renderCart(cartContainer);
});
