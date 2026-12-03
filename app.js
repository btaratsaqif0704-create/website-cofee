/* ==========================================================================
   OMBRÉ — Interactive Storefront, Slow Bar Explorer & Reservation Logic
   ========================================================================== */

const MENU_ITEMS = [
  {
    id: 'esp-obsidian-cortado',
    category: 'espresso',
    categoryLabel: 'Espresso Bar',
    name: 'Obsidian Cortado',
    notes: 'Ristretto ganda dark cacao blend berpadu susu oat kukus bertekstur sutra.',
    spec: '36g / 120ml · 93°C',
    price: 58000,
  },
  {
    id: 'esp-single-ristretto',
    category: 'espresso',
    categoryLabel: 'Espresso Bar',
    name: 'Noir Ristretto Flight',
    notes: 'Dua sajian kontras: satu espresso murni & satu piccolo untuk membandingkan terroir.',
    spec: '18.5g · 9 Bar Modbar',
    price: 72000,
  },
  {
    id: 'esp-velvet-flatwhite',
    category: 'espresso',
    categoryLabel: 'Espresso Bar',
    name: 'Velvet Flat White',
    notes: 'Aroma hazelnut panggang dan karamel gelap dengan mikrofoam presisi.',
    spec: 'Double Shot · 150ml',
    price: 62000,
  },
  {
    id: 'manual-panama-geisha',
    category: 'manual',
    categoryLabel: 'Manual Brew',
    name: 'Panama Esmeralda Geisha',
    notes: 'Melati putih, persik matang, bergamot cerah, dengan akhir rasa madu panjang.',
    spec: 'V60 Keramik · 15g : 240ml',
    price: 115000,
  },
  {
    id: 'manual-ethiopia-guji',
    category: 'manual',
    categoryLabel: 'Manual Brew',
    name: 'Ethiopia Guji Hambela',
    notes: 'Fermentasi anaerobik menghasilkan rasa beri hitam, hibiscus, dan kakao murni.',
    spec: 'Origami Dripper · 91°C',
    price: 85000,
  },
  {
    id: 'manual-gayo-musara',
    category: 'manual',
    categoryLabel: 'Manual Brew',
    name: 'Aceh Pantan Musara',
    notes: 'Proses washed dataran tinggi Gayo dengan karakter rempah manis, jeruk limau, dan teh hitam.',
    spec: 'Kalita Wave · 16g : 250ml',
    price: 68000,
  },
  {
    id: 'elixir-noir-yuzu',
    category: 'elixir',
    categoryLabel: 'Signature Elixir',
    name: 'Noir Smoke & Yuzu Tonic',
    notes: 'Ristretto Ethiopia dingin, ekstrak yuzu Jepang, quinine botani, dan asap rosemary.',
    spec: 'Over Hand-Carved Ice',
    price: 78000,
  },
  {
    id: 'elixir-black-sesame',
    category: 'elixir',
    categoryLabel: 'Signature Elixir',
    name: 'Kurogoma Charcoal Latte',
    notes: 'Pasta wijen hitam panggang batu, arang bambu aktif, dan single origin espresso.',
    spec: 'Iced / Warm · 210ml',
    price: 75000,
  },
  {
    id: 'pastry-truffle-cannele',
    category: 'pastry',
    categoryLabel: 'Artisan Pastry',
    name: 'Dark Cacao & Espresso Canelé',
    notes: 'Kulit karamel renyah beraroma vanila Madagaskar dan sentuhan dark chocolate Valrhona.',
    spec: 'Baked Hourly · 2 Pcs',
    price: 54000,
  },
  {
    id: 'pastry-charcoal-croissant',
    category: 'pastry',
    categoryLabel: 'Artisan Pastry',
    name: 'Smoked Butter Pain Suisse',
    notes: 'Lapisan pastri mentega Prancis fermentasi dengan isian praline hazelnut panggang.',
    spec: 'Isigny Butter · Warm',
    price: 62000,
  },
];

