// Datos de los proyectos
const projectsData = {
  1: {
    id: 1,
    name: "Planta solar agroindustrial Ica",
    category: "solar energy",
    thumbnail: "assets/img/project/01.jpg",
    mainImage: "assets/img/project/proy0101.jpg",
    image1: "assets/img/project/proy0102.jpg",
    image2: "assets/img/project/proy0103.jpg",
    projectInfo: {
      client: "Agrolatina SAC",
      category: "Energía renovable ",
      location: "Ica, PERU",
      date: "Enero 2024",
      duration: "6 Meses",
      budget: "US$858,000",
    },
    description:
      "Es una instalación fotovoltaica solar implementada en una planta productora de uvas y actividades agroindustriales en Ica, con el objetivo de producir energía limpia directamente en las operaciones del cultivo y procesamiento. Este proyecto forma parte de un movimiento creciente en el sector agroindustrial peruano para disminuir costos energéticos y reducir la huella de carbono usando energía renovable. Además, otra agroindustrial iqueña (Agrolatina) también redujo su factura eléctrica en ~40 % mediante la implementación de paneles solares, lo que evidencia la tendencia de adopción de estas soluciones en la región.",
    scope:
      "El proyecto en Ica es un ejemplo de cómo la transformación energética y la sostenibilidad pueden integrarse en la agroindustria peruana, una actividad económica clave en la región conocida por su fuerte exportación de productos como uvas, espárragos y otros cultivos. Si quieres, puedo darte también datos sobre inversiones, fechas específicas o impacto económico más detallado.",
    results:
      "El proyecto alcanzó resultados destacados para la operación agroindustrial. La planta solar de 580 kWp cubre más del 33% de la demanda energética total de las instalaciones, logrando una reducción del 40% en la facturación eléctrica mensual, lo que representa un ahorro anual estimado de US$ 180,000. La inversión se amortizará en aproximadamente 4.5 años gracias a las condiciones óptimas de irradiación solar en Ica (una de las más altas del Perú). Ambientalmente, el sistema evita la emisión de 450 toneladas de CO₂ al año, fortaleciendo el perfil de sostenibilidad de la empresa ante mercados internacionales que exigen certificaciones ambientales para la importación de productos agrícolas. La energía solar ha permitido además estabilizar los costos energéticos frente a las fluctuaciones tarifarias, brindando mayor previsibilidad financiera para la planificación de campañas de cultivo y procesamiento.",
    features: [
      "Reducción de costos operativos",
      "Mayor independencia energética",
      "Apoyo a la sostenibilidad ambiental",
      "Fortalecimiento del modelo agroindustrial",
    ],
    preview: {
      title: "Central solar mina Chala",
      next: "Sistema Bess minera Arequipa",
    },
  },
  2: {
    id: 2,
    name: "Sistema BESS minera Arequipa",
    category: "almacenamiento de energía",
    thumbnail: "assets/img/project/02.jpg",
    mainImage: "assets/img/project/proy0201.jpg",
    image1: "assets/img/project/proy0202.jpg",
    image2: "assets/img/project/proy0203.jpg",
    projectInfo: {
      client: "Compañía Minera del Sur SAC",
      category: "Almacenamiento BESS",
      location: "Arequipa, Perú",
      date: "Marzo 2024",
      duration: "8 Meses",
      budget: "US$ 2,500,000",
    },
    description:
      "Implementación de un Sistema de Almacenamiento de Energía en Baterías (BESS) de 4 MW / 8 MWh para una operación minera en Arequipa, a 2,800 m.s.n.m. El proyecto empleó contenedores de baterías de litio-ferro-fosfato (LFP) y centros de transformación, con supervisión técnica de expertos internacionales. El sistema permite optimizar el consumo energético durante las horas punta, reducir la dependencia de generadores diésel y estabilizar el suministro eléctrico para equipos de alta demanda como chancadoras, molinos y sistemas de ventilación subterránea. El transporte de equipos recorrió más de 900 km desde el Callao, requiriendo ampliación de caminos y estabilización de taludes para el acceso a la zona de montaje.",
    scope:
      "El alcance del proyecto abarcó el estudio de factibilidad energética y dimensionamiento del sistema BESS, ingeniería de detalle para la integración con la red eléctrica existente de la mina, adquisición e importación de contenedores de baterías LFP y transformadores, obras civiles de acondicionamiento del terreno incluyendo estabilización de taludes mediante Soil Nailing, montaje electromecánico en espacios reducidos sin grúas convencionales bajo modelo Fast Track, puesta en marcha y pruebas de rendimiento del sistema, capacitación del personal técnico de la minera, e implementación del sistema SCADA de monitoreo remoto en tiempo real. Se contempla una futura expansión mediante un parque solar fotovoltaico de 7 MW para alimentar directamente el BESS.",
    results:
      "El proyecto logró resultados sobresalientes para la operación minera. Desde su puesta en marcha, el sistema BESS de 4 MW / 8 MWh ha permitido una reducción del 35% en los costos de energía durante las horas punta, representando un ahorro anual estimado de US$ 420,000 en la facturación eléctrica. Se eliminaron 2 generadores diésel de respaldo que operaban de forma permanente, reduciendo los costos de combustible y mantenimiento asociados. Ambientalmente, el proyecto evita la emisión de 1,200 toneladas de CO₂ al año, contribuyendo directamente a la meta de transición hacia energías limpias con cero emisiones al 2030 en alcances 1 y 2. El sistema SCADA implementado permite el monitoreo remoto en tiempo real desde Lima, optimizando la gestión energética y anticipando necesidades de mantenimiento predictivo. La estabilidad del suministro eléctrico mejoró significativamente, eliminando las micro-interrupciones que afectaban equipos críticos como chancadoras y molinos. Además, se ha iniciado la ingeniería para la fase 2 del proyecto: un parque solar fotovoltaico de 7 MW que alimentará directamente el BESS, lo que incrementará el ahorro y la sostenibilidad de la operación.",
    features: [
      "Capacidad de 4 MW / 8 MWh con baterías LFP",
      "Reducción del 35% en costos de energía en horas punta",
      "Eliminación de 2 generadores diésel de respaldo",
      "Monitoreo remoto SCADA en tiempo real",
      "Reducción de 1,200 toneladas de CO₂ anuales",
      "Ejecución en modelo Fast Track (8 meses)",
    ],
    preview: {
      title: "Planta solar agroindustrial Ica",
      next: "Microred solar comunidades Loreto",
    },
  },
  3: {
    id: 3,
    name: "Microred solar comunidades Loreto",
    category: "microred inteligente",
    thumbnail: "assets/img/project/03.jpg",
    mainImage: "assets/img/project/proy0301.jpg",
    image1: "assets/img/project/proy0302.jpg",
    image2: "assets/img/project/proy0303.jpg",
    projectInfo: {
      client: "Electro Oriente S.A.",
      category: "Microred Inteligente",
      location: "Requena, Loreto, Perú",
      date: "Junio 2024",
      duration: "18 Meses",
      budget: "US$ 13,400,000",
    },
    description:
      "Construcción de la microred solar más grande del Perú en la ciudad de Requena, provincia ubicada a orillas del río Ucayali en la Amazonía peruana. El proyecto contempló la instalación de más de 12,000 módulos fotovoltaicos con una capacidad de 7.5 MWp y un sistema centralizado de almacenamiento en baterías de 9.6 MWh, reemplazando más del 60% de la generación térmica a diésel existente. La central beneficia directamente a 22,000 habitantes de localidades aisladas que anteriormente dependían exclusivamente de generadores diésel con servicio limitado a 14 horas diarias, brindando ahora suministro eléctrico las 24 horas del día, los 7 días de la semana. Este proyecto forma parte del programa de cambio de la matriz energética de la región Loreto, desarrollado junto a Amazonas Energía Solar (capital peruano de Novum Solar y capital francés de EDF).",
    scope:
      "El alcance del proyecto incluyó el estudio de pre-factibilidad y factibilidad técnico-económica para la zona amazónica, diseño de ingeniería de la microred híbrida solar-diésel con almacenamiento BESS, importación y transporte fluvial de más de 12,000 módulos fotovoltaicos y equipos de almacenamiento hasta Requena, obras civiles de acondicionamiento del terreno en zona tropical con alta humedad, instalación y montaje de la planta fotovoltaica de 7.5 MWp, implementación del sistema de almacenamiento centralizado de 9.6 MWh, integración con la central térmica existente mediante sistema de gestión inteligente, puesta en marcha progresiva y pruebas de rendimiento, y capacitación al personal técnico de Electro Oriente para la operación y mantenimiento.",
    results:
      "Los resultados del proyecto han transformado la calidad de vida de 22,000 habitantes de Requena y localidades aledañas. Por primera vez, estas comunidades amazónicas cuentan con suministro eléctrico continuo las 24 horas, los 7 días de la semana, cuando anteriormente solo disponían de 14 horas diarias con generadores diésel ruidosos y contaminantes. La microred ha reemplazado más del 60% de la generación térmica, reduciendo drásticamente el consumo de diésel y los costos asociados a su transporte fluvial hasta zonas aisladas. Durante su vida útil de 25 años, el proyecto evitará la emisión de más de 90,000 toneladas de CO₂, contribuyendo significativamente a la descarbonización de la matriz energética amazónica. El servicio eléctrico confiable ha impulsado el desarrollo económico local: nuevos negocios, mejora en servicios de salud con equipos que requieren energía continua, y mejor rendimiento escolar con iluminación nocturna. El éxito de Requena ha motivado la aprobación de 5 nuevas centrales solares en Loreto (Caballococha, El Estrecho, Lagunas, Contamana y Orellana) programadas para 2026-2027.",
    features: [
      "7.5 MWp de capacidad solar con 12,000+ módulos",
      "Almacenamiento BESS de 9.6 MWh centralizado",
      "Suministro 24/7 para 22,000 habitantes",
      "Reemplazo del 60% de generación diésel",
      "Evita más de 90,000 toneladas de CO₂ en su vida útil",
      "Microred más grande del Perú en zona amazónica",
    ],
    preview: {
      title: "Sistema BESS minera Arequipa",
      next: "Generación distribuida cadena retail",
    },
  },
  4: {
    id: 4,
    name: "Generación distribuida cadena retail",
    category: "ESCO solar",
    thumbnail: "assets/img/project/04.jpg",
    mainImage: "assets/img/project/proy0401.jpg",
    image1: "assets/img/project/proy0402.jpg",
    image2: "assets/img/project/proy0403.jpg",
    projectInfo: {
      client: "Grupo Financiero Nacional",
      category: "Generación Distribuida ESCO",
      location: "Lima y provincias, Perú",
      date: "Agosto 2024",
      duration: "6 Meses",
      budget: "US$ 1,200,000",
    },
    description:
      "Implementación de un sistema de generación distribuida mediante paneles solares fotovoltaicos en más de 48 sedes a nivel nacional de un importante grupo financiero peruano, bajo el modelo de negocio ESCO/PPA (Power Purchase Agreement). Con una capacidad instalada total de 650 kWp, el cliente accede a energía solar sin inversión inicial, pagando únicamente por la energía consumida a una tarifa preferencial. El proyecto genera más de 700,000 kWh de energía limpia al año, reduciendo significativamente el consumo de la red pública y contribuyendo a la meta corporativa de carbono neutralidad al 2032. La ejecución completa, desde el diseño del sistema hasta la puesta en operación comercial, se realizó en solo 6 meses, abarcando sedes en Lima metropolitana y agencias en diversas provincias del país.",
    scope:
      "El alcance del proyecto comprendió la evaluación energética individual de cada una de las 48+ sedes para dimensionar los sistemas óptimos, diseño de ingeniería personalizado por sede considerando las particularidades de cada techo y estructura, gestión de permisos y trámites con las distribuidoras eléctricas locales para la conexión a red, adquisición e importación de paneles de alta eficiencia e inversores, instalación simultánea en múltiples sedes coordinando equipos técnicos a nivel nacional, integración con medidores bidireccionales para el registro de inyección de excedentes, implementación de plataforma de monitoreo centralizado en tiempo real para todas las sedes, y capacitación del personal de mantenimiento del cliente. Algunos terrenos presentaron desafíos con matriz rocosa y pendientes superiores a 25 grados que requirieron soluciones de ingeniería civil especializadas.",
    results:
      "El proyecto ha demostrado ser un caso de éxito en generación distribuida corporativa en el Perú. Las 48+ sedes equipadas con paneles solares generan en conjunto más de 700,000 kWh de energía limpia al año, superando las proyecciones iniciales en un 8%. El modelo PPA permitió al grupo financiero acceder a energía renovable sin desembolso inicial, con una tarifa preferencial que representa un ahorro del 25% respecto a la tarifa convencional de la red pública. La reducción de aproximadamente 100 toneladas de CO₂ anuales ha fortalecido el reporte de sostenibilidad corporativo y acercado significativamente la meta de carbono neutralidad al 2032. La plataforma de monitoreo centralizado permite supervisar en tiempo real la generación de todas las sedes desde un solo dashboard, facilitando la detección temprana de anomalías y optimizando el mantenimiento preventivo. El éxito del proyecto ha motivado al cliente a evaluar la expansión a 30 sedes adicionales en una segunda fase, consolidando su liderazgo en sostenibilidad dentro del sector financiero peruano.",
    features: [
      "650 kWp distribuidos en 48+ sedes a nivel nacional",
      "Modelo PPA sin inversión inicial del cliente",
      "Más de 700,000 kWh de energía limpia al año",
      "Reducción de ~100 toneladas de CO₂ anuales",
      "Monitoreo centralizado en tiempo real",
      "Ejecución en 6 meses de diseño a operación",
    ],
    preview: {
      title: "Microred solar comunidades Loreto",
      next: "Complejo híbrido renovable Huaura",
    },
  },
  5: {
    id: 5,
    name: "Complejo híbrido renovable Huaura",
    category: "híbrido renovable",
    thumbnail: "assets/img/project/10.jpg",
    mainImage: "assets/img/project/proy0501.jpg",
    image1: "assets/img/project/proy0502.jpg",
    image2: "assets/img/project/proy0503.jpg",
    projectInfo: {
      client: "Colca Solar SAC / Huaura Power Group",
      category: "Híbrido Solar + Hidroeléctrica",
      location: "Sayán, Huaura, Lima, Perú",
      date: "Noviembre 2023",
      duration: "10 Meses",
      budget: "US$ 1,800,000",
    },
    description:
      "Desarrollo del primer complejo híbrido renovable del Perú conectado al Sistema Eléctrico Interconectado Nacional (SEIN), ubicado en el distrito de Sayán, provincia de Huaura, a 3 horas de Lima. El proyecto combina una central solar fotovoltaica de 1.62 MWp con la central hidroeléctrica existente del grupo Huaura Power (CFI Holding), creando un sistema de generación complementaria que maximiza la producción de energía limpia durante todo el día. La planta solar cuenta con más de 3,060 paneles fijos de 530 Wp cada uno y 7 inversores Huawei de última generación de 185 kW, que entregan una potencia AC de 1.30 MW directamente a la red nacional. Este hito marca un antes y un después en la generación renovable del país, demostrando que la integración solar-hidroeléctrica es viable y eficiente para inyectar energía limpia al SEIN.",
    scope:
      "El alcance del proyecto abarcó el estudio de recurso solar y análisis de complementariedad con la generación hidroeléctrica existente, ingeniería de detalle para la integración de ambas fuentes renovables en un punto de conexión al SEIN, adquisición e importación de 3,060 paneles fotovoltaicos de 530 Wp y 7 inversores Huawei grid-tie de 185 kW con tecnología MPPT (Maximum Power Point Tracker), obras civiles de preparación del terreno y cimentaciones para la estructura de soporte fija, montaje electromecánico de la planta fotovoltaica, integración con el sistema de control y protecciones de la central hidroeléctrica, pruebas de sincronización y despacho con el COES (Comité de Operación Económica del Sistema), puesta en servicio comercial y registro como central de generación renovable ante OSINERGMIN, y establecimiento del programa de operación y mantenimiento preventivo con vida útil proyectada de 25 años.",
    results:
      "El Complejo Híbrido Renovable Huaura se ha consolidado como un referente nacional en generación renovable. Desde su inauguración, la central solar de 1.62 MWp opera de forma complementaria con la hidroeléctrica, maximizando la inyección de energía limpia al SEIN durante todo el día: la solar genera en las horas de mayor irradiación y la hidroeléctrica compensa durante la noche y días nublados. El sistema híbrido ha demostrado una disponibilidad superior al 98%, cumpliendo exitosamente con los despachos coordinados por el COES. En sus primeros años de operación, el complejo ha evitado miles de toneladas de emisiones de CO₂, en camino a alcanzar las 60,000 toneladas proyectadas durante su vida útil de 25 años. El proyecto fue reconocido como el primer sistema híbrido renovable conectado al SEIN en el Perú, sentando un precedente regulatorio y técnico para futuros proyectos similares. Su éxito ha inspirado el desarrollo de nuevos complejos híbridos en otras regiones del país, posicionando a Huaura como un modelo de integración de fuentes renovables complementarias.",
    features: [
      "1.62 MWp solar + hidroeléctrica existente",
      "3,060 paneles de 530 Wp con 7 inversores Huawei",
      "Primer híbrido renovable conectado al SEIN",
      "Evita 60,000 toneladas de CO₂ en 25 años",
      "Inyección directa de energía limpia a la red nacional",
      "Vida útil proyectada de 25 años",
    ],
    preview: {
      title: "Generación distribuida cadena retail",
      next: "Central solar mina Chala",
    },
  },
  6: {
    id: 6,
    name: "Central solar mina Chala",
    category: "minería solar",
    thumbnail: "assets/img/project/11.jpg",
    mainImage: "assets/img/project/proy0601.jpg",
    image1: "assets/img/project/proy0602.jpg",
    image2: "assets/img/project/proy0603.jpg",
    projectInfo: {
      client: "Compañía Minera Chala SAC",
      category: "Microred Híbrida Solar + BESS",
      location: "Chala, Arequipa, Perú",
      date: "Enero 2024",
      duration: "7 Meses",
      budget: "US$ 1,500,000",
    },
    description:
      "Implementación de una microred híbrida renovable para operaciones mineras en Chala, Arequipa, compuesta por una central solar fotovoltaica de 1.5 MWp con 2,568 módulos solares y un sistema de almacenamiento en baterías (BESS) de 1 MWh. El sistema incluye un centro de control inteligente que gestiona en tiempo real la generación y el consumo energético, priorizando siempre la energía solar como fuente primaria sobre los generadores diésel existentes. La operación funciona con más del 50% de energía renovable, generando ahorros anuales superiores a US$ 300,000 en consumo de diésel. Uno de los mayores desafíos del proyecto fue la instalación sobre un terreno rocoso con pendientes superiores a 25 grados y difícil acceso, lo que requirió soluciones especializadas de ingeniería civil y logística para el transporte e izaje de equipos.",
    scope:
      "El alcance del proyecto incluyó el estudio de factibilidad técnico-económica y dimensionamiento del sistema híbrido solar-BESS-diésel, ingeniería de detalle para la integración con los generadores existentes de la mina, adquisición e importación de 2,568 módulos fotovoltaicos y sistema BESS de 1 MWh, obras civiles especializadas en terreno rocoso con pendientes de 25° incluyendo excavación, cimentaciones y estabilización del suelo, montaje electromecánico de la planta solar y sistema de almacenamiento, diseño e implementación del centro de control inteligente para gestión de recursos energéticos en tiempo real con priorización automática de fuente solar, integración con la red eléctrica interna de la mina y sistemas de protección, pruebas de rendimiento y puesta en marcha del sistema híbrido, y capacitación al personal técnico de la minera para operación y mantenimiento con vida útil proyectada de 20 años.",
    results:
      "La Central Solar Mina Chala ha superado las expectativas operativas y financieras desde su puesta en marcha. El sistema híbrido solar-BESS-diésel opera con más del 50% de energía renovable, logrando ahorros anuales superiores a US$ 300,000 en consumo de diésel, lo que proyecta un retorno de inversión en menos de 5 años. El centro de control inteligente ha optimizado la gestión energética, priorizando automáticamente la fuente solar y activando el BESS durante picos de demanda o transiciones entre fuentes, lo que ha eliminado las interrupciones de suministro que anteriormente afectaban equipos críticos de la operación minera. Ambientalmente, el proyecto evitará 18,000 toneladas de CO₂ durante su vida útil de 20 años, fortaleciendo el compromiso de la minera con la sostenibilidad. La confiabilidad del suministro eléctrico ha mejorado un 99.5%, permitiendo mayor productividad en las operaciones de extracción y procesamiento. El éxito del proyecto ha posicionado a la minera como referente en adopción de energías renovables dentro del sector minero artesanal y mediana minería en Arequipa, motivando a operaciones vecinas a evaluar soluciones similares.",
    features: [
      "1.5 MWp solar con 2,568 módulos + BESS 1 MWh",
      "Ahorro anual superior a US$ 300,000 en diésel",
      "Más del 50% de operación con energía renovable",
      "Centro de control inteligente en tiempo real",
      "Evita 18,000 toneladas de CO₂ en su vida útil",
      "Instalación en terreno rocoso con 25° de pendiente",
    ],
    preview: {
      title: "Complejo híbrido renovable Huaura",
      next: "Planta solar agroindustrial Ica",
    },
  },
};

// Lista de todos los proyectos para navegación
const allProjectsList = [
  { id: 1, name: "Planta solar agroindustrial Ica" },
  { id: 2, name: "Sistema BESS minera Arequipa" },
  { id: 3, name: "Microred solar comunidades Loreto" },
  { id: 4, name: "Generación distribuida cadena retail" },
  { id: 5, name: "Complejo híbrido renovable Huaura" },
  { id: 6, name: "Central solar mina Chala" },
];
