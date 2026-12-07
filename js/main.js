/**
 * Iraq Telescope — Main Page Controller (index.html)
 * Drives Hero planetary alignment, Scroll-driven Sticky Planet Tour,
 * and Scroll-snap Astrophotography Gallery from PLANETS_DATA & storage.
 */

(function () {
  const { PLANETS_DATA, SUN_VISUAL } = window.IQSTAR_DATA;
  const APP = window.IQSTAR_APP;

  let currentLang = APP.getLang();
  let activePlanetIndex = -1;
  let scrollRafPending = false;
  let detailsSwapTimer = null;

  const els = {
    heroEyebrow: document.getElementById('hero-eyebrow'),
    heroTitle: document.getElementById('hero-title'),
    heroSubtitle: document.getElementById('hero-subtitle'),
    heroCta: document.getElementById('hero-cta'),
    heroStage: document.getElementById('hero-solar-stage'),
    heroRow: document.getElementById('hero-planets-row'),
    tourSection: document.getElementById('tour'),
    tourHeading: document.getElementById('tour-heading'),
    tourCounter: document.getElementById('tour-counter'),
    tourShowcase: document.getElementById('tour-planet-showcase'),
    tourDetailsPanel: document.getElementById('tour-details-panel'),
    detailType: document.getElementById('detail-type'),
    detailNamePrimary: document.getElementById('detail-name-primary'),
    detailNameSecondary: document.getElementById('detail-name-secondary'),
    detailDesc: document.getElementById('detail-desc'),
    statDiameter: document.getElementById('stat-diameter'),
    statDay: document.getElementById('stat-day'),
    statYear: document.getElementById('stat-year'),
    statMoons: document.getElementById('stat-moons'),
    statTemp: document.getElementById('stat-temp'),
    statDist: document.getElementById('stat-dist'),
    tourNav: document.getElementById('tour-planet-nav'),
    galleryHeading: document.getElementById('gallery-heading'),
    gallerySubtitle: document.getElementById('gallery-subtitle'),
    galleryTrack: document.getElementById('gallery-track'),
    galleryPrev: document.getElementById('gallery-prev'),
    galleryNext: document.getElementById('gallery-next'),
    langToggle: document.getElementById('lang-toggle')
  };

  /**
   * Creates a realistic CSS-only planet sphere from a data item's visual config.
   */
  function createPlanetSphere(visual, options) {
    const opts = options || {};
    const rig = document.createElement('div');
    rig.className = 'planet-rig';
    if (opts.sizePx) {
      rig.style.setProperty('--planet-size', opts.sizePx + 'px');
    }
    rig.style.setProperty('--planet-base', visual.surfaceBase || '#667');
    rig.style.setProperty('--planet-glow', visual.atmosphereGlow || 'transparent');
    const textureParts = [];
    if (visual.textureImage) {
      const resolvedTex = new URL(visual.textureImage, document.baseURI).href;
      textureParts.push(`url('${resolvedTex}')`);
    }
    if (Array.isArray(visual.textureLayers) && visual.textureLayers.length > 0) {
      textureParts.push(...visual.textureLayers);
    }
    rig.style.setProperty('--planet-texture', textureParts.join(', '));
    rig.style.setProperty('--spin-duration', (visual.rotationDuration || 28) + 's');

    if (visual.retrograde) {
      rig.setAttribute('data-retrograde', 'true');
    }
    if (visual.hasRings) {
      rig.setAttribute('data-has-rings', 'true');
      const backRing = document.createElement('div');
      backRing.className = 'saturn-ring saturn-ring-back';
      rig.appendChild(backRing);
    }
    if (visual.hasTiltedRing) {
      const uBack = document.createElement('div');
      uBack.className = 'uranus-ring uranus-ring-back';
      rig.appendChild(uBack);
    }

    const body = document.createElement('div');
    body.className = 'planet-body' + (opts.isSun ? ' is-sun' : '');

    const surface = document.createElement('div');
    surface.className = 'planet-surface';
    body.appendChild(surface);

    if (visual.cloudImage || (visual.cloudLayers && visual.cloudLayers.length > 0)) {
      const cloudParts = [];
      if (visual.cloudImage) {
        const resolvedCloud = new URL(visual.cloudImage, document.baseURI).href;
        cloudParts.push(`url('${resolvedCloud}')`);
      }
      if (Array.isArray(visual.cloudLayers) && visual.cloudLayers.length > 0) {
        cloudParts.push(...visual.cloudLayers);
      }
      rig.style.setProperty('--planet-clouds', cloudParts.join(', '));
      const clouds = document.createElement('div');
      clouds.className = 'planet-clouds' + (visual.cloudImage ? ' has-cloud-map' : '');
      body.appendChild(clouds);
    }

    const lighting = document.createElement('div');
    lighting.className = 'planet-lighting';
    body.appendChild(lighting);

    rig.appendChild(body);

    if (visual.hasRings) {
      const frontRing = document.createElement('div');
      frontRing.className = 'saturn-ring saturn-ring-front';
      rig.appendChild(frontRing);
    }
    if (visual.hasTiltedRing) {
      const uFront = document.createElement('div');
      uFront.className = 'uranus-ring uranus-ring-front';
      rig.appendChild(uFront);
    }

    return rig;
  }

  function applyHomepageConfig() {
    const cfg = APP.getSiteConfig();
    els.heroEyebrow.textContent = APP.pickText(cfg.heroEyebrow, currentLang);
    els.heroTitle.textContent = APP.pickText(cfg.heroTitle, currentLang);
    els.heroSubtitle.textContent = APP.pickText(cfg.heroSubtitle, currentLang);
    els.heroCta.textContent = APP.pickText(cfg.heroCta, currentLang);
    els.tourHeading.textContent = APP.pickText(cfg.tourHeading, currentLang);
    els.galleryHeading.textContent = APP.pickText(cfg.galleryHeading, currentLang);
    els.gallerySubtitle.textContent = APP.pickText(cfg.gallerySubtitle, currentLang);
  }

  function renderHeroSolarRow() {
    els.heroRow.innerHTML = '';

    // Sun first
    const sunItem = document.createElement('button');
    sunItem.type = 'button';
    sunItem.className = 'hero-body-item';
    sunItem.style.setProperty('--scatter-y', SUN_VISUAL.heroOffsetY + 'px');
    sunItem.style.setProperty('--enter-delay', '0ms');
    sunItem.setAttribute('aria-label', APP.pickText(SUN_VISUAL.name, currentLang));
    sunItem.appendChild(createPlanetSphere(SUN_VISUAL, { sizePx: SUN_VISUAL.heroSize, isSun: true }));

    const sunLabel = document.createElement('span');
    sunLabel.className = 'hero-body-label';
    sunLabel.textContent = APP.pickText(SUN_VISUAL.name, currentLang);
    sunItem.appendChild(sunLabel);
    sunItem.addEventListener('click', () => scrollToPlanet(0));
    els.heroRow.appendChild(sunItem);

    // 8 Planets
    PLANETS_DATA.forEach((planet, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hero-body-item';
      btn.style.setProperty('--scatter-y', planet.visual.heroOffsetY + 'px');
      btn.style.setProperty('--enter-delay', ((idx + 1) * 75) + 'ms');
      btn.setAttribute('aria-label', APP.pickText(planet.name, currentLang));

      btn.appendChild(createPlanetSphere(planet.visual, { sizePx: planet.visual.heroSize }));

      const label = document.createElement('span');
      label.className = 'hero-body-label';
      label.textContent = APP.pickText(planet.name, currentLang);
      btn.appendChild(label);

      btn.addEventListener('click', () => scrollToPlanet(idx));
      els.heroRow.appendChild(btn);
    });

    if (APP.prefersReducedMotion()) {
      els.heroStage.classList.add('is-entered', 'is-scroll-ready');
      els.heroStage.style.setProperty('--align-progress', '1');
    } else {
      requestAnimationFrame(() => {
        els.heroStage.classList.add('is-entered');
      });
      setTimeout(() => {
        els.heroStage.classList.add('is-scroll-ready');
      }, 920);
    }
  }

  function renderTourNav() {
    els.tourNav.innerHTML = '';
    PLANETS_DATA.forEach((planet, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tour-nav-btn' + (idx === activePlanetIndex ? ' is-active' : '');
      btn.style.setProperty('--dot-color', planet.visual.surfaceBase);
      btn.setAttribute('data-planet-index', String(idx));

      const dot = document.createElement('span');
      dot.className = 'tour-nav-dot';
      dot.setAttribute('aria-hidden', 'true');

      const name = document.createElement('span');
      name.textContent = APP.pickText(planet.name, currentLang);

      btn.appendChild(dot);
      btn.appendChild(name);
      btn.addEventListener('click', () => scrollToPlanet(idx));
      els.tourNav.appendChild(btn);
    });
  }

  function scrollToPlanet(index) {
    const total = PLANETS_DATA.length;
    const clamped = Math.max(0, Math.min(total - 1, index));
    const tourTop = els.tourSection.offsetTop;
    const scrollable = Math.max(1, els.tourSection.offsetHeight - window.innerHeight);
    const targetProgress = (clamped + 0.35) / total;
    const targetY = tourTop + targetProgress * scrollable;

    window.scrollTo({
      top: targetY,
      behavior: APP.prefersReducedMotion() ? 'auto' : 'smooth'
    });
  }

  function populatePlanetDetails(planet) {
    els.detailType.textContent = APP.pickText(planet.type, currentLang);
    els.detailNamePrimary.textContent = APP.pickText(planet.name, currentLang);
    els.detailNameSecondary.textContent = currentLang === 'ar' ? planet.name.en : planet.name.ar;
    els.detailDesc.textContent = APP.pickText(planet.description, currentLang);

    els.statDiameter.textContent = APP.pickText(planet.stats.diameter, currentLang);
    els.statDay.textContent = APP.pickText(planet.stats.dayLength, currentLang);
    els.statYear.textContent = APP.pickText(planet.stats.yearLength, currentLang);
    els.statMoons.textContent = APP.pickText(planet.stats.moons, currentLang);
    els.statTemp.textContent = APP.pickText(planet.stats.temperature, currentLang);
    els.statDist.textContent = APP.pickText(planet.stats.distance, currentLang);
  }

  function showPlanet(index, forceRefresh) {
    if (index === activePlanetIndex && !forceRefresh) return;
    const changed = index !== activePlanetIndex;
    activePlanetIndex = index;

    const planet = PLANETS_DATA[index];
    if (!planet) return;

    const num = String(index + 1).padStart(2, '0');
    const total = String(PLANETS_DATA.length).padStart(2, '0');
    els.tourCounter.textContent = `${num} / ${total}`;

    // Render large rotating sphere
    els.tourShowcase.innerHTML = '';
    els.tourShowcase.appendChild(createPlanetSphere(planet.visual));

    // Highlight active planet in bottom nav
    els.tourNav.querySelectorAll('.tour-nav-btn').forEach((btn, idx) => {
      const isCurrent = idx === index;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-current', isCurrent ? 'step' : 'false');
    });

    clearTimeout(detailsSwapTimer);

    if (changed && !APP.prefersReducedMotion()) {
      els.tourShowcase.classList.remove('is-switching');
      els.tourDetailsPanel.classList.remove('is-flipping');
      void els.tourShowcase.offsetWidth;
      els.tourShowcase.classList.add('is-switching');
      els.tourDetailsPanel.classList.add('is-flipping');

      // Swap text right at the edge-on midpoint of the 3D flip
      detailsSwapTimer = setTimeout(() => {
        populatePlanetDetails(planet);
      }, 210);
    } else {
      populatePlanetDetails(planet);
    }
  }

  function updateScrollDrivenAnimations() {
    scrollRafPending = false;

    // 1. Hero scattering -> horizontal alignment line
    if (!APP.prefersReducedMotion()) {
      const alignThreshold = Math.max(220, Math.min(380, window.innerHeight * 0.44));
      const progress = Math.max(0, Math.min(1, window.scrollY / alignThreshold));
      els.heroStage.style.setProperty('--align-progress', progress.toFixed(4));
    }

    // 2. Scroll-driven sticky Tour planet index
    const rect = els.tourSection.getBoundingClientRect();
    const scrollable = Math.max(1, els.tourSection.offsetHeight - window.innerHeight);
    const scrolledIntoTour = Math.max(0, Math.min(scrollable, -rect.top));
    const tourProgress = scrolledIntoTour / scrollable;
    const planetIdx = Math.min(
      PLANETS_DATA.length - 1,
      Math.max(0, Math.floor(tourProgress * PLANETS_DATA.length))
    );
    showPlanet(planetIdx, false);
  }

  function onScroll() {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(updateScrollDrivenAnimations);
    }
  }

  function renderGallery() {
    const items = APP.getGallery();
    els.galleryTrack.innerHTML = '';

    items.forEach((item) => {
      const titleText = APP.pickText(item.title, currentLang);
      const descText = APP.pickText(item.description, currentLang);
      const metaText = APP.pickText(item.meta, currentLang);

      const card = document.createElement('article');
      card.className = 'gallery-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-pressed', 'false');
      card.setAttribute('aria-label', titleText);

      const inner = document.createElement('div');
      inner.className = 'gallery-card-inner';

      // Front face: ONLY the photograph, zero text or overlays
      const front = document.createElement('div');
      front.className = 'gallery-card-face gallery-card-front';
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = titleText;
      front.appendChild(img);

      // Back face: revealed on click when the card rotates 180deg
      const back = document.createElement('div');
      back.className = 'gallery-card-face gallery-card-back';

      const backMain = document.createElement('div');
      backMain.className = 'gallery-back-main';

      if (item.isSample) {
        const badge = document.createElement('span');
        badge.className = 'sample-badge';
        badge.textContent = APP.t('sampleBadge', currentLang);
        backMain.appendChild(badge);
      }

      const title = document.createElement('h3');
      title.className = 'gallery-card-title';
      title.textContent = titleText;

      const desc = document.createElement('p');
      desc.className = 'gallery-card-desc';
      desc.textContent = descText;

      backMain.appendChild(title);
      backMain.appendChild(desc);

      const backFooter = document.createElement('div');
      backFooter.className = 'gallery-back-footer';

      const meta = document.createElement('span');
      meta.className = 'gallery-card-meta';
      meta.textContent = metaText || '';

      const cue = document.createElement('span');
      cue.className = 'gallery-flip-cue';
      cue.textContent = APP.t('galleryFlipBack', currentLang);

      backFooter.appendChild(meta);
      backFooter.appendChild(cue);

      back.appendChild(backMain);
      back.appendChild(backFooter);

      inner.appendChild(front);
      inner.appendChild(back);
      card.appendChild(inner);

      function toggleGalleryFlip() {
        const flipped = !card.classList.contains('is-flipped');
        card.classList.toggle('is-flipped', flipped);
        card.setAttribute('aria-pressed', String(flipped));
      }

      card.addEventListener('click', toggleGalleryFlip);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleGalleryFlip();
        }
      });

      els.galleryTrack.appendChild(card);
    });
  }

  function stepGallery(direction) {
    const card = els.galleryTrack.querySelector('.gallery-card');
    const step = card ? card.getBoundingClientRect().width + 22 : 360;
    const isRtl = document.documentElement.dir === 'rtl';
    const delta = isRtl ? -direction * step : direction * step;
    els.galleryTrack.scrollBy({
      left: delta,
      behavior: APP.prefersReducedMotion() ? 'auto' : 'smooth'
    });
  }

  function setupGalleryControls() {
    els.galleryPrev.addEventListener('click', () => stepGallery(-1));
    els.galleryNext.addEventListener('click', () => stepGallery(1));

    const gallerySection = document.getElementById('gallery');
    gallerySection.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepGallery(document.documentElement.dir === 'rtl' ? -1 : 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepGallery(document.documentElement.dir === 'rtl' ? 1 : -1);
      }
    });
  }

  function refreshAll() {
    APP.applyDocumentLanguage(currentLang);
    APP.applySharedChrome(currentLang);
    applyHomepageConfig();
    renderHeroSolarRow();
    renderTourNav();
    showPlanet(Math.max(0, activePlanetIndex), true);
    renderGallery();
  }

  function init() {
    APP.setupMobileMenu();
    refreshAll();
    updateScrollDrivenAnimations();
    setupGalleryControls();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    if (els.langToggle) {
      els.langToggle.addEventListener('click', () => {
        currentLang = APP.setLang(currentLang === 'ar' ? 'en' : 'ar');
        refreshAll();
      });
    }

    // Live sync when Control Panel updates localStorage in another tab
    window.addEventListener('storage', () => {
      currentLang = APP.getLang();
      refreshAll();
    });
  }

  init();
})();
