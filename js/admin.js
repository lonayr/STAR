/**
 * Iraq Telescope — Control Panel Controller (admin.html)
 * Full management of Homepage copy, First-Page Astrophotography Gallery,
 * Store Products, and JSON Backup/Reset.
 */

(function () {
  const APP = window.IQSTAR_APP;
  let currentLang = APP.getLang();
  let toastTimer = null;

  const toastEl = document.getElementById('admin-toast');

  function showToast(msg) {
    toastEl.textContent = msg || APP.t('adminSavedToast', currentLang);
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --------------------------------------------------------------------------
  // Tabs
  // --------------------------------------------------------------------------
  function setupTabs() {
    const tabBtns = document.querySelectorAll('.admin-tab-btn');
    const panels = document.querySelectorAll('.admin-panel');

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          p.classList.toggle('is-active', p.id === `panel-${target}`);
        });
        if (target === 'backup') {
          updateStorageMeter();
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // Bilingual static labels inside Admin forms
  // --------------------------------------------------------------------------
  function updateAdminFormLanguage() {
    const ar = currentLang === 'ar';
    const map = {
      'obs-form-heading': ar ? 'إضافة رصد فلكي جديد للصفحة الأولى' : 'Add New Observation to Homepage Gallery',
      'obs-list-heading': ar ? 'الصور المنشورة في معرض الصفحة الأولى' : 'Published Homepage Observations',
      'obs-submit-btn': document.getElementById('obs-edit-id').value
        ? (ar ? 'تحديث الصورة الرصدية' : 'Update Observation')
        : (ar ? 'نشر في الصفحة الأولى' : 'Publish to Homepage'),
      'obs-cancel-btn': ar ? 'إلغاء التعديل' : 'Cancel Edit',
      'lbl-obs-sample': ar ? 'عرض وسم "نموذج" (أزل التحديد للصور الرصدية الحقيقية)' : 'Show "Sample" badge (uncheck for real telescope observations)',
      'prod-form-heading': ar ? 'إضافة منتج جديد للمتجر' : 'Add New Store Product',
      'prod-list-heading': ar ? 'منتجات المتجر الحالية' : 'Current Store Products',
      'prod-submit-btn': document.getElementById('prod-edit-id').value
        ? (ar ? 'تحديث المنتج' : 'Update Product')
        : (ar ? 'حفظ المنتج في المتجر' : 'Save Store Product'),
      'prod-cancel-btn': ar ? 'إلغاء التعديل' : 'Cancel Edit',
      'lbl-prod-instock': ar ? 'متوفر حالياً في المتجر' : 'Currently In Stock',
      'home-form-heading': ar ? 'تخصيص نصوص وروابط الصفحة الأولى' : 'Customize Homepage Copy & Links',
      'home-save-btn': ar ? 'حفظ إعدادات الصفحة الأولى' : 'Save Homepage Settings',
      'backup-heading': ar ? 'النسخ الاحتياطي واستعادة البيانات' : 'Backup & Restore Data',
      'export-json-btn': ar ? 'تصدير نسخة احتياطية (JSON)' : 'Export Backup (JSON)',
      'import-label': ar ? 'استيراد نسخة احتياطية' : 'Import Backup',
      'reset-all-btn': ar ? 'استعادة الإعدادات الافتراضية' : 'Reset All to Defaults'
    };

    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = map[id];
    });
  }

  // --------------------------------------------------------------------------
  // Gallery Observations Manager
  // --------------------------------------------------------------------------
  const obsEls = {
    form: document.getElementById('obs-form'),
    editId: document.getElementById('obs-edit-id'),
    file: document.getElementById('obs-file'),
    url: document.getElementById('obs-url'),
    preview: document.getElementById('obs-preview'),
    titleAr: document.getElementById('obs-title-ar'),
    titleEn: document.getElementById('obs-title-en'),
    descAr: document.getElementById('obs-desc-ar'),
    descEn: document.getElementById('obs-desc-en'),
    metaAr: document.getElementById('obs-meta-ar'),
    metaEn: document.getElementById('obs-meta-en'),
    isSample: document.getElementById('obs-is-sample'),
    cancelBtn: document.getElementById('obs-cancel-btn'),
    list: document.getElementById('obs-managed-list')
  };

  function resetObsForm() {
    obsEls.form.reset();
    obsEls.editId.value = '';
    obsEls.url.value = 'assets/gallery/moon.jpg';
    obsEls.preview.src = 'assets/gallery/moon.jpg';
    obsEls.isSample.checked = false;
    obsEls.cancelBtn.style.display = 'none';
    updateAdminFormLanguage();
  }

  function renderGalleryList() {
    const items = APP.getGallery();
    obsEls.list.innerHTML = '';

    items.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'managed-item';
      const title = APP.pickText(item.title, currentLang);
      const meta = APP.pickText(item.meta, currentLang);
      const badgeLabel = item.isSample
        ? (currentLang === 'ar' ? 'نموذج' : 'Sample')
        : (currentLang === 'ar' ? 'رصد حقيقي' : 'Live Observation');

      row.innerHTML = `
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(title)}" class="managed-thumb">
        <div class="managed-info">
          <strong class="managed-title">${escapeHtml(title)}</strong>
          <span class="managed-meta">${escapeHtml(badgeLabel)}${meta ? ' • ' + escapeHtml(meta) : ''}</span>
          <div class="managed-actions">
            <button type="button" class="btn btn-outline btn-sm js-obs-up">${currentLang === 'ar' ? 'أعلى' : 'Up'}</button>
            <button type="button" class="btn btn-outline btn-sm js-obs-down">${currentLang === 'ar' ? 'أسفل' : 'Down'}</button>
            <button type="button" class="btn btn-outline btn-sm js-obs-edit">${currentLang === 'ar' ? 'تعديل' : 'Edit'}</button>
            <button type="button" class="btn btn-danger btn-sm js-obs-del">${currentLang === 'ar' ? 'حذف' : 'Delete'}</button>
          </div>
        </div>
      `;

      row.querySelector('.js-obs-up').addEventListener('click', () => {
        if (index === 0) return;
        const arr = APP.getGallery();
        [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
        APP.saveGallery(arr);
        renderGalleryList();
        showToast();
      });

      row.querySelector('.js-obs-down').addEventListener('click', () => {
        const arr = APP.getGallery();
        if (index >= arr.length - 1) return;
        [arr[index + 1], arr[index]] = [arr[index], arr[index + 1]];
        APP.saveGallery(arr);
        renderGalleryList();
        showToast();
      });

      row.querySelector('.js-obs-edit').addEventListener('click', () => {
        obsEls.editId.value = item.id;
        obsEls.url.value = item.image;
        obsEls.preview.src = item.image;
        obsEls.titleAr.value = typeof item.title === 'object' ? (item.title.ar || '') : item.title;
        obsEls.titleEn.value = typeof item.title === 'object' ? (item.title.en || '') : '';
        obsEls.descAr.value = typeof item.description === 'object' ? (item.description.ar || '') : item.description;
        obsEls.descEn.value = typeof item.description === 'object' ? (item.description.en || '') : '';
        obsEls.metaAr.value = typeof item.meta === 'object' ? (item.meta.ar || '') : (item.meta || '');
        obsEls.metaEn.value = typeof item.meta === 'object' ? (item.meta.en || '') : '';
        obsEls.isSample.checked = Boolean(item.isSample);
        obsEls.cancelBtn.style.display = 'inline-flex';
        updateAdminFormLanguage();
        obsEls.form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });

      row.querySelector('.js-obs-del').addEventListener('click', () => {
        if (!window.confirm(APP.t('adminDeleteConfirm', currentLang))) return;
        const arr = APP.getGallery().filter((x) => x.id !== item.id);
        APP.saveGallery(arr);
        renderGalleryList();
        showToast();
      });

      obsEls.list.appendChild(row);
    });
  }

  function setupGalleryManager() {
    obsEls.file.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await APP.compressImageFile(file, 1100, 0.82);
        obsEls.url.value = dataUrl;
        obsEls.preview.src = dataUrl;
      } catch (err) {
        showToast(currentLang === 'ar' ? 'تعذر قراءة الصورة' : 'Could not load image');
      }
    });

    obsEls.url.addEventListener('input', () => {
      if (obsEls.url.value.trim()) {
        obsEls.preview.src = obsEls.url.value.trim();
      }
    });

    obsEls.cancelBtn.addEventListener('click', resetObsForm);

    obsEls.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const items = APP.getGallery();
      const editId = obsEls.editId.value;
      const entry = {
        id: editId || ('obs-' + Date.now()),
        image: obsEls.url.value.trim() || 'assets/gallery/moon.jpg',
        isSample: obsEls.isSample.checked,
        title: {
          ar: obsEls.titleAr.value.trim(),
          en: obsEls.titleEn.value.trim() || obsEls.titleAr.value.trim()
        },
        description: {
          ar: obsEls.descAr.value.trim(),
          en: obsEls.descEn.value.trim() || obsEls.descAr.value.trim()
        },
        meta: {
          ar: obsEls.metaAr.value.trim(),
          en: obsEls.metaEn.value.trim() || obsEls.metaAr.value.trim()
        }
      };

      let nextItems;
      if (editId) {
        nextItems = items.map((x) => (x.id === editId ? entry : x));
      } else {
        // Newest observation appears first on the homepage!
        nextItems = [entry, ...items];
      }

      if (!APP.saveGallery(nextItems)) {
        showToast(currentLang === 'ar' ? 'مساحة التخزين ممتلئة، استخدم صورة أصغر حجماً' : 'Storage full; try a smaller image');
        return;
      }

      resetObsForm();
      renderGalleryList();
      showToast();
    });
  }

  // --------------------------------------------------------------------------
  // Store Products Manager
  // --------------------------------------------------------------------------
  const prodEls = {
    form: document.getElementById('prod-form'),
    editId: document.getElementById('prod-edit-id'),
    file: document.getElementById('prod-file'),
    url: document.getElementById('prod-url'),
    preview: document.getElementById('prod-preview'),
    nameAr: document.getElementById('prod-name-ar'),
    nameEn: document.getElementById('prod-name-en'),
    catAr: document.getElementById('prod-cat-ar'),
    catEn: document.getElementById('prod-cat-en'),
    priceAr: document.getElementById('prod-price-ar'),
    priceEn: document.getElementById('prod-price-en'),
    sumAr: document.getElementById('prod-sum-ar'),
    sumEn: document.getElementById('prod-sum-en'),
    specAr: document.getElementById('prod-spec-ar'),
    specEn: document.getElementById('prod-spec-en'),
    inStock: document.getElementById('prod-instock'),
    cancelBtn: document.getElementById('prod-cancel-btn'),
    list: document.getElementById('prod-managed-list')
  };

  function resetProdForm() {
    prodEls.form.reset();
    prodEls.editId.value = '';
    prodEls.url.value = 'assets/product-telescope.svg';
    prodEls.preview.src = 'assets/product-telescope.svg';
    prodEls.inStock.checked = true;
    prodEls.cancelBtn.style.display = 'none';
    updateAdminFormLanguage();
  }

  function renderProductsList() {
    const items = APP.getProducts();
    prodEls.list.innerHTML = '';

    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'managed-item';
      const name = APP.pickText(item.name, currentLang);
      const cat = APP.pickText(item.category, currentLang);
      const price = currentLang === 'en' && item.priceEn ? item.priceEn : item.price;

      row.innerHTML = `
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(name)}" class="managed-thumb">
        <div class="managed-info">
          <strong class="managed-title">${escapeHtml(name)}</strong>
          <span class="managed-meta">${escapeHtml(cat)} • ${escapeHtml(price)}</span>
          <div class="managed-actions">
            <button type="button" class="btn btn-outline btn-sm js-prod-edit">${currentLang === 'ar' ? 'تعديل' : 'Edit'}</button>
            <button type="button" class="btn btn-danger btn-sm js-prod-del">${currentLang === 'ar' ? 'حذف' : 'Delete'}</button>
          </div>
        </div>
      `;

      row.querySelector('.js-prod-edit').addEventListener('click', () => {
        prodEls.editId.value = item.id;
        prodEls.url.value = item.image;
        prodEls.preview.src = item.image;
        prodEls.nameAr.value = typeof item.name === 'object' ? (item.name.ar || '') : item.name;
        prodEls.nameEn.value = typeof item.name === 'object' ? (item.name.en || '') : '';
        prodEls.catAr.value = typeof item.category === 'object' ? (item.category.ar || '') : item.category;
        prodEls.catEn.value = typeof item.category === 'object' ? (item.category.en || '') : '';
        prodEls.priceAr.value = item.price || '';
        prodEls.priceEn.value = item.priceEn || '';
        prodEls.sumAr.value = typeof item.summary === 'object' ? (item.summary.ar || '') : item.summary;
        prodEls.sumEn.value = typeof item.summary === 'object' ? (item.summary.en || '') : '';
        prodEls.specAr.value = typeof item.specs === 'object' ? (item.specs.ar || '') : item.specs;
        prodEls.specEn.value = typeof item.specs === 'object' ? (item.specs.en || '') : '';
        prodEls.inStock.checked = Boolean(item.inStock);
        prodEls.cancelBtn.style.display = 'inline-flex';
        updateAdminFormLanguage();
        prodEls.form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });

      row.querySelector('.js-prod-del').addEventListener('click', () => {
        if (!window.confirm(APP.t('adminDeleteConfirm', currentLang))) return;
        const arr = APP.getProducts().filter((x) => x.id !== item.id);
        APP.saveProducts(arr);
        renderProductsList();
        showToast();
      });

      prodEls.list.appendChild(row);
    });
  }

  function setupStoreManager() {
    prodEls.file.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await APP.compressImageFile(file, 900, 0.82);
        prodEls.url.value = dataUrl;
        prodEls.preview.src = dataUrl;
      } catch (err) {
        showToast(currentLang === 'ar' ? 'تعذر قراءة الصورة' : 'Could not load image');
      }
    });

    prodEls.url.addEventListener('input', () => {
      if (prodEls.url.value.trim()) {
        prodEls.preview.src = prodEls.url.value.trim();
      }
    });

    prodEls.cancelBtn.addEventListener('click', resetProdForm);

    prodEls.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const items = APP.getProducts();
      const editId = prodEls.editId.value;
      const entry = {
        id: editId || ('prod-' + Date.now()),
        image: prodEls.url.value.trim() || 'assets/product-telescope.svg',
        name: {
          ar: prodEls.nameAr.value.trim(),
          en: prodEls.nameEn.value.trim() || prodEls.nameAr.value.trim()
        },
        category: {
          ar: prodEls.catAr.value.trim(),
          en: prodEls.catEn.value.trim() || prodEls.catAr.value.trim()
        },
        price: prodEls.priceAr.value.trim(),
        priceEn: prodEls.priceEn.value.trim() || prodEls.priceAr.value.trim(),
        summary: {
          ar: prodEls.sumAr.value.trim(),
          en: prodEls.sumEn.value.trim() || prodEls.sumAr.value.trim()
        },
        specs: {
          ar: prodEls.specAr.value.trim(),
          en: prodEls.specEn.value.trim() || prodEls.specAr.value.trim()
        },
        inStock: prodEls.inStock.checked
      };

      const nextItems = editId
        ? items.map((x) => (x.id === editId ? entry : x))
        : [entry, ...items];

      if (!APP.saveProducts(nextItems)) {
        showToast(currentLang === 'ar' ? 'مساحة التخزين ممتلئة، استخدم صورة أصغر حجماً' : 'Storage full; try a smaller image');
        return;
      }

      resetProdForm();
      renderProductsList();
      showToast();
    });
  }

  // --------------------------------------------------------------------------
  // Homepage Settings Form
  // --------------------------------------------------------------------------
  const homeEls = {
    form: document.getElementById('home-settings-form'),
    brandAr: document.getElementById('cfg-brand-ar'),
    brandEn: document.getElementById('cfg-brand-en'),
    eyebrowAr: document.getElementById('cfg-eyebrow-ar'),
    eyebrowEn: document.getElementById('cfg-eyebrow-en'),
    titleAr: document.getElementById('cfg-title-ar'),
    titleEn: document.getElementById('cfg-title-en'),
    subAr: document.getElementById('cfg-sub-ar'),
    subEn: document.getElementById('cfg-sub-en'),
    ctaAr: document.getElementById('cfg-cta-ar'),
    ctaEn: document.getElementById('cfg-cta-en'),
    tourAr: document.getElementById('cfg-tour-ar'),
    tourEn: document.getElementById('cfg-tour-en'),
    galAr: document.getElementById('cfg-gal-ar'),
    galEn: document.getElementById('cfg-gal-en'),
    galSubAr: document.getElementById('cfg-galsub-ar'),
    galSubEn: document.getElementById('cfg-galsub-en'),
    fb: document.getElementById('cfg-fb')
  };

  function populateHomeSettingsForm() {
    const cfg = APP.getSiteConfig();
    homeEls.brandAr.value = cfg.brandName.ar || '';
    homeEls.brandEn.value = cfg.brandName.en || '';
    homeEls.eyebrowAr.value = cfg.heroEyebrow.ar || '';
    homeEls.eyebrowEn.value = cfg.heroEyebrow.en || '';
    homeEls.titleAr.value = cfg.heroTitle.ar || '';
    homeEls.titleEn.value = cfg.heroTitle.en || '';
    homeEls.subAr.value = cfg.heroSubtitle.ar || '';
    homeEls.subEn.value = cfg.heroSubtitle.en || '';
    homeEls.ctaAr.value = cfg.heroCta.ar || '';
    homeEls.ctaEn.value = cfg.heroCta.en || '';
    homeEls.tourAr.value = cfg.tourHeading.ar || '';
    homeEls.tourEn.value = cfg.tourHeading.en || '';
    homeEls.galAr.value = cfg.galleryHeading.ar || '';
    homeEls.galEn.value = cfg.galleryHeading.en || '';
    homeEls.galSubAr.value = cfg.gallerySubtitle.ar || '';
    homeEls.galSubEn.value = cfg.gallerySubtitle.en || '';
    homeEls.fb.value = cfg.facebookUrl || '';
  }

  function setupHomeSettingsForm() {
    populateHomeSettingsForm();
    homeEls.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const updated = {
        brandName: { ar: homeEls.brandAr.value.trim(), en: homeEls.brandEn.value.trim() },
        heroEyebrow: { ar: homeEls.eyebrowAr.value.trim(), en: homeEls.eyebrowEn.value.trim() },
        heroTitle: { ar: homeEls.titleAr.value.trim(), en: homeEls.titleEn.value.trim() },
        heroSubtitle: { ar: homeEls.subAr.value.trim(), en: homeEls.subEn.value.trim() },
        heroCta: { ar: homeEls.ctaAr.value.trim(), en: homeEls.ctaEn.value.trim() },
        tourHeading: { ar: homeEls.tourAr.value.trim(), en: homeEls.tourEn.value.trim() },
        galleryHeading: { ar: homeEls.galAr.value.trim(), en: homeEls.galEn.value.trim() },
        gallerySubtitle: { ar: homeEls.galSubAr.value.trim(), en: homeEls.galSubEn.value.trim() },
        facebookUrl: homeEls.fb.value.trim() || 'https://www.facebook.com/'
      };
      APP.saveSiteConfig(updated);
      APP.applySharedChrome(currentLang);
      showToast();
    });
  }

  // --------------------------------------------------------------------------
  // Backup & Reset
  // --------------------------------------------------------------------------
  function updateStorageMeter() {
    const meter = document.getElementById('storage-meter');
    if (!meter) return;
    try {
      const payload = JSON.stringify(APP.exportAllData());
      const kb = (payload.length / 1024).toFixed(1);
      meter.textContent = currentLang === 'ar'
        ? `حجم البيانات المحفوظة محلياً: ${kb} كيلوبايت (من أصل ~5000 كيلوبايت متاحة في المتصفح).`
        : `Local browser storage used: ${kb} KB (of ~5000 KB typical quota).`;
    } catch (e) {
      meter.textContent = '';
    }
  }

  function setupBackupActions() {
    document.getElementById('export-json-btn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(APP.exportAllData(), null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `iqstar-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('import-json-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (APP.importAllData(parsed)) {
            refreshAll();
            showToast();
          }
        } catch (err) {
          showToast(currentLang === 'ar' ? 'ملف النسخة الاحتياطية غير صالح' : 'Invalid backup JSON file');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('reset-all-btn').addEventListener('click', () => {
      if (!window.confirm(APP.t('adminResetConfirm', currentLang))) return;
      APP.resetAllData();
      resetObsForm();
      resetProdForm();
      refreshAll();
      showToast();
    });
  }

  function refreshAll() {
    APP.applyDocumentLanguage(currentLang);
    APP.applySharedChrome(currentLang);
    updateAdminFormLanguage();
    renderGalleryList();
    renderProductsList();
    populateHomeSettingsForm();
    updateStorageMeter();
  }

  function init() {
    APP.setupMobileMenu();
    setupTabs();
    setupGalleryManager();
    setupStoreManager();
    setupHomeSettingsForm();
    setupBackupActions();
    refreshAll();

    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.addEventListener('click', () => {
        currentLang = APP.setLang(currentLang === 'ar' ? 'en' : 'ar');
        refreshAll();
      });
    }
  }

  init();
})();
