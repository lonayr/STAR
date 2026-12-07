/**
 * Iraq Telescope — Store Page Controller (store.html)
 * Renders products from storage as 3D flip cards with click & keyboard rotation.
 */

(function () {
  const APP = window.IQSTAR_APP;
  let currentLang = APP.getLang();
  let selectedCategory = 'ALL';
  let currentModalSummary = '';

  const els = {
    filters: document.getElementById('store-filters'),
    grid: document.getElementById('store-grid'),
    langToggle: document.getElementById('lang-toggle'),
    modal: document.getElementById('order-modal'),
    modalSummary: document.getElementById('modal-summary'),
    modalClose: document.getElementById('modal-close-btn'),
    modalCopy: document.getElementById('modal-copy-btn')
  };

  function getPriceForLang(product) {
    if (currentLang === 'en' && product.priceEn && product.priceEn.trim() !== '') {
      return product.priceEn;
    }
    return product.price || product.priceEn || '';
  }

  function renderFilters(products) {
    const categories = [];
    const seen = new Set();
    products.forEach((p) => {
      const label = APP.pickText(p.category, currentLang);
      if (label && !seen.has(label)) {
        seen.add(label);
        categories.push(label);
      }
    });

    els.filters.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'filter-pill' + (selectedCategory === 'ALL' ? ' is-active' : '');
    allBtn.textContent = APP.t('storeFilterAll', currentLang);
    allBtn.addEventListener('click', () => {
      selectedCategory = 'ALL';
      renderStore();
    });
    els.filters.appendChild(allBtn);

    categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill' + (selectedCategory === cat ? ' is-active' : '');
      btn.textContent = cat;
      btn.addEventListener('click', () => {
        selectedCategory = cat;
        renderStore();
      });
      els.filters.appendChild(btn);
    });
  }

  function openInquiryModal(product) {
    const name = APP.pickText(product.name, currentLang);
    const cat = APP.pickText(product.category, currentLang);
    const price = getPriceForLang(product);
    const specs = APP.pickText(product.specs, currentLang);

    currentModalSummary = `${name} (${cat}) — ${price}\n${specs}`;
    els.modalSummary.innerHTML = `
      <strong>${escapeHtml(name)}</strong><br>
      <span style="color: var(--accent-bright);">${escapeHtml(price)}</span><br>
      <span style="color: var(--text-secondary); font-size:0.84rem;">${escapeHtml(specs)}</span>
    `;
    els.modalCopy.textContent = APP.t('storeCopyOrder', currentLang);
    els.modal.classList.add('is-open');
    els.modalClose.focus();
  }

  function closeInquiryModal() {
    els.modal.classList.remove('is-open');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function createFlipCard(product) {
    const card = document.createElement('article');
    card.className = 'flip-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-pressed', 'false');

    const name = APP.pickText(product.name, currentLang);
    const cat = APP.pickText(product.category, currentLang);
    const summary = APP.pickText(product.summary, currentLang);
    const specs = APP.pickText(product.specs, currentLang);
    const price = getPriceForLang(product);
    const stockText = product.inStock
      ? APP.t('storeInStock', currentLang)
      : APP.t('storeOutStock', currentLang);

    card.setAttribute('aria-label', `${name} — ${APP.t('storeFlipHint', currentLang)}`);

    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-face flip-card-front">
          <div class="product-media">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(name)}" loading="lazy">
            <span class="product-cat-badge">${escapeHtml(cat)}</span>
            <span class="product-stock-badge ${product.inStock ? '' : 'is-out'}">${escapeHtml(stockText)}</span>
          </div>
          <div class="product-front-body">
            <h2 class="product-title">${escapeHtml(name)}</h2>
            <p class="product-summary">${escapeHtml(summary)}</p>
            <div class="product-front-footer">
              <span class="product-price">${escapeHtml(price)}</span>
              <span class="flip-cue">${escapeHtml(APP.t('storeFlipHint', currentLang))}</span>
            </div>
          </div>
        </div>

        <div class="flip-card-face flip-card-back">
          <div class="back-header">
            <span class="back-label">${escapeHtml(APP.t('storeSpecsLabel', currentLang))}</span>
            <h3 class="product-title">${escapeHtml(name)}</h3>
          </div>
          <div class="back-specs-box">${escapeHtml(specs)}</div>
          <div class="back-actions">
            <div class="back-price-row">
              <span class="product-price">${escapeHtml(price)}</span>
              <span class="product-stock-badge ${product.inStock ? '' : 'is-out'}" style="position:static;">${escapeHtml(stockText)}</span>
            </div>
            <div class="back-buttons-row">
              <button type="button" class="btn btn-primary js-order-btn">${escapeHtml(APP.t('storeOrderBtn', currentLang))}</button>
              <button type="button" class="btn btn-outline js-flip-back-btn">${escapeHtml(APP.t('storeFlipBack', currentLang))}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    function toggleFlip() {
      const next = !card.classList.contains('is-flipped');
      card.classList.toggle('is-flipped', next);
      card.setAttribute('aria-pressed', String(next));
    }

    card.addEventListener('click', (e) => {
      if (e.target.closest('.js-order-btn')) {
        e.stopPropagation();
        openInquiryModal(product);
        return;
      }
      if (e.target.closest('.js-flip-back-btn')) {
        e.stopPropagation();
        card.classList.remove('is-flipped');
        card.setAttribute('aria-pressed', 'false');
        return;
      }
      toggleFlip();
    });

    card.addEventListener('keydown', (e) => {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlip();
      }
    });

    return card;
  }

  function renderStore() {
    const products = APP.getProducts();
    renderFilters(products);

    const visible = selectedCategory === 'ALL'
      ? products
      : products.filter((p) => APP.pickText(p.category, currentLang) === selectedCategory);

    els.grid.innerHTML = '';
    visible.forEach((product) => {
      els.grid.appendChild(createFlipCard(product));
    });
  }

  function refreshAll() {
    APP.applyDocumentLanguage(currentLang);
    APP.applySharedChrome(currentLang);
    renderStore();
  }

  function init() {
    APP.setupMobileMenu();
    refreshAll();

    if (els.langToggle) {
      els.langToggle.addEventListener('click', () => {
        currentLang = APP.setLang(currentLang === 'ar' ? 'en' : 'ar');
        selectedCategory = 'ALL';
        refreshAll();
      });
    }

    els.modalClose.addEventListener('click', closeInquiryModal);
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) closeInquiryModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && els.modal.classList.contains('is-open')) {
        closeInquiryModal();
      }
    });

    els.modalCopy.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentModalSummary).then(() => {
          els.modalCopy.textContent = APP.t('storeCopied', currentLang);
        }).catch(() => {});
      }
    });

    window.addEventListener('storage', () => {
      currentLang = APP.getLang();
      selectedCategory = 'ALL';
      refreshAll();
    });
  }

  init();
})();
