import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'mls-v1',
  updatedAt: '2026-12-30T12:00:00.000Z',
  theme: {
    primaryColor: '#409444',
    primaryDarkColor: '#264D28',
    accentColor: '#6BBF59',
    lightGreenColor: '#DCE6DD',
    darkSurfaceColor: '#0D141A',
    darkCardColor: '#17222B',
  },
  business: {
    businessName: 'Millers Land Services',
    shortName: 'Millers Land Services',
    brandMonogram: 'MLS',
    ownerName: 'Max Miller',
    assistantName: 'Milla',
    primaryKeyword: {
      en: 'Land Clearing, Grading & Site Services',
      es: 'Limpieza de Terrenos, Nivelación y Excavación',
    },
    cityState: 'St. Petersburg, FL',
    serviceArea:
      'St. Petersburg, Clearwater, Tampa, Pinellas Park, Largo, Seminole, Gulfport & Greater Tampa Bay Area',
    serviceCities: [
      'St. Petersburg, FL',
      'Clearwater, FL',
      'Tampa, FL',
      'Pinellas Park, FL',
      'Largo, FL',
      'Seminole, FL',
    ],
    phone: '(727) 580-3320',
    phoneHref: 'tel:+17275803320',
    email: 'millerslandservices@icloud.com',
    operatingHours: {
      en: 'Monday – Sunday · 7:00 AM – 7:00 PM',
      es: 'Lunes – Domingo · 7:00 AM – 7:00 PM',
    },
    googleRating: 4.8,
    googleReviewCount: 26,
    googleRatingLabel: {
      en: '4.8★ Google Rated · 150+ Projects Completed · Open 7 Days',
      es: '4.8★ en Google · 150+ Proyectos Completados · Abierto 7 Días',
    },
    logoUrl: '/assets/mls/logo.jpg',
    heroImageUrl: '/assets/mls/hero.jpg',
    assistantAvatarUrl: '/assets/mls/milla-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 650,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential yard cleanup, junk hauling, rock beds & grading',
        subtitleEs: 'Limpieza residencial, retiro de escombros, grava y nivelación',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Lot clearing, skid steer grading, sod prep & debris removal',
        subtitleEs: 'Desmonte de lote, nivelación con skid steer, césped y acarreo',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full-acre clearing, excavation, demolition & drainage work',
        subtitleEs: 'Limpieza de 1 acre, excavación, demolición y drenaje',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Multi-acre earthwork, site prep, heavy hauling & dumpsters',
        subtitleEs: 'Movimiento de tierra amplio, preparación y acarreo pesado',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Volume discount · Commercial & large-parcel site development',
        subtitleEs: 'Descuento por volumen · Sitios comerciales y parcelas grandes',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Site Cleanup, Hauling & Yard Prep',
        labelEs: 'Limpieza de Sitio, Acarreo y Jardín',
        descriptionEn: 'Debris removal, rock/gravel installation, light brush & dumpster hauling',
        descriptionEs: 'Retiro de escombros, grava decorativa, maleza ligera y acarreo',
        fixedRates: {
          '0.25': [650, 1100],
          '0.50': [1050, 1650],
          '1.00': [1650, 2500],
          '2.00': [3100, 4600],
        },
        perAcreRange: [1400, 2100],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Land Clearing, Grading & Excavation',
        labelEs: 'Desmonte, Nivelación y Excavación',
        descriptionEn: 'Skid steer dirt work, tree removal, drainage grading & trenching',
        descriptionEs: 'Movimiento de tierra, tala de árboles, nivelado y zanjado',
        fixedRates: {
          '0.25': [1100, 1750],
          '0.50': [1750, 2750],
          '1.00': [2850, 4250],
          '2.00': [5200, 7600],
        },
        perAcreRange: [2200, 3250],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Full Demolition, Earthwork & Landscaping',
        labelEs: 'Demolición, Terracería y Paisajismo',
        descriptionEn: 'Structure demo, heavy debris hauling, full site prep, sod & hardscaping',
        descriptionEs: 'Demolición de estructuras, acarreo pesado, césped y hardscaping',
        fixedRates: {
          '0.25': [1700, 2650],
          '0.50': [2650, 4100],
          '1.00': [4200, 6400],
          '2.00': [7600, 11500],
        },
        perAcreRange: [3250, 4900],
      },
    ],
    addons: [
      {
        id: 'hauling-dumpster',
        icon: 'truck',
        price: 550,
        labelEn: 'Hauling, Junk Removal & Dumpster Rental',
        labelEs: 'Acarreo, Basura y Renta de Contenedor',
        descriptionEn: 'Fast haul-away of construction debris, dirt, pavers, rock & yard waste',
        descriptionEs: 'Retiro rápido de escombros, tierra, adoquines, grava y desechos',
      },
      {
        id: 'sod-turf',
        icon: 'shovel',
        price: 850,
        labelEn: 'Sod, Artificial Turf & Rock/Gravel Finish',
        labelEs: 'Césped Natural, Sintético y Grava',
        descriptionEn: 'Finish-grade lawn prep, sod or turf install, and bordered rock beds',
        descriptionEs: 'Preparación final, instalación de césped y camas de piedra decorativa',
      },
      {
        id: 'demolition-storm',
        icon: 'wrench',
        price: 950,
        labelEn: 'Demolition & Priority Storm Clean-Up',
        labelEs: 'Demolición y Limpieza por Tormenta',
        descriptionEn: 'Small structure teardown, downed trees, and emergency debris clearing',
        descriptionEs: 'Demolición de estructuras menores, árboles caídos y emergencia',
      },
      {
        id: 'tree-brush',
        icon: 'disc',
        price: 650,
        labelEn: 'Tree Removal & Overgrown Brush Clearing',
        labelEs: 'Retiro de Árboles y Desbroce de Maleza',
        descriptionEn: 'Hazard tree removal, trimming & overgrown vegetation management',
        descriptionEs: 'Tala de árboles peligrosos y control de vegetación densa',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: '4.8★ Google Rated · 150+ Projects · Greater Tampa Bay',
        es: '4.8★ en Google · 150+ Proyectos · Gran Área de Tampa Bay',
      },
      licensedLabel: {
        en: '4.8★ Google Rated · 26 Reviews',
        es: '4.8★ en Google · 26 Reseñas',
      },
      spanishBadge: {
        en: 'Open 7 Days · Residential & Commercial',
        es: 'Abierto 7 Días · Residencial y Comercial',
      },
      subheadline: {
        en: 'Get your land right with Millers Land Services. Based in St. Petersburg and serving Clearwater, Tampa & the Greater Tampa Bay area with land clearing, excavation, grading, demolition, hauling, junk removal, dumpster rentals, sod, hardscaping, artificial turf, and rock or gravel installation.',
        es: 'Prepara tu terreno con Millers Land Services. Con base en St. Petersburg y sirviendo a Clearwater, Tampa y todo Tampa Bay con limpieza de terrenos, excavación, nivelación, demolición, acarreo, retiro de escombros, renta de contenedores, césped, hardscaping, grama sintética y grava decorativa.',
      },
      ctaEstimate: {
        en: 'Calculate Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (727) 580-3320',
        es: 'Llamar al (727) 580-3320',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Atendiendo en',
      },
      formTitle: {
        en: 'Get Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Open Mon – Sun · 7:00 AM – 7:00 PM · Call (727) 580-3320 for fast scheduling.',
        es: 'Abierto Lun – Dom · 7:00 AM – 7:00 PM · Llama al (727) 580-3320 para agendar.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Budget Planning · St. Petersburg & Greater Tampa Bay',
        es: 'Estimado Instantáneo · St. Petersburg y Todo Tampa Bay',
      },
      title: {
        en: 'Land Clearing, Earthwork & Outdoor Estimator',
        es: 'Calculadora de Desmonte, Excavación y Paisajismo',
      },
      subtitle: {
        en: 'Get a quick ballpark range for land clearing, grading, excavation, demolition, hauling, junk removal, dumpster rentals, sod, and decorative rock installation.',
        es: 'Obtén un rango estimado rápido para limpieza de terrenos, nivelación, excavación, demolición, acarreo, retiro de escombros, contenedores, césped y piedra decorativa.',
      },
      bulkDiscountBadge: {
        en: 'Volume Discount (5+ Acres)',
        es: 'Descuento por Volumen (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Final pricing is confirmed after a free, no-obligation on-site estimate reviewing access, materials, haul distance, and project scope.',
        es: 'Cifras preliminares de referencia. El precio exacto se confirma tras una visita gratuita sin compromiso evaluando acceso, materiales, acarreo y alcance.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free On-Site Estimate',
        es: 'Agenda Tu Estimado Gratis en Sitio',
      },
      lockFormSubtitle: {
        en: 'Send this estimate directly to Max Miller & the Millers Land Services crew.',
        es: 'Envía este estimado directo a Max Miller y al equipo de Millers Land Services.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sun · 7:00 AM – 7:00 PM · Tampa Bay Area',
        es: 'Lun – Dom · 7:00 AM – 7:00 PM · Área de Tampa Bay',
      },
      title: {
        en: 'Schedule a Free On-Site Walkthrough',
        es: 'Agenda Tu Visita Gratis en Sitio',
      },
      subtitle: {
        en: 'Pick a convenient day and arrival window — 7 days a week — so Max Miller can inspect your property and deliver a clear, honest written estimate.',
        es: 'Elige un día y horario conveniente — los 7 días de la semana — para que Max Miller evalúe tu propiedad y te entregue un estimado claro y honesto.',
      },
    },
    services: {
      kicker: {
        en: '150+ Projects · Excavators, Skid Steers & Hauling Fleet',
        es: '150+ Proyectos · Excavadoras, Skid Steers y Camiones',
      },
      title: {
        en: 'Quality Solutions for All Your Land Needs',
        es: 'Soluciones Profesionales Para Todo Tu Terreno',
      },
      subtitle: {
        en: 'From raw lot clearing and beachfront demolition to backyard grading, debris hauling, sod, hardscaping, and rock beds — one dependable crew gets it done right.',
        es: 'Desde limpieza de lotes y demolición costera hasta nivelación residencial, acarreo de escombros, césped, hardscaping y grava — un solo equipo confiable.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Field Work · St. Petersburg, Clearwater & Tampa',
        es: 'Trabajos Reales · St. Petersburg, Clearwater y Tampa',
      },
      title: {
        en: 'Recent Land Clearing, Demo & Outdoor Projects',
        es: 'Proyectos Recientes de Desmonte, Demolición y Exteriores',
      },
      subtitle: {
        en: 'Twelve real jobsite photos featuring coastal beachfront grading, structure demolition, heavy dump trailer hauling, wooded lot clearing, trenching, and finished rock beds.',
        es: 'Doce fotografías reales de obra mostrando nivelación costera, demolición, acarreo en remolque de volteo, limpieza de lotes, zanjado y camas de grava terminadas.',
      },
    },
    reviews: {
      kicker: {
        en: 'Google Reviews · St. Petersburg & Greater Tampa Bay',
        es: 'Reseñas de Google · St. Petersburg y Tampa Bay',
      },
      title: {
        en: 'What Our Tampa Bay Clients Say',
        es: 'Lo Que Dicen Nuestros Clientes en Tampa Bay',
      },
      subtitle: {
        en: 'Real feedback from homeowners and commercial clients who trusted Max Miller and the Millers Land Services team for hauling, dirt removal, grading, and property transformations.',
        es: 'Opiniones reales de propietarios y clientes comerciales que confiaron en Max Miller y el equipo de Millers Land Services para acarreo, nivelación y transformación de propiedades.',
      },
      leaveReviewNote: {
        en: 'Rated 4.8★ across 26 Google reviews — call (727) 580-3320 for your free estimate.',
        es: 'Calificados con 4.8★ en 26 reseñas de Google — llama al (727) 580-3320 para tu estimado gratis.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Services, Hauling & Landscaping FAQ',
        es: 'Preguntas Sobre Limpieza, Acarreo y Paisajismo',
      },
      subtitle: {
        en: 'Quick answers about our service area, free estimates, equipment fleet, permitting guidance, storm cleanup priority, and recurring maintenance.',
        es: 'Respuestas rápidas sobre nuestra área de cobertura, estimados gratis, maquinaria, permisos, atención a tormentas y mantenimiento continuo.',
      },
    },
    footer: {
      tagline: {
        en: 'Millers Land Services — Professional land clearing, earthwork, grading, demolition, hauling, junk removal, dumpster rentals & outdoor landscaping across St. Petersburg & Greater Tampa Bay.',
        es: 'Millers Land Services — Limpieza de terrenos, movimiento de tierra, nivelación, demolición, acarreo, retiro de escombros, contenedores y paisajismo en St. Petersburg y Tampa Bay.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Milla with Millers Land Services in St. Petersburg, FL. Ask me about land clearing, grading, demolition, hauling, sod, rock beds, ballpark pricing, or book a free walkthrough!",
      welcomeEs:
        '¡Hola! Soy Milla de Millers Land Services en St. Petersburg, FL. Pregúntame sobre limpieza de terrenos, nivelación, demolición, acarreo, césped, grava, precios estimados o agenda una visita gratis.',
      extraInstructions:
        'You are Milla, the friendly bilingual virtual assistant for Millers Land Services, based in St. Petersburg, FL and serving the Greater Tampa Bay area (St. Petersburg, Clearwater, Tampa, Pinellas Park, Largo, Seminole, Gulfport) as well as Central and South Florida projects. Owner/Operator: Max Miller (and crew including Maverick). Address: 7901 4th Street North, Suite 300, St. Petersburg, FL 33702. Phone: (727) 580-3320. Email: millerslandservices@icloud.com. Hours: Monday – Sunday, 7:00 AM – 7:00 PM (Open 7 days a week!). Rating: 4.8 stars on Google across 26 reviews, 150+ projects completed. Google Business: https://share.google/vHWMXV1y2dSLpc1kQ. Facebook: https://www.facebook.com/profile.php?id=61578610290635. Instagram: https://www.instagram.com/millerlandservices/. Google Maps: https://www.google.com/maps/search/?api=1&query=7901+4th+St+N+Suite+300+St+Petersburg+FL+33702. IMPORTANT: Never mention or link to millerslandservices.net — this website replaces it. Core Services: (1) Land Prep & Clearing (demolition, site clean-ups, land clearing, tree removal, storm clean-ups), (2) Earthwork & Grading (grading, excavation, dirt work, skid steer services, trenching), (3) Hauling & Disposal (hauling, junk removal, dumpster rentals, debris/dirt/rock/gravel removal), (4) Landscaping & Outdoor Solutions (sod installation, hardscaping, artificial turf, rock & gravel installation, edging), (5) Tree & Vegetation Management (hazard trees, overgrown lots, brush clearing), (6) Demolition & Clean-Up (small structures to full site teardowns, emergency storm debris prioritized). Equipment: Skid steers (Kubota SVL), excavators, hauling trucks, and dump trailers. Pricing ballpark: Minimum mobilization $650; 1/4 acre ~$650–$2,650, 1/2 acre ~$1,050–$4,100, 1 acre ~$1,650–$6,400, 2 acres ~$3,100–$11,500, 5+ acres receive a 12% volume discount. Free, no-obligation estimates! IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.',
    },
  },
  services: [
    {
      id: 'land-prep-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Prep & Clearing',
      titleEs: 'Preparación y Limpieza de Terrenos',
      summaryEn:
        'From raw land to construction-ready sites — demolition, site clean-ups, lot clearing, tree removal, and storm clean-ups handled efficiently and safely.',
      summaryEs:
        'De terreno baldío a sitio listo para construir — demolición, limpieza de lotes, retiro de árboles y limpieza por tormentas con eficiencia y seguridad.',
      highlightsEn: [
        'Full lot clearing & site prep for builds',
        'Tree removal & overgrown brush clearing',
        'Fast residential & commercial clean-ups',
      ],
      highlightsEs: [
        'Desmonte completo y preparación para obra',
        'Tala de árboles y control de maleza densa',
        'Limpieza rápida residencial y comercial',
      ],
    },
    {
      id: 'earthwork-grading',
      number: '02',
      icon: 'shovel',
      titleEn: 'Earthwork, Grading & Excavation',
      titleEs: 'Terracería, Nivelación y Excavación',
      summaryEn:
        'Precision grading, excavation, trenching, dirt work, and skid steer services to shape and level your land for proper drainage, construction, or landscaping.',
      summaryEs:
        'Nivelación precisa, excavación, zanjado, movimiento de tierra y servicios con minicargador (skid steer) para drenaje, construcción o paisajismo.',
      highlightsEn: [
        'Skid steer grading & backyard leveling',
        'Utility trenching & drainage re-sloping',
        'Dirt removal, fill spread & compaction',
      ],
      highlightsEs: [
        'Nivelación con skid steer y patios traseros',
        'Zanjado de servicios y pendientes de drenaje',
        'Retiro de tierra, relleno y compactación',
      ],
    },
    {
      id: 'hauling-disposal',
      number: '03',
      icon: 'layers',
      titleEn: 'Hauling, Junk Removal & Dumpsters',
      titleEs: 'Acarreo, Retiro de Escombros y Contenedores',
      summaryEn:
        'If it needs to be moved, we can haul it. Fast hauling, junk removal, dumpster rentals, construction debris, dirt, rock, gravel, pavers, and yard waste disposal.',
      summaryEs:
        'Si necesita moverse, lo acarreamos. Acarreo rápido, retiro de basura, renta de contenedores, escombros de obra, tierra, grava, adoquines y restos vegetales.',
      highlightsEn: [
        'Construction debris, dirt, rock & paver hauling',
        'Dumpster rentals & full junk removal',
        'Fast delivery & stress-free disposal',
      ],
      highlightsEs: [
        'Acarreo de escombros, tierra, grava y adoquines',
        'Renta de contenedores y retiro integral',
        'Entrega rápida y disposición sin complicaciones',
      ],
    },
    {
      id: 'demolition-cleanup',
      number: '04',
      icon: 'wrench',
      titleEn: 'Demolition & Site Clean-Up',
      titleEs: 'Demolición y Limpieza de Obras',
      summaryEn:
        'Safe, efficient teardown for small structures, coastal properties, and larger commercial sites — including full post-demo cleanup and debris load-out.',
      summaryEs:
        'Demolición segura y eficiente de estructuras menores, propiedades costeras y sitios comerciales — incluyendo limpieza completa y retiro de escombros.',
      highlightsEn: [
        'Coastal & residential structure teardowns',
        'Concrete, block & debris loading via skid steer',
        'Permit guidance & regulation-compliant disposal',
      ],
      highlightsEs: [
        'Demolición residencial y costera',
        'Carga de concreto y bloque con skid steer',
        'Guía con permisos y disposición regulada',
      ],
    },
    {
      id: 'tree-vegetation',
      number: '05',
      icon: 'cloud-lightning',
      titleEn: 'Tree Management & Storm Clean-Up',
      titleEs: 'Árboles y Limpieza por Tormentas',
      summaryEn:
        'Keep your property safe and clean with hazard tree removal, brush clearing, and prioritized emergency storm debris recovery across Tampa Bay.',
      summaryEs:
        'Mantén tu propiedad segura y despejada con retiro de árboles de riesgo, desbroce y atención prioritaria de emergencia por tormentas en Tampa Bay.',
      highlightsEn: [
        'Emergency storm clean-ups prioritized',
        'Hazard tree & limb removal services',
        'One-time jobs & recurring upkeep contracts',
      ],
      highlightsEs: [
        'Limpieza urgente por tormentas con prioridad',
        'Retiro de árboles peligrosos y ramas',
        'Servicios puntuales o mantenimiento continuo',
      ],
    },
    {
      id: 'landscaping-outdoor',
      number: '06',
      icon: 'wheat',
      titleEn: 'Landscaping & Outdoor Solutions',
      titleEs: 'Paisajismo y Soluciones Exteriores',
      summaryEn:
        'Transform your outdoor space with sod installation, hardscaping, artificial turf, steel-edged rock and gravel beds, and curb-appeal finishing.',
      summaryEs:
        'Transforma tus exteriores con instalación de césped natural, hardscaping, grama sintética, camas de grava con borde metálico y acabados de fachada.',
      highlightsEn: [
        'Sod installation & artificial turf',
        'Decorative rock, gravel & landscape edging',
        'Hardscaping & durable outdoor finishes',
      ],
      highlightsEs: [
        'Instalación de césped natural y sintético',
        'Piedra decorativa, grava y bordes de jardín',
        'Hardscaping y acabados exteriores duraderos',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'mls-photo-01',
      url: '/assets/mls/work-01.jpg',
      titleEn: 'Coastal Beachfront Grading',
      titleEs: 'Nivelación Costera Frente al Mar',
      locationEn: 'Tampa Bay Coast, FL · Earthwork',
      locationEs: 'Costa de Tampa Bay, FL · Terracería',
      captionEn:
        'Kubota tracked skid steer grading coastal sand and preparing shoreline rock armor under Florida palms.',
      captionEs:
        'Minicargador Kubota sobre orugas nivelando arena costera y preparando el terreno junto al escollerado.',
    },
    {
      id: 'mls-photo-02',
      url: '/assets/mls/work-02.jpg',
      titleEn: 'Waterfront Structure Demolition',
      titleEs: 'Demolición de Estructura Costera',
      locationEn: 'Pinellas County, FL · Demolition',
      locationEs: 'Condado de Pinellas, FL · Demolición',
      captionEn:
        'Kubota SVL 75-2 safely dismantling a coastal structure and sorting concrete block and roofing debris.',
      captionEs:
        'Kubota SVL 75-2 realizando demolición controlada en la costa y separando escombros de bloque y techo.',
    },
    {
      id: 'mls-photo-03',
      url: '/assets/mls/work-03.jpg',
      titleEn: 'Coastal Demo & Debris Load-Out',
      titleEs: 'Demolición y Carga de Escombros',
      locationEn: 'Tampa Bay Coast, FL · Hauling',
      locationEs: 'Costa de Tampa Bay, FL · Acarreo',
      captionEn:
        'Heavy grapple equipment stacking structural block, lumber, and framing debris for rapid haul-away.',
      captionEs:
        'Equipo pesado con pinza apilando bloque, madera y escombros estructurales para retiro rápido.',
    },
    {
      id: 'mls-photo-04',
      url: '/assets/mls/work-04.jpg',
      titleEn: 'Beachfront Lot Prep & Finish Grade',
      titleEs: 'Preparación y Nivelado Final en Playa',
      locationEn: 'Gulf Coast, FL · Site Prep',
      locationEs: 'Costa del Golfo, FL · Preparación',
      captionEn:
        'Tracked coastal parcel cleared and rough-graded smoothly along the seawall rock line for next-phase work.',
      captionEs:
        'Parcela costera despejada y nivelada a lo largo de la línea de protección para la siguiente etapa.',
    },
    {
      id: 'mls-photo-05',
      url: '/assets/mls/work-05.jpg',
      titleEn: 'Commercial Lot Clearing & Clean-Up',
      titleEs: 'Limpieza de Lote Comercial y Escombros',
      locationEn: 'St. Petersburg, FL · Clean-Up',
      locationEs: 'St. Petersburg, FL · Limpieza',
      captionEn:
        'Tracked skid steer and dump trailer clearing heavy structural debris behind commercial perimeter fencing.',
      captionEs:
        'Minicargador y remolque de volteo retirando escombros pesados en área comercial cercada.',
    },
    {
      id: 'mls-photo-06',
      url: '/assets/mls/work-06.jpg',
      titleEn: 'Heavy Dump Trailer Hauling',
      titleEs: 'Acarreo en Remolque de Volteo',
      locationEn: 'Greater Tampa Bay, FL · Hauling',
      locationEs: 'Área de Tampa Bay, FL · Acarreo',
      captionEn:
        'Tarped heavy-duty dump trailer loaded cleanly and ready for fast disposal of demolition and yard debris.',
      captionEs:
        'Remolque de volteo pesado cubierto con lona, listo para traslado rápido de escombros y desechos.',
    },
    {
      id: 'mls-photo-07',
      url: '/assets/mls/work-07.jpg',
      titleEn: 'Wooded Lot & Brush Clearing',
      titleEs: 'Desmonte de Lote con Vegetación',
      locationEn: 'St. Petersburg, FL · Clearing',
      locationEs: 'St. Petersburg, FL · Desmonte',
      captionEn:
        'Overgrown residential oak lot opened up, cleared of brush, and leveled cleanly while preserving mature canopy trees.',
      captionEs:
        'Terreno residencial despejado de maleza y nivelado conservando los árboles maduros de sombra.',
    },
    {
      id: 'mls-photo-08',
      url: '/assets/mls/work-08.jpg',
      titleEn: 'Backyard Grading & Poolside Prep',
      titleEs: 'Nivelación de Patio y Área de Alberca',
      locationEn: 'Clearwater, FL · Grading',
      locationEs: 'Clearwater, FL · Nivelación',
      captionEn:
        'Residential backyard stripped, leveled, and compacted right beside the pool patio for sod, turf, or pavers.',
      captionEs:
        'Patio residencial despejado y nivelado junto a la alberca, listo para césped natural, sintético o adoquín.',
    },
    {
      id: 'mls-photo-09',
      url: '/assets/mls/work-09.jpg',
      titleEn: 'Commercial Earthwork & Rut Repair',
      titleEs: 'Terracería Comercial y Nivelado',
      locationEn: 'Tampa, FL · Earthwork',
      locationEs: 'Tampa, FL · Movimiento de Tierra',
      captionEn:
        'Fresh fill dirt delivered, spread, and smoothly contoured to restore damaged turf alongside a commercial building.',
      captionEs:
        'Relleno de tierra entregado, extendido y nivelado para restaurar el terreno junto a edificio comercial.',
    },
    {
      id: 'mls-photo-10',
      url: '/assets/mls/work-10.jpg',
      titleEn: 'Utility & Drainage Trenching',
      titleEs: 'Zanjado de Drenaje y Servicios',
      locationEn: 'St. Petersburg, FL · Excavation',
      locationEs: 'St. Petersburg, FL · Excavación',
      captionEn:
        'Precision residential excavation trenching marked with safety cones and tape for clean underground line work.',
      captionEs:
        'Excavación residencial de zanja para drenaje y tubería subterránea señalizada con conos de seguridad.',
    },
    {
      id: 'mls-photo-11',
      url: '/assets/mls/work-11.jpg',
      titleEn: 'Decorative Rock & Gravel Curb Appeal',
      titleEs: 'Piedra Decorativa y Bordes de Entrada',
      locationEn: 'St. Petersburg, FL · Landscaping',
      locationEs: 'St. Petersburg, FL · Paisajismo',
      captionEn:
        'Freshly bordered driveway pea-gravel beds and clean front walkway edging finished at sunset.',
      captionEs:
        'Camas de grava decorativa bordeadas a ambos lados de la cochera y entrada principal al atardecer.',
    },
    {
      id: 'mls-photo-12',
      url: '/assets/mls/work-12.jpg',
      titleEn: 'Steel-Edged Gravel Bed Installation',
      titleEs: 'Instalación de Grava con Borde Metálico',
      locationEn: 'Clearwater, FL · Outdoor Solutions',
      locationEs: 'Clearwater, FL · Exteriores',
      captionEn:
        'Crisp steel landscape edging framing washed decorative rock, tropical plantings, and fresh mulch beds.',
      captionEs:
        'Bordes metálicos de paisajismo enmarcando piedra lavada decorativa, plantas tropicales y mulch fresco.',
    },
  ],
  reviews: [
    {
      id: 'mls-review-01',
      author: 'Joey Kenrick',
      location: 'Google Review · St. Petersburg, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "Miller's Land Services is a top-notch company! Professional, reliable, and hardworking from start to finish. Their attention to detail, quality of work, and commitment to getting the job done right really set them apart. Highly recommend!",
      textEs:
        "¡Miller's Land Services es una empresa de primera! Profesionales, confiables y muy trabajadores de principio a fin. Su atención al detalle, calidad y compromiso para hacer bien el trabajo los distingue. ¡Los recomiendo totalmente!",
    },
    {
      id: 'mls-review-02',
      author: 'Faith Johnson-Tookes',
      location: 'Google Review · St. Petersburg, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Max was quick to respond to my gravel removal request and was reasonably priced. Max and Maverick were on time, efficient, professional and friendly. I am a satisfied client and will definitely recommend.',
      textEs:
        'Max respondió rápido a mi solicitud para retirar grava y ofreció un precio muy justo. Max y Maverick llegaron puntuales, fueron eficientes, profesionales y amables. Quedé muy satisfecha y definitivamente los recomiendo.',
    },
    {
      id: 'mls-review-03',
      author: 'Rudy Bixby',
      location: 'Google Review · St. Petersburg, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "I would give 10 stars if I could! I needed a lot of dirt removed from my backyard, but my backyard was walled in. Miller's Land Services came in and by hand did everything — and they worked hard.",
      textEs:
        "¡Les daría 10 estrellas si pudiera! Necesitaba sacar muchísima tierra de mi patio trasero, que estaba cerrado con muro. Miller's Land Services vino e hizo todo a mano, trabajando durísimo.",
    },
    {
      id: 'mls-review-04',
      author: 'John S.',
      location: 'Clearwater, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Millers Land Services transformed our property with professionalism and care. Highly recommend their efficient and quality-driven approach to land services.',
      textEs:
        'Millers Land Services transformó nuestra propiedad con profesionalismo y cuidado. Recomiendo mucho su enfoque eficiente y de alta calidad en servicios para terrenos.',
    },
    {
      id: 'mls-review-05',
      author: 'Olivia C.',
      location: 'Tampa, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'The team at Millers Land Services exceeded our expectations. Their commitment to quality and customer satisfaction truly sets them apart in the land servicing industry.',
      textEs:
        'El equipo de Millers Land Services superó nuestras expectativas. Su compromiso con la calidad y la satisfacción del cliente realmente los distingue.',
    },
    {
      id: 'mls-review-06',
      author: 'Verified Google Client',
      location: 'Google Review · St. Petersburg, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Responsive communication, fair pricing, and quick turnaround clearing out multiple pallets of pavers on short notice. The crew showed up right on time and left the entire site clean and organized.',
      textEs:
        'Excelente comunicación, precios justos y respuesta rápida retirando múltiples tarimas de adoquines con poco aviso. El equipo llegó puntual y dejó todo limpio y ordenado.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas do you service?',
      questionEs: '¿Qué áreas atienden?',
      answerEn:
        'Based in St. Petersburg (7901 4th St N, Suite 300), we proudly serve Clearwater, Tampa, Pinellas Park, Largo, Seminole, Gulfport, and the Greater Tampa Bay area — plus Central and South Florida projects for residential and commercial clients.',
      answerEs:
        'Con base en St. Petersburg (7901 4th St N, Suite 300), atendemos Clearwater, Tampa, Pinellas Park, Largo, Seminole, Gulfport y todo Tampa Bay, además de proyectos residenciales y comerciales en Florida Central y Sur.',
    },
    {
      id: 'faq-estimates',
      questionEn: 'Do you provide free estimates?',
      questionEs: '¿Ofrecen estimados gratuitos?',
      answerEn:
        'Yes! Call us at (727) 580-3320, email millerslandservices@icloud.com, or book right on our calendar to schedule a free, no-obligation estimate for your project.',
      answerEs:
        '¡Sí! Llámanos al (727) 580-3320, escribe a millerslandservices@icloud.com o agenda directo en nuestro calendario para un estimado gratis y sin compromiso.',
    },
    {
      id: 'faq-project-size',
      questionEn: 'Can you handle both small and large projects?',
      questionEs: '¿Atienden proyectos pequeños y grandes?',
      answerEn:
        'Absolutely. From a single tree removal, backyard rock bed, or gravel haul to full site clearing, structure demolition, and commercial cleanup, no job is too big or too small.',
      answerEs:
        'Por supuesto. Desde un solo árbol, cama de grava o retiro de escombros hasta limpieza total de terrenos, demolición y proyectos comerciales.',
    },
    {
      id: 'faq-equipment',
      questionEn: 'What equipment do you use?',
      questionEs: '¿Qué maquinaria y equipo utilizan?',
      answerEn:
        'We operate a full lineup of professional equipment including Kubota tracked skid steers, excavators, hauling trucks, and heavy-duty dump trailers to complete projects safely and efficiently.',
      answerEs:
        'Contamos con equipo profesional incluyendo minicargadores Kubota sobre orugas, excavadoras, camiones de acarreo y remolques de volteo pesados.',
    },
    {
      id: 'faq-permits',
      questionEn: 'Do I need permits for demolition or land clearing?',
      questionEs: '¿Necesito permisos para demolición o limpieza de terreno?',
      answerEn:
        'Depending on your project and municipality, certain permits may be required. We help guide you through the process so everything is handled properly according to local regulations.',
      answerEs:
        'Según el tipo de proyecto y ciudad, pueden requerirse ciertos permisos. Te orientamos en el proceso para cumplir con las normas locales.',
    },
    {
      id: 'faq-timeline',
      questionEn: 'How quickly can you start a project?',
      questionEs: '¿Qué tan rápido pueden iniciar un proyecto?',
      answerEn:
        'We are open 7 days a week from 7:00 AM to 7:00 PM and strive to start quickly after your estimate and approval. Emergency storm clean-ups are always prioritized.',
      answerEs:
        'Abrimos los 7 días de la semana de 7:00 AM a 7:00 PM y procuramos iniciar rápidamente tras tu aprobación. Las limpiezas de emergencia por tormentas tienen prioridad.',
    },
    {
      id: 'faq-materials',
      questionEn: 'What materials can you haul or remove?',
      questionEs: '¿Qué materiales pueden acarrear o retirar?',
      answerEn:
        'We haul construction debris, yard waste, junk, dirt, pavers, rock, gravel, concrete block, and more. If you are not sure, just ask — chances are we can handle it.',
      answerEs:
        'Acarreamos escombros de construcción, desechos de jardín, basura, tierra, adoquines, grava, piedra, bloque y más. Si tienes dudas, pregúntanos.',
    },
    {
      id: 'faq-maintenance',
      questionEn: 'Do you offer ongoing maintenance or just one-time services?',
      questionEs: '¿Ofrecen mantenimiento continuo o solo trabajos puntuales?',
      answerEn:
        'We offer both one-time services and recurring contracts for property managers, contractors, and homeowners who need dependable regular upkeep.',
      answerEs:
        'Ofrecemos tanto servicios por proyecto como contratos periódicos para administradores de propiedades, contratistas y propietarios.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.templateVersion = 'starter-template-v1';
  clone.updatedAt = new Date().toISOString();
  clone.business = {
    ...clone.business,
    businessName: 'Millers Land Services',
    shortName: 'Millers Land Services',
    brandMonogram: 'MLS',
    ownerName: 'Max Miller',
    assistantName: 'Milla',
    cityState: 'St. Petersburg, FL',
    serviceArea: 'St. Petersburg, Clearwater, Tampa & Greater Tampa Bay',
  };
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const minFee = pricing.minimumMobilizationFee || 650;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 650;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 650;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[0] * lot.acres)
      : fixed[0];
  const rawBaseMax =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[1] * lot.acres)
      : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
