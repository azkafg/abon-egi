// ========== AOS ==========
AOS.init({
  once: true,
  duration: 600,
  easing: 'ease-out'
});

// ========== Mobile Navigation ==========
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isShown = navLinks.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', isShown ? 'true' : 'false');
  });

  // Tutup menu ketika link diklik (UX lebih enak di mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ========== Swiper Testimoni ==========
new Swiper('.t-slider', {
  loop: true,
  autoHeight: true,
  autoplay: {
    delay: 4500,
    disableOnInteraction: false
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  }
});

// ========== Product Modal ==========
// ========== Product Modal ==========
const modal = document.getElementById('productModal');
const backdrop = document.getElementById('modalBackdrop');
const mImg = document.getElementById('mImg');
const mTitle = document.getElementById('mTitle');
const mDesc = document.getElementById('mDesc');
const mWA = document.getElementById('mWA');
const closeBtn = document.getElementById('modalClose');

// Detail produk sesuai gambar pricelist
const productDetails = {
  bawang: {
    bullets: [
      'Menggunakan 100% bawang goreng asli kualitas terbaik',
      'Bawang goreng dengan resep dan proses masih tradisional',
      'Tekstur potongan bawang lebih besar & renyah',
      'Tanpa menggunakan MSG & pengawet'
    ],
    rbp: '32.000',
    cbp: '35.000'
  },
  sapi: {
    bullets: [
      'Menggunakan 100% bawang goreng asli kualitas terbaik',
      'Diolah dengan menggunakan daging sapi berkualitas serta menggunakan bahan alami',
      'Bawang goreng dengan resep dan proses masih tradisional',
      'Tanpa menggunakan MSG & pengawet'
    ],
    rbp: '29.000',
    cbp: '32.000'
  },
  ayam: {
    bullets: [
      'Menggunakan 100% bawang goreng asli kualitas terbaik',
      'Diolah dengan menggunakan daging ayam berkualitas serta menggunakan bahan alami',
      'Bawang goreng dengan resep dan proses masih tradisional',
      'Tanpa menggunakan MSG & pengawet'
    ],
    rbp: '27.000',
    cbp: '30.000'
  }
};

function lockBodyScroll() {
  const scrollBarW = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = 'hidden';
  document.body.style.paddingRight = scrollBarW ? `${scrollBarW}px` : '';
}

function unlockBodyScroll() {
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
}

// Buka modal
function openModal(card) {
  const key = card.dataset.product;
  const title = card.dataset.title;
  const img = card.dataset.img;

  mTitle.textContent = title;
  mImg.src = img;
  mImg.alt = title;

  const details = productDetails[key];

  if (details) {
    const listHtml = details.bullets
      .map(item => `<li>${item}</li>`)
      .join('');

    mDesc.innerHTML = `
      <ul class="m-list">
        ${listHtml}
      </ul>
      <div class="m-price">
        <div><strong>RBP:</strong> Rp ${details.rbp}</div>
        <div><strong>CBP:</strong> Rp ${details.cbp}</div>
      </div>
    `;
  } else {
    // fallback kalau tidak ada di object
    mDesc.textContent = '';
  }

  const msg = encodeURIComponent(`Halo Bona Family, saya ingin pesan ${title}.`);
  mWA.href = `https://wa.me/6281234567890?text=${msg}`;

  lockBodyScroll();
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}

// Tutup modal
function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  unlockBodyScroll();
}

// Event Listener untuk klik detail produk
document
  .querySelectorAll('.product-card .view-detail, .product-card .p-media')
  .forEach(node => {
    node.addEventListener('click', e => {
      const card = e.currentTarget.closest('.product-card');
      if (!card) return;
      openModal(card);
    });
  });

// Klik backdrop atau tombol close untuk menutup modal
backdrop.addEventListener('click', closeModal);
closeBtn.addEventListener('click', closeModal);

// Tutup modal saat tekan ESC
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('show')) {
    closeModal();
  }
});
