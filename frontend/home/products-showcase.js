/**
 * Zazzle Salon — Category-Based Product Showcase Module
 * Interactive Category Navigation, Editorial Text Crossfade, Carousel Pagination & Empty States
 */

(function () {
  'use strict';

  // Structured Product & Category Data Model
  const SHOWCASE_DATA = {
    'hair-care': {
      eyebrow: 'HAIR CARE',
      titleHtml: 'THE<br>FOUNDATION<br>OF <em>BEAUTIFUL</em><br>HAIR.',
      desc: 'From cleansers to conditioners, our hair care essentials are formulated to nourish, protect and enhance every strand.',
      ctaText: 'VIEW ALL HAIR CARE',
      ctaHref: '../appointment/appointment.html',
      products: [
        { id: 'hc-01', name: 'Z BIOTIN SHAMPOO 300ML', price: '₹ 1,800', image: '../assets/Product/BIOTIN_SHAMPOO_PROD.png' },
        { id: 'hc-02', name: 'Z VEGAN BOTOX SHAMPOO 300ML', price: '₹ 2,000', image: '../assets/Product/Z VEGAN BOTOX SHAMPOO.png' },
        { id: 'hc-03', name: 'Z KERA COLLAGEN SHAMPOO 300ML', price: '₹ 1,800', image: '../assets/Product/Z KERA COLLAGEN SHAMPOO.png' },
        { id: 'hc-04', name: 'Z INTENSE REPAIR SHAMPOO 300ML', price: '₹ 1,800', image: '../assets/Product/Z INTENSE REPAIR SHAMPOO 300ML.png' },
        { id: 'hc-05', name: 'Z HYDRA ACTIVE SHAMPOO 300ML', price: '₹ 1,600', image: '../assets/Product/Z HYDRA ACTIVE SHAMPOO 300ML.png' },
        { id: 'hc-06', name: 'Z VEGAN KERATIN SHAMPOO 300ML', price: '₹ 2,000', image: '../assets/Product/Z VEGAN BOTOX SHAMPOO.png' }
      ]
    },
    'scalp-care': {
      eyebrow: 'SCALP CARE',
      titleHtml: 'THE<br>FOUNDATION<br>OF A <em>HEALTHY</em><br>SCALP.',
      desc: 'Targeted formulas designed to support a balanced scalp and create the ideal foundation for healthier-looking hair.',
      ctaText: 'VIEW ALL SCALP CARE',
      ctaHref: '../appointment/appointment.html',
      products: [
        { id: 'sc-01', name: 'Z BIOTIN SERUM 50ML', price: '₹ 1,600', image: '../assets/Product/Z_BIOTIN_SERUM_50ML.png' }
      ]
    },
    'styling': {
      eyebrow: 'STYLING',
      titleHtml: 'FINISH<br>WITH <em>INTENTION.</em>',
      desc: 'Refined styling essentials designed to smooth, define and enhance your hair without compromising its natural movement.',
      ctaText: 'VIEW ALL STYLING',
      ctaHref: '../appointment/appointment.html',
      products: [
        { id: 'st-01', name: 'Z LIQUID GOLD ARGAN OIL 50ML', price: '₹ 1,600', image: '../assets/Product/Z LIQUID GOLD ARGAN OIL 50ML.png' }
      ]
    },
    'treatments': {
      eyebrow: 'TREATMENTS',
      titleHtml: 'CARE<br>THAT GOES <em>DEEPER.</em>',
      desc: 'Targeted treatments created to restore softness, strength and shine where your hair needs it most.',
      ctaText: 'VIEW ALL TREATMENTS',
      ctaHref: '../appointment/appointment.html',
      products: [
        { id: 'tr-01', name: 'Z BIOTIN MASK 250GMS', price: '₹ 1,800', image: '../assets/Product/BIOTIN_MASK_PROD.png' },
        { id: 'tr-02', name: 'Z TRU TANGLE MASK 250GMS', price: '₹ 1,800', image: '../assets/Product/Z TRU TANGLE MASK 250GMS.png' },
        { id: 'tr-03', name: 'Z VEGAN BOTOX MASK 250GMS', price: '₹ 1,800', image: '../assets/Product/Z VEGAN BOTOX MASK.png' },
        { id: 'tr-04', name: 'Z KERA COLLAGEN MASK 250GMS', price: '₹ 1,800', image: '../assets/Product/Z KERA COLLAGEN MASK 250ML.png' },
        { id: 'tr-05', name: 'Z INTENSE REPAIR MASK 250GMS', price: '₹ 1,800', image: '../assets/Product/Z INTENSE REPAIR MASK 250GMS.png' },
        { id: 'tr-06', name: 'Z HYDRA ACTIVE MASK 250GMS', price: '₹ 1,600', image: '../assets/Product/Z HYDRA ACTIVE MASK 250GMS.png' },
        { id: 'tr-07', name: 'Z VEGAN KERATIN MASK 250GMS', price: '₹ 1,800', image: '../assets/Product/Z VEGAN BOTOX MASK.png' }
      ]
    },
    'tools': {
      eyebrow: 'TOOLS & ACCESSORIES',
      titleHtml: 'THE<br>DETAILS <em>MATTER.</em>',
      desc: 'Thoughtful tools and accessories designed to complete your hair care ritual.',
      ctaText: 'EXPLORE TOOLS',
      ctaHref: '../appointment/appointment.html',
      emptyLabel: 'Coming soon.',
      products: []
    },
    'skin-care': {
      eyebrow: 'SKIN CARE',
      titleHtml: 'CARE<br>BEYOND <em>THE HAIR.</em>',
      desc: 'A future collection of considered essentials designed to complement your everyday beauty ritual.',
      ctaText: 'EXPLORE SKIN CARE',
      ctaHref: '../appointment/appointment.html',
      emptyLabel: 'Coming soon.',
      products: []
    }
  };

  // State
  let currentCategoryKey = 'hair-care';
  let currentPageIndex = 0;
  const ITEMS_PER_PAGE = 4;

  // DOM Handles
  let catTabs = [];
  let leftBlockEl = null;
  let eyebrowEl = null;
  let titleEl = null;
  let descEl = null;
  let ctaLinkEl = null;
  let ctaTextEl = null;
  let trackEl = null;
  let prevBtnEl = null;
  let nextBtnEl = null;

  function init() {
    catTabs = document.querySelectorAll('.cat-tab-item');
    leftBlockEl = document.querySelector('.products-left-block');
    eyebrowEl = document.getElementById('products-left-eyebrow');
    titleEl = document.getElementById('products-main-title');
    descEl = document.getElementById('products-main-desc');
    ctaLinkEl = document.getElementById('products-view-all-link');
    ctaTextEl = ctaLinkEl ? ctaLinkEl.querySelector('.link-text') : null;
    trackEl = document.getElementById('products-cards-track');
    prevBtnEl = document.getElementById('prod-track-prev-btn');
    nextBtnEl = document.getElementById('prod-track-next-btn');

    if (!catTabs.length || !trackEl) return;

    // Attach Tab Click Listeners
    catTabs.forEach(tab => {
      tab.addEventListener('click', function () {
        const catKey = this.getAttribute('data-category');
        if (catKey && catKey !== currentCategoryKey) {
          switchCategory(catKey);
        }
      });
    });

    // Attach Carousel Prev Arrow Click Listener
    if (prevBtnEl) {
      prevBtnEl.addEventListener('click', function () {
        const catData = SHOWCASE_DATA[currentCategoryKey];
        if (!catData || !catData.products || catData.products.length <= ITEMS_PER_PAGE) return;

        if (currentPageIndex > 0) {
          currentPageIndex--;
          renderProducts(catData.products, true, catData.emptyLabel, catData.eyebrow);
        }
      });
    }

    // Attach Carousel Next Arrow Click Listener
    if (nextBtnEl) {
      nextBtnEl.addEventListener('click', function () {
        const catData = SHOWCASE_DATA[currentCategoryKey];
        if (!catData || !catData.products || catData.products.length <= ITEMS_PER_PAGE) return;

        const maxPage = Math.ceil(catData.products.length / ITEMS_PER_PAGE) - 1;
        if (currentPageIndex < maxPage) {
          currentPageIndex++;
          renderProducts(catData.products, true, catData.emptyLabel, catData.eyebrow);
        }
      });
    }

    // Initial Render
    renderCategory(currentCategoryKey, false);
  }

  function switchCategory(catKey) {
    currentCategoryKey = catKey;
    currentPageIndex = 0;

    // Update active tab UI
    catTabs.forEach(tab => {
      if (tab.getAttribute('data-category') === catKey) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    // Fade out elements
    if (leftBlockEl) leftBlockEl.classList.add('switching');
    if (trackEl) trackEl.classList.add('switching');

    setTimeout(() => {
      renderCategory(catKey, true);
      if (leftBlockEl) leftBlockEl.classList.remove('switching');
      if (trackEl) trackEl.classList.remove('switching');
    }, 200);
  }

  function renderCategory(catKey, isTransition) {
    const data = SHOWCASE_DATA[catKey];
    if (!data) return;

    // Render Left Editorial Content
    if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
    if (titleEl) titleEl.innerHTML = data.titleHtml;
    if (descEl) descEl.textContent = data.desc;
    if (ctaTextEl) ctaTextEl.textContent = data.ctaText;
    if (ctaLinkEl) ctaLinkEl.setAttribute('href', data.ctaHref);

    // Render Right Products Track
    renderProducts(data.products, isTransition, data.emptyLabel, data.eyebrow);
  }

  function renderProducts(productsList, isTransition, emptyLabel, categoryName) {
    if (!trackEl) return;
    trackEl.innerHTML = '';

    // Handle Empty State
    if (!productsList || productsList.length === 0) {
      const emptyCard = document.createElement('div');
      emptyCard.className = 'products-empty-card';
      emptyCard.innerHTML = `
        <div class="empty-card-inner">
          <span class="empty-tag">${categoryName || ''}</span>
          <h4 class="empty-title">${emptyLabel || 'Coming soon.'}</h4>
          <span class="empty-dash"></span>
        </div>
      `;
      trackEl.appendChild(emptyCard);

      if (prevBtnEl) prevBtnEl.style.display = 'none';
      if (nextBtnEl) nextBtnEl.style.display = 'none';
      return;
    }

    // Paginate Products
    const startIndex = currentPageIndex * ITEMS_PER_PAGE;
    const visibleProducts = productsList.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    visibleProducts.forEach(prod => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.id = `product-card-${prod.id}`;
      card.innerHTML = `
        <div class="product-card-media">
          <img src="${prod.image}" alt="${prod.name}" class="product-card-img" loading="lazy">
          <button class="product-quick-btn" aria-label="Quick Add ${prod.name}" type="button" data-id="${prod.id}">
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8">
              <line x1="6" y1="1" x2="6" y2="11"></line>
              <line x1="1" y1="6" x2="11" y2="6"></line>
            </svg>
          </button>
        </div>
        <div class="product-card-info">
          <h4 class="product-card-title">${prod.name}</h4>
          <div class="product-card-price">${prod.price}</div>
        </div>
      `;

      // Card click event -> appointment booking
      card.addEventListener('click', function (e) {
        if (e.target.closest('.product-quick-btn')) return;
        window.location.href = '../appointment/appointment.html';
      });

      // Quick add button event
      const quickBtn = card.querySelector('.product-quick-btn');
      if (quickBtn) {
        quickBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          window.location.href = '../appointment/appointment.html';
        });
      }

      trackEl.appendChild(card);
    });

    // Handle Prev / Next Buttons Display & Disabled State
    if (productsList.length > ITEMS_PER_PAGE) {
      const totalPages = Math.ceil(productsList.length / ITEMS_PER_PAGE);

      if (prevBtnEl) {
        prevBtnEl.style.display = 'flex';
        if (currentPageIndex === 0) {
          prevBtnEl.classList.add('disabled');
        } else {
          prevBtnEl.classList.remove('disabled');
        }
      }

      if (nextBtnEl) {
        nextBtnEl.style.display = 'flex';
        if (currentPageIndex >= totalPages - 1) {
          nextBtnEl.classList.add('disabled');
        } else {
          nextBtnEl.classList.remove('disabled');
        }
      }
    } else {
      if (prevBtnEl) prevBtnEl.style.display = 'none';
      if (nextBtnEl) nextBtnEl.style.display = 'none';
    }
  }

  // Initialize DOM on ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