const ORIGINS = {
  panama: {
    lot: 'LOT 04 · BOQUETE, PANAMA',
    title: 'Hacienda Esmeralda Geisha',
    menuId: 'manual-panama-geisha',
    altitude: '1.750 – 1.900 mdpl',
    process: 'Washed Sun-Dried',
    roast: 'Light Nordic (Agtron 72)',
    recipe: '15g · 240ml · 92°C · 2m 45s',
    description:
      'Ditanam di lereng gunung berapi Barú yang berkabut. Menghasilkan cangkir yang sangat jernih menyerupai teh bunga putih dengan kemanisan buah batu yang elegan.',
    sensory: [
      { label: 'Keasaman', score: 92 },
      { label: 'Aroma Floral', score: 96 },
      { label: 'Kemanisan', score: 88 },
      { label: 'Tekstur / Body', score: 74 },
    ],
  },
  ethiopia: {
    lot: 'LOT 09 · GUJI ZONE, ETHIOPIA',
    title: 'Guji Hambela Anaerobic',
    menuId: 'manual-ethiopia-guji',
    altitude: '2.100 mdpl',
    process: '72-Hour Anaerobic Natural',
    roast: 'Light-Medium (Agtron 66)',
    recipe: '15g · 235ml · 91°C · 2m 35s',
    description:
      'Fermentasi tertutup selama 72 jam dalam tangki suhu terkontrol memperkaya kompleksitas buah beri gelap, mawar kering, dan cokelat hitam 70%.',
    sensory: [
      { label: 'Keasaman', score: 86 },
      { label: 'Aroma Floral', score: 84 },
      { label: 'Kemanisan', score: 94 },
      { label: 'Tekstur / Body', score: 85 },
    ],
  },
  gayo: {
    lot: 'LOT 12 · ACEH TENGAH, INDONESIA',
    title: 'Pantan Musara Washed',
    menuId: 'manual-gayo-musara',
    altitude: '1.650 mdpl',
    process: 'Full Washed Mountain',
    roast: 'Medium-Light (Agtron 62)',
    recipe: '16g · 250ml · 93°C · 2m 50s',
    description:
      'Representasi terbaik kopi Nusantara dalam balutan sangrai modern. Memberikan keseimbangan struktur body yang halus, gula aren bersih, dan kesegaran jeruk purut.',
    sensory: [
      { label: 'Keasaman', score: 78 },
      { label: 'Aroma Floral', score: 76 },
      { label: 'Kemanisan', score: 90 },
      { label: 'Tekstur / Body', score: 92 },
    ],
  },
};

// State
const state = {
  activeCategory: 'all',
  activeOrigin: 'panama',
  pickupMode: 'Nikmati di Atelier',
  bag: [],
};

const formatIDR = (num) =>
  'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// DOM Elements
const siteHeader = document.getElementById('siteHeader');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const menuGrid = document.getElementById('menuGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const originTabs = document.querySelectorAll('.origin-tab');
const originDetail = document.getElementById('originDetail');

const bagTrigger = document.getElementById('bagTrigger');
const bagCount = document.getElementById('bagCount');
const bagDrawer = document.getElementById('bagDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const drawerClose = document.getElementById('drawerClose');
const bagItemsContainer = document.getElementById('bagItems');
const bagTotal = document.getElementById('bagTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const pickupModes = document.getElementById('pickupModes');
const toast = document.getElementById('toast');

const reservationForm = document.getElementById('reservationForm');
const resDate = document.getElementById('resDate');
const resFeedback = document.getElementById('resFeedback');

// ==========================================================================
// Toast Helper
// ==========================================================================
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// ==========================================================================
// Header Scroll & Mobile Menu
// ==========================================================================
window.addEventListener('scroll', () => {
  if (window.scrollY > 36) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }
});

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileNav.setAttribute('aria-hidden', String(!isOpen));
});

document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
  });
});

