/* MADURA FOOD MARKET - Interactive Storefront & GAS Bridge */

const STORAGE_KEYS = {
  CART: 'mfm_cart_v1',
  ORDERS: 'mfm_orders_v1',
  USER: 'mfm_user_v1',
  CUSTOM_PRODUCTS: 'mfm_custom_products_v1',
  CUSTOM_STORES: 'mfm_custom_stores_v1'
};

const DEFAULT_STORES = [
  {
    id: 'umkm-1',
    name: 'Warung Sate Cak Nasir',
    region: 'Bangkalan',
    specialty: 'Sate Madura & Lontong Bumbu Kacang',
    rating: 4.9,
    orders: 420,
    openHours: '09:00 - 21:30',
    isOpen: true,
    whatsapp: '6281234567891',
    description: 'Racikan bumbu kacang sangrai turun-temurun sejak 1998 dengan daging pilihan empuk.'
  },
  {
    id: 'umkm-2',
    name: 'Bebek Bumbu Hitam Hj. Aminah',
    region: 'Bangkalan',
    specialty: 'Bebek Madura & Sambal Pencit',
    rating: 4.9,
    orders: 510,
    openHours: '10:00 - 21:00',
    isOpen: true,
    whatsapp: '6281234567892',
    description: 'Bebek ungkep rempah khas Burneh dengan bumbu hitam gurih dan sambal mangga muda.'
  },
  {
    id: 'umkm-3',
    name: 'Depot Soto & Nasi Jagung Pak Kadir',
    region: 'Pamekasan',
    specialty: 'Soto Madura & Nasi Jagung',
    rating: 4.8,
    orders: 315,
    openHours: '06:30 - 16:00',
    isOpen: true,
    whatsapp: '6281234567893',
    description: 'Kuah kaldu sapi bening rempah hangat serta nasi jagung pulen lauk tongkol pedas.'
  },
  {
    id: 'umkm-4',
    name: 'Dapur Camilan & Jamu Ny. Fatimah',
    region: 'Sumenep',
    specialty: 'Camilan & Minuman Tradisional',
    rating: 4.8,
    orders: 280,
    openHours: '08:00 - 20:00',
    isOpen: true,
    whatsapp: '6281234567894',
    description: 'Oleh-oleh rengginang lorjuk, kue apem, dan jamu sinom segar khas Keraton Sumenep.'
  }
];

const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    name: 'Sate Ayam Madura Bumbu Kacang',
    category: 'Sate Madura',
    store: 'Warung Sate Cak Nasir',
    region: 'Bangkalan',
    price: 25000,
    oldPrice: 28000,
    rating: 4.9,
    sold: 340,
    tag: 'Terlaris',
    promo: true,
    stock: 45,
    img: 'images/sate-ayam.jpg',
    variants: ['10 Tusuk + Lontong', '15 Tusuk + Lontong', '10 Tusuk Tanpa Lontong'],
    description: '10 tusuk sate ayam bakar arang batok dengan siraman bumbu kacang halus, kecap manis Madura, dan bawang merah segar.'
  },
  {
    id: 'p2',
    name: 'Sate Kambing Muda Empuk',
    category: 'Sate Madura',
    store: 'Warung Sate Cak Nasir',
    region: 'Bangkalan',
    price: 38000,
    oldPrice: null,
    rating: 4.9,
    sold: 195,
    tag: 'Favorit',
    promo: false,
    stock: 28,
    img: 'images/sate-kambing.jpg',
    variants: ['Bumbu Kecap Pedas', 'Bumbu Kacang', 'Campur'],
    description: 'Potongan daging kambing muda bebas prengus dibakar pas, disajikan bersama sambal kecap cabai rawit dan irisan kol.'
  },
  {
    id: 'p3',
    name: 'Bebek Goreng Bumbu Hitam Komplit',
    category: 'Bebek Madura',
    store: 'Bebek Bumbu Hitam Hj. Aminah',
    region: 'Bangkalan',
    price: 34000,
    oldPrice: 38000,
    rating: 5.0,
    sold: 480,
    tag: 'Signature',
    promo: true,
    stock: 32,
    img: 'images/bebek-bakar.jpg',
    imgClass: 'img-bumbu-hitam',
    variants: ['Dada + Nasi + Sambal Pencit', 'Paha + Nasi + Sambal Pencit'],
    description: 'Bebek goreng garing di luar lembut di dalam, disiram bumbu hitam kaya lengkuas, serai, dan kluwek khas Madura.'
  },
  {
    id: 'p4',
    name: 'Bebek Bakar Madu Rempah Madura',
    category: 'Bebek Madura',
    store: 'Bebek Bumbu Hitam Hj. Aminah',
    region: 'Sampang',
    price: 36000,
    oldPrice: null,
    rating: 4.8,
    sold: 165,
    tag: 'Baru',
    promo: false,
    stock: 20,
    img: 'images/bebek-bakar.jpg',
    variants: ['Pedas Sedang', 'Pedas Juara', 'Tidak Pedas'],
    description: 'Bebek ungkep yang dibakar dengan olesan madu hutan dan kecap rempah, lengkap dengan lalapan dan sambal bawang.'
  },
  {
    id: 'p5',
    name: 'Nasi Jagung Madura Lauk Tongkol Suwir',
    category: 'Nasi Jagung',
    store: 'Depot Soto & Nasi Jagung Pak Kadir',
    region: 'Pamekasan',
    price: 18000,
    oldPrice: null,
    rating: 4.8,
    sold: 260,
    tag: 'Hemat',
    promo: false,
    stock: 50,
    img: 'images/nasi-jagung.jpg',
    variants: ['Porsi Reguler', 'Porsi Jumbo + Telur'],
    description: 'Nasi campur jagung pulen dengan ikan tongkol suwir balado, urap sayur kelapa muda, peyek teri, dan sambal terasi.'
  },
  {
    id: 'p6',
    name: 'Soto Daging Madura Kuah Rempah',
    category: 'Soto Madura',
    store: 'Depot Soto & Nasi Jagung Pak Kadir',
    region: 'Pamekasan',
    price: 24000,
    oldPrice: 27000,
    rating: 4.9,
    sold: 290,
    tag: 'Terlaris',
    promo: true,
    stock: 36,
    img: 'images/soto-madura.jpg',
    variants: ['Daging Saja + Nasi', 'Campur Jeroan + Nasi', 'Tanpa Nasi'],
    description: 'Soto khas Pamekasan berkuah kaldu sapi kuning bening, irisan daging empuk, telur rebus, soun, dan taburan koya gurih.'
  },
  {
    id: 'p7',
    name: 'Rengginang Lorjuk Renyah Khas Sumenep',
    category: 'Camilan',
    store: 'Dapur Camilan & Jamu Ny. Fatimah',
    region: 'Sumenep',
    price: 22000,
    oldPrice: null,
    rating: 4.9,
    sold: 310,
    tag: 'Oleh-oleh',
    promo: false,
    stock: 60,
    img: 'images/rengginang-lorjuk.jpg',
    variants: ['Toples 250g', 'Paket Hemat 2 Bungkus'],
    description: 'Camilan ikonik pesisir Madura berbahan beras ketan pilihan bertabur kerang bambu (lorjuk) gurih tanpa pengawet.'
  },
  {
    id: 'p8',
    name: 'Kue Apem Kuah Santan Gula Aren',
    category: 'Camilan',
    store: 'Dapur Camilan & Jamu Ny. Fatimah',
    region: 'Sampang',
    price: 15000,
    oldPrice: null,
    rating: 4.7,
    sold: 140,
    tag: 'Tradisional',
    promo: false,
    stock: 25,
    img: 'images/kue-apem.jpg',
    variants: ['Isi 5 Pcs', 'Isi 10 Pcs'],
    description: 'Kue apem kukus lembut beraroma pandan disajikan dengan kinca santan gurih dan gula merah Madura asli.'
  },
  {
    id: 'p9',
    name: 'Es Sinom Segar Rempah Kunyit Asam',
    category: 'Minuman',
    store: 'Dapur Camilan & Jamu Ny. Fatimah',
    region: 'Sumenep',
    price: 12000,
    oldPrice: null,
    rating: 4.9,
    sold: 375,
    tag: 'Segar',
    promo: false,
    stock: 70,
    img: 'images/es-sinom.jpg',
    variants: ['Botol 350ml', 'Botol 600ml'],
    description: 'Minuman herbal daun asam muda, kunyit segar, dan gula aren murni. Disajikan dingin tanpa pemanis buatan.'
  },
  {
    id: 'p10',
    name: 'Es Pokak Syarbat Hangat/Dingin',
    category: 'Minuman',
    store: 'Warung Sate Cak Nasir',
    region: 'Bangkalan',
    price: 14000,
    oldPrice: null,
    rating: 4.8,
    sold: 150,
    tag: 'Khas',
    promo: false,
    stock: 40,
    variants: ['Dingin Segar', 'Hangat Rempah'],
    description: 'Racikan jahe merah, cengkeh, serai, dan kayu manis yang menghangatkan badan maupun menyegarkan saat diberi es.'
  }
];

