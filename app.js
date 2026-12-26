/* ==========================================================================
   Sri Ji Emporim — Interactive Catalog, Gallery & Contact Logic
   ========================================================================== */

const CATALOG_ITEMS = [
  {
    id: 'chand-pearl-pendant',
    name: 'Chand Pearl Pendant',
    category: 'Necklaces',
    price: 4850,
    tag: 'Signature',
    image: 'images/necklaces.jpg',
    note: 'Crescent filigree motif accented with natural freshwater pearl drops.',
    description:
      'A delicate gold-toned pendant inspired by crescent heritage arches, finished with hand-strung freshwater pearls for graceful movement.',
    specs: [
      'Finish: Matte 22k gold-tone plating over brass',
      'Accent: Natural freshwater seed pearls',
      'Chain length: 18 in adjustable',
      'Care: Store inside the included silk pouch',
    ],
  },
  {
    id: 'sculpted-jhumka-drops',
    name: 'Sculpted Jhumka Drops',
    category: 'Earrings',
    price: 3600,
    tag: 'Bestseller',
    image: 'images/earrings.jpg',
    note: 'Minimalist architectural bell drops ringed with tiny pearl beads.',
    description:
      'A modern reimagining of the classic Indian jhumka. Clean negative space keeps these drops remarkably light for effortless day-to-evening wear.',
    specs: [
      'Weight: Feather-light 11g per pair',
      'Closure: Secure push-back stud',
      'Accent: Hand-wired pearl border',
      'Occasion: Festive, cocktail & everyday elegance',
    ],
  },
  {
    id: 'hammered-kangan-stack',
    name: 'Hammered Kangan Stack',
    category: 'Bangles',
    price: 4200,
    tag: 'Small Batch',
    image: 'images/bangles.jpg',
    note: 'Set of five hand-textured bangles paired with a slender open cuff.',
    description:
      'Subtle hammer facets catch soft daylight from every angle. Designed to be worn as a full stack or styled individually alongside a watch.',
    specs: [
      'Includes: 5 bangles + 1 adjustable open cuff',
      'Texture: Hand-hammered satin luster',
      'Sizes: 2.4, 2.6, and 2.8 available in-store',
      'Packaging: Ivory linen keepsake box',
    ],
  },
  {
    id: 'carnelian-moonstone-rings',
    name: 'Solstice Gemstone Trio',
    category: 'Rings',
    price: 2950,
    tag: 'New Arrival',
    image: 'images/rings.jpg',
    note: 'Bezel-set terracotta carnelian and luminous moonstone stacking rings.',
    description:
      'Warm earthy carnelian meets cool iridescent moonstone in three slender handcrafted bands that stack harmoniously or shine solo.',
    specs: [
      'Stones: Natural carnelian & rainbow moonstone',
      'Setting: Smooth low-profile bezel',
      'Band: Gently textured comfort fit',
      'Sold as: Individual piece or curated trio',
    ],
  },
  {
    id: 'heritage-polki-choker',
    name: 'Heritage Polki Choker Set',
    category: 'Bridal',
    price: 18500,
    tag: 'Bridal Edit',
    image: 'images/bridal.jpg',
    note: 'Antique matte gold choker with uncut polki stones and matching drops.',
    description:
      'Crafted for modern brides seeking understated grandeur. Soft antique polish frames uncut polki-style stones bordered by luminous seed pearls.',
    specs: [
      'Includes: Statement choker & matching earrings',
      'Closure: Adjustable silk dori tie',
      'Finish: Heirloom matte antique gold tone',
      'Styling: Private bridal fitting available',
    ],
  },
  {
    id: 'botanical-hairpin-set',
    name: 'Botanical Hairpin & Brooch',
    category: 'Accessories',
    price: 2450,
    tag: 'Gift Ready',
    image: 'images/accessories.jpg',
    note: 'Floral pearl hairpin, sculptural gold brooch, and ivory silk pouch.',
    description:
      'Thoughtful finishing touches crafted to elevate silk drapes, low buns, and festive ensembles—presented with our signature keepsake pouch.',
    specs: [
      'Includes: Floral pin, brooch, pearl studs & pouch',
      'Pouch fabric: Raw ivory silk-blend drawstring',
      'Craft: Hand-twisted brass petals',
      'Ideal for: Bridesmaid gifts & festive hampers',
    ],
  },
];

