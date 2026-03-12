// Datos de los servicios
const servicesData = {
  1: {
    id: 1,
    name: "Análisis y estudios eléctricos",
    shortDescription: "Mauris ultrices ligula eget volutpat aliquet nullam",
    icon: "assets/img/service/icon/s-icon-1.svg",
    mainImage: "assets/img/service/eyae01.jpg",
    videoThumb: "assets/img/service/eyae02.jpg",
    videoUrl: "assets/videos/videoeyae01.mp4",
    image1: "assets/img/service/eyae03.jpg",
    image2: "assets/img/service/eyae04.jpg",
    title: "Análisis y estudios eléctricos",
    description1:
      "En nuestros estudios ofrecemos: ETAP Digital Twin, Estudios de flujos de carga, Estudios de Corto Circuito, Estudio de Protecciones y coordinación, Estudios de arco Eléctrico y Calidad de Energía.",

    benefits: [
      "Seguridad garantizada",
      "Optimización de costos",
      "Cumplimiento normativo",
    ],
    description3:
      "Nuestros análisis permiten identificar riesgos potenciales, optimizar el consumo energético y asegurar el cumplimiento normativo.",

    // ===== NUEVO: Timeline del proceso =====
    processTimeline: {
      title: "Nuestra metodología de análisis",
      steps: [
        {
          number: 1,
          label: "Paso 1",
          heading: "Análisis de información de campo",
          description:
            "Recopilamos datos técnicos del sistema eléctrico existente como base para los estudios posteriores.",
        },
        {
          number: 2,
          label: "Paso 2",
          heading: "Modelamiento de modelo digital",
          description:
            "Construimos una réplica virtual del sistema integrando todos los parámetros técnicos recopilados.",
        },
        {
          number: 3,
          label: "Paso 3",
          heading: "Validación de modelo digital",
          description:
            "Verificamos que el modelo digital refleje con exactitud el comportamiento real del sistema.",
        },
        {
          number: 4,
          label: "Paso 4",
          heading: "Desarrollo de estudios eléctricos",
          description:
            "Ejecutamos análisis especializados de flujos de potencia, cortocircuito, protecciones y calidad de energía.",
        },
        {
          number: 5,
          label: "Paso 5",
          heading: "Informes y Recomendaciones",
          description:
            "Presentamos resultados con conclusiones técnicas orientadas a mejorar la seguridad y confiabilidad del sistema.",
        },
      ],
    },
    // ===== FIN NUEVO =====

    faqTitle: "¿Preguntas más comunes?",
    faqDescription:
      "Resolvemos las dudas más comunes sobre nuestros estudios técnicos especializados y cómo pueden beneficiar a tu empresa o proyecto.",
    faqs: [
      {
        question: "¿Cuánto tiempo toma realizar un estudio eléctrico completo?",
        answer:
          "El tiempo varía según la complejidad y tamaño de la instalación. Para proyectos residenciales o comerciales pequeños, típicamente tomamos de 2 a 3 semanas. Para instalaciones industriales de mayor envergadura, el proceso puede extenderse de 4 a 6 semanas, incluyendo la recopilación de datos, análisis, modelado en ETAP y entrega del informe final.",
      },
      {
        question: "¿Qué normativas y estándares siguen en sus estudios?",
        answer:
          "Nuestros estudios cumplen rigurosamente con el Código Nacional de Electricidad (CNE), normas IEEE para sistemas eléctricos de potencia, y estándares internacionales como IEC y NFPA 70E para seguridad eléctrica. Además, nos adaptamos a requisitos específicos de entidades reguladoras sectoriales como OSINERGMIN en Perú.",
      },
      {
        question: "¿Incluyen recomendaciones de mejora en los informes?",
        answer:
          "Sí, todos nuestros estudios incluyen un análisis detallado con recomendaciones técnicas específicas para optimizar su sistema eléctrico. Proporcionamos sugerencias sobre dimensionamiento de equipos, ajustes de protecciones, mejoras en calidad de energía y acciones correctivas priorizadas según criticidad y retorno de inversión.",
      },
    ],
  },
  2: {
    id: 2,
    name: "Energías renovables y sostenibilidad",
    shortDescription: "Mauris ultrices ligula eget volutpat aliquet nullam",
    icon: "assets/img/service/icon/s-icon-2.svg",
    mainImage: "assets/img/service/eeys01.jpg",
    videoThumb: "assets/img/service/eeys02.jpg",
    videoUrl: "assets/videos/videoeeys01.mp4",
    image1: "assets/img/service/eeys03.jpg",
    image2: "assets/img/service/eeys04.jpg",
    title: "Energías renovables y sostenibilidad",
    description1:
      "Impulsa el futuro energético de tu empresa con soluciones renovables que combinan tecnología de punta, viabilidad económica y compromiso ambiental.",
    description2:
      "Desarrollamos proyectos solares fotovoltaicos que no solo reducen costos, sino que posicionan a tu organización como líder en sostenibilidad.",
    benefits: [
      "Reducción de costos energéticos hasta 70%",
      "Retorno de inversión en 4-7 años",
      "Independencia energética garantizada",
    ],
    description3:
      "Nuestro enfoque integral abarca evaluación energética, diseño técnico, instalación certificada y monitoreo continuo, asegurando que tu inversión en energía renovable genere los resultados esperados año tras año.",

    // ===== NUEVO: Timeline del proceso =====
    processTimeline: {
      title: "Nuestra metodología en energías renovables",
      steps: [
        {
          number: 1,
          label: "Paso 1",
          heading: "Estudio de viabilidad",
          description:
            "Evaluación del recurso solar, análisis de consumo energético actual y estudio de factibilidad técnico-económica del proyecto.",
        },
        {
          number: 2,
          label: "Paso 2",
          heading: "Diseño e ingeniería",
          description:
            "Diseño del sistema fotovoltaico, dimensionamiento de componentes, simulación de producción energética y elaboración de planos técnicos.",
        },
        {
          number: 3,
          label: "Paso 3",
          heading: "Instalación y puesta en marcha",
          description:
            "Montaje de paneles solares, instalación de inversores y equipos, conexión a red eléctrica y pruebas de funcionamiento.",
        },
        {
          number: 4,
          label: "Paso 4",
          heading: "Monitoreo y mantenimiento",
          description:
            "Activación de sistema de monitoreo remoto, programa de mantenimiento preventivo y seguimiento de rendimiento energético.",
        },
      ],
    },
    // ===== FIN NUEVO =====
    faqTitle: "Preguntas frecuentes",
    faqDescription:
      "Resolvemos las dudas más comunes sobre nuestros estudios técnicos especializados y cómo pueden beneficiar a tu empresa o proyecto.",
    faqs: [
      {
        question:
          "¿Cuánto tiempo toma recuperar la inversión en un sistema solar?",
        answer:
          "El retorno de inversión típico para sistemas solares fotovoltaicos en el sector comercial e industrial oscila entre 4 y 7 años, dependiendo del consumo energético, tarifa eléctrica actual y dimensionamiento del sistema.",
      },
      {
        question:
          "¿Los sistemas solares funcionan en días nublados o durante la noche?",
        answer:
          "Los paneles solares generan electricidad incluso en días nublados, aunque a menor capacidad (típicamente 10-25% de la producción normal).",
      },
      {
        question: "¿Qué mantenimiento requiere un sistema de energía solar?",
        answer:
          "Los sistemas solares fotovoltaicos requieren mantenimiento mínimo gracias a su diseño sin partes móviles.",
      },
    ],
  },
  3: {
    id: 3,
    name: "Capacitaciones técnicas",
    shortDescription: "Mauris ultrices ligula eget volutpat aliquet nullam",
    icon: "assets/img/service/icon/s-icon-4.svg",
    mainImage: "assets/img/service/sct01.jpg",
    videoThumb: "assets/img/service/sct02.jpg",
    videoUrl: "assets/videos/videosct01.mp4",
    image1: "assets/img/service/sct03.jpg",
    image2: "assets/img/service/sct04.jpg",
    title: "Capacitaciones técnicas",
    description1:
      "Ofrecemos programas de capacitación especializada en sistemas eléctricos, energías renovables y normativas vigentes, diseñados para equipos técnicos, operadores y personal de mantenimiento.",
    description2:
      "Nuestros cursos combinan teoría aplicada con práctica en equipos reales, certificando competencias técnicas que mejoran la seguridad operacional y eficiencia de tu personal.",
    benefits: [
      "Personal certificado y competentes",
      "Reducción de riesgos operacionales",
      "Cumplimiento normativo garantizado",
    ],
    description3:
      "Desarrollamos programas a medida según las necesidades específicas de tu organización, desde capacitaciones básicas en seguridad eléctrica hasta entrenamientos avanzados en análisis de sistemas, operación de software especializado (ETAP) y mantenimiento preventivo de instalaciones fotovoltaicas.",

    // ===== NUEVO: Timeline del proceso =====
    processTimeline: {
      title: "Nuestra metodología de capacitación",
      steps: [
        {
          number: 1,
          label: "Paso 1",
          heading: "Diagnóstico de necesidades",
          description:
            "Evaluación del nivel técnico del personal, identificación de brechas de conocimiento y definición de objetivos de aprendizaje.",
        },
        {
          number: 2,
          label: "Paso 2",
          heading: "Diseño del programa",
          description:
            "Elaboración del plan de capacitación personalizado, preparación de materiales didácticos y coordinación de recursos técnicos.",
        },
        {
          number: 3,
          label: "Paso 3",
          heading: "Ejecución y práctica",
          description:
            "Sesiones teórico-prácticas con equipos reales, talleres de simulación y ejercicios aplicados en campo.",
        },
        {
          number: 4,
          label: "Paso 4",
          heading: "Evaluación y certificación",
          description:
            "Evaluación de competencias adquiridas, entrega de certificaciones y plan de seguimiento para refuerzo continuo.",
        },
      ],
    },
    // ===== FIN NUEVO =====
    faqTitle: "Preguntas frecuentes sobre capacitaciones técnicas",
    faqDescription:
      "Obtenga respuestas a preguntas comunes sobre los servicios de capacitación.",
    faqs: [
      {
        question:
          "¿Qué certificación se obtiene al finalizar las capacitaciones?",
        answer:
          "Al completar exitosamente nuestros programas de capacitación, los participantes reciben certificados de MWEnergy que avalan las horas de formación y competencias adquiridas.",
      },
      {
        question:
          "¿Pueden adaptar las capacitaciones a nuestras necesidades específicas?",
        answer:
          "Sí, todos nuestros programas son personalizables según el nivel técnico de los participantes, equipamiento específico de tu empresa y objetivos de aprendizaje.",
      },
      {
        question: "¿Con qué frecuencia se debe capacitar al personal técnico?",
        answer:
          "Recomendamos capacitaciones anuales de actualización en seguridad eléctrica para cumplimiento normativo y mantener vigencia de certificaciones. Para personal que opera sistemas renovables o realiza mantenimiento, sugerimos entrenamientos de actualización cada 2 años o cuando se incorporen nuevas tecnologías o equipos.",
      },
    ],
  },

  4: {
    id: 4,
    name: "Crecimiento futuro",
    shortDescription: "Mauris ultrices ligula eget volutpat aliquet nullam",
    icon: "assets/img/service/icon/s-icon-3.svg",
    mainImage: "assets/img/service/scf01.jpg",
    videoThumb: "assets/img/service/scf02.jpg",
    videoUrl: "assets/videos/videoscf01.mp4",
    image1: "assets/img/service/scf03.jpg",
    image2: "assets/img/service/scf04.jpg",
    title: "Crecimiento futuro",
    description1:
      "Diseñamos sistemas energéticos modulares y escalables que crecen junto con tu empresa.",
    description2:
      "Nuestras soluciones consideran tu expansión futura desde el día uno, permitiéndote ampliar capacidad de generación, almacenamiento y distribución eléctrica de forma eficiente y sin interrupciones operativas.",
    benefits: [
      "Infraestructura preparada para expansión",
      "Inversión gradual y planificada",
      "Cero interrupciones en crecimiento",
    ],
    description3:
      "Planificamos tu crecimiento energético a 5, 10 y 15 años, asegurando que cada fase de expansión se integre perfectamente con la infraestructura existente.",

    // ===== NUEVO: Timeline del proceso =====
    processTimeline: {
      title: "Nuestra metodología de planificación",
      steps: [
        {
          number: 1,
          label: "Paso 1",
          heading: "Análisis de demanda actual",
          description:
            "Evaluación integral de la infraestructura eléctrica existente, patrones de consumo y capacidad instalada actual.",
        },
        {
          number: 2,
          label: "Paso 2",
          heading: "Proyección de crecimiento",
          description:
            "Modelamiento de escenarios de expansión a 5, 10 y 15 años, considerando planes de crecimiento operativo y nuevas cargas.",
        },
        {
          number: 3,
          label: "Paso 3",
          heading: "Diseño modular escalable",
          description:
            "Diseño de infraestructura energética modular con fases de implementación definidas y compatibilidad entre etapas.",
        },
        {
          number: 4,
          label: "Paso 4",
          heading: "Hoja de ruta y ejecución",
          description:
            "Entrega del roadmap de crecimiento energético con cronograma, presupuesto por fase y acompañamiento en la implementación.",
        },
      ],
    },
    // ===== FIN NUEVO =====
    faqTitle: "Preguntas sobre el crecimiento futuro",
    faqDescription:
      "Preguntas frecuentes sobre el crecimiento futuro. Descubra como podemos ayudarle a transformar.",
    faqs: [
      {
        question: "¿Cómo planifican el crecimiento energético de mi empresa?",
        answer:
          "Realizamos un análisis integral que incluye proyección de crecimiento operativo, evaluación de capacidad actual, identificación de cuellos de botella energéticos y diseño de roadmap de expansión por fases.",
      },
      {
        question: "¿Puedo ampliar mi sistema solar existente en el futuro?",
        answer:
          "Sí, diseñamos todos nuestros sistemas con arquitectura modular que permite expansiones futuras sin modificar la infraestructura base. ",
      },
      {
        question:
          "¿Qué pasa si mis necesidades energéticas cambian drásticamente?",
        answer:
          "Nuestros sistemas modulares se adaptan a cambios significativos en demanda energética mediante reconfiguración de componentes existentes y adición de módulos según necesidad.",
      },
    ],
  },
  5: {
    id: 5,
    name: "Solar Repair",
    shortDescription: "Mauris ultrices ligula eget volutpat aliquet nullam",
    icon: "assets/img/service/icon/s-icon-10.svg",
    mainImage: "assets/img/service/details-1.jpg",
    videoThumb: "assets/img/service/details-video.jpg",
    videoUrl: "https://www.youtube.com/watch?v=Cn4G2lZ_g2I",
    image1: "assets/img/service/details-2.jpg",
    image2: "assets/img/service/details-3.jpg",
    title: "Solar System Repair Services",
    description1:
      "Expert solar panel repair and troubleshooting services to restore your system's performance. We diagnose and fix issues quickly to minimize energy production losses.",
    description2:
      "From panel damage to inverter problems, our skilled technicians handle all types of solar system repairs. We use genuine parts and follow manufacturer guidelines for quality repairs.",
    benefits: [
      "24/7 Emergency Service",
      "Warranty-Compliant Repairs",
      "Quick Response Times",
    ],
    description3:
      "Don't let a malfunctioning solar system cost you money. Our repair services are designed to get your system back online quickly and efficiently, with minimal disruption.",

    // ===== Timeline del proceso =====
    processTimeline: {
      title: "Nuestro Proceso de Reparación",
      steps: [
        {
          number: 1,
          label: "Paso 1",
          heading: "Diagnóstico Inicial",
          description:
            "Evaluación del sistema, identificación del problema y presupuesto detallado del servicio de reparación.",
        },
        {
          number: 2,
          label: "Paso 2",
          heading: "Reparación",
          description:
            "Ejecución de la reparación con repuestos originales y siguiendo los estándares del fabricante.",
        },
        {
          number: 3,
          label: "Paso 3",
          heading: "Pruebas y Verificación",
          description:
            "Testing completo del sistema, verificación de rendimiento y documentación de los trabajos realizados.",
        },
        {
          number: 4,
          label: "Paso 4",
          heading: "Entrega y Seguimiento",
          description:
            "Entrega del informe técnico y seguimiento post-reparación para garantizar el correcto funcionamiento.",
        },
      ],
    },
    // ===== FIN =====

    faqTitle: "Solar Repair Questions",
    faqDescription:
      "Common questions about solar system repairs, warranty coverage, and emergency services.",
    faqs: [
      {
        question: "How quickly can you respond to repair calls?",
        answer:
          "For emergency issues, we typically respond within 24 hours. Non-emergency repairs are scheduled within 3-5 business days based on parts availability and scheduling.",
      },
      {
        question: "Do repairs affect my warranty?",
        answer:
          "Our repairs are warranty-compliant and won't void your manufacturer warranty. We use authorized parts and follow proper procedures to maintain coverage.",
      },
      {
        question: "What's included in a repair service?",
        answer:
          "Each repair includes diagnostic assessment, parts replacement if needed, system testing, and performance verification. We provide a detailed report of work completed.",
      },
    ],
  },
  6: {
    id: 6,
    name: "Power Storage",
    shortDescription: "Mauris ultrices ligula eget volutpat aliquet nullam",
    icon: "assets/img/service/icon/s-icon-11.svg",
    mainImage: "assets/img/service/details-1.jpg",
    videoThumb: "assets/img/service/details-video.jpg",
    videoUrl: "https://www.youtube.com/watch?v=Cn4G2lZ_g2I",
    image1: "assets/img/service/details-2.jpg",
    image2: "assets/img/service/details-3.jpg",
    title: "Battery Storage Solutions",
    description1:
      "Advanced battery storage systems that maximize your solar investment and provide energy independence. Store excess solar energy for use during peak rates or power outages.",
    description2:
      "We install leading battery storage solutions including Tesla Powerwall, LG Chem, and Enphase systems. Our experts design custom storage solutions based on your energy needs and usage patterns.",
    benefits: [
      "Energy Independence",
      "Backup Power Capability",
      "Peak Rate Optimization",
    ],
    description3:
      "Take control of your energy usage with intelligent battery storage. Our systems integrate seamlessly with existing solar installations and provide reliable backup power when you need it most.",

    // ===== Timeline del proceso =====
    processTimeline: {
      title: "Nuestro Proceso de Instalación",
      steps: [
        {
          number: 1,
          label: "Paso 1",
          heading: "Evaluación de Necesidades",
          description:
            "Análisis de consumo energético, dimensionamiento del sistema de almacenamiento y propuesta técnico-económica.",
        },
        {
          number: 2,
          label: "Paso 2",
          heading: "Diseño e Integración",
          description:
            "Diseño del sistema, integración con instalación solar existente y planificación de la instalación.",
        },
        {
          number: 3,
          label: "Paso 3",
          heading: "Instalación y Configuración",
          description:
            "Montaje de equipos, configuración del sistema y pruebas de funcionamiento completas.",
        },
        {
          number: 4,
          label: "Paso 4",
          heading: "Capacitación y Monitoreo",
          description:
            "Entrenamiento en el uso del sistema, activación del monitoreo remoto y soporte técnico continuo.",
        },
      ],
    },
    // ===== FIN =====

    faqTitle: "Battery Storage FAQ",
    faqDescription:
      "Learn about battery storage technology, installation process, and how these systems can benefit your home or business.",
    faqs: [
      {
        question: "How much battery capacity do I need?",
        answer:
          "Capacity needs vary based on daily energy usage and desired backup duration. We conduct an energy audit to recommend the right system size, typically ranging from 10-20 kWh for homes.",
      },
      {
        question: "Can I add batteries to existing solar?",
        answer:
          "Yes! Battery systems can be added to most existing solar installations. We'll assess your current system and recommend the best storage solution for seamless integration.",
      },
      {
        question: "How long do batteries last?",
        answer:
          "Modern lithium battery systems typically last 10-15 years with warranties covering 10 years or 10,000 cycles. Performance gradually decreases over time but remains highly efficient.",
      },
    ],
  },
  7: {
    id: 7,
    name: "Solar Energy",
    shortDescription: "Mauris ultrices ligula eget volutpat aliquet nullam",
    icon: "assets/img/service/icon/s-icon-1.svg",
    mainImage: "assets/img/service/details-1.jpg",
    videoThumb: "assets/img/service/details-video.jpg",
    videoUrl: "https://www.youtube.com/watch?v=Cn4G2lZ_g2I",
    image1: "assets/img/service/details-2.jpg",
    image2: "assets/img/service/details-3.jpg",
    title: "Complete Solar Energy Systems",
    description1:
      "Full-service solar energy solutions from consultation to installation and maintenance. We design custom solar systems optimized for maximum energy production and cost savings.",
    description2:
      "Our comprehensive approach includes site assessment, system design, permitting, installation, and activation. We handle everything so you can start generating clean energy with minimal hassle.",
    benefits: [
      "Custom System Design",
      "Turnkey Installation",
      "Performance Monitoring",
    ],
    description3:
      "Join thousands of satisfied customers who have made the switch to solar. Our proven process ensures a smooth transition to renewable energy with long-term savings and environmental benefits.",

    // ===== Timeline del proceso =====
    processTimeline: {
      title: "Nuestro Proceso Solar",
      steps: [
        {
          number: 1,
          label: "Paso 1",
          heading: "Consulta Inicial",
          description:
            "Evaluación del sitio, análisis de consumo energético y diseño preliminar del sistema fotovoltaico.",
        },
        {
          number: 2,
          label: "Paso 2",
          heading: "Propuesta y Financiamiento",
          description:
            "Presentación de propuesta técnico-económica, opciones de financiamiento y tramitación de permisos.",
        },
        {
          number: 3,
          label: "Paso 3",
          heading: "Instalación",
          description:
            "Montaje de paneles solares, instalación de inversores y conexión a la red eléctrica.",
        },
        {
          number: 4,
          label: "Paso 4",
          heading: "Activación y Monitoreo",
          description:
            "Puesta en marcha del sistema, configuración de monitoreo y mantenimiento programado.",
        },
      ],
    },
    // ===== FIN =====

    faqTitle: "Solar Energy Questions",
    faqDescription:
      "Everything you need to know about solar energy systems, installation process, and expected returns on investment.",
    faqs: [
      {
        question: "How much can I save with solar?",
        answer:
          "Savings vary based on system size, energy usage, and local rates. Most customers see 40-70% reduction in electricity bills, with systems paying for themselves in 6-10 years.",
      },
      {
        question: "What's the installation timeline?",
        answer:
          "From signing to activation typically takes 8-12 weeks. This includes design approval, permitting (4-6 weeks), installation (1-3 days), and utility inspection/approval.",
      },
      {
        question: "Do solar panels work on cloudy days?",
        answer:
          "Yes! Solar panels produce electricity even on cloudy days, though at reduced capacity. Modern panels are efficient enough to generate significant power in various weather conditions.",
      },
    ],
  },
  8: {
    id: 8,
    name: "SolarEdge Services",
    shortDescription: "Mauris ultrices ligula eget volutpat aliquet nullam",
    icon: "assets/img/service/icon/s-icon-2.svg",
    mainImage: "assets/img/service/details-1.jpg",
    videoThumb: "assets/img/service/details-video.jpg",
    videoUrl: "https://www.youtube.com/watch?v=Cn4G2lZ_g2I",
    image1: "assets/img/service/details-2.jpg",
    image2: "assets/img/service/details-3.jpg",
    title: "Advanced SolarEdge Solutions",
    description1:
      "Premium SolarEdge inverter systems with advanced monitoring and optimization features. Maximize your solar production with industry-leading technology and reliability.",
    description2:
      "We specialize in SolarEdge's complete ecosystem including inverters, power optimizers, and monitoring solutions. Our installations are certified and backed by comprehensive warranties.",
    benefits: [
      "Maximum Power Production",
      "Panel-Level Monitoring",
      "Enhanced Safety Features",
    ],
    description3:
      "SolarEdge technology represents the cutting edge of solar inverter systems. With our expert installation and support, you'll enjoy peace of mind and optimal system performance for years to come.",

    // ===== Timeline del proceso =====
    processTimeline: {
      title: "Nuestro Proceso SolarEdge",
      steps: [
        {
          number: 1,
          label: "Paso 1",
          heading: "Evaluación Técnica",
          description:
            "Análisis del sitio, evaluación de sombreado y diseño del sistema SolarEdge optimizado.",
        },
        {
          number: 2,
          label: "Paso 2",
          heading: "Configuración del Sistema",
          description:
            "Selección de inversores y optimizadores, diseño del layout y planificación de la instalación.",
        },
        {
          number: 3,
          label: "Paso 3",
          heading: "Instalación Certificada",
          description:
            "Montaje e instalación por técnicos certificados SolarEdge, siguiendo las mejores prácticas del fabricante.",
        },
        {
          number: 4,
          label: "Paso 4",
          heading: "Monitoreo y Soporte",
          description:
            "Activación del portal de monitoreo, capacitación en el uso de la plataforma y soporte técnico especializado.",
        },
      ],
    },
    // ===== FIN =====

    faqTitle: "SolarEdge Technology FAQ",
    faqDescription:
      "Detailed information about SolarEdge systems, features, and benefits for residential and commercial installations.",
    faqs: [
      {
        question: "Why choose SolarEdge over string inverters?",
        answer:
          "SolarEdge provides panel-level optimization, detailed monitoring, and better performance in partially shaded conditions. The system is more efficient and offers enhanced safety features.",
      },
      {
        question: "What warranty comes with SolarEdge?",
        answer:
          "SolarEdge inverters include a 12-year standard warranty, extendable to 25 years. Power optimizers come with 25-year warranties, matching your panel warranties.",
      },
      {
        question: "Can I expand my SolarEdge system later?",
        answer:
          "Yes! SolarEdge systems are designed for easy expansion. We can add panels and optimizers to your existing system as your energy needs grow.",
      },
    ],
  },
};

// Lista de todos los servicios para el sidebar
const allServicesList = [
  { id: 1, name: "Análisis y estudios eléctricos" },
  { id: 2, name: "Energías renovables y sostenibilidad" },
  { id: 3, name: "Capacitaciones técnicas" },
  { id: 4, name: "Crecimiento futuro" },
  //{ id: 5, name: "Solar Repair" },
  //{ id: 6, name: "Power Storage" },
  //{ id: 7, name: "Solar Energy" },
  //{ id: 8, name: "SolarEdge Advanced" },
];
