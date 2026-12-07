/**
 * Iraq Telescope — Shared State, Localization & Storage Layer
 * Persists homepage config, gallery observations, store products, and language in localStorage.
 */

window.IQSTAR_APP = (function () {
  const KEYS = {
    LANG: 'iqstar_lang_v1',
    SITE_CONFIG: 'iqstar_site_config_v1',
    GALLERY: 'iqstar_gallery_v1',
    PRODUCTS: 'iqstar_products_v1',
    ADMIN_AUTH: 'iqstar_admin_auth_v1',
    ADMIN_SESSION: 'iqstar_admin_session_v1'
  };

  const DEFAULT_CREDENTIALS = {
    code: 'iraq-sky',
    pass: 'Telescope@2026'
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return clone(fallback);
      return JSON.parse(raw);
    } catch (e) {
      return clone(fallback);
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getLang() {
    try {
      const stored = localStorage.getItem(KEYS.LANG);
      return stored === 'en' ? 'en' : 'ar';
    } catch (e) {
      return 'ar';
    }
  }

  function setLang(lang) {
    const clean = lang === 'en' ? 'en' : 'ar';
    try {
      localStorage.setItem(KEYS.LANG, clean);
    } catch (e) {
      // ignore storage errors
    }
    applyDocumentLanguage(clean);
    return clean;
  }

  function applyDocumentLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  function getSiteConfig() {
    const base = clone(window.IQSTAR_DATA.DEFAULT_SITE_CONFIG);
    const saved = safeRead(KEYS.SITE_CONFIG, null);
    if (!saved || typeof saved !== 'object') return base;
    return {
      ...base,
      ...saved,
      brandName: { ...base.brandName, ...(saved.brandName || {}) },
      heroEyebrow: { ...base.heroEyebrow, ...(saved.heroEyebrow || {}) },
      heroTitle: { ...base.heroTitle, ...(saved.heroTitle || {}) },
      heroSubtitle: { ...base.heroSubtitle, ...(saved.heroSubtitle || {}) },
      heroCta: { ...base.heroCta, ...(saved.heroCta || {}) },
      tourHeading: { ...base.tourHeading, ...(saved.tourHeading || {}) },
      galleryHeading: { ...base.galleryHeading, ...(saved.galleryHeading || {}) },
      gallerySubtitle: { ...base.gallerySubtitle, ...(saved.gallerySubtitle || {}) }
    };
  }

  function saveSiteConfig(config) {
    return safeWrite(KEYS.SITE_CONFIG, config);
  }

  function getGallery() {
    return safeRead(KEYS.GALLERY, window.IQSTAR_DATA.DEFAULT_GALLERY);
  }

  function saveGallery(items) {
    return safeWrite(KEYS.GALLERY, items);
  }

  function getProducts() {
    return safeRead(KEYS.PRODUCTS, window.IQSTAR_DATA.DEFAULT_PRODUCTS);
  }

  function saveProducts(items) {
    return safeWrite(KEYS.PRODUCTS, items);
  }

  function resetAllData() {
    try {
      localStorage.removeItem(KEYS.SITE_CONFIG);
      localStorage.removeItem(KEYS.GALLERY);
      localStorage.removeItem(KEYS.PRODUCTS);
    } catch (e) {
      // ignore
    }
  }

  function exportAllData() {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      siteConfig: getSiteConfig(),
      gallery: getGallery(),
      products: getProducts()
    };
  }

  function importAllData(payload) {
    if (!payload || typeof payload !== 'object') return false;
    let ok = true;
    if (payload.siteConfig) ok = saveSiteConfig(payload.siteConfig) && ok;
    if (Array.isArray(payload.gallery)) ok = saveGallery(payload.gallery) && ok;
    if (Array.isArray(payload.products)) ok = saveProducts(payload.products) && ok;
    return ok;
  }

  function pickText(field, lang) {
    if (field == null) return '';
    if (typeof field === 'string') return field;
    const primary = field[lang];
    if (primary && String(primary).trim() !== '') return primary;
    const alt = lang === 'ar' ? field.en : field.ar;
    return alt || '';
  }

  function t(key, lang) {
    const dict = window.IQSTAR_DATA.I18N[lang] || window.IQSTAR_DATA.I18N.ar;
    return dict[key] || key;
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /**
   * Compresses an uploaded image file to fit cleanly inside localStorage.
   */
  function compressImageFile(file, maxDimension, quality) {
    const limit = maxDimension || 1100;
    const q = quality || 0.82;
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Invalid image file'));
        return;
      }
      if (file.type === 'image/svg+xml') {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Failed to read SVG'));
        reader.readAsDataURL(file);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > limit || h > limit) {
            if (w >= h) {
              h = Math.round((h * limit) / w);
              w = limit;
            } else {
              w = Math.round((w * limit) / h);
              h = limit;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          try {
            const out = canvas.toDataURL('image/jpeg', q);
            resolve(out);
          } catch (err) {
            resolve(reader.result);
          }
        };
        img.onerror = () => reject(new Error('Image decode failed'));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error('File read failed'));
      reader.readAsDataURL(file);
    });
  }

  function setupGalaxyBackdrop() {
    const layer = document.getElementById('galaxy-arm-layer');
    if (!layer || prefersReducedMotion()) return;

    let rafId = 0;
    function updateGalaxy() {
      rafId = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const x = (-28 + p * 56).toFixed(2);
      const y = (24 - p * 84).toFixed(2);
      const rot = (-15 + p * 11).toFixed(2);
      const scale = (1.24 + p * 0.16).toFixed(3);
      layer.style.setProperty('--gal-x', `${x}px`);
      layer.style.setProperty('--gal-y', `${y}px`);
      layer.style.setProperty('--gal-rot', `${rot}deg`);
      layer.style.setProperty('--gal-scale', scale);
    }

    function onScrollGalaxy() {
      if (!rafId) {
        rafId = requestAnimationFrame(updateGalaxy);
      }
    }

    updateGalaxy();
    window.addEventListener('scroll', onScrollGalaxy, { passive: true });
    window.addEventListener('resize', onScrollGalaxy, { passive: true });
  }

  function setupPageTransitions() {
    window.addEventListener('pageshow', () => {
      document.body.classList.remove('is-page-leaving');
    });

    if (prefersReducedMotion()) return;

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;

      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;

      let targetUrl;
      try {
        targetUrl = new URL(link.href, window.location.href);
      } catch (err) {
        return;
      }
      if (targetUrl.origin !== window.location.origin) return;

      const samePage =
        targetUrl.pathname === window.location.pathname &&
        targetUrl.search === window.location.search;

      if (samePage && targetUrl.hash) {
        const dest = document.querySelector(targetUrl.hash);
        if (dest) {
          dest.classList.remove('is-section-entering');
          void dest.offsetWidth;
          dest.classList.add('is-section-entering');
        }
        return;
      }

      if (!samePage) {
        e.preventDefault();
        document.body.classList.add('is-page-leaving');
        setTimeout(() => {
          window.location.href = targetUrl.href;
        }, 250);
      }
    });
  }

  async function hashCredential(code, pass) {
    const raw = `${String(code).trim()}::${String(pass)}`;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const bytes = new TextEncoder().encode(raw);
      const digest = await window.crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    let h = 2166136261;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fnv_' + (h >>> 0).toString(16);
  }

  async function verifyAdminCredentials(code, pass) {
    const attempt = await hashCredential(code, pass);
    let stored = null;
    try {
      const raw = localStorage.getItem(KEYS.ADMIN_AUTH);
      if (raw) stored = JSON.parse(raw);
    } catch (e) {
      stored = null;
    }
    const targetHash = (stored && stored.hash)
      ? stored.hash
      : await hashCredential(DEFAULT_CREDENTIALS.code, DEFAULT_CREDENTIALS.pass);
    return attempt === targetHash;
  }

  async function updateAdminCredentials(newCode, newPass) {
    const hash = await hashCredential(newCode, newPass);
    try {
      localStorage.setItem(KEYS.ADMIN_AUTH, JSON.stringify({ hash, updatedAt: new Date().toISOString() }));
      return true;
    } catch (e) {
      return false;
    }
  }

  function isAdminAuthenticated() {
    try {
      return sessionStorage.getItem(KEYS.ADMIN_SESSION) === 'ok';
    } catch (e) {
      return false;
    }
  }

  function setAdminAuthenticated(flag) {
    try {
      if (flag) sessionStorage.setItem(KEYS.ADMIN_SESSION, 'ok');
      else sessionStorage.removeItem(KEYS.ADMIN_SESSION);
    } catch (e) {
      // ignore
    }
  }

  function setupMobileMenu() {
    setupGalaxyBackdrop();
    setupPageTransitions();
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const navList = document.getElementById('primary-nav');
    if (!toggleBtn || !navList) return;

    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!expanded));
      navList.classList.toggle('is-open', !expanded);
    });

    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggleBtn.setAttribute('aria-expanded', 'false');
        navList.classList.remove('is-open');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navList.classList.contains('is-open')) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        navList.classList.remove('is-open');
        toggleBtn.focus();
      }
    });
  }

  function applySharedChrome(lang) {
    const cfg = getSiteConfig();
    const brandEls = document.querySelectorAll('[data-brand-name]');
    brandEls.forEach((el) => {
      el.textContent = pickText(cfg.brandName, lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key, lang);
    });

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = t('langSwitch', lang);
      langBtn.setAttribute('aria-label', t('langSwitchLabel', lang));
    }

    const fbLinks = document.querySelectorAll('[data-fb-link]');
    fbLinks.forEach((a) => {
      a.href = cfg.facebookUrl || 'https://www.facebook.com/';
    });
  }

  return {
    KEYS,
    getLang,
    setLang,
    applyDocumentLanguage,
    getSiteConfig,
    saveSiteConfig,
    getGallery,
    saveGallery,
    getProducts,
    saveProducts,
    resetAllData,
    exportAllData,
    importAllData,
    pickText,
    t,
    prefersReducedMotion,
    compressImageFile,
    setupMobileMenu,
    applySharedChrome,
    DEFAULT_CREDENTIALS,
    verifyAdminCredentials,
    updateAdminCredentials,
    isAdminAuthenticated,
    setAdminAuthenticated
  };
})();