const GALLERY_ITEMS = [
  {
    src: 'images/hero-jewelry.jpg',
    alt: 'Layered gold necklace, sculptural earrings, and pearl bracelet on travertine',
    caption: 'Signature Layered Collection',
    featured: true,
  },
  {
    src: 'images/boutique.jpg',
    alt: 'Sri Ji Emporim serene minimalist boutique interior',
    caption: 'Inside the Boutique',
  },
  {
    src: 'images/bridal.jpg',
    alt: 'Antique gold polki bridal choker and earrings on cream stone',
    caption: 'Modern Bridal Edit',
  },
  {
    src: 'images/earrings.jpg',
    alt: 'Minimalist gold jhumka drop earrings with pearl accents',
    caption: 'Sculpted Jhumkas',
  },
  {
    src: 'images/rings.jpg',
    alt: 'Handcrafted gold rings with carnelian and moonstone stones',
    caption: 'Earth & Moonstone Rings',
  },
];

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

// State
let activeCategory = 'All';
let searchQuery = '';
let sortMode = 'featured';
let currentLightboxIndex = 0;
let activeModalProduct = null;

// DOM References
const catalogGrid = document.getElementById('catalog-grid');
const filterTabs = document.querySelectorAll('.filter-tab');
const searchInput = document.getElementById('catalog-search');
const sortSelect = document.getElementById('catalog-sort');
const galleryGrid = document.getElementById('gallery-grid');

const productModal = document.getElementById('product-modal');
const productModalClose = document.getElementById('product-modal-close');
const modalInquireBtn = document.getElementById('modal-inquire-btn');

const lightboxModal = document.getElementById('lightbox-modal');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

/* ==========================================================================
   Catalog Rendering & Filtering
   ========================================================================== */
function getFilteredItems() {
  const query = searchQuery.trim().toLowerCase();

  let items = CATALOG_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.note.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (sortMode === 'price-asc') {
    items = [...items].sort((a, b) => a.price - b.price);
  } else if (sortMode === 'price-desc') {
    items = [...items].sort((a, b) => b.price - a.price);
  }

  return items;
}