const CATEGORIES = [
  { name: 'Sate Madura', emoji: '🍢' },
  { name: 'Bebek Madura', emoji: '🦆' },
  { name: 'Nasi Jagung', emoji: '🍚' },
  { name: 'Soto Madura', emoji: '🍲' },
  { name: 'Camilan', emoji: '🍘' },
  { name: 'Minuman', emoji: '🥤' }
];

const state = {
  products: [],
  stores: [],
  cart: [],
  orders: [],
  user: null,
  activeStore: '',
  toastTimer: null
};

/* Helpers */
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {
    /* ignore storage quota issues */
  }
}

function isGasEnvironment() {
  return typeof google !== 'undefined' && google.script && google.script.run;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

/* Artisanal Dish-Specific SVG Food Art Generator (accurate per dish + GAS fallback) */
function getFoodArtSvg(category, title = '') {
  const t = String(title || '').toLowerCase();
  const c = String(category || '').toLowerCase();
  let bg = ['#78350f', '#b45309', '#f59e0b'];
  let label = (category || 'KULINER MADURA').toUpperCase();
  let art = '';

  if (t.includes('bebek') || c.includes('bebek')) {
    const isHitam = t.includes('hitam');
    bg = isHitam ? ['#1c140d', '#451a03', '#92400e'] : ['#5c2808', '#9a3412', '#d97706'];
    label = isHitam ? 'BEBEK BUMBU HITAM' : 'BEBEK BAKAR MADURA';
    art = `
      <ellipse cx="200" cy="128" rx="115" ry="52" fill="#fff8f5" opacity="0.95"/>
      <ellipse cx="200" cy="126" rx="98" ry="40" fill="#15803d" opacity="0.88"/>
      <circle cx="242" cy="116" r="24" fill="#fff8f5"/>
      <path d="M135 124 C142 96, 198 92, 212 114 C222 128, 206 146, 178 144 C155 142, 132 138, 135 124 Z" fill="${isHitam ? '#29170b' : '#b45309'}"/>
      <path d="M196 132 L226 146" stroke="#fde68a" stroke-width="6" stroke-linecap="round"/>
      <circle cx="228" cy="147" r="5" fill="#fef3c7"/>
      <circle cx="170" cy="116" r="8" fill="${isHitam ? '#140c06' : '#78350f'}" opacity="0.85"/>
      <circle cx="218" cy="100" r="11" fill="#dc2626"/>
      <circle cx="255" cy="134" r="9" fill="#4ade80"/>
    `;
  } else if (t.includes('ayam') || (c.includes('sate') && !t.includes('kambing'))) {
    bg = ['#78350f', '#b45309', '#f59e0b'];
    label = 'SATE AYAM MADURA';
    art = `
      <ellipse cx="200" cy="126" rx="112" ry="50" fill="#fff8f5" opacity="0.95"/>
      <ellipse cx="200" cy="132" rx="76" ry="26" fill="#92400e" opacity="0.9"/>
      <line x1="120" y1="92" x2="275" y2="120" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
      <line x1="124" y1="108" x2="279" y2="136" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
      <line x1="128" y1="124" x2="283" y2="152" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
      <rect x="148" y="88" width="22" height="14" rx="6" fill="#d97706" transform="rotate(10 148 88)"/>
      <rect x="178" y="94" width="22" height="14" rx="6" fill="#b45309" transform="rotate(10 178 94)"/>
      <rect x="208" y="99" width="22" height="14" rx="6" fill="#d97706" transform="rotate(10 208 99)"/>
      <rect x="152" y="104" width="22" height="14" rx="6" fill="#b45309" transform="rotate(10 152 104)"/>
      <rect x="182" y="110" width="22" height="14" rx="6" fill="#d97706" transform="rotate(10 182 110)"/>
      <rect x="212" y="115" width="22" height="14" rx="6" fill="#92400e" transform="rotate(10 212 115)"/>
      <circle cx="262" cy="96" r="13" fill="#e5e7eb"/>
      <circle cx="276" cy="108" r="11" fill="#f3f4f6"/>
    `;
  } else if (t.includes('kambing')) {
    bg = ['#451a03', '#7c2d12', '#c2410c'];
    label = 'SATE KAMBING MUDA';
    art = `
      <ellipse cx="200" cy="126" rx="112" ry="50" fill="#fff8f5" opacity="0.95"/>
      <ellipse cx="200" cy="124" rx="92" ry="38" fill="#15803d" opacity="0.85"/>
      <line x1="125" y1="96" x2="268" y2="132" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
      <line x1="130" y1="114" x2="273" y2="150" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
      <rect x="150" y="94" width="22" height="15" rx="5" fill="#451a03" transform="rotate(14 150 94)"/>
      <rect x="180" y="102" width="22" height="15" rx="5" fill="#78350f" transform="rotate(14 180 102)"/>
      <rect x="210" y="109" width="22" height="15" rx="5" fill="#451a03" transform="rotate(14 210 109)"/>
      <circle cx="255" cy="96" r="18" fill="#29170b" stroke="#e5e7eb" stroke-width="2"/>
      <circle cx="252" cy="94" r="3" fill="#ef4444"/>
      <circle cx="260" cy="98" r="3" fill="#ef4444"/>
    `;
  } else if (t.includes('rengginang')) {
    bg = ['#7c2d12', '#b45309', '#fbbf24'];
    label = 'RENGGINANG LORJUK';
    art = `
      <circle cx="200" cy="124" r="76" fill="#d97706" stroke="#92400e" stroke-width="5"/>
      <circle cx="175" cy="122" r="38" fill="#fde68a" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="222" cy="116" r="36" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="200" cy="144" r="34" fill="#fcd34d" stroke="#b45309" stroke-width="2" stroke-dasharray="4 3"/>
      <ellipse cx="168" cy="116" rx="6" ry="2.5" fill="#78350f" transform="rotate(-25 168 116)"/>
      <ellipse cx="182" cy="126" rx="6" ry="2.5" fill="#451a03" transform="rotate(20 182 126)"/>
      <ellipse cx="218" cy="108" rx="6" ry="2.5" fill="#78350f" transform="rotate(35 218 108)"/>
      <ellipse cx="230" cy="122" rx="6" ry="2.5" fill="#451a03" transform="rotate(-15 230 122)"/>
      <ellipse cx="198" cy="146" rx="6" ry="2.5" fill="#78350f" transform="rotate(10 198 146)"/>
    `;
  } else if (t.includes('apem')) {
    bg = ['#365314', '#65a30d', '#bef264'];
    label = 'KUE APEM SANTAN AREN';
    art = `
      <ellipse cx="185" cy="132" rx="92" ry="42" fill="#fff8f5" opacity="0.96"/>
      <circle cx="155" cy="124" r="22" fill="#fef9c3" stroke="#e5e7eb" stroke-width="1.5"/>
      <circle cx="205" cy="120" r="22" fill="#bbf7d0" stroke="#86efac" stroke-width="1.5"/>
      <circle cx="182" cy="142" r="22" fill="#fffbeb" stroke="#e5e7eb" stroke-width="1.5"/>
      <circle cx="282" cy="104" r="28" fill="#f5f5f4" stroke="#d6d3d1" stroke-width="2"/>
      <circle cx="282" cy="104" r="21" fill="#fffbeb"/>
      <path d="M270 100 Q282 114 294 100" stroke="#92400e" stroke-width="4" fill="none" stroke-linecap="round"/>
    `;
  } else if (t.includes('jagung') || c.includes('jagung')) {
    bg = ['#713f12', '#ca8a04', '#fde047'];
    label = 'NASI JAGUNG MADURA';
    art = `
      <ellipse cx="200" cy="128" rx="110" ry="50" fill="#fff8f5" opacity="0.95"/>
      <ellipse cx="200" cy="126" rx="94" ry="38" fill="#15803d" opacity="0.88"/>
      <circle cx="200" cy="122" r="30" fill="#facc15"/>
      <circle cx="192" cy="114" r="3" fill="#fffbeb"/><circle cx="206" cy="126" r="3" fill="#fffbeb"/><circle cx="212" cy="116" r="3" fill="#fffbeb"/>
      <ellipse cx="154" cy="134" rx="22" ry="12" fill="#b91c1c"/>
      <ellipse cx="248" cy="126" rx="20" ry="13" fill="#4ade80"/>
    `;
  } else if (t.includes('soto') || c.includes('soto')) {
    bg = ['#854d0e', '#d97706', '#fef08a'];
    label = 'SOTO DAGING MADURA';
    art = `
      <circle cx="200" cy="122" r="64" fill="#292524" stroke="#e7e5e4" stroke-width="4"/>
      <circle cx="200" cy="122" r="54" fill="#eab308"/>
      <ellipse cx="182" cy="118" rx="16" ry="10" fill="#78350f"/>
      <ellipse cx="218" cy="112" rx="16" ry="11" fill="#ffffff"/>
      <circle cx="218" cy="112" r="6" fill="#f59e0b"/>
      <circle cx="196" cy="140" r="11" fill="#4ade80"/>
    `;
  } else if (t.includes('sinom')) {
    bg = ['#3f6212', '#b45309', '#fbbf24'];
    label = 'ES SINOM SEGAR';
    art = `
      <rect x="166" y="64" width="68" height="114" rx="12" fill="rgba(255,255,255,0.28)" stroke="#fff8f5" stroke-width="3"/>
      <rect x="172" y="92" width="56" height="80" rx="8" fill="#d97706"/>
      <rect x="180" y="98" width="16" height="16" rx="3" fill="rgba(255,255,255,0.55)"/>
      <rect x="202" y="106" width="16" height="16" rx="3" fill="rgba(255,255,255,0.55)"/>
      <ellipse cx="200" cy="64" rx="14" ry="8" fill="#15803d"/>
    `;
  } else if (t.includes('pokak')) {
    bg = ['#451a03', '#92400e', '#d97706'];
    label = 'ES POKAK SYARBAT';
    art = `
      <rect x="164" y="68" width="72" height="110" rx="12" fill="rgba(255,255,255,0.25)" stroke="#fff8f5" stroke-width="3"/>
      <rect x="170" y="94" width="60" height="78" rx="8" fill="#7c2d12"/>
      <rect x="182" y="102" width="16" height="16" rx="3" fill="rgba(255,255,255,0.45)"/>
      <line x1="218" y1="62" x2="196" y2="144" stroke="#b45309" stroke-width="7" stroke-linecap="round"/>
      <circle cx="144" cy="158" r="14" fill="#fde047"/>
      <circle cx="256" cy="156" r="10" fill="#78350f"/>
    `;
  } else {
    art = `
      <circle cx="200" cy="116" r="64" fill="rgba(255,248,245,0.16)" stroke="rgba(255,248,245,0.35)" stroke-width="2"/>
      <text x="200" y="136" font-size="56" text-anchor="middle">🍽️</text>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg[0]}"/>
          <stop offset="60%" stop-color="${bg[1]}"/>
          <stop offset="100%" stop-color="${bg[2]}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill="url(#g)"/>
      <circle cx="330" cy="40" r="85" fill="rgba(255,255,255,0.08)"/>
      <circle cx="70" cy="200" r="90" fill="rgba(0,0,0,0.14)"/>
      ${art}
      <text x="200" y="216" font-family="sans-serif" font-size="12" font-weight="700" fill="rgba(255,248,245,0.88)" text-anchor="middle" letter-spacing="2">${esc(label)}</text>
    </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

/* Initialization */
function initApp() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  state.cart = loadJSON(STORAGE_KEYS.CART, []);
  state.orders = loadJSON(STORAGE_KEYS.ORDERS, []);
  state.user = loadJSON(STORAGE_KEYS.USER, null);

  const customProducts = loadJSON(STORAGE_KEYS.CUSTOM_PRODUCTS, []);
  const customStores = loadJSON(STORAGE_KEYS.CUSTOM_STORES, []);
  state.products = [...customProducts, ...DEFAULT_PRODUCTS];
  state.stores = [...customStores, ...DEFAULT_STORES];

  updateAuthButton();
  updateCartCount(false);
  renderCategories();
  renderStores();
  renderProducts();

  if (isGasEnvironment()) {
    google.script.run
      .withSuccessHandler((res) => {
        if (res && Array.isArray(res.products) && res.products.length) {
          state.products = res.products;
        }
        if (res && Array.isArray(res.stores) && res.stores.length) {
          state.stores = res.stores;
        }
        renderCategories();
        renderStores();
        renderProducts();
      })
      .withFailureHandler(() => {
        /* Fallback dataset already rendered */
      })
      .getInitialData();
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* Navigation & Scrolling */
function setActiveNav(key) {
  const links = document.querySelectorAll('#mainNav a');
  links.forEach((a) => {
    a.classList.toggle('is-active', a.dataset.nav === key);
  });
}

function closeMobileMenu() {
  const nav = document.getElementById('mainNav');
  const toggle = document.querySelector('.menu-toggle');
  if (nav) nav.classList.remove('is-open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

function toggleMenu() {
  const nav = document.getElementById('mainNav');
  const toggle = document.querySelector('.menu-toggle');
  if (!nav) return;
  const open = nav.classList.toggle('is-open');
  if (toggle) toggle.setAttribute('aria-expanded', String(open));
}

function showHome() {
  closeMobileMenu();
  setActiveNav('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollProducts() {
  closeMobileMenu();
  setActiveNav('products');
  const el = document.getElementById('products');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showStores() {
  closeMobileMenu();
  setActiveNav('stores');
  const el = document.getElementById('stores');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showAbout() {
  closeMobileMenu();
  setActiveNav('about');
  const el = document.getElementById('about');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* Categories */
function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;

  const selected = document.getElementById('categoryFilter')?.value || '';
  const allBtn = `
    <button type="button" class="category-card ${selected === '' ? 'is-active' : ''}" onclick="filterCategory('')">
      <span class="category-emoji">🍽️</span>
      <b>Semua Menu</b>
      <span class="category-count">${state.products.length} hidangan</span>
    </button>
  `;

  const catCards = CATEGORIES.map((c) => {
    const count = state.products.filter((p) => p.category === c.name).length;
    return `
      <button type="button" class="category-card ${selected === c.name ? 'is-active' : ''}" onclick="filterCategory('${esc(c.name)}')">
        <span class="category-emoji">${c.emoji}</span>
        <b>${esc(c.name)}</b>
        <span class="category-count">${count} pilihan</span>
      </button>
    `;
  }).join('');

  grid.innerHTML = allBtn + catCards;
}

function filterCategory(category) {
  const select = document.getElementById('categoryFilter');
  if (select) select.value = category;
  renderCategories();
  renderProducts();
  scrollProducts();
}

function filterByStore(storeName) {
  state.activeStore = storeName;
  renderProducts();
  scrollProducts();
  showToast(`Menampilkan menu dari ${storeName}`);
}

function resetFilters() {
  const search = document.getElementById('searchBox');
  const cat = document.getElementById('categoryFilter');
  const reg = document.getElementById('regionFilter');
  const sort = document.getElementById('sortSelect');
  if (search) search.value = '';
  if (cat) cat.value = '';
  if (reg) reg.value = '';
  if (sort) sort.value = 'featured';
  state.activeStore = '';
  renderCategories();
  renderProducts();
}

/* Stores Rendering */
function renderStores() {
  const grid = document.getElementById('storeGrid');
  if (!grid) return;

  grid.innerHTML = state.stores.map((s) => {
    const initials = s.name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
    return `
      <article class="store-card">
        <div class="store-card-top">
          <div class="store-avatar">${esc(initials)}</div>
          <div>
            <h3>${esc(s.name)}</h3>
            <div class="store-meta">📍 ${esc(s.region)} • ★ ${Number(s.rating).toFixed(1)} (${s.orders}+ terjual)</div>
          </div>
        </div>
        <p>${esc(s.description)}</p>
        <div class="store-card-footer">
          <span class="badge ${s.isOpen ? 'badge-open' : 'badge-promo'}">${s.isOpen ? '● Buka' : 'Tutup'} • ${esc(s.openHours)}</span>
          <button type="button" class="btn btn-outline btn-sm" onclick="filterByStore('${esc(s.name)}')">Lihat Menu →</button>
        </div>
      </article>
    `;
  }).join('');
}

/* Products Rendering */
function getCartItemQty(productId) {
  return state.cart
    .filter((item) => item.id === productId)
    .reduce((sum, item) => sum + item.qty, 0);
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const query = (document.getElementById('searchBox')?.value || '').trim().toLowerCase();
  const cat = document.getElementById('categoryFilter')?.value || '';
  const region = document.getElementById('regionFilter')?.value || '';
  const sortBy = document.getElementById('sortSelect')?.value || 'featured';

  renderCategories();

  let list = state.products.filter((p) => {
    const matchQuery = !query ||
      p.name.toLowerCase().includes(query) ||
      p.store.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      (p.description || '').toLowerCase().includes(query);
    const matchCat = !cat || p.category === cat;
    const matchReg = !region || p.region === region;
    const matchStore = !state.activeStore || p.store === state.activeStore;
    return matchQuery && matchCat && matchReg && matchStore;
  });

  if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (sortBy === 'bestseller') list.sort((a, b) => (b.sold || 0) - (a.sold || 0));
  else if (sortBy === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

  const metaEl = document.getElementById('filterMeta');
  if (metaEl) {
    const pills = [];
    if (cat) pills.push(`<span class="active-pill">Kategori: ${esc(cat)}</span>`);
    if (region) pills.push(`<span class="active-pill">Wilayah: ${esc(region)}</span>`);
    if (state.activeStore) pills.push(`<span class="active-pill">UMKM: ${esc(state.activeStore)}</span>`);
    if (query) pills.push(`<span class="active-pill">Cari: "${esc(query)}"</span>`);

    metaEl.innerHTML = `
      <span>Menampilkan <b>${list.length}</b> dari ${state.products.length} sajian UMKM Madura</span>
      <div class="filter-pills">
        ${pills.join('')}
        ${pills.length ? '<button type="button" class="btn btn-ghost btn-sm" onclick="resetFilters()">Reset filter ✕</button>' : ''}
      </div>
    `;
  }

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <b>Menu tidak ditemukan</b>
        Coba ubah kata kunci pencarian atau reset filter kategori.
        <div style="margin-top: 12px;">
          <button type="button" class="btn btn-gold btn-sm" onclick="resetFilters()">Tampilkan Semua Produk</button>
        </div>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const fallbackArt = getFoodArtSvg(p.category, p.name);
    const imgSrc = p.img ? esc(p.img) : fallbackArt;
    const inCartQty = getCartItemQty(p.id);
    const rightBadge = p.promo
      ? '<span class="badge badge-promo">Promo</span>'
      : (p.tag ? `<span class="badge badge-tag">${esc(p.tag)}</span>` : '');

    return `
      <article class="product-card">
        <div class="product-thumb" onclick="openProductDetail('${esc(p.id)}')">
          <img class="${esc(p.imgClass || '')}" src="${imgSrc}" alt="${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackArt}'">
          <div class="product-badges">
            <span class="badge badge-cat">${esc(p.category)}</span>
            ${rightBadge}
          </div>
        </div>
        <div class="product-body">
          <div class="product-store">
            <span>${esc(p.store)} • ${esc(p.region)}</span>
            <span class="product-rating">★ ${Number(p.rating || 4.8).toFixed(1)}</span>
          </div>
          <h3 class="product-title" onclick="openProductDetail('${esc(p.id)}')">${esc(p.name)}</h3>
          <p class="product-desc">${esc(p.description)}</p>
          <div class="product-footer">
            <div class="product-price-wrap">
              <span class="product-price">${formatRupiah(p.price)}</span>
              ${p.oldPrice ? `<span class="product-old-price">${formatRupiah(p.oldPrice)}</span>` : ''}
            </div>
            ${inCartQty > 0 ? `
              <div class="qty-inline">
                <button type="button" aria-label="Kurangi" onclick="changeProductQty('${esc(p.id)}', -1)">−</button>
                <span>${inCartQty}</span>
                <button type="button" aria-label="Tambah" onclick="changeProductQty('${esc(p.id)}', 1)">+</button>
              </div>
            ` : `
              <button type="button" class="btn btn-gold btn-sm" onclick="addToCart('${esc(p.id)}', 1)">+ Keranjang</button>
            `}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* Cart Management */
function saveCart() {
  saveJSON(STORAGE_KEYS.CART, state.cart);
  updateCartCount(true);
  renderProducts();
}

function updateCartCount(animate) {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('cartCount');
  if (!el) return;
  el.textContent = totalQty;
  if (animate) {
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  }
}

function addToCart(productId, qty = 1, variant = '', note = '') {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;

  const chosenVariant = variant || (product.variants && product.variants[0]) || 'Standar';
  const key = `${product.id}__${chosenVariant}`;
  const existing = state.cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += qty;
    if (note) existing.note = note;
  } else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      store: product.store,
      price: product.price,
      variant: chosenVariant,
      note: note || '',
      qty
    });
  }

  saveCart();
  showToast(`${product.name} ditambahkan ke keranjang`);
}

