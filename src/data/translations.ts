export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Estimator',
      schedule: 'Site Visit',
      services: 'Services',
      ourWork: 'Our Work',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call Now',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Serving Greater Tampa Bay · St. Petersburg, FL',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Jordan Brooks',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(727) 555-0199',
      locationLabel: 'Property Address or Area',
      locationPlaceholder: 'e.g. St. Petersburg, Clearwater or Tampa',
      acreageLabel: 'Service Needed / Scope',
      acreageOptions: [
        'Land Prep, Clearing & Tree Removal',
        'Earthwork, Grading, Excavation & Skid Steer',
        'Hauling, Junk Removal & Dumpster Rental',
        'Demolition, Site Clean-Up & Storm Debris',
        'Sod, Hardscaping, Artificial Turf & Rock/Gravel',
      ],
      submitButton: 'Get Your Free Estimate',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Estimate Request Received',
      successMessage:
        'Thank you! Max Miller & the Millers Land Services team will review your project and follow up promptly — or call (727) 580-3320 Mon–Sun, 7 AM – 7 PM.',
      successReset: 'Submit another project',
    },
    estimator: {
      step1Title: '1. Select Your Property or Lot Size',
      customAcreageLabel: 'Lot Size in Acres (decimals supported, e.g. 0.50)',
      customAcreagePlaceholder: 'e.g. 0.50',
      customAcreageHint: 'Enter any property size from 0.10 to 50 acres, or tap a quick preset below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Service Scope',
      step3Title: '3. Optional Hauling, Sod, Demo & Tree Services',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Land Services / Site Work',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. A quick free on-site walkthrough is required to confirm access, material quantities, haul distance, and exact scope. Book directly with Milla, our virtual assistant, or using the calendar right below.',
      estimateNoteAssistantCta: 'Book with Milla (AI Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Taylor Hayes',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(727) 555-0142',
      addressLabel: 'Property Address / Area',
      addressPlaceholder: 'St. Petersburg / Clearwater / Tampa, FL',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Pre-construction (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Site Visit',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        'Millers Land Services will review your property details and follow up to coordinate your free on-site walkthrough.',
      summaryAcreage: 'Property Size',
      summaryDensity: 'Scope',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project photo',
      fallbackLabel: 'Millers Land Services',
      closeLightbox: 'Close viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    reviews: {
      googleBadge: 'Google Review',
    },
    footer: {
      contactTitle: 'Contact & Office',
      hoursTitle: 'Operating Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Property Owner / GC',
      clientNameFallback: 'Property Owner / Builder',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(727) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / Parcel ID',
      propertyAddressPlaceholder: 'St. Petersburg / Clearwater / Tampa, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Lot / Scope Size',
      acreagePlaceholder: 'e.g. 1/2 Acre / Clearing & Grading',
      estimatedAreaPrefix: 'Project Scope',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Land Prep & Clearing',
          line: '• Complete land clearing, tree removal, brush clearing, and site preparation.',
        },
        {
          label: 'Grading & Excavation',
          line: '• Skid steer grading, excavation, dirt work, drainage shaping, and leveling.',
        },
        {
          label: 'Demolition & Clean-Up',
          line: '• Safe structure demolition, debris load-out, and complete site clean-up.',
        },
        {
          label: 'Hauling & Dumpster',
          line: '• Debris hauling, junk removal, paver/gravel removal, and dumpster rental service.',
        },
        {
          label: 'Sod & Rock Install',
          line: '• Finish grading, sod or artificial turf installation, hardscaping, and rock/gravel beds.',
        },
      ],
      scopePlaceholder:
        'Describe land clearing, grading, excavation, demolition, hauling, junk removal, sod, hardscaping, or rock installation...',
      scopeFallback:
        'Land clearing, grading, demolition, hauling, and outdoor site services per on-site evaluation.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard Millers Land Services Florida terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Land Services Terms',
      standardTerms: [
        {
          title: 'Private Utilities & Survey Markers:',
          body: 'Property owner or builder will flag lot corners, sprinkler heads, septic tanks/drainfields, and private underground lines prior to mobilization. Public 811 locate requested prior to excavation.',
        },
        {
          title: 'Scope Boundaries & Debris Removal:',
          body: 'Work includes land clearing, grading, excavation, demolition, hauling, or landscaping strictly as itemized above.',
        },
        {
          title: 'Permits & Equipment Access:',
          body: 'Client confirms property authorization, applicable municipal permits (we are happy to help guide the process), and clear access for skid steers, excavators, and hauling trailers.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Severe weather or ground saturation adjusts scheduling as needed for safety and finish quality. Balance is due promptly upon walkthrough and completion of work.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote:
        'Millers Land Services · 7901 4th Street North, Suite 300, St. Petersburg, FL 33702 · (727) 580-3320',
      authorizedContractorLabel: 'Authorized Representative',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Agendar Visita',
      services: 'Servicios',
      ourWork: 'Trabajos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Sirviendo a Tampa Bay · St. Petersburg, FL',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Carlos Méndez',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(727) 555-0199',
      locationLabel: 'Dirección o Zona del Terreno',
      locationPlaceholder: 'Ej. St. Petersburg, Clearwater o Tampa',
      acreageLabel: 'Servicio / Alcance',
      acreageOptions: [
        'Limpieza de Terrenos, Desmonte y Árboles',
        'Terracería, Nivelación, Excavación y Skid Steer',
        'Acarreo, Retiro de Basura y Renta de Contenedor',
        'Demolición, Limpieza de Sitio y Tormentas',
        'Césped, Hardscaping, Grama Sintética y Grava',
      ],
      submitButton: 'Solicitar Estimado Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación del terreno.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        '¡Gracias! Max Miller y el equipo de Millers Land Services revisarán tu proyecto y te responderán pronto — o llama al (727) 580-3320 (Lun–Dom, 7 AM – 7 PM).',
      successReset: 'Enviar otro proyecto',
    },
    estimator: {
      step1Title: '1. Selecciona el Tamaño de Tu Propiedad',
      customAcreageLabel: 'Superficie en acres (admite decimales, ej. 0.50)',
      customAcreagePlaceholder: 'Ej. 0.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.10 hasta 50 acres, o toca un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Selecciona el Alcance del Servicio',
      step3Title: '3. Acarreo, Césped, Demolición y Árboles Opcionales',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Servicios / Trabajo de Sitio',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Para confirmar el costo exacto hace falta una visita gratuita en sitio para revisar acceso, materiales, distancia de acarreo y alcance. Agenda con Milla, nuestra asistente virtual, o en el calendario de abajo.',
      estimateNoteAssistantCta: 'Reservar con Milla (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Sofía Herrera',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(727) 555-0142',
      addressLabel: 'Dirección o Zona',
      addressPlaceholder: 'St. Petersburg / Clearwater / Tampa, FL',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Pre-obra (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Visita',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección del terreno.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        'Millers Land Services revisará los datos de tu propiedad y te contactará para coordinar la visita gratuita en sitio.',
      summaryAcreage: 'Superficie',
      summaryDensity: 'Alcance',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar foto del proyecto',
      fallbackLabel: 'Millers Land Services',
      closeLightbox: 'Cerrar visor',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    reviews: {
      googleBadge: 'Reseña de Google',
    },
    footer: {
      contactTitle: 'Contacto y Oficina',
      hoursTitle: 'Horario de Atención',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Cotización en Campo',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Propietario / Constructora',
      clientNameFallback: 'Propietario / Constructora',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(727) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Lote o Parcela',
      propertyAddressPlaceholder: 'St. Petersburg / Clearwater / Tampa, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Superficie / Alcance',
      acreagePlaceholder: 'Ej. 1/2 Acre / Limpieza y Nivelación',
      estimatedAreaPrefix: 'Alcance del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Preparación y Desmonte',
          line: '• Limpieza completa de terreno, retiro de árboles, desbroce y preparación.',
        },
        {
          label: 'Nivelación y Excavación',
          line: '• Nivelación con skid steer, excavación, movimiento de tierra y drenaje.',
        },
        {
          label: 'Demolición y Limpieza',
          line: '• Demolición controlada, carga de escombros y limpieza total del sitio.',
        },
        {
          label: 'Acarreo y Contenedor',
          line: '• Retiro de escombros, basura, adoquines/grava y renta de contenedor.',
        },
        {
          label: 'Césped y Grava',
          line: '• Acabado fino, instalación de césped natural o sintético, hardscaping y grava.',
        },
      ],
      scopePlaceholder:
        'Describe limpieza, nivelación, excavación, demolición, acarreo, retiro de basura, césped, hardscaping o grava...',
      scopeFallback:
        'Limpieza de terreno, nivelación, demolición, acarreo y exteriores según evaluación en sitio.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de Millers Land Services en Florida.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Servicios Privados y Linderos:',
          body: 'El propietario o constructor señalará linderos, aspersores, fosas sépticas y tuberías privadas antes de iniciar. Se solicita marcación 811 antes de excavar.',
        },
        {
          title: 'Alcance y Retiro de Material:',
          body: 'El trabajo cubre limpieza, nivelación, excavación, demolición, acarreo o paisajismo estrictamente según lo listado arriba.',
        },
        {
          title: 'Permisos y Acceso de Maquinaria:',
          body: 'El cliente confirma autorización de entrada, permisos municipales aplicables (te orientamos con gusto) y acceso libre para skid steer, excavadoras y remolques.',
        },
        {
          title: 'Clima y Forma de Pago:',
          body: 'Ante clima severo o saturación del suelo se ajusta la fecha por seguridad y calidad. El saldo se liquida al revisar y concluir el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote:
        'Millers Land Services · 7901 4th Street North, Suite 300, St. Petersburg, FL 33702 · (727) 580-3320',
      authorizedContractorLabel: 'Representante Autorizado',
    },
  },
};