function renderCatalog() {
  const items = getFilteredItems();

  if (!items.length) {
    catalogGrid.innerHTML = `
      <div class="empty-state">
        <p>No pieces matched your filter. Try clearing your search or selecting <strong>All</strong>.</p>
      </div>
    `;
    return;
  }

  catalogGrid.innerHTML = items
    .map(
      (item) => `
      <article class="product-card" data-id="${item.id}">
        <div class="product-media">
          <img src="${item.image}" alt="${item.name} — ${item.category} at Sri Ji Emporim" loading="lazy" />
          <span class="product-tag">${item.tag}</span>
        </div>
        <div class="product-body">
          <span class="product-category">${item.category}</span>
          <h3 class="product-name">${item.name}</h3>
          <p class="product-note">${item.note}</p>
          <div class="product-footer">
            <span class="product-price">${formatINR(item.price)}</span>
            <button
              type="button"
              class="product-view-btn"
              data-open-product="${item.id}"
            >
              View Details &rarr;
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  catalogGrid.querySelectorAll('[data-open-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-product');
      const product = CATALOG_ITEMS.find((p) => p.id === id);
      if (product) openProductModal(product);
    });
  });
}

function setCategory(category) {
  activeCategory = category;
  filterTabs.forEach((tab) => {
    const isActive = tab.getAttribute('data-category') === category;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
  renderCatalog();
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => setCategory(tab.getAttribute('data-category')));
});

document.querySelectorAll('[data-quick-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    setCategory(link.getAttribute('data-quick-filter'));
  });
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

sortSelect.addEventListener('change', (e) => {
  sortMode = e.target.value;
  renderCatalog();
});

/* ==========================================================================
   Product Quick View Modal
   ========================================================================== */
function openProductModal(product) {
  activeModalProduct = product;
  document.getElementById('modal-product-img').src = product.image;
  document.getElementById('modal-product-img').alt = product.name;
  document.getElementById('modal-product-category').textContent = product.category;
  document.getElementById('modal-product-title').textContent = product.name;
  document.getElementById('modal-product-price').textContent = formatINR(product.price);
  document.getElementById('modal-product-desc').textContent = product.description;

  const specsList = document.getElementById('modal-product-specs');
  specsList.innerHTML = product.specs.map((spec) => `<li>• ${spec}</li>`).join('');

  productModal.classList.add('open');
  productModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  productModal.classList.remove('open');
  productModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

productModalClose.addEventListener('click', closeProductModal);
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) closeProductModal();
});

modalInquireBtn.addEventListener('click', () => {
  if (!activeModalProduct) return;
  const topicSelect = document.getElementById('contact-topic');
  const messageBox = document.getElementById('contact-message');
  topicSelect.value = 'Product Availability';
  messageBox.value = `Hello Sri Ji Emporim, I would love to inquire about the "${activeModalProduct.name}" (${formatINR(activeModalProduct.price)}). Is it currently available in-store?`;
  closeProductModal();
  document.getElementById('visit').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.getElementById('contact-name').focus(), 450);
});

/* ==========================================================================
   Gallery & Lightbox
   ========================================================================== */
function renderGallery() {
  galleryGrid.innerHTML = GALLERY_ITEMS.map(
    (item, idx) => `
      <button
        type="button"
        class="gallery-item ${item.featured ? 'featured' : ''}"
        data-gallery-index="${idx}"
        aria-label="Open gallery image: ${item.caption}"
      >
        <img src="${item.src}" alt="${item.alt}" loading="lazy" />
        <div class="gallery-overlay">
          <span>${item.caption}</span>
        </div>
      </button>
    `
  ).join('');

  galleryGrid.querySelectorAll('[data-gallery-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentLightboxIndex = Number(btn.getAttribute('data-gallery-index'));
      updateLightbox();
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
}

function updateLightbox() {
  const item = GALLERY_ITEMS[currentLightboxIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxCaption.textContent = item.caption;
}

function closeLightbox() {
  lightboxModal.classList.remove('open');
  lightboxModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) closeLightbox();
});
lightboxPrev.addEventListener('click', () => {
  currentLightboxIndex = (currentLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightbox();
});
lightboxNext.addEventListener('click', () => {
  currentLightboxIndex = (currentLightboxIndex + 1) % GALLERY_ITEMS.length;
  updateLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (productModal.classList.contains('open')) closeProductModal();
    if (lightboxModal.classList.contains('open')) closeLightbox();
  }
  if (lightboxModal.classList.contains('open')) {
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  }
});

/* ==========================================================================
   Mobile Navigation
   ========================================================================== */
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ==========================================================================
   Contact Form Validation & Feedback
   ========================================================================== */
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const topic = document.getElementById('contact-topic').value;
  const message = document.getElementById('contact-message').value.trim();

  formFeedback.className = 'form-feedback';

  if (!name || !email || !message) {
    formFeedback.textContent = 'Please complete your name, email address, and message.';
    formFeedback.classList.add('error');
    return;
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValid) {
    formFeedback.textContent = 'Please enter a valid email address so we can reply.';
    formFeedback.classList.add('error');
    return;
  }

  formFeedback.textContent = `Thank you, ${name}. Your "${topic}" inquiry has been noted — our boutique team will reach out to ${email} shortly.`;
  formFeedback.classList.add('success');
  contactForm.reset();
});

/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Initialize
renderCatalog();
renderGallery();