// ==========================================================================
// Render Curated Menu
// ==========================================================================
function renderMenu() {
  const filtered =
    state.activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === state.activeCategory);

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card">
        <div>
          <div class="menu-card-head">
            <span class="menu-cat-tag">${item.categoryLabel}</span>
            <span class="price-tag">${formatIDR(item.price)}</span>
          </div>
          <h3 class="menu-card-title">${item.name}</h3>
          <p class="menu-card-notes">${item.notes}</p>
        </div>
        <div class="menu-card-footer">
          <span class="menu-spec">${item.spec}</span>
          <button type="button" class="btn-add-card" data-id="${item.id}">+ Tambah</button>
        </div>
      </article>
    `
    )
    .join('');
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    state.activeCategory = tab.dataset.category;
    renderMenu();
  });
});

// ==========================================================================
// Render Slow Bar Origin Explorer
// ==========================================================================
function renderOrigin() {
  const data = ORIGINS[state.activeOrigin];
  if (!data) return;

  originDetail.innerHTML = `
    <div>
      <div class="origin-header">
        <div>
          <span class="mono-label accent-text">${data.lot}</span>
          <h3>${data.title}</h3>
        </div>
        <button type="button" class="btn-outline-sm" data-id="${data.menuId}">Pesan Seduhan</button>
      </div>

      <p class="body-paragraph" style="margin-bottom: 24px;">${data.description}</p>

      <div class="origin-meta-grid">
        <div class="meta-cell">
          <span class="mono-label muted">KETINGGIAN</span>
          <span class="meta-val">${data.altitude}</span>
        </div>
        <div class="meta-cell">
          <span class="mono-label muted">PROSES PASCA PANEN</span>
          <span class="meta-val">${data.process}</span>
        </div>
        <div class="meta-cell">
          <span class="mono-label muted">PROFIL SANGRAI</span>
          <span class="meta-val">${data.roast}</span>
        </div>
        <div class="meta-cell">
          <span class="mono-label muted">RESEP SLOW BAR</span>
          <span class="meta-val">${data.recipe}</span>
        </div>
      </div>
    </div>

    <div class="sensory-bars">
      ${data.sensory
        .map(
          (s) => `
        <div class="sensory-row">
          <span class="mono-label muted">${s.label}</span>
          <div class="sensory-bar-track">
            <div class="sensory-bar-fill" style="width: ${s.score}%"></div>
          </div>
          <span class="mono-label" style="text-align:right">${s.score}</span>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

originTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    originTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    state.activeOrigin = tab.dataset.origin;
    renderOrigin();
  });
});

// ==========================================================================
// Order Bag Management
// ==========================================================================
function openBag() {
  bagDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
  bagDrawer.setAttribute('aria-hidden', 'false');
  drawerBackdrop.setAttribute('aria-hidden', 'false');
}

function closeBag() {
  bagDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
  bagDrawer.setAttribute('aria-hidden', 'true');
  drawerBackdrop.setAttribute('aria-hidden', 'true');
}

function addToBag(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;

  const existing = state.bag.find((b) => b.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ ...item, qty: 1 });
  }
  renderBag();
  showToast(`${item.name} ditambahkan ke pesanan.`);
}

function updateQty(itemId, delta) {
  const idx = state.bag.findIndex((b) => b.id === itemId);
  if (idx === -1) return;
  state.bag[idx].qty += delta;
  if (state.bag[idx].qty <= 0) {
    state.bag.splice(idx, 1);
  }
  renderBag();
}

function renderBag() {
  const totalCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  bagCount.textContent = totalCount;
  bagTotal.textContent = formatIDR(totalPrice);
  checkoutBtn.disabled = totalCount === 0;

  if (state.bag.length === 0) {
    bagItemsContainer.innerHTML = `
      <div class="bag-empty">
        <p>Belum ada sajian yang dipilih.<br />Jelajahi kurasi espresso atau slow bar kami.</p>
      </div>
    `;
    return;
  }

  bagItemsContainer.innerHTML = state.bag
    .map(
      (item) => `
      <div class="bag-item">
        <div class="bag-item-info">
          <h4>${item.name}</h4>
          <span>${formatIDR(item.price)} &times; ${item.qty}</span>
        </div>
        <div class="qty-controls">
          <button type="button" data-action="dec" data-id="${item.id}" aria-label="Kurangi jumlah">&minus;</button>
          <span>${item.qty}</span>
          <button type="button" data-action="inc" data-id="${item.id}" aria-label="Tambah jumlah">&plus;</button>
        </div>
      </div>
    `
    )
    .join('');
}

// Event delegation for all Add buttons across spotlights, menu grid, and origin detail
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-id]:not([data-action])');
  if (addBtn) {
    addToBag(addBtn.dataset.id);
  }
});

bagItemsContainer.addEventListener('click', (e) => {
  const actionBtn = e.target.closest('[data-action]');
  if (!actionBtn) return;
  const delta = actionBtn.dataset.action === 'inc' ? 1 : -1;
  updateQty(actionBtn.dataset.id, delta);
});

bagTrigger.addEventListener('click', openBag);
drawerClose.addEventListener('click', closeBag);
drawerBackdrop.addEventListener('click', closeBag);

pickupModes.addEventListener('click', (e) => {
  const pill = e.target.closest('.mode-pill');
  if (!pill) return;
  pickupModes.querySelectorAll('.mode-pill').forEach((p) => p.classList.remove('active'));
  pill.classList.add('active');
  state.pickupMode = pill.dataset.mode;
});

checkoutBtn.addEventListener('click', () => {
  if (state.bag.length === 0) return;
  const orderCode = 'OMB-' + Math.floor(1000 + Math.random() * 9000);
  state.bag = [];
  renderBag();
  closeBag();
  showToast(`Pesanan ${orderCode} (${state.pickupMode}) diteruskan ke Barista.`);
});

// ==========================================================================
// Reservation Form
// ==========================================================================
if (resDate) {
  const today = new Date();
  const isoDate = today.toISOString().split('T')[0];
  resDate.min = isoDate;
  resDate.value = isoDate;
}

reservationForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('resName').value.trim();
  const phone = document.getElementById('resPhone').value.trim();
  const date = resDate.value;
  const time = document.getElementById('resTime').value;
  const guests = document.getElementById('resGuests').value;
  const experience = document.getElementById('resExperience').value;

  if (!name || !phone || !date) {
    resFeedback.textContent = 'Mohon lengkapi nama, nomor WhatsApp, dan tanggal kunjungan.';
    return;
  }

  const bookingCode = 'RSV-' + Math.floor(10000 + Math.random() * 90000);
  resFeedback.textContent = `Terkonfirmasi (${bookingCode}): ${name}, ${guests} pada ${date} pukul ${time} WIB — ${experience}.`;
  showToast(`Reservasi ${bookingCode} berhasil dicatat.`);
  reservationForm.reset();
  resDate.value = new Date().toISOString().split('T')[0];
});

// ==========================================================================
// Scroll Reveal Observer & Keyboard Close
// ==========================================================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.04, rootMargin: '0px 0px -20px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => {
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.95) {
    el.classList.add('visible');
  } else {
    revealObserver.observe(el);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBag();
    mobileNav.classList.remove('open');
  }
});

// Initial Render
renderMenu();
renderOrigin();
renderBag();