function changeProductQty(productId, delta) {
  const idx = state.cart.findIndex((item) => item.id === productId);
  if (idx === -1) {
    if (delta > 0) addToCart(productId, 1);
    return;
  }
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
}

function updateCartRowQty(key, delta) {
  const idx = state.cart.findIndex((item) => item.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  openCart();
}

/* Modal Helpers */
function openModal(html) {
  const modal = document.getElementById('modal');
  const content = document.getElementById('modalContent');
  if (!modal || !content) return;
  content.innerHTML = html;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

/* Product Detail Modal */
function openProductDetail(productId) {
  const p = state.products.find((item) => item.id === productId);
  if (!p) return;

  const art = getFoodArtSvg(p.category, p.name);
  const variants = (p.variants && p.variants.length ? p.variants : ['Standar'])
    .map((v) => `<option value="${esc(v)}">${esc(v)}</option>`)
    .join('');

  openModal(`
    <div class="modal-header">
      <span class="eyebrow">${esc(p.category)} • ${esc(p.region)}</span>
      <h3>${esc(p.name)}</h3>
      <p>Oleh <b>${esc(p.store)}</b> • ★ ${Number(p.rating || 4.8).toFixed(1)} • ${p.sold || 0}+ porsi terjual</p>
    </div>
    <img src="${p.img ? esc(p.img) : art}" alt="${esc(p.name)}" onerror="this.onerror=null;this.src='${art}'" style="width:100%;height:200px;object-fit:cover;border-radius:14px;margin-bottom:14px;">
    <p style="margin:0 0 14px;color:var(--ink-muted);">${esc(p.description)}</p>
    <div class="form-grid">
      <div class="form-row-2">
        <div class="form-field">
          <label for="detailVariant">Pilih Varian / Level</label>
          <select id="detailVariant">${variants}</select>
        </div>
        <div class="form-field">
          <label for="detailQty">Jumlah Porsi (Stok: ${p.stock || 20})</label>
          <input id="detailQty" type="number" min="1" max="${p.stock || 50}" value="1">
        </div>
      </div>
      <div class="form-field">
        <label for="detailNote">Catatan untuk Penjual (Opsional)</label>
        <input id="detailNote" type="text" placeholder="Contoh: sambal dipisah, tanpa bawang goreng">
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:6px;">
        <div>
          <small style="color:var(--ink-subtle);display:block;">Harga Satuan</small>
          <strong class="product-price" style="font-size:20px;">${formatRupiah(p.price)}</strong>
        </div>
        <button type="button" class="btn btn-gold btn-lg" onclick="submitDetailToCart('${esc(p.id)}')">+ Tambah ke Keranjang</button>
      </div>
    </div>
  `);
}

function submitDetailToCart(productId) {
  const variant = document.getElementById('detailVariant')?.value || '';
  const qty = Math.max(1, parseInt(document.getElementById('detailQty')?.value || '1', 10));
  const note = (document.getElementById('detailNote')?.value || '').trim();
  addToCart(productId, qty, variant, note);
  closeModal();
}

/* Cart & Checkout Modal */
function calcShipping(subtotal, method) {
  if (method === 'pickup' || subtotal === 0) return 0;
  return subtotal >= 100000 ? 0 : 8000;
}

function openCart() {
  if (!state.cart.length) {
    openModal(`
      <div class="modal-header">
        <span class="eyebrow">KERANJANG BELANJA</span>
        <h3>Keranjang Masih Kosong</h3>
        <p>Yuk jelajahi ragam kuliner autentik dari UMKM Madura.</p>
      </div>
      <div class="empty-state">
        <b>Belum ada menu dipilih</b>
        Tambahkan Sate Madura, Bebek Bumbu Hitam, atau camilan favoritmu.
        <div style="margin-top:14px;">
          <button type="button" class="btn btn-gold" onclick="closeModal();scrollProducts()">Lihat Menu Unggulan</button>
        </div>
      </div>
    `);
    return;
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = calcShipping(subtotal, 'delivery');
  const total = subtotal + shipping;

  const itemsHtml = state.cart.map((item) => `
    <div class="cart-row">
      <div class="cart-row-info">
        <strong>${esc(item.name)}</strong>
        <small>${esc(item.store)} • ${esc(item.variant)}${item.note ? ` • "${esc(item.note)}"` : ''}</small>
        <div class="tabular" style="font-weight:700;color:var(--primary);margin-top:3px;">${formatRupiah(item.price * item.qty)}</div>
      </div>
      <div class="qty-inline">
        <button type="button" onclick="updateCartRowQty('${esc(item.key)}', -1)">−</button>
        <span>${item.qty}</span>
        <button type="button" onclick="updateCartRowQty('${esc(item.key)}', 1)">+</button>
      </div>
    </div>
  `).join('');

  openModal(`
    <div class="modal-header">
      <span class="eyebrow">KERANJANG & CHECKOUT</span>
      <h3>Pesanan Anda</h3>
      <p>Gratis ongkir lokal untuk pembelian minimal Rp 100.000.</p>
    </div>
    <div class="cart-list">${itemsHtml}</div>
    <form class="form-grid" onsubmit="submitOrder(event)">
      <div class="form-row-2">
        <div class="form-field">
          <label for="orderName">Nama Pemesan</label>
          <input id="orderName" required value="${esc(state.user?.name || '')}" placeholder="Contoh: Rian Ardiansyah">
        </div>
        <div class="form-field">
          <label for="orderPhone">Nomor WhatsApp</label>
          <input id="orderPhone" type="tel" required placeholder="08xxxxxxxxxx">
        </div>
      </div>
      <div class="form-row-2">
        <div class="form-field">
          <label for="orderDelivery">Metode Pengambilan</label>
          <select id="orderDelivery" onchange="refreshCartTotals(${subtotal})">
            <option value="delivery">Antar Kurir Lokal (${subtotal >= 100000 ? 'Gratis!' : 'Rp 8.000'})</option>
            <option value="pickup">Ambil Sendiri di Kedai (Gratis)</option>
          </select>
        </div>
        <div class="form-field">
          <label for="orderPayment">Metode Pembayaran</label>
          <select id="orderPayment">
            <option value="QRIS">QRIS (Semua E-Wallet & Bank)</option>
            <option value="Transfer Bank">Transfer Bank (BRI / BCA / Mandiri)</option>
            <option value="COD">Bayar di Tempat (COD)</option>
          </select>
        </div>
      </div>
      <div class="form-field">
        <label for="orderAddress">Alamat Lengkap / Catatan Lokasi</label>
        <textarea id="orderAddress" rows="2" required placeholder="Jalan, nomor rumah, patokan, atau isi 'Ambil di kedai'"></textarea>
      </div>
      <div class="summary-box">
        <div class="summary-row"><span>Subtotal (${state.cart.reduce((s, i) => s + i.qty, 0)} item)</span><b class="tabular">${formatRupiah(subtotal)}</b></div>
        <div class="summary-row"><span>Ongkos Kirim</span><b id="checkoutShipping" class="tabular">${shipping === 0 ? 'Gratis' : formatRupiah(shipping)}</b></div>
        <div class="summary-row total"><span>Total Bayar</span><span id="checkoutTotal" class="tabular">${formatRupiah(total)}</span></div>
      </div>
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline" onclick="clearCart()">Kosongkan</button>
        <button type="submit" class="btn btn-gold btn-lg">Buat Pesanan Sekarang →</button>
      </div>
    </form>
  `);
}

function refreshCartTotals(subtotal) {
  const method = document.getElementById('orderDelivery')?.value || 'delivery';
  const shipping = calcShipping(subtotal, method);
  const shipEl = document.getElementById('checkoutShipping');
  const totalEl = document.getElementById('checkoutTotal');
  if (shipEl) shipEl.textContent = shipping === 0 ? 'Gratis' : formatRupiah(shipping);
  if (totalEl) totalEl.textContent = formatRupiah(subtotal + shipping);
}

function clearCart() {
  state.cart = [];
  saveCart();
  closeModal();
  showToast('Keranjang telah dikosongkan');
}

function submitOrder(e) {
  e.preventDefault();
  if (!state.cart.length) return;

  const customerName = document.getElementById('orderName').value.trim();
  const phone = document.getElementById('orderPhone').value.trim();
  const delivery = document.getElementById('orderDelivery').value;
  const payment = document.getElementById('orderPayment').value;
  const address = document.getElementById('orderAddress').value.trim();

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = calcShipping(subtotal, delivery);
  const total = subtotal + shipping;

  const order = {
    id: 'MFM-' + Math.floor(100000 + Math.random() * 900000),
    createdAt: new Date().toLocaleString('id-ID'),
    customerName,
    phone,
    delivery,
    payment,
    address,
    items: [...state.cart],
    subtotal,
    shipping,
    total,
    status: 'Diproses'
  };

  state.orders.unshift(order);
  saveJSON(STORAGE_KEYS.ORDERS, state.orders);

  if (isGasEnvironment()) {
    google.script.run.createOrder(order);
  }

  state.cart = [];
  saveCart();

  const waLines = [
    `Halo MADURA FOOD MARKET, saya ingin konfirmasi pesanan *${order.id}*:`,
    ...order.items.map((i) => `- ${i.qty}x ${i.name} (${i.variant}) = ${formatRupiah(i.price * i.qty)}`),
    `Total: *${formatRupiah(order.total)}* (${order.payment})`,
    `Nama: ${order.customerName}`,
    `Alamat: ${order.address}`
  ].join('\n');
  const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(waLines)}`;

  openModal(`
    <div class="modal-header">
      <span class="eyebrow">PESANAN BERHASIL DIBUAT</span>
      <h3>Terima Kasih, ${esc(order.customerName)}!</h3>
      <p>Kode Pesanan: <b class="tabular">${esc(order.id)}</b> • ${esc(order.createdAt)}</p>
    </div>
    <div class="summary-box">
      ${order.items.map((i) => `
        <div class="summary-row">
          <span>${i.qty}x ${esc(i.name)} (${esc(i.variant)})</span>
          <b class="tabular">${formatRupiah(i.price * i.qty)}</b>
        </div>
      `).join('')}
      <div class="summary-row"><span>Pembayaran</span><b>${esc(order.payment)}</b></div>
      <div class="summary-row total"><span>Total Dibayar</span><span class="tabular">${formatRupiah(order.total)}</span></div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;">
      <button type="button" class="btn btn-light" onclick="openOrders()">Lihat Riwayat</button>
      <a class="btn btn-gold" href="${waUrl}" target="_blank" rel="noopener">Konfirmasi via WhatsApp →</a>
    </div>
  `);

  showToast(`Pesanan ${order.id} berhasil tercatat!`);
}

/* Order History Modal */
function openOrders() {
  if (!state.orders.length) {
    openModal(`
      <div class="modal-header">
        <span class="eyebrow">RIWAYAT PESANAN</span>
        <h3>Belum Ada Pesanan</h3>
        <p>Pesanan yang Anda buat akan tampil di sini.</p>
      </div>
      <button type="button" class="btn btn-gold" onclick="closeModal();scrollProducts()">Mulai Belanja</button>
    `);
    return;
  }

  openModal(`
    <div class="modal-header">
      <span class="eyebrow">RIWAYAT PESANAN</span>
      <h3>Daftar Pesanan Anda (${state.orders.length})</h3>
      <p>Pantau status pesanan terbaru Anda dari mitra UMKM Madura.</p>
    </div>
    <div class="cart-list">
      ${state.orders.map((o) => `
        <div class="cart-row" style="align-items:flex-start;flex-direction:column;">
          <div style="display:flex;justify-content:space-between;width:100%;align-items:center;gap:8px;">
            <strong class="tabular">${esc(o.id)}</strong>
            <span class="badge badge-open">${esc(o.status)}</span>
          </div>
          <small style="color:var(--ink-subtle);">${esc(o.createdAt)} • ${esc(o.payment)}</small>
          <div style="font-size:13px;color:var(--ink-muted);margin:4px 0;">
            ${o.items.map((i) => `${i.qty}x ${esc(i.name)}`).join(', ')}
          </div>
          <div style="font-weight:700;color:var(--walnut);" class="tabular">Total: ${formatRupiah(o.total)}</div>
        </div>
      `).join('')}
    </div>
  `);
}

/* Auth & UMKM Registration / Mini Dashboard */
function updateAuthButton() {
  const btn = document.getElementById('authBtn');
  if (!btn) return;
  if (state.user) {
    btn.textContent = state.user.role === 'umkm' ? `Toko: ${state.user.storeName}` : state.user.name.split(' ')[0];
  } else {
    btn.textContent = 'Masuk';
  }
}

function openLogin() {
  closeMobileMenu();
  if (state.user) {
    openAccountModal();
    return;
  }

  openModal(`
    <div class="modal-header">
      <span class="eyebrow">AKUN PENGGUNA & MITRA</span>
      <h3>Masuk ke Madura Food Market</h3>
      <p>Masuk sebagai pelanggan untuk checkout cepat, atau sebagai pelaku UMKM.</p>
    </div>
    <div class="tab-bar">
      <button type="button" class="tab-btn is-active" onclick="switchAuthTab(this, 'buyer')">Pelanggan</button>
      <button type="button" class="tab-btn" onclick="switchAuthTab(this, 'umkm')">Mitra UMKM</button>
    </div>
    <form class="form-grid" onsubmit="submitLogin(event)">
      <input type="hidden" id="loginRole" value="buyer">
      <div class="form-field">
        <label for="loginName">Nama Lengkap / Nama Toko</label>
        <input id="loginName" required placeholder="Masukkan nama Anda">
      </div>
      <div class="form-field">
        <label for="loginEmail">Email / No. WhatsApp</label>
        <input id="loginEmail" required placeholder="contoh@email.com atau 0812...">
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:6px;">
        <button type="button" class="btn btn-ghost" onclick="openRegister()">Belum terdaftar? Daftar UMKM</button>
        <button type="submit" class="btn btn-gold">Masuk Sekarang</button>
      </div>
    </form>
  `);
}

function switchAuthTab(btn, role) {
  btn.parentElement.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  const roleInput = document.getElementById('loginRole');
  if (roleInput) roleInput.value = role;
}

function submitLogin(e) {
  e.preventDefault();
  const role = document.getElementById('loginRole').value;
  const name = document.getElementById('loginName').value.trim();
  const contact = document.getElementById('loginEmail').value.trim();

  state.user = {
    role,
    name,
    storeName: role === 'umkm' ? name : '',
    contact
  };
  saveJSON(STORAGE_KEYS.USER, state.user);
  updateAuthButton();
  closeModal();
  showToast(`Selamat datang, ${name}!`);
}

function openAccountModal() {
  const isUmkm = state.user?.role === 'umkm';
  openModal(`
    <div class="modal-header">
      <span class="eyebrow">${isUmkm ? 'PANEL MITRA UMKM' : 'AKUN PELANGGAN'}</span>
      <h3>Halo, ${esc(state.user.name)}</h3>
      <p>${esc(state.user.contact)}</p>
    </div>
    ${isUmkm ? `
      <form class="form-grid" onsubmit="submitNewProduct(event)" style="margin-bottom:16px;">
        <strong style="font-family:var(--font-display);">Tambah Menu Baru ke Katalog</strong>
        <div class="form-row-2">
          <div class="form-field">
            <label for="newProdName">Nama Menu</label>
            <input id="newProdName" required placeholder="Misal: Kaldu Kokot Sumenep">
          </div>
          <div class="form-field">
            <label for="newProdCat">Kategori</label>
            <select id="newProdCat">
              ${CATEGORIES.map((c) => `<option>${esc(c.name)}</option>`).join('')}
              <option>Lainnya</option>
            </select>
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label for="newProdPrice">Harga (Rp)</label>
            <input id="newProdPrice" type="number" min="1000" required placeholder="25000">
          </div>
          <div class="form-field">
            <label for="newProdRegion">Wilayah Madura</label>
            <select id="newProdRegion">
              <option>Bangkalan</option>
              <option>Sampang</option>
              <option>Pamekasan</option>
              <option>Sumenep</option>
            </select>
          </div>
        </div>
        <div class="form-field">
          <label for="newProdDesc">Deskripsi Singkat</label>
          <textarea id="newProdDesc" rows="2" required placeholder="Jelaskan keunikan rasa dan porsi hidangan..."></textarea>
        </div>
        <button type="submit" class="btn btn-gold">+ Publikasikan Produk</button>
      </form>
    ` : ''}
    <div style="display:flex;justify-content:space-between;gap:10px;">
      <button type="button" class="btn btn-light" onclick="openOrders()">Riwayat Pesanan</button>
      <button type="button" class="btn btn-danger-soft" onclick="logoutUser()">Keluar Akun</button>
    </div>
  `);
}

function submitNewProduct(e) {
  e.preventDefault();
  const product = {
    id: 'cp-' + Date.now(),
    name: document.getElementById('newProdName').value.trim(),
    category: document.getElementById('newProdCat').value,
    store: state.user.storeName || state.user.name,
    region: document.getElementById('newProdRegion').value,
    price: Number(document.getElementById('newProdPrice').value),
    oldPrice: null,
    rating: 5.0,
    sold: 1,
    tag: 'Baru',
    promo: false,
    stock: 30,
    variants: ['Porsi Reguler', 'Porsi Spesial'],
    description: document.getElementById('newProdDesc').value.trim()
  };

  const customProducts = loadJSON(STORAGE_KEYS.CUSTOM_PRODUCTS, []);
  customProducts.unshift(product);
  saveJSON(STORAGE_KEYS.CUSTOM_PRODUCTS, customProducts);
  state.products.unshift(product);

  if (isGasEnvironment()) {
    google.script.run.addProduct(product);
  }

  renderCategories();
  renderProducts();
  closeModal();
  scrollProducts();
  showToast(`Menu "${product.name}" berhasil ditambahkan!`);
}

function logoutUser() {
  state.user = null;
  localStorage.removeItem(STORAGE_KEYS.USER);
  updateAuthButton();
  closeModal();
  showToast('Anda telah keluar dari akun');
}

function openRegister() {
  closeMobileMenu();
  openModal(`
    <div class="modal-header">
      <span class="eyebrow">KEMITRAAN UMKM MADURA</span>
      <h3>Daftarkan UMKM Kuliner Anda</h3>
      <p>Tampilkan sajian khas Anda dan jangkau lebih banyak pelanggan secara online.</p>
    </div>
    <form class="form-grid" onsubmit="submitRegisterStore(event)">
      <div class="form-row-2">
        <div class="form-field">
          <label for="regStoreName">Nama Usaha / Kedai</label>
          <input id="regStoreName" required placeholder="Contoh: Warung Kaldu Kokot Bu Sari">
        </div>
        <div class="form-field">
          <label for="regRegion">Kabupaten di Madura</label>
          <select id="regRegion">
            <option>Bangkalan</option>
            <option>Sampang</option>
            <option>Pamekasan</option>
            <option>Sumenep</option>
          </select>
        </div>
      </div>
      <div class="form-row-2">
        <div class="form-field">
          <label for="regSpecialty">Kategori Utama</label>
          <select id="regSpecialty">
            ${CATEGORIES.map((c) => `<option>${esc(c.name)}</option>`).join('')}
            <option>Lainnya</option>
          </select>
        </div>
        <div class="form-field">
          <label for="regWa">No. WhatsApp Usaha</label>
          <input id="regWa" type="tel" required placeholder="08xxxxxxxxxx">
        </div>
      </div>
      <div class="form-field">
        <label for="regDesc">Cerita Singkat & Menu Andalan</label>
        <textarea id="regDesc" rows="2" required placeholder="Ceritakan keunikan rasa dan jam buka toko Anda..."></textarea>
      </div>
      <button type="submit" class="btn btn-gold btn-lg">Daftarkan UMKM Sekarang →</button>
    </form>
  `);
}

function submitRegisterStore(e) {
  e.preventDefault();
  const store = {
    id: 'umkm-' + Date.now(),
    name: document.getElementById('regStoreName').value.trim(),
    region: document.getElementById('regRegion').value,
    specialty: document.getElementById('regSpecialty').value,
    rating: 5.0,
    orders: 0,
    openHours: '08:00 - 21:00',
    isOpen: true,
    whatsapp: document.getElementById('regWa').value.trim(),
    description: document.getElementById('regDesc').value.trim()
  };

  const customStores = loadJSON(STORAGE_KEYS.CUSTOM_STORES, []);
  customStores.unshift(store);
  saveJSON(STORAGE_KEYS.CUSTOM_STORES, customStores);
  state.stores.unshift(store);

  state.user = {
    role: 'umkm',
    name: store.name,
    storeName: store.name,
    contact: store.whatsapp
  };
  saveJSON(STORAGE_KEYS.USER, state.user);
  updateAuthButton();

  if (isGasEnvironment()) {
    google.script.run.registerStore(store);
  }

  renderStores();
  closeModal();
  showStores();
  showToast(`UMKM "${store.name}" berhasil terdaftar! Anda kini bisa menambah menu.`);
}

document.addEventListener('DOMContentLoaded', initApp);
