/**
 * Iraq Telescope — Master Data Source
 * All planet properties, realistic CSS textures, default site configuration,
 * gallery items, store products, and bilingual translations live here.
 */

window.IQSTAR_DATA = (function () {
  const SUN_VISUAL = {
    id: 'sun',
    name: { ar: 'الشمس', en: 'Sun' },
    heroSize: 66,
    heroOffsetY: -12,
    surfaceBase: '#d97b24',
    atmosphereGlow: 'rgba(232, 152, 62, 0.55)',
    textureImage: 'assets/planets/sun.jpg',
    textureLayers: [
      'radial-gradient(circle at 20% 35%, rgba(255, 232, 165, 0.45) 0%, transparent 18%)'
    ]
  };

  /**
   * Single master array for the 8 planets.
   * Editing any name, stat, description, or CSS texture layer updates both
   * the Hero planetary alignment and the Scroll-Driven Tour automatically.
   */
  const PLANETS_DATA = [
    {
      id: 'mercury',
      name: { ar: 'عطارد', en: 'Mercury' },
      type: { ar: 'كوكب صخري', en: 'Terrestrial Planet' },
      description: {
        ar: 'أقرب الكواكب إلى الشمس وأصغرها حجماً، سطحه الصخري الداكن محفور بفوهات نيزكية قديمة ويفتقر إلى غلاف جوي يحتفظ بالحرارة.',
        en: 'The smallest and innermost planet of the Solar System, marked by an ancient, heavily cratered silicate crust and extreme diurnal temperature swings.'
      },
      stats: {
        diameter: { ar: '4,879 كم', en: '4,879 km' },
        dayLength: { ar: '58.6 يوماً أرضياً', en: '58.6 Earth days' },
        yearLength: { ar: '88 يوماً أرضياً', en: '88 Earth days' },
        moons: { ar: '0', en: '0' },
        temperature: { ar: '167° م (متوسط)', en: '167°C (avg)' },
        distance: { ar: '57.9 مليون كم', en: '57.9M km' }
      },
      visual: {
        heroSize: 13,
        heroOffsetY: -44,
        retrograde: false,
        hasRings: false,
        hasTiltedRing: false,
        axialTilt: 0.03,
        rotationDuration: 38,
        surfaceBase: '#7c7670',
        atmosphereGlow: 'rgba(182, 174, 165, 0.16)',
        textureImage: 'assets/planets/mercury.jpg',
        textureLayers: [],
        cloudLayers: []
      }
    },
    {
      id: 'venus',
      name: { ar: 'الزهرة', en: 'Venus' },
      type: { ar: 'كوكب صخري', en: 'Terrestrial Planet' },
      description: {
        ar: 'ألمع كواكب السماء بعد القمر، يغطيه غلاف جوي كثيف من ثاني أكسيد الكربون وسحب حمضية دوارة، ويدور حول محوره بعكس اتجاه معظم الكواكب.',
        en: 'Shrouded beneath dense, golden sulfuric acid cloud decks, Venus experiences a runaway greenhouse climate and rotates in retrograde motion.'
      },
      stats: {
        diameter: { ar: '12,104 كم', en: '12,104 km' },
        dayLength: { ar: '243 يوماً أرضياً (عكسي)', en: '243 Earth days (Retrograde)' },
        yearLength: { ar: '225 يوماً أرضياً', en: '225 Earth days' },
        moons: { ar: '0', en: '0' },
        temperature: { ar: '464° م', en: '464°C' },
        distance: { ar: '108.2 مليون كم', en: '108.2M km' }
      },
      visual: {
        heroSize: 20,
        heroOffsetY: 38,
        retrograde: true,
        hasRings: false,
        hasTiltedRing: false,
        axialTilt: 2.6,
        rotationDuration: 42,
        surfaceBase: '#cfa468',
        atmosphereGlow: 'rgba(238, 198, 128, 0.36)',
        textureImage: 'assets/planets/venus.jpg',
        textureLayers: [],
        cloudLayers: []
      }
    },
    {
      id: 'earth',
      name: { ar: 'الأرض', en: 'Earth' },
      type: { ar: 'كوكب صخري', en: 'Terrestrial Planet' },
      description: {
        ar: 'موطننا الأزرق الوحيد المعروف باحتضانه للحياة، يتميز بمحيطات سائلة تغطي ثلثي سطحه، وقارات خضراء، وغلاف جوي متوازن وسحب متحركة.',
        en: 'Our dynamic ocean world, uniquely sustaining liquid surface water, diverse continental crust, protective magnetosphere, and shifting atmospheric clouds.'
      },
      stats: {
        diameter: { ar: '12,742 كم', en: '12,742 km' },
        dayLength: { ar: '23.9 ساعة', en: '23.9 hours' },
        yearLength: { ar: '365.25 يوماً', en: '365.25 days' },
        moons: { ar: '1', en: '1' },
        temperature: { ar: '15° م', en: '15°C' },
        distance: { ar: '149.6 مليون كم', en: '149.6M km' }
      },
      visual: {
        heroSize: 21,
        heroOffsetY: -28,
        retrograde: false,
        hasRings: false,
        hasTiltedRing: false,
        axialTilt: 23.4,
        rotationDuration: 26,
        surfaceBase: '#15477e',
        atmosphereGlow: 'rgba(92, 172, 255, 0.46)',
        textureImage: 'assets/planets/earth.jpg',
        cloudImage: 'assets/planets/earth_clouds.jpg',
        textureLayers: [],
        cloudLayers: []
      }
    },
    {
      id: 'mars',
      name: { ar: 'المريخ', en: 'Mars' },
      type: { ar: 'كوكب صخري', en: 'Terrestrial Planet' },
      description: {
        ar: 'الكوكب الأحمر الغني بأكسيد الحديد، يضم أعلى قمة بركانية في المجموعة الشمسية وأخاديد شاسعة وغطاءين جليديين عند القطبين.',
        en: 'The Rusty Red Planet, sculpted by towering shield volcanoes, vast rift canyons, dark basaltic plains, and seasonal polar carbon-dioxide ice caps.'
      },
      stats: {
        diameter: { ar: '6,779 كم', en: '6,779 km' },
        dayLength: { ar: '24.6 ساعة', en: '24.6 hours' },
        yearLength: { ar: '687 يوماً أرضياً', en: '687 Earth days' },
        moons: { ar: '2', en: '2' },
        temperature: { ar: '-63° م', en: '-63°C' },
        distance: { ar: '227.9 مليون كم', en: '227.9M km' }
      },
      visual: {
        heroSize: 15,
        heroOffsetY: 46,
        retrograde: false,
        hasRings: false,
        hasTiltedRing: false,
        axialTilt: 25.2,
        rotationDuration: 28,
        surfaceBase: '#a84b2c',
        atmosphereGlow: 'rgba(226, 128, 86, 0.34)',
        textureImage: 'assets/planets/mars.jpg',
        textureLayers: [],
        cloudLayers: []
      }
    },
    {
      id: 'jupiter',
      name: { ar: 'المشتري', en: 'Jupiter' },
      type: { ar: 'عملاق غازي', en: 'Gas Giant' },
      description: {
        ar: 'أضخم كواكب المجموعة الشمسية على الإطلاق، يتكون من أحزمة سحابية متلاطمة من الهيدروجين والهيليوم وتزينه البقعة الحمراء العظيمة.',
        en: 'The colossal king of the planets, banded by turbulent ammonia cloud belts, counter-flowing jet streams, and the centuries-old Great Red Spot anticyclone.'
      },
      stats: {
        diameter: { ar: '139,820 كم', en: '139,820 km' },
        dayLength: { ar: '9.9 ساعات', en: '9.9 hours' },
        yearLength: { ar: '11.9 سنة أرضية', en: '11.9 Earth years' },
        moons: { ar: '95', en: '95' },
        temperature: { ar: '-110° م', en: '-110°C' },
        distance: { ar: '778.5 مليون كم', en: '778.5M km' }
      },
      visual: {
        heroSize: 48,
        heroOffsetY: -36,
        retrograde: false,
        hasRings: false,
        hasTiltedRing: false,
        axialTilt: 3.1,
        rotationDuration: 20,
        surfaceBase: '#cfa982',
        atmosphereGlow: 'rgba(226, 186, 138, 0.28)',
        textureImage: 'assets/planets/jupiter.jpg',
        textureLayers: [],
        cloudLayers: []
      }
    },
    {
      id: 'saturn',
      name: { ar: 'زحل', en: 'Saturn' },
      type: { ar: 'عملاق غازي', en: 'Gas Giant' },
      description: {
        ar: 'جوهرة السماء بحلقاته الجليدية المهيبة التي تمتد لمئات آلاف الكيلومترات، يتميز بكثافة أقل من كثافة الماء وأحزمة ذهبية هادئة.',
        en: 'Adorned with the most extensive icy ring system in the Solar System, Saturn is a golden gas giant with subtle atmospheric bands and a density lower than water.'
      },
      stats: {
        diameter: { ar: '116,460 كم', en: '116,460 km' },
        dayLength: { ar: '10.7 ساعات', en: '10.7 hours' },
        yearLength: { ar: '29.5 سنة أرضية', en: '29.5 Earth years' },
        moons: { ar: '146', en: '146' },
        temperature: { ar: '-140° م', en: '-140°C' },
        distance: { ar: '1.43 مليار كم', en: '1.43B km' }
      },
      visual: {
        heroSize: 40,
        heroOffsetY: 32,
        retrograde: false,
        hasRings: true,
        hasTiltedRing: false,
        axialTilt: 26.7,
        rotationDuration: 22,
        surfaceBase: '#d4b885',
        atmosphereGlow: 'rgba(232, 204, 148, 0.26)',
        textureImage: 'assets/planets/saturn.jpg',
        textureLayers: [],
        cloudLayers: []
      }
    },
    {
      id: 'uranus',
      name: { ar: 'أورانوس', en: 'Uranus' },
      type: { ar: 'عملاق جليدي', en: 'Ice Giant' },
      description: {
        ar: 'عملاق جليدي بلون فيروزي هادئ ناتج عن غاز الميثان، يدور مائلاً على جانبه تقريباً وبحركة محورية عكسية مقارنة بأغلب الكواكب.',
        en: 'A serene cyan-blue ice giant tinted by atmospheric methane, distinguished by an extreme axial tilt and retrograde spin.'
      },
      stats: {
        diameter: { ar: '50,724 كم', en: '50,724 km' },
        dayLength: { ar: '17.2 ساعة (عكسي)', en: '17.2 hours (Retrograde)' },
        yearLength: { ar: '84 سنة أرضية', en: '84 Earth years' },
        moons: { ar: '28', en: '28' },
        temperature: { ar: '-195° م', en: '-195°C' },
        distance: { ar: '2.87 مليار كم', en: '2.87B km' }
      },
      visual: {
        heroSize: 28,
        heroOffsetY: -42,
        retrograde: true,
        hasRings: false,
        hasTiltedRing: true,
        axialTilt: 97.8,
        rotationDuration: 30,
        surfaceBase: '#7ec7cf',
        atmosphereGlow: 'rgba(138, 218, 226, 0.36)',
        textureImage: 'assets/planets/uranus.jpg',
        textureLayers: [],
        cloudLayers: []
      }
    },
    {
      id: 'neptune',
      name: { ar: 'نبتون', en: 'Neptune' },
      type: { ar: 'عملاق جليدي', en: 'Ice Giant' },
      description: {
        ar: 'أبعد كواكب المجموعة الشمسية، عالم أزرق عميق تعصف به أسرع الرياح في نظامنا الشمسي مع غيوم جليدية بيضاء عالية الارتفاع.',
        en: 'The outermost known planet, a deep cobalt-blue ice giant swept by supersonic winds and streaked with bright high-altitude methane cirrus.'
      },
      stats: {
        diameter: { ar: '49,244 كم', en: '49,244 km' },
        dayLength: { ar: '16.1 ساعة', en: '16.1 hours' },
        yearLength: { ar: '164.8 سنة أرضية', en: '164.8 Earth years' },
        moons: { ar: '16', en: '16' },
        temperature: { ar: '-200° م', en: '-200°C' },
        distance: { ar: '4.50 مليار كم', en: '4.50B km' }
      },
      visual: {
        heroSize: 27,
        heroOffsetY: 28,
        retrograde: false,
        hasRings: false,
        hasTiltedRing: false,
        axialTilt: 28.3,
        rotationDuration: 26,
        surfaceBase: '#274d9e',
        atmosphereGlow: 'rgba(84, 142, 255, 0.44)',
        textureImage: 'assets/planets/neptune.jpg',
        textureLayers: [],
        cloudLayers: []
      }
    }
  ];

  const DEFAULT_SITE_CONFIG = {
    brandName: { ar: 'تلسكوب العراق', en: 'Iraq Telescope' },
    heroEyebrow: { ar: 'مرصد الرصد الفلكي العراقي', en: 'Iraqi Astronomical Observation Team' },
    heroTitle: {
      ar: 'نوافذ هادئة على أعماق السماء',
      en: 'Quiet Windows into Deep Space'
    },
    heroSubtitle: {
      ar: 'صور فلكية حقيقية يلتقطها فريق رصد عراقي من صحارى السماوة وهضاب نينوى، حيث يصفو الأفق وتنكشف تفاصيل الكواكب والسدم.',
      en: 'Astrophotography captured by an Iraqi observation team across clear desert skies, revealing planetary details and deep-sky nebulae.'
    },
    heroCta: { ar: 'ابدأ الجولة', en: 'Start the Tour' },
    tourHeading: { ar: 'جولة في النظام الشمسي', en: 'Solar System Tour' },
    galleryHeading: { ar: 'معرض الرصد الفلكي', en: 'Astrophotography Gallery' },
    gallerySubtitle: {
      ar: 'لقطات رصدية مختارة عبر تلسكوبات الفريق الميدانية، قابلة للتحديث المستمر مع كل ليلة رصد جديدة.',
      en: 'Selected field captures through our team telescopes, continuously updated after every clear night of observation.'
    },
    facebookUrl: 'https://www.facebook.com/'
  };

  const DEFAULT_GALLERY = [
    {
      id: 'obs-moon-1',
      image: 'assets/gallery/moon.jpg',
      isSample: true,
      title: { ar: 'تضاريس القمر عند التربيع الأول', en: 'Lunar Surface & Craters' },
      description: {
        ar: 'لقطة حقيقية تبرز الفوهات النيزكية والبحار القمرية بتفاصيل دقيقة عبر تلسكوب شميدت-كاسغرين.',
        en: 'High-contrast telescopic photograph revealing lunar maria, ray craters, and highland relief.'
      },
      meta: { ar: 'نموذج فلكي • رصد تلسكوبي', en: 'Sample • Telescopic Capture' }
    },
    {
      id: 'obs-orion-2',
      image: 'assets/gallery/orion.jpg',
      isSample: true,
      title: { ar: 'سديم الجبار العظيم (M42)', en: 'The Great Orion Nebula (M42)' },
      description: {
        ar: 'تراكم تعريضات ليلية يظهر قلب السديم المتوهج والسحب الغازية والنجوم الفتية.',
        en: 'Deep-sky exposure revealing the glowing ionized gas clouds and Trapezium star cluster.'
      },
      meta: { ar: 'نموذج فلكي • سديم الجبار', en: 'Sample • Orion Nebula' }
    },
    {
      id: 'obs-saturn-3',
      image: 'assets/gallery/saturn.jpg',
      isSample: true,
      title: { ar: 'زحل وفجوة كاسيني', en: 'Saturn & Cassini Division' },
      description: {
        ar: 'صورة حقيقية لكوكب زحل تبرز نظام الحلقات الجليدية وفجوة كاسيني بوضوح فائق.',
        en: 'Natural-color view of Saturn resolving the icy ring system and Cassini Division.'
      },
      meta: { ar: 'نموذج فلكي • زحل وحلقاته', en: 'Sample • Saturn Rings' }
    },
    {
      id: 'obs-jupiter-4',
      image: 'assets/gallery/jupiter.jpg',
      isSample: true,
      title: { ar: 'المشتري والبقعة الحمراء العظيمة', en: 'Jupiter & the Great Red Spot' },
      description: {
        ar: 'ظهور الأحزمة السحابية الاستوائية والعاصفة الحمراء العملاقة بتفاصيل واضحة.',
        en: 'Full-disc planetary capture showing equatorial cloud belts and the Great Red Spot.'
      },
      meta: { ar: 'نموذج فلكي • كوكب المشتري', en: 'Sample • Planetary Imaging' }
    },
    {
      id: 'obs-andromeda-5',
      image: 'assets/gallery/andromeda.jpg',
      isSample: true,
      title: { ar: 'مجرة المرأة المسلسلة (M31)', en: 'Andromeda Galaxy (M31)' },
      description: {
        ar: 'أقرب المجرات الحلزونية العملاقة إلينا على بعد 2.5 مليون سنة ضوئية في سماء خالية من التلوث الضوئي.',
        en: 'Our nearest spiral neighbor at 2.5 million light-years captured under dark skies.'
      },
      meta: { ar: 'نموذج فلكي • أعماق الفضاء', en: 'Sample • Deep Space' }
    }
  ];

  const DEFAULT_PRODUCTS = [
    {
      id: 'prod-dob-8',
      image: 'assets/product-telescope.svg',
      category: { ar: 'تلسكوبات', en: 'Telescopes' },
      name: { ar: 'تلسكوب دبسوني عاكس 8 بوصة', en: '8-inch Dobsonian Reflector' },
      summary: {
        ar: 'بصريات دقيقة لجمع الضوء، مثالي لرصد السدم والمجرات والكواكب.',
        en: 'High-aperture parabolic optics ideal for nebulae, galaxies, and planets.'
      },
      specs: {
        ar: 'قطر المرآة: 203 مم | البعد البؤري: 1200 مم (f/5.9) | يتضمن عدستين 25مم و10مم ومنظار بحث 9x50.',
        en: 'Aperture: 203mm | Focal Length: 1200mm (f/5.9) | Includes 25mm & 10mm Plossl eyepieces and 9x50 finderscope.'
      },
      price: '680,000 د.ع',
      priceEn: '$520',
      inStock: true
    },
    {
      id: 'prod-eyepiece-14',
      image: 'assets/product-eyepiece.svg',
      category: { ar: 'عدسات عينية', en: 'Eyepieces' },
      name: { ar: 'عدسة عينية عريضة الزاوية 14 مم (82°)', en: '14mm Ultra-Wide Eyepiece (82°)' },
      summary: {
        ar: 'مجال رؤية واسع ومريح للعين مطلي بطبقات متعددة مضادة للانعكاس.',
        en: 'Expansive 82-degree apparent field with multi-coated high-contrast glass.'
      },
      specs: {
        ar: 'القطر: 1.25 بوصة | راحة العين: 15 مم | محكمة الإغلاق بالنيتروجين لمنع الضباب الداخلي.',
        en: 'Barrel: 1.25" | Eye Relief: 15mm | Nitrogen-purged waterproof housing with twist-up eyecup.'
      },
      price: '145,000 د.ع',
      priceEn: '$110',
      inStock: true
    },
    {
      id: 'prod-solar-filter',
      image: 'assets/product-filter.svg',
      category: { ar: 'فلاتر رصد', en: 'Filters' },
      name: { ar: 'فلتر رصد شمسي آمن ISO 12312-2', en: 'Safety Solar Filter ISO 12312-2' },
      summary: {
        ar: 'مخصص لرصد البقع الشمسية وحالات الكسوف بأمان تام على العين والعدسة.',
        en: 'Certified front-aperture film filter for safe sunspot and eclipse observation.'
      },
      specs: {
        ar: 'كثافة بصرية OD 5.0 | إطار ألمنيوم مبطن | يناسب أنابيب 90مم إلى 130مم.',
        en: 'Optical Density: OD 5.0 | Felt-lined aluminum cell | Fits 90mm–130mm optical tubes.'
      },
      price: '65,000 د.ع',
      priceEn: '$50',
      inStock: true
    },
    {
      id: 'prod-tracker-mount',
      image: 'assets/product-mount.svg',
      category: { ar: 'حوامل تتبع', en: 'Mounts' },
      name: { ar: 'متعقب نجوم محمول للتصوير الفلكي', en: 'Portable Equatorial Star Tracker' },
      summary: {
        ar: 'يعوض دوران الأرض لالتقاط صور مجرات وسدم بتعريض طويل بدون اهتزاز.',
        en: 'Compensates for Earth rotation to capture pinpoint long-exposure deep-sky photos.'
      },
      specs: {
        ar: 'حمولة قصوى: 5 كغم | منظار قطبي مضيء مدمج | يعمل ببطارية USB-C حتى 24 ساعة.',
        en: 'Max Payload: 5 kg | Built-in illuminated polar scope | USB-C power up to 24h.'
      },
      price: '490,000 د.ع',
      priceEn: '$375',
      inStock: true
    },
    {
      id: 'prod-star-chart',
      image: 'assets/product-chart.svg',
      category: { ar: 'أطالس وأدلة', en: 'Star Charts' },
      name: { ar: 'خريطة السماء الدوارة لخط عرض العراق', en: 'Iraq Latitude Planisphere Star Chart' },
      summary: {
        ar: 'خريطة ليلية مقاومة للرطوبة تساعدك على تحديد الكوكبات طوال العام.',
        en: 'Weather-resistant rotating star wheel calibrated for 30°–36°N skies.'
      },
      specs: {
        ar: 'معايرة لخط عرض 33° شمالاً | طباعة ثنائية اللغة (عربي/إنكليزي) واضحة تحت الضوء الأحمر.',
        en: 'Calibrated for 33°N | Bilingual constellation labels legible under red-light flashlights.'
      },
      price: '25,000 د.ع',
      priceEn: '$19',
      inStock: true
    }
  ];

  const I18N = {
    ar: {
      navPlanets: 'الكواكب',
      navStore: 'المتجر',
      navGallery: 'المعرض',
      navAdmin: 'لوحة التحكم',
      navHome: 'الرئيسية',
      langSwitch: 'EN',
      langSwitchLabel: 'التبديل إلى اللغة الإنجليزية',
      menuToggle: 'القائمة',
      heroAlignHint: 'مرر للأسفل لاصطفاف الكواكب',
      heroAlignedLabel: 'مدار الاصطفاف',
      tourBadge: 'جولة كوكبية',
      statDiameter: 'القطر',
      statDay: 'طول اليوم',
      statYear: 'طول السنة',
      statMoons: 'عدد الأقمار',
      statTemp: 'متوسط الحرارة',
      statDist: 'البعد عن الشمس',
      sampleBadge: 'نموذج',
      prevSlide: 'السابق',
      nextSlide: 'التالي',
      galleryKeyboardHint: 'اضغط على أي صورة لتدوير البطاقة وعرض تفاصيلها، أو استخدم أسهم التوجيه ولوحة المفاتيح',
      galleryFlipBack: 'العودة للصورة',
      footerRights: 'تلسكوب العراق — رصد فلكي عربي',
      footerFacebook: 'تابعنا على فيسبوك',
      footerControlLink: 'إدارة الموقع من لوحة التحكم',
      // Store
      storeEyebrow: 'معدات الرصد الفلكي',
      storeTitle: 'متجر تلسكوب العراق',
      storeSubtitle: 'أدوات ومعدات منتقاة ومختبرة ميدانياً من قبل فريق الرصد. اضغط على أي بطاقة لتدويرها وعرض المواصفات الكاملة.',
      storeFilterAll: 'الكل',
      storeFlipHint: 'اضغط لعرض التفاصيل',
      storeFlipBack: 'العودة للصورة',
      storeSpecsLabel: 'المواصفات والتفاصيل',
      storeInStock: 'متوفر',
      storeOutStock: 'نفد مؤقتاً',
      storeOrderBtn: 'طلب أو استفسار',
      storeModalTitle: 'استفسار عن المنتج',
      storeModalClose: 'إغلاق',
      storeModalNote: 'يمكنك تأكيد الطلب أو الاستفسار عن التوصيل لجميع المحافظات عبر مراسلتنا مباشرة على صفحة الفيسبوك أو نسخ ملخص الطلب.',
      storeCopyOrder: 'نسخ تفاصيل الطلب',
      storeCopied: 'تم نسخ تفاصيل الطلب',
      storeOpenFb: 'مراسلة عبر فيسبوك',
      // Admin
      adminEyebrow: 'إدارة المحتوى المباشرة',
      adminTitle: 'لوحة تحكم تلسكوب العراق',
      adminSubtitle: 'تحكم بالصفحة الأولى، أضف صوراً رصدية جديدة فوراً، وأدر منتجات المتجر. تُحفظ التغييرات محلياً وتنعكس مباشرة على الموقع.',
      adminPreviewHome: 'معاينة الصفحة الأولى',
      adminPreviewStore: 'معاينة المتجر',
      adminTabHome: 'إعدادات الصفحة الأولى',
      adminTabGallery: 'المعرض والصور الرصدية',
      adminTabStore: 'إدارة المتجر',
      adminTabBackup: 'النسخ الاحتياطي والاستعادة',
      adminSavedToast: 'تم الحفظ وتحديث الموقع بنجاح',
      adminResetConfirm: 'هل أنت متأكد من استعادة جميع البيانات الافتراضية؟ سيتم حذف التعديلات المخصصة.',
      adminDeleteConfirm: 'هل تريد حذف هذا العنصر؟'
    },
    en: {
      navPlanets: 'Planets',
      navStore: 'Store',
      navGallery: 'Gallery',
      navAdmin: 'Dashboard',
      navHome: 'Home',
      langSwitch: 'عربي',
      langSwitchLabel: 'Switch to Arabic',
      menuToggle: 'Menu',
      heroAlignHint: 'Scroll down to align the planets',
      heroAlignedLabel: 'Alignment Axis',
      tourBadge: 'Planetary Tour',
      statDiameter: 'Diameter',
      statDay: 'Day Length',
      statYear: 'Year Length',
      statMoons: 'Moons',
      statTemp: 'Avg. Temperature',
      statDist: 'Distance from Sun',
      sampleBadge: 'Sample',
      prevSlide: 'Previous',
      nextSlide: 'Next',
      galleryKeyboardHint: 'Click any photo card to rotate and reveal details, or use buttons and arrow keys to browse',
      galleryFlipBack: 'Back to photo',
      footerRights: 'Iraq Telescope — Astronomical Observation',
      footerFacebook: 'Follow us on Facebook',
      footerControlLink: 'Manage site via Dashboard',
      // Store
      storeEyebrow: 'Astronomical Gear',
      storeTitle: 'Iraq Telescope Store',
      storeSubtitle: 'Field-tested optics and astrophotography gear curated by our observation team. Click any card to rotate and inspect full specifications.',
      storeFilterAll: 'All',
      storeFlipHint: 'Click to flip & inspect',
      storeFlipBack: 'Back to front',
      storeSpecsLabel: 'Technical Specifications',
      storeInStock: 'In Stock',
      storeOutStock: 'Out of Stock',
      storeOrderBtn: 'Order / Inquire',
      storeModalTitle: 'Product Inquiry',
      storeModalClose: 'Close',
      storeModalNote: 'Confirm your order or ask about nationwide shipping by messaging our Facebook page or copying the order summary below.',
      storeCopyOrder: 'Copy Order Summary',
      storeCopied: 'Order summary copied',
      storeOpenFb: 'Message on Facebook',
      // Admin
      adminEyebrow: 'Live Content Management',
      adminTitle: 'Iraq Telescope Control Panel',
      adminSubtitle: 'Manage the homepage copy, publish tonight’s astrophotography directly to the front page, and curate store products. Changes apply immediately.',
      adminPreviewHome: 'View Home Page',
      adminPreviewStore: 'View Store',
      adminTabHome: 'Homepage Settings',
      adminTabGallery: 'Gallery & Observations',
      adminTabStore: 'Store Products',
      adminTabBackup: 'Backup & Reset',
      adminSavedToast: 'Saved and synced to site',
      adminResetConfirm: 'Reset all site data back to defaults? Custom uploads and edits will be removed.',
      adminDeleteConfirm: 'Delete this item?'
    }
  };

  return {
    SUN_VISUAL,
    PLANETS_DATA,
    DEFAULT_SITE_CONFIG,
    DEFAULT_GALLERY,
    DEFAULT_PRODUCTS,
    I18N
  };
})();
