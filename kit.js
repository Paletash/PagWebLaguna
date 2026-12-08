(() => {
  "use strict";

  const labRoot = document.getElementById("kit-lab");
  if (!labRoot) return;

  /* =========================================================
     DATOS EMPÍRICOS POR SECTOR SCIAN (N = 185 · OLD-LND 2026)
     ========================================================= */
  const KIT_SECTORS = {
    "diseno-sistemas": {
      id: "diseno-sistemas",
      shortName: "Diseño de Sistemas",
      fullName: "Diseño de sistemas de cómputo y servicios relacionados",
      vacantes: "60 vacantes (32.4%)",
      salary: "$28,879 MXN",
      exp: "2.6 años",
      focus: "Traducción entre requerimientos de negocio, productos digitales, CRM y equipos técnicos.",
      translations: [
        {
          category: "Analítica y Producto",
          student: "Sé usar Excel y hice encuestas de usuarios en una materia de proyectos.",
          company: "Levantamiento de hallazgos UX y análisis de embudos de adopción en Power BI para priorizar mejoras en el roadmap del producto.",
          why: "En sistemas de cómputo, los reclutadores buscan puente entre el usuario y el equipo de ingeniería, no tareas aisladas.",
        },
        {
          category: "CRM y Operación Comercial",
          student: "Conozco cómo funcionan los CRM y llevé la materia de comercio electrónico.",
          company: "Diseño de flujos de seguimiento y automatización de ciclo de vida del cliente (CRM/Customer Success) orientados a retención.",
          why: "Roles como CRM Specialist y Customer Success lideran la entrada LND en este sector.",
        },
        {
          category: "Metodologías Ágiles",
          student: "Trabajé en equipo para entregar un proyecto final por avances.",
          company: "Coordinación de entregables bajo marco Scrum (historias de usuario, backlog en Jira y ceremonias ágiles) asegurando entregas a tiempo.",
          why: "Demostrar vocabulario operativo ágil reduce la curva de adaptación percibida por especialistas.",
        },
        {
          category: "Frontera IA 2026",
          student: "Uso ChatGPT para resumir lecturas y apoyarme con mis trabajos escolares.",
          company: "Implementación de flujos asistidos con IA generativa y copilotos para acelerar documentación funcional, pruebas y soporte.",
          why: "El 35% de las vacantes del sector ya valoran competencias emergentes de IA aplicada.",
        },
      ],
      cvTemplate: {
        targetRoles: "UX Researcher Jr. · CRM Specialist · Analista de Transformación Digital · Product Operations",
        summaryHint: "Enfoca tu resumen en tu capacidad para traducir necesidades del cliente en requerimientos claros, métricas de adopción y procesos digitales.",
        academicProject: "Caso sugerido: Rediseño de flujo de registro o prototipo funcional de app/plataforma evaluado con pruebas de usabilidad y KPIs de conversión.",
        metricsToInclude: ["% de reducción en fricción o pasos del usuario", "Tiempo de respuesta / adopción en prototipo", "Entregables completados en sprints"],
      },
      portfolioSections: [
        "01. Problema de negocio y perfil del usuario investigado",
        "02. Arquitectura de solución / flujo en Figma, Notion o Jira",
        "03. Tablero de métricas de adopción y retención (Power BI / Looker)",
        "04. Aprendizajes clave y siguientes iteraciones propuestas",
      ],
      pitches: {
        p30: "Hola, soy [Tu Nombre], estudiante de los últimos semestres de Negocios Digitales. Me especializo en conectar las necesidades del negocio con equipos de tecnología a través de análisis de datos, CRM y metodologías ágiles. En mi último proyecto apliqué investigación de usuarios y tableros en Power BI para reducir en [X]% la fricción del flujo digital. Busco aportar esa visión híbrida en [Nombre de la Empresa].",
        p60: "Soy [Tu Nombre], próximo egresado de la Licenciatura en Negocios Digitales con enfoque en transformación digital y operación de productos tecnológicos. Durante mi formación noté que muchos proyectos fallan por falta de comunicación entre el área comercial y desarrollo; por eso me he capacitado en Jira, SQL básico, CRM y analítica en Power BI. En un proyecto aplicado para [tipo de organización], estructuré el backlog funcional y un tablero de seguimiento que permitió identificar cuellos de botella y proponer mejoras medibles en retención. Me entusiasma el enfoque de [Nombre de la Empresa] en diseño de sistemas y quiero sumarme para ayudar a que cada solución tecnológica se traduzca en valor tangible para sus clientes.",
        english: "Hi, I'm [Your Name], a Digital Business senior focused on bridging business goals and technical teams. I combine analytical literacy in Power BI and SQL with agile coordination in Jira and CRM operations. In a recent capstone project, I mapped user friction points and built a KPI dashboard that improved workflow efficiency by [X]%. I'm excited to bring this business-tech mindset to [Company Name]—especially knowing how valuable bilingual collaboration is for scaling digital solutions.",
        star: {
          situacion: "Un proyecto escolar de plataforma digital presentaba abandono de usuarios antes de completar el registro y carecía de métricas claras de seguimiento.",
          tarea: "Diagnosticar el punto exacto de fuga y proponer un rediseño priorizado para el equipo técnico en 4 semanas.",
          accion: "Realicé pruebas de usabilidad con 15 usuarios, documenté historias de usuario en Jira y construí un tablero de embudo en Power BI para validar prioridades.",
          resultado: "Se simplificó el flujo de 6 a 3 pasos, elevando la tasa de finalización simulada en 32% y entregando documentación lista para desarrollo.",
        },
      },
      linkedin: {
        headline: "Negocios Digitales (LND) | Transformación Digital, CRM & Analítica BI | Scrum · Jira · Power BI · SQL | Inglés B2",
        about: "Estudiante de Negocios Digitales enfocado en traducir objetivos comerciales en soluciones digitales escalables.\n\nTrabajo en la intersección entre estrategia, experiencia de usuario y datos:\n• Analítica y seguimiento: Power BI, Excel avanzado y consultas SQL.\n• Operación de producto y cliente: Marcos ágiles (Scrum/Jira), CRM y mapeo de procesos.\n• Innovación aplicada: Flujos asistidos con IA generativa para documentación y análisis.\n\nBusco colaborar en equipos de Diseño de Sistemas y Transformación Digital en México donde la claridad de negocio acelere el impacto tecnológico.",
        keywords: {
          siempre: ["Excel avanzado", "Power BI", "Jira / Scrum", "Inglés B1–B2"],
          algunas: ["SQL", "HubSpot / Salesforce", "UX Research", "Product Ops"],
          nunca: ["AI Agents", "Jira AI / Copilot", "Flujos agénticos"],
        },
      },
    },

    "comercio-telas": {
      id: "comercio-telas",
      shortName: "Telas y Retail",
      fullName: "Comercio al por menor de telas",
      vacantes: "35 vacantes (18.9%)",
      salary: "$47,750 MXN",
      exp: "3.4 años",
      focus: "Growth marketing basado en retorno (ROAS/LTV), e-commerce rentable e IA aplicada a demanda.",
      translations: [
        {
          category: "Growth y Rentabilidad",
          student: "Sé manejar redes sociales y crear campañas de marketing digital.",
          company: "Gestión de adquisición digital orientada a rentabilidad (ROAS, CAC y LTV) con pruebas A/B para optimizar conversión en e-commerce.",
          why: "Este sector registra el salario promedio más alto ($47,750 MXN) cuando el perfil conecta marketing con margen real.",
        },
        {
          category: "Analítica Comercial",
          student: "Hago reportes de ventas y tablas dinámicas en Excel.",
          company: "Modelado de indicadores comerciales (ticket promedio, rotación de catálogo y embudo de compra) en Power BI y Looker Studio.",
          why: "En retail y comercialización, los datos deben responder qué SKU promover y dónde se pierde margen.",
        },
        {
          category: "Operación E-commerce",
          student: "Creé una tienda en línea de prueba para un proyecto de la escuela.",
          company: "Administración de catálogo digital, arquitectura de conversión (CRO) y experiencia omnicanal en plataformas como Shopify o VTEX.",
          why: "Posicionar proyectos escolares como operación comercial aplicada valida dominio del ciclo de venta.",
        },
        {
          category: "Frontera IA 2026",
          student: "Sé generar textos e imágenes con herramientas de inteligencia artificial.",
          company: "Automatización de activos creativos, segmentación predictiva y optimización de pujas en Retail Media mediante IA aplicada.",
          why: "El 52% de la muestra en este sector concentra demanda en frontera tecnológica e IA aplicada.",
        },
      ],
      cvTemplate: {
        targetRoles: "Growth Marketing & AI Specialist · e-Commerce Specialist · Product Owner Jr. · Analista BI Retail",
        summaryHint: "Destaca tu enfoque en crecimiento rentable: cómo combinas analítica comercial, optimización de conversión y herramientas de IA.",
        academicProject: "Caso sugerido: Plan de crecimiento e-commerce con presupuesto simulado, proyección de ROAS/CAC y tablero de seguimiento en Looker Studio.",
        metricsToInclude: ["ROAS / ROI proyectado o alcanzado", "Tasa de conversión (CVR) y ticket promedio", "Reducción de costo de adquisición (CAC)"],
      },
      portfolioSections: [
        "01. Diagnóstico comercial del catálogo y cliente objetivo",
        "02. Estrategia de adquisición, embudo de conversión y Retail Media",
        "03. Dashboard de rentabilidad (GMV, ROAS, CAC y LTV)",
        "04. Flujo de automatización con IA generativa para contenido o pujas",
      ],
      pitches: {
        p30: "Hola, soy [Tu Nombre], estudiante de Negocios Digitales con enfoque en Growth, E-commerce y analítica comercial. Me dedico a convertir datos de clientes y campañas en decisiones de rentabilidad usando Power BI, Looker Studio e IA aplicada. En mi proyecto más reciente diseñé una estrategia de embudo digital proyectando mejoras directas en conversión y ROAS. Me encantaría aportar este enfoque de crecimiento a [Nombre de la Empresa].",
        p60: "Soy [Tu Nombre], estudiante de últimos semestres de Negocios Digitales especializado en comercio electrónico, analítica y crecimiento basado en datos. A lo largo de mi carrera he combinado formación financiera y comercial con herramientas digitales como Looker Studio, Power BI, SQL básico y plataformas e-commerce. En un proyecto aplicado de comercialización digital, analicé el comportamiento de compra por segmento y propuse optimizaciones de catálogo y pauta asistidas con IA que elevaron la eficiencia del presupuesto. Dado que el retail moderno exige perfiles que hablen el idioma del margen y la tecnología, busco integrarme a [Nombre de la Empresa] para impulsar sus canales digitales con métricas claras.",
        english: "Hi, I'm [Your Name], a Digital Business senior focused on E-commerce Growth, Business Intelligence, and Applied AI. I help turn customer and campaign data into profitable decisions by tracking core KPIs like ROAS, CAC, LTV, and conversion rate across Looker Studio and Power BI. In a recent applied project, I built an acquisition and retention model that optimized ad spend efficiency. I'd love to bring this data-driven growth mindset to [Company Name].",
        star: {
          situacion: "Una marca de retail en caso de estudio invertía en pauta digital sin claridad sobre qué categorías generaban retorno real ni recompra.",
          tarea: "Estructurar un modelo de medición comercial y reasignar la estrategia de canales digitales para mejorar rentabilidad.",
          accion: "Consolidé datos de ventas y campañas en Looker Studio, calculé CAC y LTV por línea de producto y diseñé variaciones de anuncios asistidas con IA.",
          resultado: "Se identificó el 30% de inversión improductiva y se diseñó un plan omnicanal con proyección de mejora de +22% en ROAS.",
        },
      },
      linkedin: {
        headline: "Negocios Digitales (LND) | Growth Marketing, E-commerce & Applied AI | ROAS · Power BI · Looker Studio · VTEX/Shopify",
        about: "Estudiante de Negocios Digitales orientado a resultados comerciales en ecosistemas e-commerce y retail moderno.\n\nLo que aporto a equipos de crecimiento:\n• Decisiones con métricas de negocio: control de ROAS, CAC, LTV, GMV y tasa de conversión.\n• Visualización y análisis: Power BI, Looker Studio, Excel avanzado y fundamentos de SQL/Python.\n• Innovación en Growth: aplicación de IA generativa y automatización para escalar campañas y contenido.\n\nAbierto a oportunidades en Growth Marketing, E-commerce y Product Management en México.",
        keywords: {
          siempre: ["ROAS / CAC / LTV", "Power BI", "Looker Studio", "Inglés B2–C1"],
          algunas: ["Shopify / VTEX", "SQL / Python", "Scrum CSPO", "CRO / Growth"],
          nunca: ["Applied AI", "Pacvue / Retail Media IA", "IA Generativa en campañas"],
        },
      },
    },

    "infraestructura-computo": {
      id: "infraestructura-computo",
      shortName: "Infraestructura y Nube",
      fullName: "Provisión de infraestructura de cómputo y procesamiento",
      vacantes: "35 vacantes (18.9%)",
      salary: "$32,724 MXN",
      exp: "2.5 años",
      focus: "Operación digital estructurada, ecosistemas marketplace/web, analítica basal y ejecución confiable.",
      translations: [
        {
          category: "Analítica Operativa",
          student: "Sé usar Excel y revisar estadísticas de páginas web.",
          company: "Monitoreo operativo de tráfico, desempeño web y conversión (GA4 y Excel avanzado) para asegurar continuidad y cumplimiento de metas.",
          why: "El 51% de las vacantes de este sector exigen dominio sólido del umbral basal analítico desde el día uno.",
        },
        {
          category: "E-commerce y Marketplaces",
          student: "Ayudé a subir productos y revisar pedidos en plataformas en línea.",
          company: "Gestión operativa de catálogos, disponibilidad, pricing y desempeño en marketplaces (Amazon, Mercado Libre) alineada a SLAs.",
          why: "Grandes empleadores del sector (retail tech y telecom) valoran precisión operativa y control de incidencias.",
        },
        {
          category: "Sistemas Empresariales",
          student: "Vi temas de ERP y bases de datos en la universidad.",
          company: "Integración de información comercial entre canales digitales y sistemas ERP/CRM para conciliación de inventario y reportes ejecutivos.",
          why: "Conectar el canal digital con la operación back-office diferencia a un perfil LND de un perfil solo creativo.",
        },
        {
          category: "Automatización e IA",
          student: "Uso herramientas digitales para ahorrar tiempo en tareas repetitivas.",
          company: "Estandarización de reportes recurrentes y documentación operativa mediante macros, flujos automatizados y asistentes de IA.",
          why: "Reducir tiempos operativos demuestra madurez en entornos de alta demanda y procesamiento.",
        },
      ],
      cvTemplate: {
        targetRoles: "Analista de E-commerce y Marketplace · Strategy Analyst Jr. · Web Master Digital · Operaciones Digitales",
        summaryHint: "Subraya tu rigor operativo, dominio de Excel avanzado/GA4 y capacidad para mantener ecosistemas digitales ordenados y medibles.",
        academicProject: "Caso sugerido: Auditoría técnica y comercial de sitio web o tienda marketplace con tablero de KPIs operativos y plan de mejora SEO/conversión.",
        metricsToInclude: ["% de mejora en tiempos de reporte u operación", "Precisión de catálogo / reducción de errores", "Incremento de tráfico orgánico o conversión"],
      },
      portfolioSections: [
        "01. Diagnóstico del ecosistema digital (web, marketplace y flujo de datos)",
        "02. Matriz de KPIs operativos y tablero automatizado en Excel / BI",
        "03. Plan de optimización de catálogo, SEO técnico y experiencia de compra",
        "04. Protocolo de seguimiento y estandarización de procesos",
      ],
      pitches: {
        p30: "Hola, soy [Tu Nombre], estudiante de Negocios Digitales con enfoque en operación digital, marketplaces y analítica de desempeño. Me destaco por traducir datos de Excel avanzado, Google Analytics 4 y Power BI en procesos claros que evitan fugas operativas y mejoran la conversión. Busco aportar orden, análisis y ejecución ágil al equipo digital de [Nombre de la Empresa].",
        p60: "Soy [Tu Nombre], estudiante de Negocios Digitales enfocado en estrategia y operación de canales digitales. He desarrollado bases sólidas en analítica web (GA4), modelado en Excel avanzado, administración de marketplaces y entendimiento de sistemas empresariales como ERP y CRM. En un proyecto universitario de auditoría digital, estructuré un tablero de control que redujo el tiempo de consolidación de indicadores y detectó oportunidades directas en catálogo y posicionamiento. Me interesa sumarme a [Nombre de la Empresa] porque valoro los entornos de infraestructura robusta donde la precisión operativa impacta directamente en el negocio.",
        english: "Hi, I'm [Your Name], a Digital Business student specialized in digital operations, marketplace analytics, and web performance. I rely on advanced Excel, GA4, and Power BI to keep digital channels accurate, measurable, and aligned with commercial KPIs. In my latest applied audit, I streamlined reporting workflows and identified high-impact conversion fixes. I'm eager to bring structured execution and analytical rigor to [Company Name].",
        star: {
          situacion: "Un proyecto de canal digital contaba con reportes dispersos en múltiples hojas de cálculo, retrasando decisiones de inventario y pauta.",
          tarea: "Unificar las métricas de tráfico, catálogo y conversión en un sistema de seguimiento claro y replicable.",
          accion: "Limpié y normalicé las fuentes en Excel avanzado y GA4, definí 8 KPIs críticos y armé un tablero automatizado con alertas de variación.",
          resultado: "Se redujo en 60% el tiempo semanal de generación de reportes y se detectaron 4 productos clave con fuga de conversión.",
        },
      },
      linkedin: {
        headline: "Negocios Digitales (LND) | Operaciones Digitales, E-commerce & Analítica | Excel Avanzado · GA4 · Power BI · Marketplaces",
        about: "Estudiante de Negocios Digitales apasionado por la operación estructurada y la analítica aplicada a canales digitales.\n\nÁreas donde genero valor inmediato:\n• Control y análisis: Excel avanzado, Google Analytics 4 y tableros ejecutivos en Power BI.\n• Operación comercial: gestión de marketplaces, catálogos web y optimización de conversión.\n• Integración de procesos: documentación clara, trabajo ágil y automatización de reportes.\n\nEn búsqueda de retos en Operaciones Digitales, Estrategia y E-commerce en México.",
        keywords: {
          siempre: ["Excel avanzado", "Google Analytics 4", "KPIs de conversión", "Inglés funcional"],
          algunas: ["Amazon / Mercado Libre", "SAP / ERP", "SEO / SEM", "Operaciones Cloud"],
          nunca: ["Automatización de reportes", "Copilot / Claude", "Analytics predictivo"],
        },
      },
    },

    "consultoria-admin": {
      id: "consultoria-admin",
      shortName: "Consultoría Admin.",
      fullName: "Servicios de consultoría en administración",
      vacantes: "30 vacantes (16.2%)",
      salary: "$37,414 MXN",
      exp: "3.7 años",
      focus: "Estructuración de casos de negocio (ROI), gestión de proyectos digitales y diagnóstico basado en datos.",
      translations: [
        {
          category: "Estrategia y Business Case",
          student: "Hice planes de negocio y presentaciones de estrategia en la carrera.",
          company: "Estructuración de casos de negocio (ROI, análisis de viabilidad y hoja de ruta de transformación) para presentar recomendaciones a dirección.",
          why: "En consultoría (salario promedio $37,414 MXN) se evalúa claridad ejecutiva y sustento financiero.",
        },
        {
          category: "Gestión de Proyectos",
          student: "Fui líder de equipo en varios proyectos semestrales.",
          company: "Gestión integral de alcance, cronograma, riesgos y comunicación con stakeholders bajo marcos híbridos (Scrum/PMO).",
          why: "Roles como Project Manager Digital y Account Manager exigen control formal de entregables y expectativas.",
        },
        {
          category: "Diagnóstico con Datos",
          student: "Analicé bases de datos para entregas de estadística e investigación.",
          company: "Diagnóstico cuantitativo de procesos comerciales y construcción de tableros ejecutivos (Power BI/SQL) para fundamentar decisiones.",
          why: "La consultoría moderna ya no entrega solo diapositivas: respalda cada diagnóstico con evidencia analítica.",
        },
        {
          category: "Transformación con IA",
          student: "Investigué sobre inteligencia artificial aplicada a las empresas.",
          company: "Evaluación de casos de uso de IA generativa y automatización para optimizar procesos administrativos y productividad de equipos.",
          why: "IA y Ciencia de Datos es el clúster #1 demandado dentro de consultoría en nuestra base 2026.",
        },
      ],
      cvTemplate: {
        targetRoles: "Consultor Jr. de Transformación Digital · Project Manager Digital · Analista de Estrategia · RevOps Analyst",
        summaryHint: "Enfatiza pensamiento estructurado, comunicación ejecutiva, modelado de ROI y dominio de herramientas analíticas y de gestión.",
        academicProject: "Caso sugerido: Consultoría aplicada o diagnóstico integral de transformación digital para una PyME mexicana con análisis costo-beneficio.",
        metricsToInclude: ["ROI o ahorro proyectado en horas/costos", "Número de procesos diagnosticados y rediseñados", "Cumplimiento de hitos y entregables"],
      },
      portfolioSections: [
        "01. Resumen ejecutivo: reto del cliente e hipótesis de diagnóstico",
        "02. Análisis de datos y hallazgos clave (gráficos y brechas detectadas)",
        "03. Hoja de ruta priorizada (matriz impacto vs. esfuerzo y ROI estimado)",
        "04. Plan de gestión del cambio e indicadores de éxito (OKRs/KPIs)",
      ],
      pitches: {
        p30: "Hola, soy [Tu Nombre], estudiante de Negocios Digitales con enfoque en estrategia, gestión de proyectos y diagnóstico basado en datos. Me especializo en transformar problemas operativos complejos en hojas de ruta claras con impacto medible en ROI usando Power BI, marcos ágiles e IA aplicada. Busco aportar pensamiento estructurado y ejecución al equipo de consultoría de [Nombre de la Empresa].",
        p60: "Soy [Tu Nombre], próximo egresado de Negocios Digitales con fuerte orientación a consultoría y transformación digital. Mi formación une análisis administrativo y financiero con tecnología aplicada: domino Power BI, Excel avanzado, metodologías ágiles y evaluación de casos de uso con IA. En un proyecto de diagnóstico empresarial para una organización local, analicé sus flujos comerciales, construí un caso de negocio con retorno estimado y entregué un plan de implementación por fases. Me motiva integrarme a [Nombre de la Empresa] para colaborar en proyectos multidisciplinarios donde el rigor analítico se traduzca en decisiones estratégicas para los clientes.",
        english: "Hi, I'm [Your Name], a Digital Business senior focused on digital strategy, project management, and data-driven consulting. I structure ambiguous business challenges into clear roadmaps backed by ROI analysis, Power BI dashboards, and practical AI use cases. In a recent consulting-style academic engagement, I mapped operational bottlenecks and built a phased transformation plan. I'd be thrilled to contribute structured problem-solving to [Company Name].",
        star: {
          situacion: "Una PyME evaluada en proyecto académico tenía procesos manuales de cotización y seguimiento que limitaban su capacidad de escalar.",
          tarea: "Diagnosticar cuellos de botella y proponer una hoja de ruta de digitalización viable en presupuesto y tiempo.",
          accion: "Entrevisté a responsables clave, modelé tiempos y costos en Excel/Power BI y estructuré una matriz impacto-esfuerzo incorporando CRM y automatización con IA.",
          resultado: "Se entregó un business case ejecutivo con reducción proyectada de 40% en tiempo administrativo y plan de adopción en 90 días.",
        },
      },
      linkedin: {
        headline: "Negocios Digitales (LND) | Estrategia Digital, Project Management & Analítica | Power BI · Scrum · Business Case · IA",
        about: "Estudiante de Negocios Digitales enfocado en consultoría estratégica, gestión de proyectos digitales y optimización basada en datos.\n\nCómo ayudo a organizaciones a tomar mejores decisiones:\n• Diagnóstico y estrategia: estructuración de casos de negocio (ROI), mapeo de procesos y OKRs.\n• Analítica ejecutiva: modelado de indicadores en Power BI, Excel avanzado y fundamentos de SQL.\n• Ejecución ágil e innovación: coordinación PMO/Scrum y evaluación práctica de herramientas de IA.\n\nConectemos para colaborar en proyectos de Transformación Digital y Consultoría en México.",
        keywords: {
          siempre: ["Business Case / ROI", "Power BI", "Gestión ágil de proyectos", "Inglés B2–C1"],
          algunas: ["PMP / Scrum", "SQL / ETL", "Change Management", "RevOps"],
          nunca: ["Orquestación de IA", "Automatización de procesos", "Diagnóstico asistido por IA"],
        },
      },
    },

    "comercio-cosmeticos": {
      id: "comercio-cosmeticos",
      shortName: "Cosméticos y Belleza",
      fullName: "Comercio al por menor de cosméticos y perfumería",
      vacantes: "25 vacantes (13.5%)",
      salary: "$35,916 MXN",
      exp: "3.5 años",
      focus: "Inteligencia de negocios (BI), sell-in/sell-out, retail media algorítmico y fidelización omnicanal.",
      translations: [
        {
          category: "Business Intelligence",
          student: "Sé hacer gráficas y reportes en Power BI para analizar ventas.",
          company: "Desarrollo de tableros de Inteligencia de Negocios (sell-in, sell-out, participación y margen por SKU) para guiar decisiones comerciales.",
          why: "Analista y Coordinador de BI son puestos protagonistas en cosméticos y consumo masivo ($35,916 MXN prom.).",
        },
        {
          category: "Retail Media y E-commerce",
          student: "Conozco cómo vender en Amazon, Mercado Libre y tiendas en línea.",
          company: "Optimización de visibilidad digital, Buy Box, contenido A+ y campañas de Retail Media enfocadas en GMV y tasa de conversión.",
          why: "En belleza y cuidado personal, ganar la primera posición digital define directamente el volumen de venta.",
        },
        {
          category: "CRM y Fidelización",
          student: "Sé crear correos promocionales y encuestas de satisfacción.",
          company: "Segmentación de clientes y automatización de campañas de recompra (CRM/Lifecycle) para incrementar frecuencia y valor de vida (LTV).",
          why: "La recurrencia de compra es el motor financiero clave en perfumería y cosmética.",
        },
        {
          category: "Analítica Predictiva e IA",
          student: "Entiendo conceptos de inteligencia artificial y tendencias de consumo.",
          company: "Aprovechamiento de plataformas de inteligencia retail (ej. Luminate, scoring y pricing dinámico) para anticipar demanda y promociones.",
          why: "El 28% de las vacantes del sector ya incorporan herramientas avanzadas de inteligencia comercial e IA.",
        },
      ],
      cvTemplate: {
        targetRoles: "Business Intelligence Analyst Jr. · E-commerce & Retail Media Analyst · CRM Specialist · Business Development Jr.",
        summaryHint: "Combina tu capacidad técnica en BI/SQL con sensibilidad comercial hacia consumo masivo, recompra y desempeño en marketplaces.",
        academicProject: "Caso sugerido: Tablero BI de desempeño por categoría de producto (sell-out simulado, estacionalidad y estrategia de recompra CRM).",
        metricsToInclude: ["Crecimiento de GMV / sell-out por categoría", "Tasa de recompra o retención CRM", "Mejora en conversión (CVR) o margen"],
      },
      portfolioSections: [
        "01. Análisis de categoría, estacionalidad y comportamiento del consumidor",
        "02. Modelo de datos y tablero ejecutivo BI (SQL + Power BI / Looker)",
        "03. Estrategia de Retail Media y optimización de fichas en marketplaces",
        "04. Flujo de fidelización CRM para impulsar recompra recurrente",
      ],
      pitches: {
        p30: "Hola, soy [Tu Nombre], estudiante de Negocios Digitales con enfoque en Business Intelligence, Retail Media y fidelización de clientes. Traduzco datos comerciales de sell-out, conversión y recompra en tableros accionables en Power BI y SQL para acelerar ventas digitales. Me encantaría sumar este enfoque analítico y comercial a [Nombre de la Empresa].",
        p60: "Soy [Tu Nombre], próximo egresado de la Licenciatura en Negocios Digitales especializado en inteligencia comercial y comercio electrónico para consumo. He desarrollado habilidades prácticas en Power BI, SQL, análisis de indicadores como GMV, CVR y LTV, además de estrategias de CRM para impulsar la recompra. En un proyecto académico de inteligencia de negocios, modelé el comportamiento estacional de un catálogo de consumo y propuse ajustes promocionales que mejoraron el margen proyectado. Me entusiasma el dinamismo de [Nombre de la Empresa] en el sector belleza y busco aportar análisis claro que potencie tanto el canal digital como la relación con el consumidor.",
        english: "Hi, I'm [Your Name], a Digital Business senior specializing in Business Intelligence, E-commerce, and Retail Media. I turn sales and customer behavior data into actionable Power BI dashboards and CRM retention flows, focusing on GMV, conversion rate, and repeat purchase. In a recent capstone project, I modeled category seasonality to optimize promotional ROI. I'm excited to bring this analytical and consumer-centric lens to [Company Name].",
        star: {
          situacion: "Un catálogo de productos de consumo en caso práctico mostraba altas ventas en temporada promocional pero baja recompra en meses posteriores.",
          tarea: "Identificar los productos con mayor potencial de fidelización y diseñar un sistema de seguimiento BI y CRM.",
          accion: "Estructuré la base de ventas con SQL y Power BI, segmenté clientes por frecuencia y ticket promedio, y diseñé un flujo automatizado de recompra.",
          resultado: "Se priorizó el top 20% de SKUs responsables del 68% del margen y se planteó una estrategia CRM con meta de +18% en retención.",
        },
      },
      linkedin: {
        headline: "Negocios Digitales (LND) | Business Intelligence, E-commerce & Retail Media | Power BI · SQL · CRM · GMV/CVR",
        about: "Estudiante de Negocios Digitales enfocado en inteligencia de negocios, comercio electrónico y crecimiento de marcas de consumo.\n\nCompetencias clave que integro:\n• Business Intelligence: modelado y visualización de indicadores comerciales (sell-out, margen, GMV) en Power BI y SQL.\n• Canales digitales y Retail Media: optimización de marketplaces, conversión (CVR) y desempeño de catálogo.\n• Retención y valor del cliente: estrategias CRM orientadas a recompra y LTV.\n\nInteresado en aportar en equipos de BI, E-commerce y Desarrollo de Negocio en México.",
        keywords: {
          siempre: ["Power BI / Looker", "GMV / CVR", "Sell-in & Sell-out", "Inglés B2"],
          algunas: ["SQL / Snowflake", "Retail Media / Buy Box", "CRM / Fidelización", "SAP"],
          nunca: ["Walmart Luminate", "Pricing algorítmico", "Perpetua AI"],
        },
      },
    },
  };

  /* =========================================================
     CRITERIOS DE LA RÚBRICA DE AUTODIAGNÓSTICO (MÓDULO 5)
     ========================================================= */
  const RUBRIC_CRITERIA = [
    {
      id: "c1",
      weight: 20,
      title: "Lenguaje de impacto cuantificable (Antes vs. Después)",
      desc: "Tus logros en CV y entrevistas incluyen métricas (%, $, ahorro de tiempo o volumen) en lugar de listar materias cursadas.",
      tip: "Usa el Módulo 1 (Traductor) para reescribir al menos 3 viñetas de tu CV con verbo de acción + herramienta + resultado medible.",
    },
    {
      id: "c2",
      weight: 15,
      title: "Dominio visible del Umbral Basal (Lo que siempre piden)",
      desc: "Tu perfil refleja manejo práctico de Excel avanzado, visualización BI (Power BI/Looker) e indicadores digitales de rentabilidad.",
      tip: "Destaca en el primer tercio de tu CV las herramientas del umbral basal analítico; son el primer filtro de selección.",
    },
    {
      id: "c3",
      weight: 20,
      title: "Alineación con diferenciadores de tu sector SCIAN",
      desc: "Adaptaste tu perfil con al menos 2 herramientas o conceptos clave del sector al que postulas (ej. SQL, CRM, ERP, Scrum o Retail Media).",
      tip: "Revisa las keywords de la sección 'Algunas veces' en el Módulo 4 para personalizar tu CV según la vacante.",
    },
    {
      id: "c4",
      weight: 15,
      title: "Proyectos académicos documentados como experiencia aplicada",
      desc: "Cuentas con un portafolio o sección de proyectos estructurada bajo método STAR (Situación, Tarea, Acción, Resultado).",
      tip: "Descarga la Guía de Portafolio del Módulo 2 y documenta 2 proyectos universitarios como casos reales de negocio.",
    },
    {
      id: "c5",
      weight: 15,
      title: "Proyección verificable de inglés técnico (Prima +96.5%)",
      desc: "Indicas tu nivel real de inglés (B1–C1) y tienes preparado un elevator pitch breve en inglés para entrevistas.",
      tip: "Practica y adapta el Pitch en Inglés del Módulo 3; dominar B2–C1 casi duplica el salario promedio en nuestra muestra.",
    },
    {
      id: "c6",
      weight: 15,
      title: "LinkedIn optimizado con keywords del Modelo Tripartito",
      desc: "Tu titular profesional, extracto 'Acerca de' y sección de destacados muestran evidencias y palabras clave buscadas en 2026.",
      tip: "Aplica el Checklist de LinkedIn del Módulo 4 y copia el bloque de titular y extracto adaptado a tu sector.",
    },
  ];

  const LINKEDIN_CHECKLIST_ITEMS = [
    "Titular profesional con fórmula: Perfil LND + Especialidad del sector + 3 herramientas clave.",
    "Extracto 'Acerca de' en primera persona enfocado en problemas de negocio que sabes resolver.",
    "Sección 'Destacados' con al menos 1 tablero BI, presentación ejecutiva o caso de estudio en PDF/enlace.",
    "Sección 'Aptitudes' actualizada con keywords de los 3 niveles (Umbral Basal, Diferenciador y Frontera IA).",
    "Experiencia académica o servicio social redactado con viñetas de impacto (sin jerga escolar pasiva).",
  ];

  /* =========================================================
     ESTADO GLOBAL DEL LABORATORIO
     ========================================================= */
  let activeSectorId = "diseno-sistemas";
  let activeDimension = "mensaje"; // mensaje | canales | validacion
  let translatorMode = "empresa"; // estudiante | empresa
  let cardOverrides = {}; // { index: "estudiante" | "empresa" }
  let activeCvView = "preview"; // preview | builder | auditor
  let activePitchTab = "p30"; // p30 | p60 | english | star
  const linkedinChecked = new Set();
  const rubricChecked = new Set();

  const CV_BUILDER_STORAGE_KEY = "old_lnd_cv_builder_v1";
  const DEFAULT_CV_BUILDER = {
    fullName: "",
    location: "Ciudad de México, México",
    phone: "",
    email: "",
    linkedin: "",
    university: "",
    graduation: "Egreso 2026",
    summary: "",
    proj1Title: "",
    proj1Org: "",
    proj1Date: "2026",
    proj1Bullets: "",
    proj2Title: "",
    proj2Org: "",
    proj2Date: "2025 – 2026",
    proj2Bullets: "",
    certifications: "",
    englishLevel: "Inglés B2",
  };

  function loadCvBuilderState() {
    try {
      const raw = window.sessionStorage?.getItem(CV_BUILDER_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_CV_BUILDER };
      return { ...DEFAULT_CV_BUILDER, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_CV_BUILDER };
    }
  }

  function saveCvBuilderState(state) {
    try {
      window.sessionStorage?.setItem(CV_BUILDER_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora si sessionStorage está bloqueado
    }
  }

  const cvBuilderState = loadCvBuilderState();
  const atsAuditorState = {
    cvText: "",
    jobText: "",
  };

  /* =========================================================
     REFERENCIAS DEL DOM
     ========================================================= */
  const sectorButtons = Array.from(document.querySelectorAll(".sector-chip"));
  const sectorContextBar = document.getElementById("kit-sector-context");

  const dimTabs = Array.from(document.querySelectorAll('#kit-dim-tabs [role="tab"]'));
  const dimPanels = {
    mensaje: document.getElementById("dim-panel-mensaje"),
    canales: document.getElementById("dim-panel-canales"),
    validacion: document.getElementById("dim-panel-validacion"),
  };

  // Dimensión 1: Traductor
  const modeButtons = Array.from(document.querySelectorAll("[data-translator-mode]"));
  const translatorGrid = document.getElementById("translator-grid");

  // Dimensión 2: Canales (Módulos 2, 3 y 4)
  const cvSubTabs = Array.from(document.querySelectorAll(".cv-sub-tab"));
  const cvPreviewBox = document.getElementById("cv-sector-preview");
  const pitchSubTabs = Array.from(document.querySelectorAll(".pitch-tab"));
  const pitchStage = document.getElementById("pitch-stage");
  const linkedinHeadlineEl = document.getElementById("linkedin-headline-text");
  const linkedinAboutEl = document.getElementById("linkedin-about-text");
  const linkedinKeywordsBox = document.getElementById("linkedin-keywords-box");
  const linkedinChecklistEl = document.getElementById("linkedin-checklist");

  // Dimensión 3: Validación (Módulo 5)
  const rubricListEl = document.getElementById("rubric-list");
  const scoreValueEl = document.getElementById("rubric-score-value");
  const scoreRingEl = document.getElementById("rubric-progress-bar");
  const scoreBadgeEl = document.getElementById("rubric-status-badge");
  const scoreTitleEl = document.getElementById("rubric-status-title");
  const scoreDescEl = document.getElementById("rubric-status-desc");
  const scoreTipsEl = document.getElementById("rubric-tips-list");

  // Feedback / Toast accesible
  const liveToast = document.getElementById("kit-live-toast");
  let toastTimer = null;

  // Dossier Editorial Modal (Opción A)
  const dossierModal = document.getElementById("kit-dossier-modal");
  const dossierModalTitle = document.getElementById("dossier-modal-title");
  const dossierSheetContent = document.getElementById("dossier-sheet-content");
  const dossierPrintBtn = document.getElementById("dossier-print-btn");
  const dossierWordBtn = document.getElementById("dossier-word-btn");
  const dossierCloseBtn = document.getElementById("dossier-close-btn");
  let lastDossierTrigger = null;

  function showToast(message) {
    if (!liveToast) return;
    liveToast.textContent = message;
    liveToast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      liveToast.classList.remove("visible");
    }, 3400);
  }

  /* =========================================================
     UTILIDADES: COPIADO Y DESCARGA DIRECTA REAL
     ========================================================= */
  async function copyToClipboard(text, buttonEl, labelSuccess = "¡Copiado!") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }

      if (buttonEl) {
        const originalHTML = buttonEl.dataset.originalHtml || buttonEl.innerHTML;
        buttonEl.dataset.originalHtml = originalHTML;
        buttonEl.classList.add("copied");
        buttonEl.innerHTML = `
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m5 12 4 4L19 6" />
          </svg>
          <span>${labelSuccess}</span>
        `;
        window.setTimeout(() => {
          buttonEl.classList.remove("copied");
          buttonEl.innerHTML = originalHTML;
        }, 2000);
      }
      showToast("Contenido copiado al portapapeles listo para pegar.");
    } catch {
      showToast("No se pudo copiar automáticamente. Selecciona el texto manualmente.");
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeAtsText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9+$%.\s/-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const PDF_WINANSI_MAP = {
    8211: 0x96, // –
    8212: 0x97, // —
    8216: 0x91, // ‘
    8217: 0x92, // ’
    8220: 0x93, // “
    8221: 0x94, // ”
    8226: 0x95, // •
  };

  function escapePdfText(str) {
    let out = "";
    for (const ch of String(str || "")) {
      const code = ch.charCodeAt(0);
      if (ch === "\\" || ch === "(" || ch === ")") {
        out += "\\" + ch;
      } else if (code >= 32 && code <= 126) {
        out += ch;
      } else if (code >= 160 && code <= 255) {
        out += "\\" + code.toString(8).padStart(3, "0");
      } else if (PDF_WINANSI_MAP[code]) {
        out += "\\" + PDF_WINANSI_MAP[code].toString(8).padStart(3, "0");
      } else {
        out += " ";
      }
    }
    return out;
  }

  function wrapPdfText(text, maxChars) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let current = "";
    for (const word of words) {
      const next = current ? `${current} ${word}` : word;
      if (next.length <= maxChars) {
        current = next;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function buildSinglePagePdfBytes(ops, useSerifFonts = false) {
    const streamContent = ops.join("\n") + "\n";
    const f1 = useSerifFonts ? "Times-Roman" : "Helvetica";
    const f2 = useSerifFonts ? "Times-Bold" : "Helvetica-Bold";
    const f3 = useSerifFonts ? "Times-Italic" : "Helvetica-Oblique";

    const objects = [
      "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
      "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
      "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>\nendobj\n",
      `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /${f1} /Encoding /WinAnsiEncoding >>\nendobj\n`,
      `5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /${f2} /Encoding /WinAnsiEncoding >>\nendobj\n`,
      `6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /${f3} /Encoding /WinAnsiEncoding >>\nendobj\n`,
      `7 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}endstream\nendobj\n`,
    ];

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    for (const obj of objects) {
      offsets.push(pdf.length);
      pdf += obj;
    }

    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += "0000000000 65535 f \n";
    for (let i = 1; i <= objects.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) {
      bytes[i] = pdf.charCodeAt(i) & 0xff;
    }
    return bytes;
  }

  function hasCustomCvData(state = cvBuilderState) {
    return Boolean(
      state.fullName.trim() ||
      state.email.trim() ||
      state.university.trim() ||
      state.proj1Title.trim() ||
      state.proj1Bullets.trim()
    );
  }

  function resolveCvData(sector, state = cvBuilderState) {
    const primaryRole = sector.cvTemplate.targetRoles.split("·")[0].trim();
    const isCustom = hasCustomCvData(state);

    const parseBullets = (raw, fallback) => {
      const list = String(raw || "")
        .split(/\r?\n/)
        .map((line) => line.replace(/^[\s•*\-]+/, "").trim())
        .filter(Boolean);
      return list.length ? list : fallback;
    };

    const contactParts = [
      state.location.trim() || "Ciudad de México, México",
      state.phone.trim() || (isCustom ? "" : "+52 [55 0000 0000]"),
      state.email.trim() || (isCustom ? "" : "[nombre.apellido@correo.com]"),
      state.linkedin.trim() || (isCustom ? "" : "linkedin.com/in/[tu-perfil]"),
    ].filter(Boolean);

    const proj1Bullets = parseBullets(
      state.proj1Bullets,
      sector.translations.slice(0, 3).map((t) => t.company)
    );

    const proj2Title = state.proj2Title.trim();
    const proj2Bullets = parseBullets(
      state.proj2Bullets,
      isCustom
        ? []
        : [
          "[Verbo de acción en pasado] + [herramienta técnica usada] + [resultado cuantificable en %, tiempo o monto $].",
          "[Verbo de acción en pasado] + [colaboración con equipo o cliente] + [entregable o mejora alcanzada].",
        ]
    );

    return {
      isCustom,
      fullName: state.fullName.trim() || "[NOMBRE(S) APELLIDO(S)]",
      contactLine: contactParts.join(" • "),
      location: state.location.trim() || "Ciudad de México, México",
      university: state.university.trim() || "[NOMBRE DE TU INSTITUCIÓN / UNIVERSIDAD]",
      degree: "Licenciatura en Negocios Digitales (LND)",
      graduation: state.graduation.trim() || "Egreso esperado: 2026",
      summary: state.summary.trim() || sector.cvTemplate.summaryHint,
      primaryRole,
      proj1Title: state.proj1Title.trim() || "[Proyecto Aplicado o Prácticas Profesionales]",
      proj1Org: state.proj1Org.trim() || `${primaryRole} · ${sector.shortName}`,
      proj1Date: state.proj1Date.trim() || "2026",
      proj1Bullets,
      proj2Title: proj2Title || (isCustom ? "" : "[Segundo Proyecto / Servicio Social / Emprendimiento]"),
      proj2Org: state.proj2Org.trim() || (isCustom ? "" : "[Rol desempeñado]"),
      proj2Date: state.proj2Date.trim() || "[Mes Año] – [Mes Año]",
      proj2Bullets,
      certifications:
        state.certifications.trim() || "Power BI · Google Analytics 4 · Scrum Fundamentals · SQL",
      englishLevel:
        state.englishLevel.trim() || "Inglés B2 (Intermedio Avanzado · +96.5% prima salarial LND)",
    };
  }

  function triggerFileDownload(filename, content, mimeType = "text/markdown;charset=utf-8") {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Descarga iniciada: ${filename}`);
  }

  function wrapWordDocument(title, bodyHtml) {
    return `\ufeff<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>
    body { font-family: Calibri, "Segoe UI", Arial, sans-serif; color: #16181d; line-height: 1.5; font-size: 11pt; }
    h1 { color: #750946; font-size: 20pt; margin: 0 0 4pt; border-bottom: 2px solid #750946; padding-bottom: 6pt; }
    h2 { color: #750946; font-size: 13pt; margin: 16pt 0 6pt; border-left: 4px solid #750946; padding-left: 8pt; text-transform: uppercase; }
    h3 { color: #0a0a0c; font-size: 11.5pt; margin: 10pt 0 4pt; }
    p { margin: 4pt 0 8pt; }
    ul { margin: 4pt 0 10pt 18pt; }
    li { margin-bottom: 4pt; }
    .meta { color: #52555a; font-size: 9.5pt; margin-bottom: 12pt; }
    .box { background-color: #f7f6f8; border: 1px solid #d9d6dd; padding: 10pt 12pt; margin: 8pt 0; }
    .before { color: #8a1939; font-size: 10pt; }
    .after { color: #0b5d3f; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; margin: 8pt 0 12pt; }
    th, td { border: 1px solid #d5d2da; padding: 6pt 8pt; text-align: left; vertical-align: top; font-size: 10pt; }
    th { background-color: #750946; color: #ffffff; }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;
  }

  function buildCvWordDoc(sector, customState = cvBuilderState) {
    const cv = resolveCvData(sector, customState);
    const guideHtml = cv.isCustom
      ? ""
      : `<div class="hv-guide">
    <strong>GUÍA RÁPIDA FORMATO HARVARD ATS (BORRA ESTE RECUADRO ANTES DE ENVIAR):</strong><br />
    1 página máximo &middot; Sin tablas, sin fotografía ni columnas múltiples &middot; Sector objetivo: <strong>${escapeHtml(sector.fullName)}</strong> (${escapeHtml(sector.salary)} prom.) &middot; Roles afines: ${escapeHtml(sector.cvTemplate.targetRoles)}
  </div>`;

    const proj2Html = cv.proj2Title
      ? `
  <p class="hv-entry"><strong>${escapeHtml(cv.proj2Title)}</strong> | ${escapeHtml(cv.location)}<br />
  <span class="hv-role">${escapeHtml(cv.proj2Org)}</span> &bull; ${escapeHtml(cv.proj2Date)}</p>
  ${cv.proj2Bullets.length
        ? `<ul class="hv-list">${cv.proj2Bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
        : ""
      }`
      : "";

    return `\ufeff<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="UTF-8" />
  <title>CV Formato Harvard ATS LND 2026 - ${escapeHtml(sector.shortName)}</title>
  <style>
    @page { size: letter; margin: 0.6in 0.65in; }
    body { font-family: "Times New Roman", Georgia, serif; color: #000000; font-size: 10.5pt; line-height: 1.34; margin: 0; }
    .hv-header { text-align: center; margin-bottom: 10pt; }
    .hv-name { font-size: 15pt; font-weight: bold; letter-spacing: 0.5pt; text-transform: uppercase; margin: 0 0 3pt; }
    .hv-contact { font-size: 9.5pt; margin: 0; }
    .hv-guide { font-family: Calibri, Arial, sans-serif; font-size: 9pt; color: #333333; border: 1pt dashed #888888; padding: 6pt 8pt; margin-bottom: 10pt; }
    h2 { font-size: 10.5pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.4pt; border-bottom: 1pt solid #000000; padding-bottom: 2pt; margin: 11pt 0 5pt; }
    p.hv-entry { margin: 5pt 0 2pt; }
    .hv-role { font-style: italic; }
    ul.hv-list { margin: 3pt 0 6pt 16pt; padding: 0; }
    ul.hv-list li { margin-bottom: 2.5pt; }
    p.hv-line { margin: 2pt 0 4pt; }
  </style>
</head>
<body>
  ${guideHtml}

  <div class="hv-header">
    <p class="hv-name">${escapeHtml(cv.fullName)}</p>
    <p class="hv-contact">${escapeHtml(cv.contactLine)}</p>
  </div>

  <h2>Educación</h2>
  <p class="hv-entry"><strong>${escapeHtml(cv.university)}</strong> | ${escapeHtml(cv.location)}<br />
  <span class="hv-role">${escapeHtml(cv.degree)}</span> &bull; ${escapeHtml(cv.graduation)}</p>
  <p class="hv-line"><strong>Cursos relevantes:</strong> Analítica de Negocios, Inteligencia Comercial, Estrategia Digital, Gestión Ágil de Proyectos.</p>
  <p class="hv-line"><strong>Perfil enfocado:</strong> ${escapeHtml(cv.summary)}</p>

  <h2>Experiencia Aplicada y Proyectos Relevantes</h2>
  <p class="hv-entry"><strong>${escapeHtml(cv.proj1Title)}</strong> | ${escapeHtml(cv.location)}<br />
  <span class="hv-role">${escapeHtml(cv.proj1Org)}</span> &bull; ${escapeHtml(cv.proj1Date)}</p>
  <ul class="hv-list">
    ${cv.proj1Bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
  </ul>
  ${proj2Html}

  <h2>Liderazgo y Actividades Académicas</h2>
  <p class="hv-entry"><strong>Observatorio Laboral Digital (OLD-LND 2026) &middot; Grupo 3GM2</strong> | ${escapeHtml(cv.location)}<br />
  <span class="hv-role">Investigador / Analista de Competencias Digitales</span> &bull; 2026</p>
  <ul class="hv-list">
    <li>Analicé competencias laborales, brechas salariales e indicadores sectoriales en 185 vacantes reales de México para vincular talento LND con la industria.</li>
  </ul>

  <h2>Habilidades Técnicas, Certificaciones e Idiomas</h2>
  <p class="hv-line"><strong>Competencias Esenciales:</strong> ${escapeHtml(sector.linkedin.keywords.siempre.join(", "))}</p>
  <p class="hv-line"><strong>Especialización (${escapeHtml(sector.shortName)}):</strong> ${escapeHtml(sector.linkedin.keywords.algunas.join(", "))}</p>
  <p class="hv-line"><strong>Frontera Tecnológica e IA:</strong> ${escapeHtml(sector.linkedin.keywords.nunca.join(", "))}</p>
  <p class="hv-line"><strong>Certificaciones:</strong> ${escapeHtml(cv.certifications)}</p>
  <p class="hv-line"><strong>Idiomas:</strong> Español (Nativo), ${escapeHtml(cv.englishLevel)}</p>
</body>
</html>`;
  }

  function buildCvPdfBytes(sector, customState = cvBuilderState) {
    const cv = resolveCvData(sector, customState);
    const ops = [];
    const marginX = 46;
    const rightX = 566;
    const maxWidthChars = 94;
    let y = 748;

    const addText = (font, size, x, yPos, text) => {
      ops.push("0 0 0 rg");
      ops.push(`BT /${font} ${size} Tf 1 0 0 1 ${x} ${yPos} Tm (${escapePdfText(text)}) Tj ET`);
    };

    const addCenteredText = (font, size, yPos, text) => {
      const approxWidth = text.length * size * 0.44;
      const x = Math.max(marginX, Math.round((612 - approxWidth) / 2));
      addText(font, size, x, yPos, text);
    };

    const canDraw = (need = 14) => y - need >= 36;

    const addSectionHeading = (title) => {
      if (!canDraw(24)) return;
      y -= 6;
      addText("F2", 10.5, marginX, y, title.toUpperCase());
      y -= 4;
      ops.push("0 0 0 RG 0.8 w");
      ops.push(`${marginX} ${y} m ${rightX} ${y} l S`);
      y -= 13;
    };

    const addWrappedParagraph = (font, size, text, indent = 0, lineHeight = 12.5) => {
      const lines = wrapPdfText(text, Math.max(40, maxWidthChars - Math.round(indent / 4)));
      for (const line of lines) {
        if (!canDraw(lineHeight)) break;
        addText(font, size, marginX + indent, y, line);
        y -= lineHeight;
      }
    };

    const addBullet = (text) => {
      const lines = wrapPdfText(text, maxWidthChars - 6);
      lines.forEach((line, idx) => {
        if (!canDraw(12)) return;
        const prefix = idx === 0 ? "•  " : "   ";
        addText("F1", 9.8, marginX + 6, y, `${prefix}${line}`);
        y -= 12;
      });
    };

    // Cabecera centrada Harvard ATS (texto plano lineal)
    addCenteredText("F2", 14.5, y, cv.fullName.toUpperCase());
    y -= 15;
    const contactLines = wrapPdfText(cv.contactLine, 90);
    contactLines.slice(0, 2).forEach((line) => {
      addCenteredText("F1", 9.2, y, line);
      y -= 12;
    });
    y -= 2;

    // 1. Educación
    addSectionHeading("Educación");
    if (canDraw(26)) {
      addText("F2", 10, marginX, y, `${cv.university}  |  ${cv.location}`);
      y -= 12.5;
      addText("F3", 9.8, marginX, y, `${cv.degree}  •  ${cv.graduation}`);
      y -= 13;
    }
    addWrappedParagraph(
      "F1",
      9.6,
      "Cursos relevantes: Analítica de Negocios, Inteligencia Comercial, Estrategia Digital, Gestión Ágil de Proyectos.",
      0,
      12
    );
    addWrappedParagraph("F1", 9.6, `Perfil enfocado: ${cv.summary}`, 0, 12);

    // 2. Experiencia Aplicada y Proyectos
    addSectionHeading("Experiencia Aplicada y Proyectos Relevantes");
    if (canDraw(26)) {
      addText("F2", 10, marginX, y, `${cv.proj1Title}  |  ${cv.location}`);
      y -= 12.5;
      addText("F3", 9.8, marginX, y, `${cv.proj1Org}  •  ${cv.proj1Date}`);
      y -= 13;
    }
    cv.proj1Bullets.slice(0, 4).forEach((b) => addBullet(b));

    if (cv.proj2Title && canDraw(32)) {
      y -= 4;
      addText("F2", 10, marginX, y, `${cv.proj2Title}  |  ${cv.location}`);
      y -= 12.5;
      addText("F3", 9.8, marginX, y, `${cv.proj2Org}  •  ${cv.proj2Date}`);
      y -= 13;
      cv.proj2Bullets.slice(0, 3).forEach((b) => addBullet(b));
    }

    // 3. Liderazgo y Actividades Académicas
    if (canDraw(44)) {
      addSectionHeading("Liderazgo y Actividades Académicas");
      addText("F2", 10, marginX, y, `Observatorio Laboral Digital (OLD-LND 2026) · Grupo 3GM2  |  ${cv.location}`);
      y -= 12.5;
      addText("F3", 9.8, marginX, y, "Investigador / Analista de Competencias Digitales  •  2026");
      y -= 13;
      addBullet(
        "Analicé competencias laborales, brechas salariales e indicadores sectoriales en 185 vacantes reales de México para vincular talento LND con la industria."
      );
    }

    // 4. Habilidades Técnicas, Certificaciones e Idiomas
    if (canDraw(58)) {
      addSectionHeading("Habilidades Técnicas, Certificaciones e Idiomas");
      addWrappedParagraph(
        "F1",
        9.5,
        `Competencias Esenciales: ${sector.linkedin.keywords.siempre.join(", ")}`,
        0,
        12
      );
      addWrappedParagraph(
        "F1",
        9.5,
        `Especialización (${sector.shortName}): ${sector.linkedin.keywords.algunas.join(", ")}`,
        0,
        12
      );
      addWrappedParagraph(
        "F1",
        9.5,
        `Frontera Tecnológica e IA: ${sector.linkedin.keywords.nunca.join(", ")}`,
        0,
        12
      );
      addWrappedParagraph("F1", 9.5, `Certificaciones: ${cv.certifications}`, 0, 12);
      addWrappedParagraph("F1", 9.5, `Idiomas: Español (Nativo), ${cv.englishLevel}`, 0, 12);
    }

    return buildSinglePagePdfBytes(ops, true);
  }

  function buildPortfolioWordDoc(sector) {
    const bodyHtml = `
      <h1>Guía de Portafolio Aplicado por Sector &mdash; OLD-LND 2026</h1>
      <p class="meta">Observatorio Laboral Digital (3GM2) &middot; Sector objetivo: ${sector.fullName}</p>
      <div class="box">
        <strong>¿Por qué presentar un portafolio?</strong><br />
        Los especialistas entrevistados confirmaron que las evidencias tangibles (tableros BI, casos de negocio y procesos documentados) compensan la falta de experiencia laboral formal en perfiles junior.
      </div>

      <h2>1. Estructura Recomendada de tu Caso de Estudio (4 Bloques)</h2>
      <ul>
        ${sector.portfolioSections.map((s) => `<li><strong>${s}</strong></li>`).join("")}
      </ul>

      <h2>2. Proyecto Sugerido para este Sector</h2>
      <p>${sector.cvTemplate.academicProject}</p>

      <h2>3. Narrativa Modelo en Método STAR</h2>
      <table>
        <tr><th width="22%">Etapa STAR</th><th>Aplicación recomendada para ${sector.shortName}</th></tr>
        <tr><td><strong>S &middot; Situación</strong></td><td>${sector.pitches.star.situacion}</td></tr>
        <tr><td><strong>T &middot; Tarea</strong></td><td>${sector.pitches.star.tarea}</td></tr>
        <tr><td><strong>A &middot; Acción</strong></td><td>${sector.pitches.star.accion}</td></tr>
        <tr><td><strong>R &middot; Resultado</strong></td><td>${sector.pitches.star.resultado}</td></tr>
      </table>

      <h2>4. Indicadores que Deben Verse en tus Capturas o Tableros</h2>
      <ul>
        ${sector.cvTemplate.metricsToInclude.map((m) => `<li>${m}</li>`).join("")}
      </ul>
    `;
    return wrapWordDocument(`Guia Portafolio LND 2026 - ${sector.shortName}`, bodyHtml);
  }

  function renderDossierSheetHtml(sector) {
    let totalRubric = 0;
    const rubricRows = RUBRIC_CRITERIA.map((c) => {
      const done = rubricChecked.has(c.id);
      if (done) totalRubric += c.weight;
      return `
        <tr>
          <td class="dossier-check-cell">${done ? "✓" : "○"}</td>
          <td><strong>${c.title}</strong><br /><small>${c.desc}</small></td>
          <td class="dossier-weight-cell">${c.weight}%</td>
        </tr>
      `;
    }).join("");

    return `
      <header class="dossier-cover">
        <div class="dossier-cover-top">
          <div class="dossier-brand-lockup">
            <img src="./img/LogoActualWebp.webp" alt="Emblema Licenciatura en Negocios Digitales" width="52" height="52" />
            <img src="./img/LND6Webp.webp" alt="Insignia 3GM2 LND" width="46" height="42" />
            <div>
              <span class="dossier-eyebrow">Observatorio Laboral Digital · OLD-LND 2026</span>
              <h1>Kit de Comunicación LND</h1>
            </div>
          </div>
          <div class="dossier-doc-tag">
            <span>Dossier Sectorial</span>
            <strong>${sector.shortName}</strong>
          </div>
        </div>

        <p class="dossier-sector-title">${sector.fullName}</p>
        <p class="dossier-sector-focus">${sector.focus}</p>

        <div class="dossier-kpis">
          <div>
            <small>Muestra analizada</small>
            <strong>${sector.vacantes}</strong>
          </div>
          <div>
            <small>Salario promedio</small>
            <strong>${sector.salary}</strong>
          </div>
          <div>
            <small>Experiencia media</small>
            <strong>${sector.exp}</strong>
          </div>
          <div>
            <small>Tu autodiagnóstico</small>
            <strong>${totalRubric}%</strong>
          </div>
        </div>
      </header>

      <section class="dossier-section">
        <div class="dossier-sec-head">
          <span>Módulo 01 · Dimensión El Mensaje</span>
          <h2>Traductor de Competencias (Estudiante vs. Especialista)</h2>
        </div>
        <div class="dossier-trans-grid">
          ${sector.translations
        .map(
          (t) => `
            <div class="dossier-trans-card">
              <span class="dossier-cat">${t.category}</span>
              <p class="dossier-before"><strong>Antes (Escolar):</strong> “${t.student}”</p>
              <p class="dossier-after"><strong>Después (Empresa):</strong> “${t.company}”</p>
              <p class="dossier-why"><em>Clave Fase 3:</em> ${t.why}</p>
            </div>`
        )
        .join("")}
        </div>
      </section>

      <section class="dossier-section">
        <div class="dossier-sec-head">
          <span>Módulo 02 · Dimensión Los Canales</span>
          <h2>CV Formato Harvard (ATS) y Portafolio para ${sector.shortName}</h2>
        </div>
        <div class="dossier-two-col">
          <div class="dossier-box">
            <h3>Estructura CV Harvard (1 página · Sin foto)</h3>
            <p><strong>Puestos de entrada:</strong> ${sector.cvTemplate.targetRoles}</p>
            <p><strong>Orden canónico:</strong> 1. Educación → 2. Experiencia Aplicada (viñetas verbo + herramienta + métrica) → 3. Liderazgo → 4. Habilidades Técnicas e Idiomas.</p>
            <div class="dossier-callout">${sector.cvTemplate.academicProject}</div>
          </div>
          <div class="dossier-box">
            <h3>Estructura de portafolio (4 bloques)</h3>
            <ul>
              ${sector.portfolioSections.map((s) => `<li>${s}</li>`).join("")}
            </ul>
            <p class="dossier-metrics-line"><strong>Métricas clave:</strong> ${sector.cvTemplate.metricsToInclude.join(" · ")}</p>
          </div>
        </div>
      </section>

      <section class="dossier-section">
        <div class="dossier-sec-head">
          <span>Módulo 03 · Dimensión Los Canales</span>
          <h2>Guiones de Elevator Pitch y Entrevista STAR</h2>
        </div>
        <div class="dossier-pitch-stack">
          <div class="dossier-box">
            <h3>Pitch 30 segundos (Ferias y Networking)</h3>
            <p class="dossier-script">${sector.pitches.p30}</p>
          </div>
          <div class="dossier-box">
            <h3>Pitch 60 segundos (Entrevista inicial)</h3>
            <p class="dossier-script">${sector.pitches.p60}</p>
          </div>
          <div class="dossier-box dossier-box-accent">
            <h3>English Pitch B2–C1 · Evidencia OLD-LND: +96.5% prima salarial</h3>
            <p class="dossier-script">${sector.pitches.english}</p>
          </div>
        </div>
        <div class="dossier-star-grid">
          <div class="dossier-star-cell"><span>S</span><div><strong>Situación</strong><p>${sector.pitches.star.situacion}</p></div></div>
          <div class="dossier-star-cell"><span>T</span><div><strong>Tarea</strong><p>${sector.pitches.star.tarea}</p></div></div>
          <div class="dossier-star-cell"><span>A</span><div><strong>Acción</strong><p>${sector.pitches.star.accion}</p></div></div>
          <div class="dossier-star-cell"><span>R</span><div><strong>Resultado</strong><p>${sector.pitches.star.resultado}</p></div></div>
        </div>
      </section>

      <section class="dossier-section">
        <div class="dossier-sec-head">
          <span>Módulo 04 · Dimensión Los Canales</span>
          <h2>Optimización de LinkedIn y Keywords Tripartitas</h2>
        </div>
        <div class="dossier-box">
          <h3>Titular profesional recomendado</h3>
          <p class="dossier-headline">${sector.linkedin.headline}</p>
          <h3>Extracto “Acerca de”</h3>
          <pre class="dossier-about">${sector.linkedin.about}</pre>
          <div class="dossier-kw-grid">
            <div>
              <small>Umbral Basal (Siempre)</small>
              <div class="dossier-pills">${sector.linkedin.keywords.siempre.map((k) => `<span>${k}</span>`).join("")}</div>
            </div>
            <div>
              <small>Diferenciadoras (Algunas veces)</small>
              <div class="dossier-pills">${sector.linkedin.keywords.algunas.map((k) => `<span>${k}</span>`).join("")}</div>
            </div>
            <div>
              <small>Frontera IA 2026</small>
              <div class="dossier-pills frontier">${sector.linkedin.keywords.nunca.map((k) => `<span>${k}</span>`).join("")}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="dossier-section">
        <div class="dossier-sec-head">
          <span>Módulo 05 · Dimensión La Validación</span>
          <h2>Rúbrica de Autodiagnóstico de Comunicación</h2>
        </div>
        <table class="dossier-rubric-table">
          <thead>
            <tr>
              <th>Estado</th>
              <th>Criterio evaluado (Variables Metodológicas 2026)</th>
              <th>Peso</th>
            </tr>
          </thead>
          <tbody>
            ${rubricRows}
          </tbody>
        </table>
      </section>

      <footer class="dossier-footer">
        <span>OLD-LND 2026 · Licenciatura en Negocios Digitales (3GM2) · Base N=185 vacantes México</span>
        <span>Vinculación empresarial: old.lnd.sto@gmail.com</span>
      </footer>
    `;
  }

  function buildFullKitWordDoc(sector) {
    const bodyHtml = `
      <h1>Kit de Comunicación OLD-LND 2026 &mdash; ${sector.fullName}</h1>
      <p class="meta">Observatorio Laboral Digital (3GM2) &middot; ${sector.vacantes} &middot; Salario promedio: ${sector.salary} &middot; Experiencia media: ${sector.exp}</p>
      <p>${sector.focus}</p>

      <h2>Módulo 1 &middot; Traductor de Competencias (Estudiante vs. Especialista)</h2>
      ${sector.translations
        .map(
          (t) => `<div class="box">
          <h3>${t.category}</h3>
          <p class="before"><strong>Antes (Escolar):</strong> ${t.student}</p>
          <p class="after"><strong>Después (Impacto de negocio):</strong> ${t.company}</p>
          <p><em>Clave Fase 3:</em> ${t.why}</p>
        </div>`
        )
        .join("")}

      <h2>Módulo 2 &middot; Enfoque de CV Formato Harvard (ATS) y Portafolio</h2>
      <p><strong>Reglas Harvard:</strong> 1 página, formato monocromático de 1 columna, sin fotografía ni tablas decorativas, orden: Educación &rarr; Experiencia Aplicada &rarr; Liderazgo &rarr; Habilidades Técnicas e Idiomas.</p>
      <p><strong>Roles objetivo:</strong> ${sector.cvTemplate.targetRoles}</p>
      <p><strong>Resumen recomendado:</strong> ${sector.cvTemplate.summaryHint}</p>
      <p><strong>Proyecto académico sugerido:</strong> ${sector.cvTemplate.academicProject}</p>
      <ul>${sector.portfolioSections.map((s) => `<li>${s}</li>`).join("")}</ul>
      <p><strong>Métricas esperadas:</strong> ${sector.cvTemplate.metricsToInclude.join(" &middot; ")}</p>

      <h2>Módulo 3 &middot; Guiones de Elevator Pitch y Método STAR</h2>
      <h3>Pitch 30 segundos</h3>
      <div class="box">${sector.pitches.p30}</div>
      <h3>Pitch 60 segundos</h3>
      <div class="box">${sector.pitches.p60}</div>
      <h3>English Pitch B2&ndash;C1 (+96.5% prima salarial)</h3>
      <div class="box">${sector.pitches.english}</div>
      <h3>Ejemplo en Método STAR</h3>
      <table>
        <tr><th width="22%">Etapa</th><th>Redacción aplicada</th></tr>
        <tr><td><strong>Situación</strong></td><td>${sector.pitches.star.situacion}</td></tr>
        <tr><td><strong>Tarea</strong></td><td>${sector.pitches.star.tarea}</td></tr>
        <tr><td><strong>Acción</strong></td><td>${sector.pitches.star.accion}</td></tr>
        <tr><td><strong>Resultado</strong></td><td>${sector.pitches.star.resultado}</td></tr>
      </table>

      <h2>Módulo 4 &middot; LinkedIn y Keywords Tripartitas</h2>
      <p><strong>Titular recomendado:</strong> ${sector.linkedin.headline}</p>
      <div class="box">${sector.linkedin.about.replace(/\n/g, "<br />")}</div>
      <p><strong>Siempre:</strong> ${sector.linkedin.keywords.siempre.join(", ")}<br />
      <strong>Algunas veces:</strong> ${sector.linkedin.keywords.algunas.join(", ")}<br />
      <strong>Frontera IA:</strong> ${sector.linkedin.keywords.nunca.join(", ")}</p>

      <h2>Módulo 5 &middot; Rúbrica de Autodiagnóstico</h2>
      <table>
        <tr><th width="12%">Peso</th><th>Criterio y recomendación</th></tr>
        ${RUBRIC_CRITERIA.map((c) => `<tr><td><strong>${c.weight}%</strong></td><td><strong>${c.title}:</strong> ${c.desc}</td></tr>`).join("")}
      </table>
    `;
    return wrapWordDocument(`Kit Completo OLD-LND 2026 - ${sector.shortName}`, bodyHtml);
  }

  function openDossierModal(triggerEl) {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector || !dossierModal || !dossierSheetContent) return;

    lastDossierTrigger = triggerEl || null;
    if (dossierModalTitle) {
      dossierModalTitle.textContent = `Dossier Kit LND 2026 · ${sector.shortName}`;
    }
    dossierSheetContent.innerHTML = renderDossierSheetHtml(sector);
    dossierModal.hidden = false;
    document.body.classList.add("dossier-open");
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      dossierModal.classList.add("open");
      dossierPrintBtn?.focus();
    });
  }

  function closeDossierModal() {
    if (!dossierModal || dossierModal.hidden) return;
    dossierModal.classList.remove("open");
    document.body.classList.remove("dossier-open");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      dossierModal.hidden = true;
    }, 200);
    lastDossierTrigger?.focus();
  }

  /* =========================================================
     RENDERIZADORES POR DIMENSIÓN
     ========================================================= */
  function renderSectorContext() {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector || !sectorContextBar) return;

    sectorContextBar.innerHTML = `
      <div class="kit-context-main">
        <span class="kit-context-label">Sector activo (Fase 2)</span>
        <strong>${sector.fullName}</strong>
        <p>${sector.focus}</p>
      </div>
      <div class="kit-context-stats">
        <div>
          <small>Muestra</small>
          <b>${sector.vacantes}</b>
        </div>
        <div>
          <small>Salario prom.</small>
          <b>${sector.salary}</b>
        </div>
        <div>
          <small>Exp. media</small>
          <b>${sector.exp}</b>
        </div>
      </div>
    `;
  }

  function renderTranslator() {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector || !translatorGrid) return;

    translatorGrid.innerHTML = sector.translations
      .map((item, idx) => {
        const cardMode = cardOverrides[idx] || translatorMode;
        const isCompany = cardMode === "empresa";

        return `
          <article class="translator-card ${isCompany ? "mode-company" : "mode-student"}" data-card-index="${idx}">
            <div class="translator-card-head">
              <span class="translator-cat">${item.category}</span>
              <button
                type="button"
                class="card-flip-btn"
                data-flip-index="${idx}"
                aria-pressed="${isCompany}"
                title="Alternar entre redacción escolar e impacto de negocio"
              >
                <span class="mode-dot" aria-hidden="true"></span>
                ${isCompany ? "Modo Empresa · Después" : "Modo Estudiante · Antes"}
              </button>
            </div>

            <blockquote class="translator-quote">
              “${isCompany ? item.company : item.student}”
            </blockquote>

            <p class="translator-why">
              <strong>${isCompany ? "Por qué funciona (Fase 3):" : "Brecha detectada (Fase 3):"}</strong>
              ${item.why}
            </p>

            <div class="translator-card-actions">
              <button type="button" class="mini-action-btn" data-flip-index="${idx}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M17 2l4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="M7 22l-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" />
                </svg>
                ${isCompany ? "Ver antes (escolar)" : "Traducir a empresa"}
              </button>
              <button type="button" class="mini-copy-btn" data-copy-translation="${idx}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span>Copiar versión empresa</span>
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  const ATS_ACTION_VERBS = [
    "Analicé",
    "Automaticé",
    "Coordiné",
    "Desarrollé",
    "Diseñé",
    "Estructuré",
    "Implementé",
    "Incrementé",
    "Lideré",
    "Modelé",
    "Optimicé",
    "Reduje",
  ];

  const ATS_STOPWORDS = new Set([
    "para", "como", "con", "sobre", "entre", "desde", "hasta", "donde", "cuando", "quien",
    "esta", "este", "estos", "estas", "una", "unos", "unas", "los", "las", "del", "por", "que",
    "sus", "con", "sin", "mas", "pero", "todo", "toda", "todos", "todas", "cada", "area",
    "experiencia", "conocimientos", "habilidades", "requisitos", "funciones", "trabajo", "equipo",
    "anos", "anio", "nivel", "manejo", "uso", "buscamos", "perfil", "puesto", "empresa", "sector",
    "licenciatura", "carrera", "ingles", "espanol", "with", "from", "that", "this", "your", "have",
    "will", "work", "team", "experience", "skills", "required", "preferred", "role", "ability",
  ]);

  function getKeywordVariants(keyword) {
    const base = normalizeAtsText(keyword);
    const parts = base
      .split(/[/()·,]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2);
    const variants = new Set([base, ...parts]);

    if (base.includes("excel")) variants.add("excel");
    if (base.includes("power bi")) {
      variants.add("power bi");
      variants.add("powerbi");
    }
    if (base.includes("google analytics")) {
      variants.add("ga4");
      variants.add("google analytics");
    }
    if (base.includes("ia generativa") || base.includes("ai") || base.includes("copilot")) {
      variants.add("ia");
      variants.add("inteligencia artificial");
      variants.add("chatgpt");
      variants.add("copilot");
      variants.add("prompts");
    }
    if (base.includes("scrum") || base.includes("agile")) {
      variants.add("scrum");
      variants.add("agil");
      variants.add("agile");
      variants.add("kanban");
    }
    if (base.includes("e-commerce") || base.includes("ecommerce")) {
      variants.add("ecommerce");
      variants.add("e-commerce");
      variants.add("comercio electronico");
    }
    if (base.includes("kpis")) {
      variants.add("kpi");
      variants.add("kpis");
      variants.add("metricas");
    }
    if (base.includes("dashboards")) {
      variants.add("dashboard");
      variants.add("tableros");
    }
    return Array.from(variants);
  }

  function keywordMatchesText(normalizedText, keyword) {
    return getKeywordVariants(keyword).some((variant) => {
      if (!variant) return false;
      const escaped = variant.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = variant.length <= 3 ? new RegExp(`\\b${escaped}\\b`, "i") : new RegExp(escaped, "i");
      return pattern.test(normalizedText);
    });
  }

  function extractJobKeywords(jobText) {
    const clean = normalizeAtsText(jobText);
    if (!clean) return [];
    const tokens = clean.split(/\s+/).filter((t) => t.length >= 3 && !ATS_STOPWORDS.has(t));
    const freq = new Map();
    tokens.forEach((tok) => {
      if (/^\d+$/.test(tok)) return;
      freq.set(tok, (freq.get(tok) || 0) + 1);
    });
    return Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([word]) => word);
  }

  function analyzeCvForAts(cvText, jobText, sector) {
    const raw = String(cvText || "");
    const norm = normalizeAtsText(raw);
    const words = raw.trim().split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    const allSectorKeywords = [
      ...sector.linkedin.keywords.siempre.map((k) => ({ label: k, tier: "Esencial" })),
      ...sector.linkedin.keywords.algunas.map((k) => ({ label: k, tier: "Diferenciadora" })),
      ...sector.linkedin.keywords.nunca.slice(0, 2).map((k) => ({ label: k, tier: "Frontera IA" })),
    ];

    const foundKeywords = [];
    const missingKeywords = [];
    allSectorKeywords.forEach((item) => {
      if (keywordMatchesText(norm, item.label)) foundKeywords.push(item);
      else missingKeywords.push(item);
    });

    const kwRatio = allSectorKeywords.length ? foundKeywords.length / allSectorKeywords.length : 0;
    const kwPoints = Math.round(kwRatio * 45);

    // Métricas cuantificables y verbos de acción
    const metricMatches = raw.match(/(\d+\s*%|\$\s*[\d,.]+|\b\d+[kKmM]\b|\b\d+\s*(meses|semanas|horas|usuarios|clientes|vacantes|proyectos|pedidos|registros)\b)/gi) || [];
    const verbRegex = /\b(analice|automatice|coordine|desarrolle|disene|estructure|implemente|incremente|lidere|modele|optimice|reduje|elabore|gestione|ejecute|construi|evaluate|designed|built|managed|improved|reduced|increased)\b/gi;
    const verbMatches = norm.match(verbRegex) || [];

    const hasMetrics = metricMatches.length >= 2;
    const hasSomeMetrics = metricMatches.length === 1;
    const hasVerbs = verbMatches.length >= 3;
    const impactPoints =
      (hasMetrics ? 15 : hasSomeMetrics ? 8 : 0) +
      (hasVerbs ? 10 : verbMatches.length >= 1 ? 5 : 0);

    // Brecha escolar (frases débiles)
    const weakMatches = [];
    const weakChecks = [
      { re: /\b(lleve la materia|curse la materia|proyecto de la escuela|tarea escolar|materia de)\b/i, msg: "Evita frases escolares ('llevé la materia', 'proyecto escolar'); nómbralo como 'Proyecto Aplicado'." },
      { re: /\b(se usar|conocimiento basico|conocimientos basicos|nociones de)\b/i, msg: "Reemplaza 'sé usar / conocimientos básicos' por entregas concretas con esa herramienta." },
      { re: /\b(responsable,?\s*proactivo|trabajo bajo presion|ganas de aprender)\b/i, msg: "Sustituye adjetivos genéricos ('proactivo, responsable') por evidencias cuantificables." },
    ];
    weakChecks.forEach((w) => {
      if (w.re.test(norm)) weakMatches.push(w.msg);
    });
    const tonePoints = Math.max(0, 15 - weakMatches.length * 5);

    // Estructura y compatibilidad ATS
    const hasEmail = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(raw);
    const hasLink = /(linkedin\.com|github\.com|portafolio|portfolio|behance|https?:\/\/)/i.test(raw);
    const hasSections =
      /\b(educacion|formacion)\b/i.test(norm) &&
      /\b(experiencia|proyectos)\b/i.test(norm) &&
      /\b(habilidades|competencias|herramientas|skills)\b/i.test(norm);
    const goodLength = wordCount >= 180 && wordCount <= 650;
    const hasBadSymbols = /[★☆●▪■▓░✔✅❌📊📈]/u.test(raw);

    let structPoints = 0;
    if (hasEmail) structPoints += 3;
    if (hasLink) structPoints += 3;
    if (hasSections) structPoints += 4;
    if (goodLength) structPoints += 3;
    if (!hasBadSymbols) structPoints += 2;

    // Match con vacante pegada (si aplica)
    const jobTerms = extractJobKeywords(jobText);
    const jobFound = [];
    const jobMissing = [];
    jobTerms.forEach((term) => {
      if (keywordMatchesText(norm, term)) jobFound.push(term);
      else jobMissing.push(term);
    });

    let totalScore = Math.min(100, kwPoints + impactPoints + tonePoints + structPoints);
    if (jobTerms.length > 0) {
      const jobRatio = jobFound.length / jobTerms.length;
      totalScore = Math.round(totalScore * 0.78 + jobRatio * 100 * 0.22);
    }

    const findings = [];
    if (!hasEmail || !hasLink) {
      findings.push({
        type: "warn",
        text: "Incluye correo profesional y enlace directo a LinkedIn/Portafolio en el encabezado.",
      });
    }
    if (!hasSections) {
      findings.push({
        type: "warn",
        text: "Usa encabezados estándar ATS: EDUCACIÓN, EXPERIENCIA / PROYECTOS y HABILIDADES TÉCNICAS.",
      });
    }
    if (!hasMetrics) {
      findings.push({
        type: "warn",
        text: `Agrega al menos 2–3 cifras medibles (%, $, horas ahorradas). Sugeridas en ${sector.shortName}: ${sector.cvTemplate.metricsToInclude.slice(0, 2).join(", ")}.`,
      });
    } else {
      findings.push({
        type: "ok",
        text: `Buena cuantificación detectada (${metricMatches.length} indicador(es) numérico(s) en tus logros).`,
      });
    }
    if (!hasVerbs) {
      findings.push({
        type: "warn",
        text: "Inicia tus viñetas con verbos de acción en pasado (Analicé, Diseñé, Implementé, Optimicé).",
      });
    } else {
      findings.push({
        type: "ok",
        text: `Uso sólido de verbos de acción (${verbMatches.length} detectados).`,
      });
    }
    if (hasBadSymbols) {
      findings.push({
        type: "warn",
        text: "Elimina emojis, estrellas o barras de progreso (★, ●, ▓): confunden a los parsers ATS.",
      });
    }
    if (!goodLength) {
      findings.push({
        type: "warn",
        text:
          wordCount < 180
            ? `Tu CV es muy breve (${wordCount} palabras). Apunta a 250–500 palabras para 1 página Harvard completa.`
            : `Tu CV excede la extensión óptima (${wordCount} palabras). Sintetiza a 1 página Harvard (250–550 palabras).`,
      });
    }
    weakMatches.forEach((msg) => findings.push({ type: "warn", text: msg }));

    let statusClass = "status-low";
    let statusLabel = "Requiere optimización ATS";
    if (totalScore >= 55 && totalScore < 80) {
      statusClass = "status-mid";
      statusLabel = "Competitivo (afinar keywords)";
    } else if (totalScore >= 80) {
      statusClass = "status-high";
      statusLabel = "Optimizado para ATS y Harvard";
    }

    return {
      totalScore,
      statusClass,
      statusLabel,
      wordCount,
      foundKeywords,
      missingKeywords,
      jobTerms,
      jobFound,
      jobMissing,
      findings,
    };
  }

  function renderHarvardPaperMarkup(sector, customState = cvBuilderState) {
    const cv = resolveCvData(sector, customState);
    return `
      <div class="hv-mini-paper" id="hv-live-paper">
        <div class="hv-mini-head">
          <strong>${escapeHtml(cv.fullName).toUpperCase()}</strong>
          <small>${escapeHtml(cv.contactLine)}</small>
        </div>

        <div class="hv-mini-sec">
          <div class="hv-mini-title">EDUCACIÓN</div>
          <div class="hv-mini-row"><b>${escapeHtml(cv.university)}</b><span>${escapeHtml(cv.location)}</span></div>
          <div class="hv-mini-row italic"><span>${escapeHtml(cv.degree)}</span><span>${escapeHtml(cv.graduation)}</span></div>
        </div>

        <div class="hv-mini-sec">
          <div class="hv-mini-title">EXPERIENCIA APLICADA Y PROYECTOS</div>
          <div class="hv-mini-row"><b>${escapeHtml(cv.proj1Title)}</b><span>${escapeHtml(cv.proj1Date)}</span></div>
          <div class="hv-mini-row italic"><span>${escapeHtml(cv.proj1Org)}</span><span>${escapeHtml(cv.location)}</span></div>
          <ul>
            ${cv.proj1Bullets.slice(0, 3).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          ${cv.proj2Title
        ? `
            <div class="hv-mini-row" style="margin-top:6px;"><b>${escapeHtml(cv.proj2Title)}</b><span>${escapeHtml(cv.proj2Date)}</span></div>
            <div class="hv-mini-row italic"><span>${escapeHtml(cv.proj2Org)}</span><span>${escapeHtml(cv.location)}</span></div>
            ${cv.proj2Bullets.length
          ? `<ul>${cv.proj2Bullets.slice(0, 2).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
          : ""
        }
          `
        : ""
      }
        </div>

        <div class="hv-mini-sec">
          <div class="hv-mini-title">HABILIDADES TÉCNICAS E IDIOMAS</div>
          <p><b>Esenciales:</b> ${escapeHtml(sector.linkedin.keywords.siempre.join(", "))}</p>
          <p><b>Sector e IA:</b> ${escapeHtml(sector.linkedin.keywords.algunas.slice(0, 2).join(", "))}, ${escapeHtml(sector.linkedin.keywords.nunca[0])}</p>
          <p><b>Idiomas y Certificaciones:</b> ${escapeHtml(cv.englishLevel)} · ${escapeHtml(cv.certifications)}</p>
        </div>
      </div>
    `;
  }

  function renderAtsResultsMarkup(sector) {
    if (!atsAuditorState.cvText.trim()) {
      return `
        <div class="ats-empty-state">
          <strong>Pega el texto de tu CV a la izquierda para auditarlo en tiempo real</strong>
          <p>
            Analizaremos la densidad de palabras clave de <b>${escapeHtml(sector.shortName)}</b>,
            verbos de acción, métricas cuantificables, frases escolares débiles y compatibilidad
            estructural ATS — todo localmente en tu navegador sin guardar ni enviar tu archivo.
          </p>
        </div>
      `;
    }

    const res = analyzeCvForAts(atsAuditorState.cvText, atsAuditorState.jobText, sector);
    const missingListText = res.missingKeywords.map((k) => k.label).join(", ");

    return `
      <div class="ats-score-box">
        <div class="ats-score-top">
          <div>
            <span class="rubric-badge ${res.statusClass}">${res.statusLabel}</span>
            <small class="ats-word-count">${res.wordCount} palabras analizadas</small>
          </div>
          <strong class="ats-score-num ${res.statusClass}">${res.totalScore}%</strong>
        </div>
        <div class="rubric-progress-track">
          <div
            class="rubric-progress-fill ${res.statusClass}"
            style="width: ${res.totalScore}%"
          ></div>
        </div>
      </div>

      <div class="ats-kw-section">
        <div class="ats-kw-head">
          <span class="sub-eyebrow" style="margin:0;">Keywords del sector (${res.foundKeywords.length}/${res.foundKeywords.length + res.missingKeywords.length})</span>
          ${res.missingKeywords.length
        ? `<button type="button" class="mini-copy-btn" id="copy-missing-ats-kw" data-copy-kw="${escapeHtml(missingListText)}">Copiar faltantes</button>`
        : ""
      }
        </div>
        <div class="ats-kw-chips">
          ${res.foundKeywords
        .map((k) => `<span class="ats-kw-chip found">✓ ${escapeHtml(k.label)}</span>`)
        .join("")}
          ${res.missingKeywords
        .map((k) => `<span class="ats-kw-chip missing" title="Falta incluir en tu CV">+ ${escapeHtml(k.label)}</span>`)
        .join("")}
        </div>
      </div>

      ${res.jobTerms.length
        ? `
        <div class="ats-kw-section">
          <span class="sub-eyebrow">Cruce con tu vacante pegada (${res.jobFound.length}/${res.jobTerms.length} términos clave)</span>
          <div class="ats-kw-chips">
            ${res.jobFound.map((t) => `<span class="ats-kw-chip found">✓ ${escapeHtml(t)}</span>`).join("")}
            ${res.jobMissing.map((t) => `<span class="ats-kw-chip missing">+ ${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      `
        : ""
      }

      <div class="ats-findings-box">
        <span class="sub-eyebrow">Diagnóstico y optimización recomendada</span>
        <ul class="ats-findings-list">
          ${res.findings
        .map(
          (f) => `<li class="finding-${f.type}">${escapeHtml(f.text)}</li>`
        )
        .join("")}
        </ul>
      </div>
    `;
  }

  function renderCvAndPortfolio() {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector || !cvPreviewBox) return;

    if (activeCvView === "builder") {
      cvPreviewBox.innerHTML = `
        <div class="cv-builder-grid">
          <form class="cv-preview-block cv-builder-form" id="cv-builder-form" novalidate>
            <div class="cv-builder-head">
              <div>
                <span class="sub-eyebrow" style="margin-bottom:2px;">Paso a paso · Sin tablas ATS</span>
                <strong>Personaliza tu CV Formato Harvard</strong>
              </div>
              <div class="cv-builder-quick-actions">
                <button type="button" class="mini-action-btn" id="cv-autofill-sector-btn">
                  Autocompletar con ${escapeHtml(sector.shortName)}
                </button>
                <button type="button" class="mini-copy-btn" id="cv-clear-builder-btn">
                  Limpiar
                </button>
              </div>
            </div>

            <div class="cv-form-grid">
              <div class="cv-field">
                <label for="cvb-fullname">Nombre completo</label>
                <input id="cvb-fullname" type="text" data-cv-field="fullName" value="${escapeHtml(cvBuilderState.fullName)}" placeholder="Ej. Ana Sofía Morales Pérez" />
              </div>
              <div class="cv-field">
                <label for="cvb-location">Ciudad</label>
                <input id="cvb-location" type="text" data-cv-field="location" value="${escapeHtml(cvBuilderState.location)}" placeholder="Ciudad de México, México" />
              </div>
              <div class="cv-field">
                <label for="cvb-phone">Teléfono</label>
                <input id="cvb-phone" type="text" data-cv-field="phone" value="${escapeHtml(cvBuilderState.phone)}" placeholder="+52 55 0000 0000" />
              </div>
              <div class="cv-field">
                <label for="cvb-email">Correo profesional</label>
                <input id="cvb-email" type="email" data-cv-field="email" value="${escapeHtml(cvBuilderState.email)}" placeholder="nombre.apellido@correo.com" />
              </div>
              <div class="cv-field cv-field-full">
                <label for="cvb-linkedin">LinkedIn y/o Portafolio</label>
                <input id="cvb-linkedin" type="text" data-cv-field="linkedin" value="${escapeHtml(cvBuilderState.linkedin)}" placeholder="linkedin.com/in/tu-perfil · portafolio.com" />
              </div>
              <div class="cv-field">
                <label for="cvb-university">Institución / Universidad</label>
                <input id="cvb-university" type="text" data-cv-field="university" value="${escapeHtml(cvBuilderState.university)}" placeholder="Ej. IPN · ESCA Santo Tomás" />
              </div>
              <div class="cv-field">
                <label for="cvb-graduation">Egreso o semestre</label>
                <input id="cvb-graduation" type="text" data-cv-field="graduation" value="${escapeHtml(cvBuilderState.graduation)}" placeholder="Egreso esperado: Dic 2026" />
              </div>
              <div class="cv-field">
                <label for="cvb-proj1-title">Proyecto / Experiencia principal</label>
                <input id="cvb-proj1-title" type="text" data-cv-field="proj1Title" value="${escapeHtml(cvBuilderState.proj1Title)}" placeholder="Ej. Rediseño de embudo e-commerce" />
              </div>
              <div class="cv-field">
                <label for="cvb-proj1-org">Rol desempeñado</label>
                <input id="cvb-proj1-org" type="text" data-cv-field="proj1Org" value="${escapeHtml(cvBuilderState.proj1Org)}" placeholder="${escapeHtml(sector.cvTemplate.targetRoles.split("·")[0].trim())}" />
              </div>
              <div class="cv-field cv-field-full">
                <label for="cvb-proj1-bullets">Viñetas de impacto (1 por línea · Verbo + Herramienta + % o $)</label>
                <textarea id="cvb-proj1-bullets" rows="4" data-cv-field="proj1Bullets" placeholder="Una viñeta por línea. Usa 'Autocompletar con ${escapeHtml(sector.shortName)}' para inspirarte.">${escapeHtml(cvBuilderState.proj1Bullets)}</textarea>
              </div>
              <div class="cv-field">
                <label for="cvb-proj2-title">Segundo proyecto / Prácticas (opcional)</label>
                <input id="cvb-proj2-title" type="text" data-cv-field="proj2Title" value="${escapeHtml(cvBuilderState.proj2Title)}" placeholder="Ej. Servicio Social / Emprendimiento" />
              </div>
              <div class="cv-field">
                <label for="cvb-proj2-org">Rol (opcional)</label>
                <input id="cvb-proj2-org" type="text" data-cv-field="proj2Org" value="${escapeHtml(cvBuilderState.proj2Org)}" placeholder="Analista Jr. / Coordinador" />
              </div>
              <div class="cv-field cv-field-full">
                <label for="cvb-proj2-bullets">Viñetas del segundo proyecto (opcional)</label>
                <textarea id="cvb-proj2-bullets" rows="2" data-cv-field="proj2Bullets" placeholder="Verbo en pasado + herramienta + resultado cuantificable">${escapeHtml(cvBuilderState.proj2Bullets)}</textarea>
              </div>
              <div class="cv-field">
                <label for="cvb-certs">Certificaciones clave</label>
                <input id="cvb-certs" type="text" data-cv-field="certifications" value="${escapeHtml(cvBuilderState.certifications)}" placeholder="Power BI · GA4 · Scrum · SQL" />
              </div>
              <div class="cv-field">
                <label for="cvb-english">Nivel de inglés</label>
                <input id="cvb-english" type="text" data-cv-field="englishLevel" value="${escapeHtml(cvBuilderState.englishLevel)}" placeholder="Inglés B2 (Intermedio Avanzado)" />
              </div>
            </div>
          </form>

          <div class="cv-preview-block cv-harvard-sheet">
            <span class="sub-eyebrow">Vista previa Harvard en tiempo real (100% ATS)</span>
            <div id="hv-live-paper-wrap">
              ${renderHarvardPaperMarkup(sector, cvBuilderState)}
            </div>
            <div class="cv-builder-export-bar">
              <button type="button" class="button button-primary" id="builder-export-pdf-btn">
                Descargar mi CV en PDF ATS
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
                </svg>
              </button>
              <button type="button" class="button button-secondary" id="builder-export-word-btn">
                Descargar CV en Word
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;
      bindCvBuilderEvents(sector);
      return;
    }

    if (activeCvView === "auditor") {
      cvPreviewBox.innerHTML = `
        <div class="ats-auditor-grid">
          <div class="cv-preview-block">
            <div class="cv-builder-head">
              <div>
                <span class="sub-eyebrow" style="margin-bottom:2px;">Análisis privado en navegador</span>
                <strong>Pega el texto de tu CV actual</strong>
              </div>
              <div class="cv-builder-quick-actions">
                <button type="button" class="mini-action-btn" id="ats-load-weak-btn">
                  Ejemplo escolar
                </button>
                <button type="button" class="mini-action-btn" id="ats-load-strong-btn">
                  Ejemplo optimizado
                </button>
                <button type="button" class="mini-copy-btn" id="ats-clear-btn">
                  Limpiar
                </button>
              </div>
            </div>

            <div class="cv-form-grid" style="margin-top:12px;">
              <div class="cv-field cv-field-full">
                <label for="ats-cv-input">Texto completo de tu CV (copia y pega desde Word o PDF)</label>
                <textarea id="ats-cv-input" rows="9" placeholder="Pega aquí todo el contenido de tu currículum para detectar brechas ATS, palabras clave faltantes y frases escolares...">${escapeHtml(atsAuditorState.cvText)}</textarea>
              </div>
              <div class="cv-field cv-field-full">
                <label for="ats-job-input">Descripción de la vacante objetivo (opcional — para cruce exacto)</label>
                <textarea id="ats-job-input" rows="4" placeholder="Opcional: pega aquí los requisitos de una oferta real de OCC, Indeed o LinkedIn...">${escapeHtml(atsAuditorState.jobText)}</textarea>
              </div>
            </div>
          </div>

          <div class="cv-preview-block" id="ats-results-panel" aria-live="polite">
            ${renderAtsResultsMarkup(sector)}
          </div>
        </div>
      `;
      bindAtsAuditorEvents(sector);
      return;
    }

    const allSectorKeywords = [
      ...sector.linkedin.keywords.siempre,
      ...sector.linkedin.keywords.algunas,
      ...sector.linkedin.keywords.nunca.slice(0, 2),
    ].join(", ");

    cvPreviewBox.innerHTML = `
      <div class="cv-preview-grid">
        <div class="cv-preview-block cv-harvard-sheet" aria-label="Vista previa de estructura CV Formato Harvard">
          <span class="sub-eyebrow">Vista previa · Formato Harvard (100% ATS)</span>
          ${renderHarvardPaperMarkup(sector, cvBuilderState)}

          <div class="hv-rules-strip">
            <span>1 página</span>
            <span>Sin tablas ni columnas</span>
            <span>Sin foto ni colores</span>
            <span>Verbo + Métrica</span>
          </div>

          <div class="cv-ats-checklist-bar">
            <div class="cv-ats-head">
              <strong>Reglas críticas anti-rechazo ATS + Banco de verbos</strong>
              <div class="cv-builder-quick-actions">
                <button type="button" class="mini-copy-btn" id="copy-ats-verbs-btn">
                  Copiar verbos ATS
                </button>
                <button type="button" class="mini-copy-btn" id="copy-ats-allkw-btn">
                  Copiar keywords del sector
                </button>
              </div>
            </div>
            <p class="cv-ats-note">
              Evita gráficos de barras de nivel (ej. "Excel 80%"), encabezados/pies de página con datos de contacto y tablas invisibles. Usa PDF de texto lineal o .docx de 1 sola columna.
            </p>
            <div class="pill-row">
              ${ATS_ACTION_VERBS.slice(0, 8).map((v) => `<span class="tool-pill">${v}</span>`).join("")}
            </div>
          </div>
        </div>

        <div class="cv-preview-block">
          <span class="sub-eyebrow">Roles objetivo en ${escapeHtml(sector.shortName)}</span>
          <p class="cv-roles-text">${escapeHtml(sector.cvTemplate.targetRoles)}</p>
          <p class="cv-hint">${escapeHtml(sector.cvTemplate.summaryHint)}</p>
          <div class="cv-project-box">
            <strong>Proyecto universitario sugerido como experiencia</strong>
            <p>${escapeHtml(sector.cvTemplate.academicProject)}</p>
          </div>

          <span class="sub-eyebrow" style="margin-top:16px;">Estructura de portafolio (4 bloques)</span>
          <ul class="kit-bullet-list">
            ${sector.portfolioSections.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ul>

          <span class="sub-eyebrow" style="margin-top:14px;">Métricas que esperan los especialistas</span>
          <div class="pill-row">
            ${sector.cvTemplate.metricsToInclude.map((m) => `<span class="tool-pill">${escapeHtml(m)}</span>`).join("")}
          </div>
        </div>
      </div>
    `;

    document.getElementById("copy-ats-verbs-btn")?.addEventListener("click", (e) => {
      copyToClipboard(ATS_ACTION_VERBS.join(" · "), e.currentTarget, "¡Verbos copiados!");
    });
    document.getElementById("copy-ats-allkw-btn")?.addEventListener("click", (e) => {
      copyToClipboard(allSectorKeywords, e.currentTarget, "¡Keywords copiadas!");
    });
  }

  function bindCvBuilderEvents(sector) {
    const formEl = document.getElementById("cv-builder-form");
    const paperWrap = document.getElementById("hv-live-paper-wrap");

    formEl?.addEventListener("input", (event) => {
      const target = event.target;
      const key = target?.getAttribute?.("data-cv-field");
      if (!key) return;
      cvBuilderState[key] = target.value;
      saveCvBuilderState(cvBuilderState);
      if (paperWrap) {
        paperWrap.innerHTML = renderHarvardPaperMarkup(sector, cvBuilderState);
      }
    });

    document.getElementById("cv-autofill-sector-btn")?.addEventListener("click", () => {
      const primaryRole = sector.cvTemplate.targetRoles.split("·")[0].trim();
      if (!cvBuilderState.university.trim()) {
        cvBuilderState.university = "IPN · Licenciatura en Negocios Digitales";
      }
      cvBuilderState.proj1Title = `Proyecto Aplicado en ${sector.shortName}`;
      cvBuilderState.proj1Org = primaryRole;
      cvBuilderState.proj1Bullets = sector.translations.map((t) => t.company).join("\n");
      cvBuilderState.certifications = [...sector.linkedin.keywords.siempre.slice(0, 2), ...sector.linkedin.keywords.algunas.slice(0, 2)].join(" · ");
      saveCvBuilderState(cvBuilderState);
      renderCvAndPortfolio();
      showToast(`Plantilla de logros de ${sector.shortName} cargada al constructor.`);
    });

    document.getElementById("cv-clear-builder-btn")?.addEventListener("click", () => {
      Object.assign(cvBuilderState, DEFAULT_CV_BUILDER);
      saveCvBuilderState(cvBuilderState);
      renderCvAndPortfolio();
      showToast("Constructor Harvard reiniciado.");
    });

    document.getElementById("builder-export-pdf-btn")?.addEventListener("click", () => {
      document.getElementById("download-cv-pdf-btn")?.click();
    });

    document.getElementById("builder-export-word-btn")?.addEventListener("click", () => {
      document.getElementById("download-cv-btn")?.click();
    });
  }

  function bindAtsAuditorEvents(sector) {
    const cvInput = document.getElementById("ats-cv-input");
    const jobInput = document.getElementById("ats-job-input");
    const resultsPanel = document.getElementById("ats-results-panel");

    const refreshResults = () => {
      if (!resultsPanel) return;
      resultsPanel.innerHTML = renderAtsResultsMarkup(sector);
      document.getElementById("copy-missing-ats-kw")?.addEventListener("click", (e) => {
        const kw = e.currentTarget.getAttribute("data-copy-kw") || "";
        if (kw) copyToClipboard(kw, e.currentTarget, "¡Faltantes copiadas!");
      });
    };

    cvInput?.addEventListener("input", () => {
      atsAuditorState.cvText = cvInput.value;
      refreshResults();
    });

    jobInput?.addEventListener("input", () => {
      atsAuditorState.jobText = jobInput.value;
      refreshResults();
    });

    document.getElementById("ats-load-weak-btn")?.addEventListener("click", () => {
      const sample = [
        "JUAN PEREZ",
        "Estudiante de Negocios Digitales",
        "",
        "EDUCACIÓN",
        "Universidad - Semestre 6",
        "",
        "EXPERIENCIA",
        "Proyecto de la escuela: llevé la materia de comercio electrónico y trabajé en equipo para entregar reportes.",
        "Sé usar Excel y Word, conocimientos básicos de redes sociales. Persona responsable, proactiva y con ganas de aprender.",
      ].join("\n");
      atsAuditorState.cvText = sample;
      if (cvInput) cvInput.value = sample;
      refreshResults();
    });

    document.getElementById("ats-load-strong-btn")?.addEventListener("click", () => {
      const cv = resolveCvData(sector, {
        ...DEFAULT_CV_BUILDER,
        fullName: "SOFÍA MORALES PÉREZ",
        phone: "+52 55 1234 5678",
        email: "sofia.morales@correo.com",
        linkedin: "linkedin.com/in/sofia-morales-lnd",
        university: "IPN · ESCA Santo Tomás",
        proj1Title: `Proyecto Aplicado · ${sector.shortName}`,
      });
      const sample = [
        cv.fullName,
        cv.contactLine,
        "",
        "EDUCACIÓN",
        `${cv.university} | ${cv.location}`,
        `${cv.degree} • ${cv.graduation}`,
        "",
        "EXPERIENCIA APLICADA Y PROYECTOS",
        `${cv.proj1Title} | ${cv.proj1Date}`,
        ...sector.translations.map((t) => `• ${t.company.replace(/\[X\]/g, "24")}`),
        "• Optimicé el tablero semanal de métricas reduciendo 30% el tiempo de reporte y mejorando 18% la conversión.",
        "",
        "HABILIDADES TÉCNICAS E IDIOMAS",
        `Esenciales: ${sector.linkedin.keywords.siempre.join(", ")}`,
        `Especialización: ${sector.linkedin.keywords.algunas.join(", ")}`,
        `Frontera IA: ${sector.linkedin.keywords.nunca.join(", ")}`,
        `Idiomas: Español (Nativo), Inglés B2`,
      ].join("\n");
      atsAuditorState.cvText = sample;
      if (cvInput) cvInput.value = sample;
      refreshResults();
    });

    document.getElementById("ats-clear-btn")?.addEventListener("click", () => {
      atsAuditorState.cvText = "";
      atsAuditorState.jobText = "";
      if (cvInput) cvInput.value = "";
      if (jobInput) jobInput.value = "";
      refreshResults();
    });

    document.getElementById("copy-missing-ats-kw")?.addEventListener("click", (e) => {
      const kw = e.currentTarget.getAttribute("data-copy-kw") || "";
      if (kw) copyToClipboard(kw, e.currentTarget, "¡Faltantes copiadas!");
    });
  }

  function renderPitchStage() {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector || !pitchStage) return;

    if (activePitchTab === "star") {
      const s = sector.pitches.star;
      const starText = `MÉTODO STAR (${sector.shortName}):\n• Situación: ${s.situacion}\n• Tarea: ${s.tarea}\n• Acción: ${s.accion}\n• Resultado: ${s.resultado}`;
      pitchStage.innerHTML = `
        <div class="star-grid">
          <div class="star-item"><span>S</span><div><strong>Situación</strong><p>${s.situacion}</p></div></div>
          <div class="star-item"><span>T</span><div><strong>Tarea</strong><p>${s.tarea}</p></div></div>
          <div class="star-item"><span>A</span><div><strong>Acción</strong><p>${s.accion}</p></div></div>
          <div class="star-item"><span>R</span><div><strong>Resultado</strong><p>${s.resultado}</p></div></div>
        </div>
        <div class="pitch-footer">
          <small>Úsalo en entrevistas por competencias para transformar proyectos escolares en resultados verificables.</small>
          <button type="button" class="mini-copy-btn" id="copy-pitch-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>Copiar estructura STAR</span>
          </button>
        </div>
      `;
      document.getElementById("copy-pitch-btn")?.addEventListener("click", (e) => {
        copyToClipboard(starText, e.currentTarget);
      });
      return;
    }

    const metaMap = {
      p30: {
        badge: "30 segundos · Ferias de empleo y networking",
        text: sector.pitches.p30,
        note: "Tip: Reemplaza los corchetes [ ] por un dato real de tu proyecto universitario más sólido.",
      },
      p60: {
        badge: "60 segundos · Entrevista inicial (\"Háblame de ti\")",
        text: sector.pitches.p60,
        note: "Tip: Conecta tu perfil híbrido negocio-tecnología con el reto real del sector.",
      },
      english: {
        badge: "English Pitch B2–C1 · Evidencia OLD-LND: +96.5% prima salarial",
        text: sector.pitches.english,
        note: "En nuestra muestra de 185 vacantes, los perfiles con inglés avanzado promedian $53,347 MXN frente a $27,147 MXN sin especificar.",
      },
    };

    const current = metaMap[activePitchTab] || metaMap.p30;
    pitchStage.innerHTML = `
      <div class="pitch-badge-row">
        <span class="pitch-meta-badge ${activePitchTab === "english" ? "highlight" : ""}">${current.badge}</span>
      </div>
      <p class="pitch-script-text">${current.text}</p>
      <div class="pitch-footer">
        <small>${current.note}</small>
        <button type="button" class="mini-copy-btn" id="copy-pitch-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          <span>Copiar guion</span>
        </button>
      </div>
    `;
    document.getElementById("copy-pitch-btn")?.addEventListener("click", (e) => {
      copyToClipboard(current.text, e.currentTarget);
    });
  }

  function renderLinkedInModule() {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector) return;

    if (linkedinHeadlineEl) linkedinHeadlineEl.textContent = sector.linkedin.headline;
    if (linkedinAboutEl) linkedinAboutEl.textContent = sector.linkedin.about;

    if (linkedinKeywordsBox) {
      linkedinKeywordsBox.innerHTML = `
        <div class="kw-tier">
          <span class="kw-tier-label basal">Umbral Basal · Siempre</span>
          <div class="pill-row">
            ${sector.linkedin.keywords.siempre.map((k) => `<span class="tool-pill">${k}</span>`).join("")}
          </div>
        </div>
        <div class="kw-tier">
          <span class="kw-tier-label diff">Diferenciadoras · Algunas veces</span>
          <div class="pill-row">
            ${sector.linkedin.keywords.algunas.map((k) => `<span class="tool-pill">${k}</span>`).join("")}
          </div>
        </div>
        <div class="kw-tier">
          <span class="kw-tier-label frontier">Frontera IA · Innovadoras 2026</span>
          <div class="pill-row">
            ${sector.linkedin.keywords.nunca.map((k) => `<span class="tool-pill frontier-pill">${k}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (linkedinChecklistEl) {
      linkedinChecklistEl.innerHTML = LINKEDIN_CHECKLIST_ITEMS.map((text, idx) => {
        const checked = linkedinChecked.has(idx);
        return `
          <label class="kit-check-item ${checked ? "done" : ""}">
            <input type="checkbox" data-li-check="${idx}" ${checked ? "checked" : ""} />
            <span>${text}</span>
          </label>
        `;
      }).join("");
    }
  }

  function renderRubric() {
    const sector = KIT_SECTORS[activeSectorId];
    if (rubricListEl) {
      rubricListEl.innerHTML = RUBRIC_CRITERIA.map((crit) => {
        const isChecked = rubricChecked.has(crit.id);
        return `
          <label class="rubric-item ${isChecked ? "checked" : ""}">
            <input type="checkbox" data-rubric-id="${crit.id}" ${isChecked ? "checked" : ""} />
            <div class="rubric-item-body">
              <div class="rubric-item-top">
                <strong>${crit.title}</strong>
                <span class="rubric-weight">+${crit.weight}%</span>
              </div>
              <p>${crit.desc}</p>
            </div>
          </label>
        `;
      }).join("");
    }

    let score = 0;
    const missingTips = [];
    RUBRIC_CRITERIA.forEach((crit) => {
      if (rubricChecked.has(crit.id)) {
        score += crit.weight;
      } else {
        missingTips.push(crit.tip);
      }
    });

    if (scoreValueEl) scoreValueEl.textContent = `${score}%`;
    if (scoreRingEl) {
      scoreRingEl.style.width = `${score}%`;
      scoreRingEl.setAttribute("aria-valuenow", String(score));
    }

    let levelClass = "status-low";
    let badgeText = "En construcción";
    let statusTitle = `Perfil inicial para ${sector.shortName}`;
    let statusDesc =
      "Marca las evidencias que ya aplicas en tu CV y portafolio para calcular tu afinidad con los estándares OLD-LND 2026.";

    if (score > 0 && score < 50) {
      levelClass = "status-low";
      badgeText = "En construcción";
      statusTitle = `Brecha comunicativa detectada (${score}%)`;
      statusDesc = `Tu perfil aún comunica competencias en formato escolar frente a lo que espera ${sector.shortName}.`;
    } else if (score >= 50 && score < 80) {
      levelClass = "status-mid";
      badgeText = "Competitivo en progreso";
      statusTitle = `Buen avance hacia ${sector.shortName} (${score}%)`;
      statusDesc =
        "Ya integras bases sólidas. Completar los criterios pendientes elevará tu visibilidad frente a especialistas.";
    } else if (score >= 80) {
      levelClass = "status-high";
      badgeText = "Listo para vinculación";
      statusTitle = `Alta afinidad con ${sector.shortName} (${score}%)`;
      statusDesc =
        "Tu narrativa proyecta impacto cuantificable, dominio técnico y visibilidad digital alineada al mercado 2026.";
    }

    if (scoreBadgeEl) {
      scoreBadgeEl.className = `rubric-badge ${levelClass}`;
      scoreBadgeEl.textContent = badgeText;
    }
    if (scoreRingEl) {
      scoreRingEl.className = `rubric-progress-fill ${levelClass}`;
    }
    if (scoreTitleEl) scoreTitleEl.textContent = statusTitle;
    if (scoreDescEl) scoreDescEl.textContent = statusDesc;

    if (scoreTipsEl) {
      if (missingTips.length === 0) {
        scoreTipsEl.innerHTML =
          '<li class="tip-success">Cumples con los 6 criterios del Observatorio. Ya puedes postular o compartir tu perfil con empresas.</li>';
      } else {
        scoreTipsEl.innerHTML = missingTips
          .slice(0, 3)
          .map((tip) => `<li>${tip}</li>`)
          .join("");
      }
    }
  }

  function renderAll() {
    renderSectorContext();
    renderTranslator();
    renderCvAndPortfolio();
    renderPitchStage();
    renderLinkedInModule();
    renderRubric();
    resetInterviewSimulator();
  }

  /* =========================================================
     EVENTOS E INTERACTIVIDAD
     ========================================================= */

  // 1. Selector global por sector SCIAN
  sectorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSector = btn.dataset.kitSector;
      if (!nextSector || !KIT_SECTORS[nextSector]) return;
      activeSectorId = nextSector;
      cardOverrides = {}; // Reinicia overrides individuales al cambiar de sector
      sectorButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderAll();
    });
  });

  // 2. Navegación por las 3 Dimensiones (Tabs accesibles con teclado)
  function activateDimension(tabBtn) {
    const dim = tabBtn.dataset.dimension;
    if (!dim || !dimPanels[dim]) return;
    activeDimension = dim;

    dimTabs.forEach((btn) => {
      const selected = btn === tabBtn;
      btn.classList.toggle("active", selected);
      btn.setAttribute("aria-selected", String(selected));
      btn.setAttribute("tabindex", selected ? "0" : "-1");
    });

    Object.entries(dimPanels).forEach(([key, panel]) => {
      if (panel) panel.hidden = key !== dim;
    });
  }

  dimTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateDimension(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIdx = null;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % dimTabs.length;
      if (event.key === "ArrowLeft") nextIdx = (idx - 1 + dimTabs.length) % dimTabs.length;
      if (event.key === "Home") nextIdx = 0;
      if (event.key === "End") nextIdx = dimTabs.length - 1;
      if (nextIdx !== null) {
        event.preventDefault();
        dimTabs[nextIdx].focus();
        activateDimension(dimTabs[nextIdx]);
      }
    });
  });

  // 3. Switch Global Modo Estudiante vs. Modo Empresa (Módulo 1)
  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      translatorMode = btn.dataset.translatorMode;
      cardOverrides = {};
      modeButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderTranslator();
    });
  });

  // Delegación para flip individual y copiado en tarjetas del traductor
  translatorGrid?.addEventListener("click", (event) => {
    const flipBtn = event.target.closest("[data-flip-index]");
    if (flipBtn) {
      const idx = flipBtn.getAttribute("data-flip-index");
      const current = cardOverrides[idx] || translatorMode;
      cardOverrides[idx] = current === "empresa" ? "estudiante" : "empresa";
      renderTranslator();
      return;
    }

    const copyBtn = event.target.closest("[data-copy-translation]");
    if (copyBtn) {
      const idx = Number(copyBtn.getAttribute("data-copy-translation"));
      const item = KIT_SECTORS[activeSectorId]?.translations[idx];
      if (item) copyToClipboard(item.company, copyBtn);
    }
  });

  // 4. Sub-tabs del Módulo 2 (Vista previa / Constructor Harvard / Auditor ATS)
  cvSubTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextView = btn.dataset.cvView;
      if (!nextView) return;
      activeCvView = nextView;
      cvSubTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderCvAndPortfolio();
    });
  });

  // 4b. Sub-tabs del Módulo 3 (Pitch 30s / 60s / Inglés / STAR)
  pitchSubTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePitchTab = btn.dataset.pitch;
      pitchSubTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderPitchStage();
    });
  });

  // 5. Botones de copiado en Módulo 4 (LinkedIn)
  document.getElementById("copy-headline-btn")?.addEventListener("click", (e) => {
    const sector = KIT_SECTORS[activeSectorId];
    if (sector) copyToClipboard(sector.linkedin.headline, e.currentTarget);
  });

  document.getElementById("copy-about-btn")?.addEventListener("click", (e) => {
    const sector = KIT_SECTORS[activeSectorId];
    if (sector) copyToClipboard(sector.linkedin.about, e.currentTarget);
  });

  document.getElementById("copy-keywords-btn")?.addEventListener("click", (e) => {
    const kw = KIT_SECTORS[activeSectorId]?.linkedin.keywords;
    if (!kw) return;
    const block = [...kw.siempre, ...kw.algunas, ...kw.nunca].join(" · ");
    copyToClipboard(block, e.currentTarget);
  });

  linkedinChecklistEl?.addEventListener("change", (event) => {
    const input = event.target.closest("[data-li-check]");
    if (!input) return;
    const idx = Number(input.getAttribute("data-li-check"));
    if (input.checked) linkedinChecked.add(idx);
    else linkedinChecked.delete(idx);
    renderLinkedInModule();
  });

  // 6. Descargas Directas PDF ATS, Word (.doc) y Vista Editorial Dossier PDF
  document.getElementById("download-cv-pdf-btn")?.addEventListener("click", () => {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector) return;
    const isCustom = hasCustomCvData(cvBuilderState);
    window.dataLayer?.push({
      event: "download_cv_harvard_pdf",
      sector_id: sector.id,
      sector_name: sector.fullName,
      customized: isCustom,
    });
    const suffix = isCustom ? "Personalizado" : sector.id;
    const pdfBytes = buildCvPdfBytes(sector, cvBuilderState);
    triggerFileDownload(`CV_Harvard_ATS_${suffix}.pdf`, pdfBytes, "application/pdf");
  });

  document.getElementById("download-cv-btn")?.addEventListener("click", () => {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector) return;
    const isCustom = hasCustomCvData(cvBuilderState);
    window.dataLayer?.push({
      event: "download_cv_harvard",
      sector_id: sector.id,
      sector_name: sector.fullName,
      customized: isCustom,
    });
    const suffix = isCustom ? "Personalizado" : sector.id;
    triggerFileDownload(
      `CV_Harvard_ATS_${suffix}.doc`,
      buildCvWordDoc(sector, cvBuilderState),
      "application/msword;charset=utf-8"
    );
  });

  document.getElementById("download-portfolio-btn")?.addEventListener("click", () => {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector) return;
    window.dataLayer?.push({
      event: "download_portfolio",
      sector_id: sector.id,
      sector_name: sector.nombre
    });
    triggerFileDownload(
      `Portafolio_LND_2026_${sector.id}.doc`,
      buildPortfolioWordDoc(sector),
      "application/msword;charset=utf-8"
    );
  });

  document.getElementById("download-full-kit-btn")?.addEventListener("click", (event) => {
    const sector = KIT_SECTORS[activeSectorId];
    window.dataLayer?.push({
      event: "open_dossier_modal",
      sector_id: activeSectorId,
      sector_name: sector?.nombre || activeSectorId
    });
    openDossierModal(event.currentTarget);
  });

  dossierPrintBtn?.addEventListener("click", () => {
    const sector = KIT_SECTORS[activeSectorId];
    window.dataLayer?.push({
      event: "print_dossier_pdf",
      sector_id: activeSectorId,
      sector_name: sector?.nombre || activeSectorId
    });
    window.print();
  });

  dossierWordBtn?.addEventListener("click", () => {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector) return;
    window.dataLayer?.push({
      event: "download_dossier_word",
      sector_id: sector.id,
      sector_name: sector.nombre
    });
    triggerFileDownload(
      `Kit_Comunicacion_OLD_LND_2026_${sector.id}.doc`,
      buildFullKitWordDoc(sector),
      "application/msword;charset=utf-8"
    );
  });

  dossierCloseBtn?.addEventListener("click", closeDossierModal);

  dossierModal?.addEventListener("click", (event) => {
    if (event.target === dossierModal || event.target.classList.contains("dossier-viewport")) {
      closeDossierModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dossierModal && !dossierModal.hidden) {
      closeDossierModal();
    }
  });

  // 7. Rúbrica Interactiva de Autodiagnóstico (Módulo 5)
  rubricListEl?.addEventListener("change", (event) => {
    const input = event.target.closest("[data-rubric-id]");
    if (!input) return;
    const id = input.getAttribute("data-rubric-id");
    if (input.checked) rubricChecked.add(id);
    else rubricChecked.delete(id);
    renderRubric();
  });

  document.getElementById("reset-rubric-btn")?.addEventListener("click", () => {
    rubricChecked.clear();
    renderRubric();
    showToast("Autodiagnóstico reiniciado.");
  });

  function buildRubricPdfBytes(sector, checkedSet) {
    let total = 0;
    const evaluated = RUBRIC_CRITERIA.map((c) => {
      const ok = checkedSet.has(c.id);
      if (ok) total += c.weight;
      return { ...c, ok };
    });

    let badgeText = "En construcción";
    let statusDesc =
      "Marca las evidencias que ya aplicas en tu CV y portafolio para calcular tu afinidad con los estándares OLD-LND 2026.";
    let accentRgb = "0.62 0.11 0.24"; // vino/rojo

    if (total > 0 && total < 50) {
      badgeText = "En construcción";
      statusDesc = `Brecha comunicativa detectada frente a lo que espera ${sector.shortName}. Prioriza los criterios pendientes.`;
      accentRgb = "0.62 0.11 0.24";
    } else if (total >= 50 && total < 80) {
      badgeText = "Competitivo en progreso";
      statusDesc = `Buen avance hacia ${sector.shortName}. Completar los criterios pendientes elevará tu visibilidad frente a especialistas.`;
      accentRgb = "0.75 0.45 0.05"; // ámbar
    } else if (total >= 80) {
      badgeText = "Listo para vinculación";
      statusDesc = `Alta afinidad con ${sector.shortName}. Tu narrativa proyecta impacto cuantificable y dominio técnico 2026.`;
      accentRgb = "0.06 0.47 0.30"; // verde esmeralda
    }

    const fecha = new Date().toLocaleDateString("es-MX", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const ops = [];
    const drawText = (font, size, x, y, text, rgb = "0.10 0.11 0.14") => {
      ops.push(`${rgb} rg`);
      ops.push(`BT /${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${escapePdfText(text)}) Tj ET`);
    };

    // 1. Encabezado institucional vino (#750946)
    ops.push("0.459 0.035 0.275 rg");
    ops.push("0 704 612 88 re f");
    drawText("F2", 9, 46, 766, "OLD-LND 2026 · OBSERVATORIO LABORAL DIGITAL", "0.95 0.80 0.88");
    drawText("F2", 18, 46, 742, "Reporte de Autodiagnóstico de Comunicación", "1 1 1");
    drawText("F1", 9.5, 46, 720, `Sector: ${sector.fullName} · Fecha: ${fecha}`, "0.94 0.90 0.93");

    // 2. Tarjeta de resumen de puntaje
    ops.push("0.969 0.965 0.976 rg");
    ops.push("0.86 0.84 0.88 RG 0.8 w");
    ops.push("46 600 520 88 re B");

    drawText("F2", 10, 62, 666, `ESTADO ACTUAL: ${badgeText.toUpperCase()}`, accentRgb);
    drawText("F2", 26, 488, 654, `${total}%`, accentRgb);

    // Barra de progreso
    ops.push("0.88 0.87 0.90 rg");
    ops.push("62 644 410 8 re f");
    if (total > 0) {
      const fillWidth = Math.max(4, Math.round((410 * Math.min(total, 100)) / 100));
      ops.push(`${accentRgb} rg`);
      ops.push(`62 644 ${fillWidth} 8 re f`);
    }

    const descLines = wrapPdfText(statusDesc, 88).slice(0, 2);
    descLines.forEach((line, idx) => {
      drawText("F1", 9.5, 62, 626 - idx * 13, line, "0.24 0.26 0.30");
    });

    // 3. Sección de criterios
    drawText("F2", 11.5, 46, 576, "Detalle por criterio (Variables Metodológicas 2026)", "0.459 0.035 0.275");
    ops.push("0.86 0.84 0.88 RG 0.8 w");
    ops.push("46 569 m 566 569 l S");

    let cursorY = 550;
    evaluated.forEach((item) => {
      const statusRgb = item.ok ? "0.06 0.47 0.30" : "0.62 0.11 0.24";
      const bgRgb = item.ok ? "0.93 0.98 0.95" : "0.99 0.95 0.96";
      const label = item.ok ? "CUMPLIDO" : "PENDIENTE";
      const detailText = item.ok
        ? `Evidencia validada: ${item.desc}`
        : `Acción sugerida: ${item.tip}`;
      const detailLines = wrapPdfText(detailText, 92).slice(0, 2);
      const boxHeight = 36 + detailLines.length * 13;
      const boxBottom = cursorY - boxHeight + 12;

      // Recuadro suave por criterio
      ops.push(`${bgRgb} rg`);
      ops.push("0.88 0.86 0.90 RG 0.6 w");
      ops.push(`46 ${boxBottom} 520 ${boxHeight} re B`);

      // Franja lateral de color
      ops.push(`${statusRgb} rg`);
      ops.push(`46 ${boxBottom} 4 ${boxHeight} re f`);

      // Cabecera del criterio
      drawText("F2", 8.5, 58, cursorY - 2, `[${label}]`, statusRgb);
      drawText("F2", 10.2, 122, cursorY - 2, item.title, "0.08 0.09 0.12");
      drawText("F2", 9.5, 526, cursorY - 2, `+${item.weight}%`, statusRgb);

      // Detalle / acción sugerida
      detailLines.forEach((line, i) => {
        drawText("F1", 9, 58, cursorY - 18 - i * 13, line, "0.26 0.28 0.33");
      });

      cursorY = boxBottom - 10;
    });

    // 4. Pie de página institucional
    ops.push("0.86 0.84 0.88 RG 0.8 w");
    ops.push("46 62 m 566 62 l S");
    drawText(
      "F2",
      8.5,
      46,
      48,
      "OLD-LND 2026 · Licenciatura en Negocios Digitales (3GM2) · Base N=185 vacantes México",
      "0.35 0.37 0.42"
    );
    drawText(
      "F1",
      8.5,
      46,
      35,
      "Vinculación empresarial y seguimiento: old.lnd.sto@gmail.com",
      "0.45 0.47 0.52"
    );

    return buildSinglePagePdfBytes(ops, false);
  }

  document.getElementById("download-rubric-btn")?.addEventListener("click", () => {
    const sector = KIT_SECTORS[activeSectorId];
    if (!sector) return;
    window.dataLayer?.push({
      event: "download_rubric_pdf",
      sector_id: sector.id,
      sector_name: sector.fullName,
    });
    const pdfBytes = buildRubricPdfBytes(sector, rubricChecked);
    triggerFileDownload(`Autodiagnostico_LND_${sector.id}.pdf`, pdfBytes, "application/pdf");
  });

  /* =========================================================
     8. BOT SIMULADOR DE ENTREVISTA LND (estrategia.html)
     ========================================================= */
  const INTERVIEW_SCENARIOS = {
    "diseno-sistemas": {
      recruiter: "Líder de Producto y Talento · Diseño de Sistemas",
      questions: [
        {
          topic: "Herramientas y puente negocio–TI",
          prompt: "En nuestros proyectos de software necesitamos alguien que hable con clientes y con desarrolladores. ¿Cómo has trabajado con herramientas de seguimiento y datos?",
          options: [
            {
              letter: "A",
              level: "escolar",
              points: 5,
              text: "Llevé materias de administración de proyectos y sé usar Excel y Word para entregar reportes de equipo.",
              feedback: "Demasiado escolar. Mencionar materias no demuestra operación ágil ni lenguaje técnico de producto.",
            },
            {
              letter: "B",
              level: "especialista",
              points: 34,
              text: "Documenté historias de usuario y backlog en Jira bajo Scrum, y construí un tablero de adopción en Power BI para priorizar mejoras con el equipo técnico.",
              feedback: "Excelente respuesta Modo Empresa: conectas marco ágil (Jira/Scrum), analítica (Power BI) y valor de producto.",
            },
            {
              letter: "C",
              level: "intermedio",
              points: 20,
              text: "He usado Jira y Power BI en proyectos escolares para organizar tareas y graficar encuestas de usuarios.",
              feedback: "Buen nivel técnico, pero falta explicar qué decisión de negocio o mejora concreta lograste con esas herramientas.",
            },
          ],
        },
        {
          topic: "Enfoque CRM y retención",
          prompt: "Si detectas que los usuarios abandonan una plataforma durante su registro, ¿qué propondrías primero?",
          options: [
            {
              letter: "A",
              level: "intermedio",
              points: 20,
              text: "Haría una encuesta de satisfacción y le pediría al equipo de diseño que cambie los colores y botones.",
              feedback: "Es intuitivo, pero un especialista prioriza medir el punto exacto de fuga antes de rediseñar visualmente.",
            },
            {
              letter: "B",
              level: "escolar",
              points: 5,
              text: "Revisaría la teoría de experiencia de usuario que vimos en clase para proponer ideas creativas.",
              feedback: "Falta aterrizaje operativo. Las empresas de sistemas buscan diagnóstico basado en embudo y datos reales.",
            },
            {
              letter: "C",
              level: "especialista",
              points: 33,
              text: "Mediría el embudo paso a paso para ubicar dónde cae la conversión, haría pruebas con 10–15 usuarios y priorizaría reducir fricción junto con alertas en CRM.",
              feedback: "Respuesta sólida: combinas medición de embudo, validación UX y seguimiento comercial en CRM.",
            },
          ],
        },
        {
          topic: "Situacional STAR + IA 2026",
          prompt: "Cuéntame brevemente cómo has usado IA o automatización para resolver un cuello de botella real.",
          options: [
            {
              letter: "A",
              level: "especialista",
              points: 33,
              text: "En un proyecto con documentación dispersa (S), estandaricé historias de usuario y pruebas apoyándome en copilotos de IA y plantillas en Jira (A), reduciendo 40% el tiempo de entrega (R).",
              feedback: "Impecable uso de STAR + Frontera IA: demuestras criterio práctico y resultado cuantificable.",
            },
            {
              letter: "B",
              level: "escolar",
              points: 5,
              text: "Uso ChatGPT seguido para resumir PDFs largos y corregir ortografía en mis tareas de la universidad.",
              feedback: "Uso demasiado básico. En 2026 los reclutadores buscan aplicación de IA en procesos y productividad real.",
            },
            {
              letter: "C",
              level: "intermedio",
              points: 20,
              text: "Usé inteligencia artificial para generar ideas de prototipos y redactar textos de una app escolar.",
              feedback: "Buen inicio, pero necesitas estructurarlo con método STAR y agregar el impacto medible obtenido.",
            },
          ],
        },
      ],
    },
    "comercio-telas": {
      recruiter: "Head of Growth & E-commerce · Retail de Telas",
      questions: [
        {
          topic: "Métricas de rentabilidad digital",
          prompt: "Nuestro presupuesto de pauta digital debe justificarse cada semana. ¿Qué indicadores revisarías primero?",
          options: [
            {
              letter: "A",
              level: "especialista",
              points: 34,
              text: "Evaluaría ROAS, CAC frente a LTV, tasa de conversión (CVR) y margen por categoría en Looker Studio para reasignar inversión hacia los SKU más rentables.",
              feedback: "Exacto: en este sector (salario prom. $47,750 MXN) el perfil ganador habla el idioma del margen y retorno.",
            },
            {
              letter: "B",
              level: "escolar",
              points: 5,
              text: "Revisaría cuántos likes, comentarios y seguidores nuevos ganaron las publicaciones de la semana.",
              feedback: "Métricas de vanidad. Un especialista de Growth descarta perfiles que no conectan pauta con ventas y margen.",
            },
            {
              letter: "C",
              level: "intermedio",
              points: 20,
              text: "Analizaría el alcance, los clics y el costo por clic en redes sociales para ver qué anuncio funcionó mejor.",
              feedback: "Vas por buen camino, pero te quedaste en la parte alta del embudo sin conectar con CAC, ROAS ni rentabilidad.",
            },
          ],
        },
        {
          topic: "Analítica comercial y catálogo",
          prompt: "¿Cómo aportarías valor si nuestra tienda en línea tiene mucho tráfico pero pocas compras?",
          options: [
            {
              letter: "A",
              level: "intermedio",
              points: 20,
              text: "Revisaría las fotos de los productos y probaría poner más descuentos para incentivar las ventas.",
              feedback: "Bajar precios sin diagnóstico erosiona el margen. Primero hay que identificar dónde se rompe el checkout.",
            },
            {
              letter: "B",
              level: "especialista",
              points: 33,
              text: "Auditaría el embudo CRO (ficha, carrito y pago), cruzaría ticket promedio y rotación en Power BI y correría pruebas A/B antes de tocar precios.",
              feedback: "Gran criterio comercial y analítico: proteges margen y resuelves conversión con hipótesis medibles.",
            },
            {
              letter: "C",
              level: "escolar",
              points: 5,
              text: "Hice una tienda de prueba en la escuela y subiría más publicaciones en Instagram para atraer más gente.",
              feedback: "Si el tráfico no convierte, traer más tráfico solo quema presupuesto. Falta diagnóstico de embudo.",
            },
          ],
        },
        {
          topic: "Frontera IA aplicada a Retail",
          prompt: "El 52% de nuestras vacantes valoran IA aplicada. ¿Cómo la integrarías en Growth o E-commerce?",
          options: [
            {
              letter: "A",
              level: "escolar",
              points: 5,
              text: "Le pediría a una IA que escriba los copys de redes sociales para ahorrar tiempo.",
              feedback: "Es el uso mínimo esperado. No diferencia a un perfil de Negocios Digitales en 2026.",
            },
            {
              letter: "B",
              level: "intermedio",
              points: 20,
              text: "Usaría herramientas de IA para generar variaciones de anuncios e imágenes de catálogo más rápido.",
              feedback: "Útil en producción creativa, pero suma mucho más si lo vinculas a pruebas A/B y desempeño de pujas.",
            },
            {
              letter: "C",
              level: "especialista",
              points: 33,
              text: "Combinaría IA generativa para iterar creatividades con análisis de cohortes y optimización de pujas en Retail Media para elevar el ROAS proyectado.",
              feedback: "Nivel especialista: unes creatividad escalable, datos de clientes y optimización algorítmica de inversión.",
            },
          ],
        },
      ],
    },
    "infraestructura-computo": {
      recruiter: "Gerente de Operaciones Digitales · Infraestructura y Nube",
      questions: [
        {
          topic: "Umbral basal operativo",
          prompt: "Aquí manejamos catálogos grandes y reportes diarios. ¿Cuál es tu fortaleza real en Excel y analítica web?",
          options: [
            {
              letter: "A",
              level: "intermedio",
              points: 20,
              text: "Manejo tablas dinámicas, fórmulas básicas y sé entrar a Google Analytics para ver visitas.",
              feedback: "Aceptable como base, pero en este sector (51% umbral basal) esperan automatización y precisión operativa.",
            },
            {
              letter: "B",
              level: "especialista",
              points: 34,
              text: "Normalizo bases en Excel avanzado y GA4 para construir tableros de seguimiento de conversión y disponibilidad, reduciendo errores y tiempos de reporte.",
              feedback: "Excelente: proyectas orden, confiabilidad operativa y orientación directa a resultados.",
            },
            {
              letter: "C",
              level: "escolar",
              points: 5,
              text: "Tengo nivel intermedio de Excel porque lo usamos en casi todas las materias de la licenciatura.",
              feedback: "Muy genérico. Decir 'intermedio' sin explicar qué problemas resuelves no convence en entrevista técnica.",
            },
          ],
        },
        {
          topic: "Marketplaces y operación ERP",
          prompt: "Si un producto estrella se agota en almacén pero sigue activo en Mercado Libre o Amazon, ¿qué impacto ves y cómo actúas?",
          options: [
            {
              letter: "A",
              level: "especialista",
              points: 33,
              text: "Afecta reputación, cancelaciones y SLA; pausaría la publicación de inmediato, conciliaría inventario contra el ERP y establecería una alerta preventiva de stock mínimo.",
              feedback: "Visión integral de Negocios Digitales: proteges la reputación del marketplace y resuelves la causa raíz en back-office.",
            },
            {
              letter: "B",
              level: "escolar",
              points: 5,
              text: "Le avisaría al cliente por mensaje que espere unos días a que llegue el producto.",
              feedback: "En marketplaces eso dispara penalizaciones de cuenta y pérdida de Buy Box.",
            },
            {
              letter: "C",
              level: "intermedio",
              points: 20,
              text: "Pausaría el producto en la plataforma y avisaría al equipo de almacén por correo.",
              feedback: "Resuelves la urgencia, pero falta proponer la conciliación sistémica (ERP) para evitar que vuelva a ocurrir.",
            },
          ],
        },
        {
          topic: "Situacional STAR",
          prompt: "Describe una situación donde ordenaste información desestructurada para facilitar una decisión.",
          options: [
            {
              letter: "A",
              level: "escolar",
              points: 5,
              text: "En varios trabajos en equipo yo era quien juntaba las partes de todos en un solo archivo antes de entregar.",
              feedback: "Hablar de 'juntar partes de tareas' no proyecta rigor profesional ni impacto medible.",
            },
            {
              letter: "B",
              level: "especialista",
              points: 33,
              text: "Ante reportes dispersos en un caso de canal digital (S), limpié las fuentes en Excel y GA4 creando un tablero con 8 KPIs críticos (A), reduciendo 60% el tiempo de reporte semanal (R).",
              feedback: "Respuesta STAR impecable: clara, concisa y con una métrica concreta de eficiencia operativa.",
            },
            {
              letter: "C",
              level: "intermedio",
              points: 20,
              text: "Organicé una base de datos de ventas de un proyecto escolar para que se entendiera mejor en una exposición.",
              feedback: "Buena experiencia, pero necesitas cuantificar el beneficio y nombrar las herramientas usadas.",
            },
          ],
        },
      ],
    },
    "consultoria-admin": {
      recruiter: "Senior Manager de Transformación · Consultoría Admin.",
      questions: [
        {
          topic: "Estructuración de Business Case",
          prompt: "Un cliente tradicional quiere 'digitalizarse', pero su presupuesto es limitado. ¿Cómo arrancas el diagnóstico?",
          options: [
            {
              letter: "A",
              level: "especialista",
              points: 34,
              text: "Mapeo sus procesos críticos para detectar cuellos de botella, cuantifico tiempos y costos en Power BI/Excel y propongo una matriz impacto-esfuerzo con ROI estimado.",
              feedback: "Mentalidad consultora pura: diagnóstico con datos, priorización financiera y hoja de ruta ejecutable.",
            },
            {
              letter: "B",
              level: "intermedio",
              points: 20,
              text: "Entrevisto a los directivos para conocer sus objetivos y les recomiendo implementar un CRM y redes sociales.",
              feedback: "Falta sustento cuantitativo. En consultoría no se recomiendan herramientas sin antes modelar viabilidad y ROI.",
            },
            {
              letter: "C",
              level: "escolar",
              points: 5,
              text: "Haría un análisis FODA y una presentación explicando la importancia de la transformación digital.",
              feedback: "Demasiado teórico. Los clientes de consultoría pagan por decisiones accionables y retorno, no por teoría general.",
            },
          ],
        },
        {
          topic: "Gestión de proyectos y stakeholders",
          prompt: "¿Qué haces si un área del cliente se resiste a adoptar la nueva herramienta digital que propusiste?",
          options: [
            {
              letter: "A",
              level: "escolar",
              points: 5,
              text: "Le digo a su jefe directo para que los obligue a usar el sistema nuevo.",
              feedback: "Escalar sin gestión del cambio suele fracasar y rompe la relación con el cliente.",
            },
            {
              letter: "B",
              level: "intermedio",
              points: 20,
              text: "Les daría una capacitación extra con un manual en PDF para que vean cómo funciona.",
              feedback: "Ayuda, pero la resistencia suele venir de fricción operativa o miedo al cambio, no solo falta de manual.",
            },
            {
              letter: "C",
              level: "especialista",
              points: 33,
              text: "Aplico gestión del cambio: identifico sus dolores diarios, muestro una victoria rápida que les ahorre trabajo y defino hitos de adopción medibles con acompañamiento.",
              feedback: "Sobresaliente: combinas empatía organizacional, comunicación ejecutiva y control de adopción.",
            },
          ],
        },
        {
          topic: "IA y Ciencia de Datos en consultoría",
          prompt: "IA y Datos es el clúster #1 en nuestras vacantes. ¿Cómo sustentarías un caso de uso de IA ante dirección?",
          options: [
            {
              letter: "A",
              level: "intermedio",
              points: 20,
              text: "Explicaría las últimas tendencias de IA en el mercado y qué herramientas están usando sus competidores.",
              feedback: "Buen contexto, pero a dirección le importa el retorno interno concreto en costos, tiempo o ingresos.",
            },
            {
              letter: "B",
              level: "especialista",
              points: 33,
              text: "Elegiría un proceso repetitivo de alto costo, plantearía un piloto de 60 días con métricas claras (horas ahorradas y tasa de error) y un análisis costo-beneficio.",
              feedback: "Respuesta de nivel consultor: bajas el hype de la IA a un piloto controlado y financieramente defendible.",
            },
            {
              letter: "C",
              level: "escolar",
              points: 5,
              text: "Mencionaría que la IA es el futuro y que las empresas que no la usen van a desaparecer.",
              feedback: "Cliché genérico. Nunca sustituye un argumento financiero ni una propuesta concreta.",
            },
          ],
        },
      ],
    },
    "comercio-cosmeticos": {
      recruiter: "BI & Retail Media Lead · Cosméticos y Belleza",
      questions: [
        {
          topic: "Inteligencia de Negocios (Sell-in / Sell-out)",
          prompt: "En consumo y belleza necesitamos leer rápido qué productos se mueven. ¿Cómo estructurarías un tablero comercial?",
          options: [
            {
              letter: "A",
              level: "escolar",
              points: 5,
              text: "Pondría gráficas de barras y pastel con las ventas totales de cada mes para que se vea presentable.",
              feedback: "Un tablero ejecutivo no es solo estético; debe separar desempeño por categoría, margen y rotación.",
            },
            {
              letter: "B",
              level: "especialista",
              points: 34,
              text: "Modelaría en SQL y Power BI el sell-in vs. sell-out, margen por SKU, estacionalidad y tasa de recompra para detectar quiebres y oportunidades promocionales.",
              feedback: "Nivel especialista: dominas vocabulario clave de consumo masivo y herramientas técnicas (SQL + BI).",
            },
            {
              letter: "C",
              level: "intermedio",
              points: 20,
              text: "Usaría Power BI para mostrar las ventas por producto y los meses donde se vende más.",
              feedback: "Correcto como punto de partida, pero agregar sell-out, margen y recompra marca la diferencia en BI.",
            },
          ],
        },
        {
          topic: "Fidelización CRM y LTV",
          prompt: "Las promociones atraen muchos compradores nuevos, pero pocos regresan al segundo mes. ¿Qué estrategia propondrías?",
          options: [
            {
              letter: "A",
              level: "intermedio",
              points: 20,
              text: "Mandaría correos semanales con cupones de descuento a toda la base de clientes.",
              feedback: "Enviar cupones masivos sin segmentación entrena al cliente a solo comprar con descuento y baja el margen.",
            },
            {
              letter: "B",
              level: "escolar",
              points: 5,
              text: "Hacer sorteos en redes sociales para que la gente recuerde la marca.",
              feedback: "Los sorteos atraen cazadores de premios, no recompra rentable ni valor de vida (LTV).",
            },
            {
              letter: "C",
              level: "especialista",
              points: 33,
              text: "Segmentaría por ciclo de reposición del producto en CRM para disparar flujos personalizados (cross-sell y recordatorio) midiendo retención y LTV.",
              feedback: "Brillante: en cosméticos el ciclo de reposición es el disparador más rentable de recompra.",
            },
          ],
        },
        {
          topic: "Retail Media y conversión",
          prompt: "¿Cómo mejorarías las ventas de una línea de perfumería dentro de marketplaces competidos?",
          options: [
            {
              letter: "A",
              level: "especialista",
              points: 33,
              text: "Optimizaría fichas A+, reseñas y disponibilidad de Buy Box, combinándolo con pujas de Retail Media monitoreando GMV y tasa de conversión (CVR).",
              feedback: "Excelente dominio del ecosistema Retail Media actual en México.",
            },
            {
              letter: "B",
              level: "escolar",
              points: 5,
              text: "Subiría buenas fotos y pondría un precio más barato que la competencia.",
              feedback: "Competir solo por precio destruye posicionamiento de marca y rentabilidad.",
            },
            {
              letter: "C",
              level: "intermedio",
              points: 20,
              text: "Mejoraría las descripciones de los productos y pagaría anuncios dentro de Amazon y Mercado Libre.",
              feedback: "Buena dirección; súmale el control de Buy Box, GMV y CVR para hablar como especialista.",
            },
          ],
        },
      ],
    },
  };

  const simSectorBadge = document.getElementById("sim-sector-badge");
  const simAvatarBadge = document.getElementById("sim-avatar-badge");
  const simRecruiterRole = document.getElementById("sim-recruiter-role");
  const simStepLabel = document.getElementById("sim-step-label");
  const simProgressDots = document.getElementById("sim-progress-dots");
  const simTranscript = document.getElementById("sim-transcript");
  const simChoices = document.getElementById("sim-choices");
  const simScoreNum = document.getElementById("sim-score-num");
  const simScoreTag = document.getElementById("sim-score-tag");
  const simSummaryText = document.getElementById("sim-summary-text");
  const simResetBtn = document.getElementById("sim-reset-btn");
  const simModeButtons = Array.from(document.querySelectorAll(".sim-mode-btn"));
  const simAiComposer = document.getElementById("sim-ai-composer");
  const simAiInput = document.getElementById("sim-ai-input");
  const simAiCounter = document.getElementById("sim-ai-counter");
  const simAiSendBtn = document.getElementById("sim-ai-send-btn");
  const simAiStatus = document.getElementById("sim-ai-status");
  const simAiPrivacyNote = document.getElementById("sim-ai-privacy-note");
  const simAiMicBtn = document.getElementById("sim-ai-mic-btn");
  const simAiMicLabel = document.getElementById("sim-ai-mic-label");
  const simAiVoiceToggle = document.getElementById("sim-ai-voice-toggle");
  const simAiVoiceLabel = document.getElementById("sim-ai-voice-label");
  const simAiReplayVoiceBtn = document.getElementById("sim-ai-replay-voice-btn");
  const simAiQuotaPill = document.getElementById("sim-ai-quota-pill");
  const simAiAccessBox = document.getElementById("sim-ai-access-box");
  const simAiAccessCodeInput = document.getElementById("sim-ai-access-code");
  const simAiAccessSaveBtn = document.getElementById("sim-ai-access-save");

  const SIM_AI_MAX_CHARS = 600;
  const SIM_AI_MAX_DAILY_TURNS = 6; // 2 entrevistas completas por dispositivo cada 24h
  const SIM_AI_COOLDOWN_MS = 5000;
  const SIM_CLIENT_ID_KEY = "old_lnd_sim_cid";
  const SIM_USAGE_KEY = "old_lnd_sim_ai_usage";
  const SIM_ACCESS_CODE_KEY = "old_lnd_sim_access_code";

  let simMode = "guided"; // guided | ai
  const supportsSpeechSynthesis = "speechSynthesis" in window;
  let simVoiceEnabled = true;
  let simLastAiCallAt = 0;

  function getOrCreateSimClientId() {
    try {
      let cid = window.localStorage?.getItem(SIM_CLIENT_ID_KEY);
      if (!cid) {
        cid = `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
        window.localStorage?.setItem(SIM_CLIENT_ID_KEY, cid);
      }
      return cid;
    } catch {
      return `c_${Date.now().toString(36)}`;
    }
  }

  function readLocalAiUsage() {
    try {
      const raw = window.localStorage?.getItem(SIM_USAGE_KEY);
      if (!raw) return { day: new Date().toISOString().slice(0, 10), count: 0 };
      const parsed = JSON.parse(raw);
      const today = new Date().toISOString().slice(0, 10);
      if (parsed.day !== today) return { day: today, count: 0 };
      return { day: today, count: Number(parsed.count) || 0 };
    } catch {
      return { day: new Date().toISOString().slice(0, 10), count: 0 };
    }
  }

  function writeLocalAiUsage(count) {
    try {
      const today = new Date().toISOString().slice(0, 10);
      window.localStorage?.setItem(SIM_USAGE_KEY, JSON.stringify({ day: today, count }));
    } catch {}
  }

  function updateSimAiQuotaUI(remainingOverride = null) {
    if (!simAiQuotaPill) return;
    const usage = readLocalAiUsage();
    const remaining =
      typeof remainingOverride === "number"
        ? Math.max(0, remainingOverride)
        : Math.max(0, SIM_AI_MAX_DAILY_TURNS - usage.count);
    simAiQuotaPill.textContent = `Turnos IA hoy: ${remaining} / ${SIM_AI_MAX_DAILY_TURNS}`;
    simAiQuotaPill.classList.toggle("quota-empty", remaining === 0);
  }

  function readSavedAccessCode() {
    try {
      return window.sessionStorage?.getItem(SIM_ACCESS_CODE_KEY) || "";
    } catch {
      return "";
    }
  }

  function saveAccessCode(code) {
    try {
      if (code) window.sessionStorage?.setItem(SIM_ACCESS_CODE_KEY, code);
      else window.sessionStorage?.removeItem(SIM_ACCESS_CODE_KEY);
    } catch {}
  }

  let simState = {
    step: 0,
    score: 0,
    history: [],
    finished: false,
  };

  let simAiState = {
    turn: 0,
    totalTurns: 3,
    score: 0,
    history: [],
    finished: false,
    loading: false,
    finalVerdict: "",
    modelUsed: "",
  };

  let activeSpeechRec = null;
  let isRecordingSpeech = false;
  let activeUtterance = null;
  let speakDelayTimer = null;

  // Motor principal de voz neural humana (Google Gemini TTS -> audio/wav en <audio>)
  const SILENT_WAV_DATA_URI =
    "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
  const recruiterAudio = typeof Audio !== "undefined" ? new Audio() : null;
  if (recruiterAudio) {
    recruiterAudio.preload = "auto";
    recruiterAudio.playsInline = true;
  }
  const ttsAudioCache = new Map();
  let ttsAbortController = null;
  let ttsSpeakSeq = 0;
  let simVoiceBusyLabel = "";

  function stopRecruiterVoice() {
    ttsSpeakSeq += 1;
    simVoiceBusyLabel = "";
    if (ttsAbortController) {
      try {
        ttsAbortController.abort();
      } catch {}
      ttsAbortController = null;
    }
    if (recruiterAudio) {
      try {
        recruiterAudio.pause();
        recruiterAudio.currentTime = 0;
      } catch {}
    }
    if (speakDelayTimer) {
      window.clearTimeout(speakDelayTimer);
      speakDelayTimer = null;
    }
    activeUtterance = null;
    if (supportsSpeechSynthesis) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {}
    }
    syncVoiceControlsUI();
  }

  function unlockSpeechForMobile() {
    if (!simVoiceEnabled) return;
    // Desbloquear elemento <audio> en iOS Safari / Android dentro del gesto síncrono del usuario
    if (recruiterAudio) {
      try {
        const prevSrc = recruiterAudio.src;
        if (!prevSrc || recruiterAudio.paused) {
          recruiterAudio.src = SILENT_WAV_DATA_URI;
          recruiterAudio.muted = true;
          const p = recruiterAudio.play();
          if (p && typeof p.then === "function") {
            p.then(() => {
              recruiterAudio.pause();
              recruiterAudio.muted = false;
            }).catch(() => {
              recruiterAudio.muted = false;
            });
          } else {
            recruiterAudio.muted = false;
          }
        }
      } catch {}
    }
    // También desbloquear speechSynthesis por si se usa el respaldo local
    if (supportsSpeechSynthesis) {
      try {
        const u = new SpeechSynthesisUtterance(" ");
        u.lang = "es-MX";
        u.volume = 0;
        window.speechSynthesis.speak(u);
      } catch {}
    }
  }

  let cachedSpanishVoice = null;

  function pickBestSpanishVoice() {
    if (!supportsSpeechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const esVoices = voices.filter((v) =>
      String(v.lang || "").replace("_", "-").toLowerCase().startsWith("es")
    );
    if (!esVoices.length) return null;

    const scoreVoice = (v) => {
      const lang = String(v.lang || "").replace("_", "-").toLowerCase();
      const name = String(v.name || "").toLowerCase();
      let score = 0;

      if (/natural|online|enhanced|premium|siri/.test(name)) score += 120;
      if (/dalia|jorge|paulina|paloma|monica|juan/.test(name)) score += 50;
      if (/google/.test(name)) score += 90;
      if (!v.localService) score += 35;

      if (lang === "es-mx") score += 40;
      else if (lang === "es-us" || lang === "es-419") score += 25;
      else if (lang.startsWith("es-")) score += 10;

      if (/sabina|raul|helena|pablo|desktop/.test(name) && !/natural|online/.test(name)) {
        score -= 40;
      }

      return score;
    };

    cachedSpanishVoice = esVoices.slice().sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
    return cachedSpanishVoice;
  }

  if (supportsSpeechSynthesis) {
    pickBestSpanishVoice();
    window.speechSynthesis.addEventListener?.("voiceschanged", pickBestSpanishVoice);
  }

  function speakWithBrowserFallback(text) {
    if (!supportsSpeechSynthesis || !text) return;
    const synth = window.speechSynthesis;
    const wasBusy = Boolean(synth.speaking || synth.pending);

    const runSpeak = () => {
      try {
        if (synth.paused) synth.resume();
        const utterance = new SpeechSynthesisUtterance(String(text));
        utterance.lang = "es-MX";
        utterance.rate = 0.98;
        utterance.pitch = 1.0;
        const voice = cachedSpanishVoice || pickBestSpanishVoice();
        if (voice) {
          utterance.voice = voice;
          if (voice.lang) utterance.lang = voice.lang.replace("_", "-");
        }
        activeUtterance = utterance;
        utterance.onend = () => {
          if (activeUtterance === utterance) activeUtterance = null;
        };
        utterance.onerror = () => {
          if (activeUtterance === utterance) activeUtterance = null;
        };
        synth.speak(utterance);
      } catch {}
    };

    if (wasBusy) {
      try {
        synth.cancel();
      } catch {}
      speakDelayTimer = window.setTimeout(() => {
        speakDelayTimer = null;
        runSpeak();
      }, 65);
    } else {
      runSpeak();
    }
  }

  async function playAudioBlobUrl(blobUrl, seqId) {
    if (!recruiterAudio || seqId !== ttsSpeakSeq) return false;
    return new Promise((resolve) => {
      recruiterAudio.muted = false;
      recruiterAudio.src = blobUrl;
      recruiterAudio.onended = () => {
        if (seqId === ttsSpeakSeq) {
          simVoiceBusyLabel = "";
          syncVoiceControlsUI();
        }
        resolve(true);
      };
      recruiterAudio.onerror = () => {
        if (seqId === ttsSpeakSeq) {
          simVoiceBusyLabel = "";
          syncVoiceControlsUI();
        }
        resolve(false);
      };
      const playPromise = recruiterAudio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (seqId === ttsSpeakSeq) {
              simVoiceBusyLabel = "Hablando...";
              syncVoiceControlsUI();
            }
          })
          .catch(() => {
            if (seqId === ttsSpeakSeq) {
              simVoiceBusyLabel = "";
              syncVoiceControlsUI();
            }
            resolve(false);
          });
      }
    });
  }

  async function speakRecruiterText(text, force = false) {
    const cleanText = String(text || "").replace(/\s+/g, " ").trim().slice(0, 440);
    if (!cleanText || (!simVoiceEnabled && !force)) return;

    stopRecruiterVoice();
    const mySeq = ttsSpeakSeq;

    // 1. Si ya tenemos este audio neural en caché local del navegador, suena al instante (0 ms, 0 cuota)
    if (recruiterAudio && ttsAudioCache.has(cleanText)) {
      const played = await playAudioBlobUrl(ttsAudioCache.get(cleanText), mySeq);
      if (played || mySeq !== ttsSpeakSeq) return;
    }

    // 2. En entornos web (Cloudflare Pages), solicitar voz neural humana a Gemini TTS (/api/tts)
    if (recruiterAudio && window.location.protocol !== "file:") {
      simVoiceBusyLabel = "Cargando voz...";
      syncVoiceControlsUI();

      const controller = new AbortController();
      ttsAbortController = controller;

      try {
        const response = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            text: cleanText,
            clientId: getOrCreateSimClientId(),
            accessCode: readSavedAccessCode() || simAiAccessCodeInput?.value.trim() || "",
          }),
        });

        if (mySeq !== ttsSpeakSeq) return;

        if (response.ok) {
          const ct = response.headers.get("content-type") || "";
          if (ct.startsWith("audio/")) {
            const blob = await response.blob();
            if (mySeq !== ttsSpeakSeq) return;
            const blobUrl = URL.createObjectURL(blob);
            if (ttsAudioCache.size > 18) {
              const firstKey = ttsAudioCache.keys().next().value;
              if (firstKey) {
                URL.revokeObjectURL(ttsAudioCache.get(firstKey));
                ttsAudioCache.delete(firstKey);
              }
            }
            ttsAudioCache.set(cleanText, blobUrl);
            const played = await playAudioBlobUrl(blobUrl, mySeq);
            if (played || mySeq !== ttsSpeakSeq) return;
          }
        }
      } catch {
        // Silencioso: cae al respaldo local si abortó o se saturó la cuota TTS
      } finally {
        if (ttsAbortController === controller) ttsAbortController = null;
        if (mySeq === ttsSpeakSeq && simVoiceBusyLabel === "Cargando voz...") {
          simVoiceBusyLabel = "";
          syncVoiceControlsUI();
        }
      }
    }

    if (mySeq !== ttsSpeakSeq) return;

    // 3. Fallback automático a la voz del navegador si Gemini TTS alcanzó límite temporal
    speakWithBrowserFallback(cleanText);
  }

  function getLatestRecruiterSpokenText() {
    if (simAiState.finished && simAiState.finalVerdict) {
      return simAiState.finalVerdict;
    }
    const lastQuestion = [...simAiState.history].reverse().find((e) => e.type === "question");
    return lastQuestion?.text || "";
  }

  function syncVoiceControlsUI() {
    const visible = simMode === "ai" && (Boolean(recruiterAudio) || supportsSpeechSynthesis);
    if (simAiVoiceToggle) {
      simAiVoiceToggle.hidden = !visible;
      simAiVoiceToggle.classList.toggle("muted", !simVoiceEnabled);
      simAiVoiceToggle.setAttribute("aria-pressed", String(simVoiceEnabled));
    }
    if (simAiVoiceLabel) {
      simAiVoiceLabel.textContent = !simVoiceEnabled
        ? "Silenciada"
        : simVoiceBusyLabel || "Voz IA";
    }
    if (simAiReplayVoiceBtn) {
      simAiReplayVoiceBtn.hidden = !visible;
    }
  }

  function stopSpeechRecognition() {
    if (activeSpeechRec && isRecordingSpeech) {
      try {
        activeSpeechRec.stop();
      } catch {}
    }
    isRecordingSpeech = false;
    if (simAiMicBtn) {
      simAiMicBtn.classList.remove("recording");
      simAiMicBtn.setAttribute("aria-pressed", "false");
    }
    if (simAiMicLabel) simAiMicLabel.textContent = "Hablar (micrófono)";
  }

  function updateSimAiCounter() {
    if (!simAiCounter || !simAiInput) return;
    simAiCounter.textContent = `${simAiInput.value.length} / ${SIM_AI_MAX_CHARS}`;
  }

  function setSimAiStatus(message, showSwitchToGuided = false) {
    if (!simAiStatus) return;
    if (!message) {
      simAiStatus.hidden = true;
      simAiStatus.innerHTML = "";
      return;
    }
    simAiStatus.hidden = false;
    simAiStatus.innerHTML = `
      <span>${escapeHtml(message)}</span>
      ${
        showSwitchToGuided
          ? '<button type="button" class="mini-action-btn" id="sim-fallback-guided-btn">Continuar en Modo Guiado</button>'
          : ""
      }
    `;
    document.getElementById("sim-fallback-guided-btn")?.addEventListener("click", () => {
      switchSimMode("guided");
    });
  }

  function renderInterviewSimulator() {
    if (!simTranscript || !simChoices) return;
    const sector = KIT_SECTORS[activeSectorId];
    const scenario = INTERVIEW_SCENARIOS[activeSectorId];
    if (!sector || !scenario) return;

    const isAi = simMode === "ai";
    const totalQ = isAi ? simAiState.totalTurns : scenario.questions.length;
    const currentStep = isAi ? simAiState.turn : simState.step;
    const currentScore = isAi ? simAiState.score : simState.score;
    const isFinished = isAi ? simAiState.finished : simState.finished;
    const currentHistory = isAi ? simAiState.history : simState.history;

    if (simSectorBadge) simSectorBadge.textContent = `Sector: ${sector.shortName}`;
    if (simAvatarBadge) simAvatarBadge.textContent = isAi ? "IA" : "RH";
    if (simRecruiterRole) {
      simRecruiterRole.textContent = isAi
        ? `${scenario.recruiter} · Google Gemini`
        : scenario.recruiter;
    }
    if (simStepLabel) {
      if (isFinished) {
        simStepLabel.textContent = `Entrevista completada · ${totalQ} de ${totalQ} preguntas`;
      } else if (isAi) {
        const lastQuestion = [...currentHistory].reverse().find((e) => e.type === "question");
        simStepLabel.textContent = `Pregunta ${Math.min(currentStep + 1, totalQ)} de ${totalQ} · ${
          lastQuestion?.topic || "Entrevista abierta IA"
        }`;
      } else {
        simStepLabel.textContent = `Pregunta ${currentStep + 1} de ${totalQ} · ${
          scenario.questions[currentStep].topic
        }`;
      }
    }

    if (simProgressDots) {
      simProgressDots.innerHTML = Array.from({ length: totalQ })
        .map((_, idx) => {
          const cls =
            idx < currentStep || isFinished
              ? "done"
              : idx === currentStep
                ? "current"
                : "";
          return `<span class="sim-dot ${cls}"></span>`;
        })
        .join("");
    }

    if (simScoreNum) simScoreNum.textContent = `${currentScore} / 100`;
    if (simScoreTag) {
      if (!isFinished && currentStep === 0) {
        simScoreTag.className = "sim-level-tag";
        simScoreTag.textContent = isAi ? "IA lista" : "En curso";
      } else if (currentScore >= 80) {
        simScoreTag.className = "sim-level-tag level-expert";
        simScoreTag.textContent = "Modo Especialista";
      } else if (currentScore >= 50) {
        simScoreTag.className = "sim-level-tag level-mid";
        simScoreTag.textContent = "Nivel Intermedio";
      } else {
        simScoreTag.className = "sim-level-tag level-student";
        simScoreTag.textContent = "Modo Estudiante";
      }
    }

    if (simAiPrivacyNote) simAiPrivacyNote.hidden = !isAi;
    syncVoiceControlsUI();
    updateSimAiQuotaUI();

    // Construir transcripción de la entrevista (escapada contra XSS)
    const itemsHtml = currentHistory
      .map((entry) => {
        if (entry.type === "question") {
          return `<div class="sim-msg sim-msg-recruiter"><small>${escapeHtml(entry.topic)}</small><p>${escapeHtml(entry.text)}</p></div>`;
        }
        if (entry.type === "answer") {
          return `<div class="sim-msg sim-msg-user"><p>${escapeHtml(entry.text)}</p></div>`;
        }
        return `<div class="sim-msg sim-msg-feedback fb-${escapeHtml(entry.level)}"><strong>${escapeHtml(entry.label)} (+${entry.points} pts):</strong> ${escapeHtml(entry.text)}</div>`;
      })
      .join("");

    const typingHtml =
      isAi && simAiState.loading
        ? '<div class="sim-msg sim-msg-recruiter sim-ai-typing"><small>Google Gemini</small><p>Analizando tu respuesta frente a los criterios de especialistas...</p></div>'
        : "";

    simTranscript.innerHTML = itemsHtml + typingHtml;
    simTranscript.scrollTop = simTranscript.scrollHeight;

    if (isFinished) {
      const verdict =
        (isAi && simAiState.finalVerdict) ||
        (currentScore >= 80
          ? `¡Excelente desempeño para ${sector.shortName}! Tu discurso proyecta lenguaje de negocio, métricas y herramientas alineadas a 2026.`
          : currentScore >= 50
            ? `Buen avance en ${sector.shortName}, pero aún puedes elevar tu impacto. Refuerza el Módulo 1 (Traductor) y el Módulo 3 (Método STAR).`
            : `Tus respuestas aún suenan en formato escolar frente a lo que espera ${sector.shortName}. Practica primero en el Módulo 1 (Traductor) y vuelve a intentarlo.`);

      if (simSummaryText) simSummaryText.textContent = verdict;
      if (simAiComposer) simAiComposer.hidden = true;
      simChoices.hidden = false;
      simChoices.innerHTML = `
        <div class="sim-finish-bar">
          <p><strong>Resultado final: ${currentScore}/100</strong> — ${escapeHtml(verdict)}</p>
          <button type="button" class="button button-primary" id="sim-replay-btn">Practicar de nuevo</button>
        </div>
      `;
      document.getElementById("sim-replay-btn")?.addEventListener("click", resetInterviewSimulator);
      return;
    }

    if (isAi) {
      simChoices.hidden = true;
      simChoices.innerHTML = "";
      if (simAiComposer) simAiComposer.hidden = false;
      if (simAiInput) simAiInput.disabled = simAiState.loading;
      if (simAiSendBtn) {
        simAiSendBtn.disabled = simAiState.loading;
        simAiSendBtn.textContent = simAiState.loading ? "Evaluando..." : "Evaluar respuesta";
      }
      if (simSummaryText && simAiState.turn === 0) {
        simSummaryText.innerHTML =
          'Responde con tus propias palabras (o usando el micrófono). <strong>Google Gemini</strong> calificará tu respuesta en tiempo real con los criterios de <strong>OLD-LND 2026</strong> y te hará preguntas de seguimiento.';
      }
      return;
    }

    // Modo guiado tradicional
    if (simAiComposer) simAiComposer.hidden = true;
    simChoices.hidden = false;

    if (simSummaryText && simState.step === 0) {
      simSummaryText.innerHTML =
        'Elige la respuesta que darías en una entrevista real. Cada turno evaluará si hablas en <strong>Modo Estudiante</strong> o en <strong>Modo Especialista</strong>.';
    }

    const currentQ = scenario.questions[simState.step];
    simChoices.innerHTML = currentQ.options
      .map(
        (opt, idx) => `
        <button type="button" class="sim-choice-btn" data-sim-opt="${idx}">
          <span class="sim-choice-letter">${opt.letter}</span>
          <span>${opt.text}</span>
        </button>
      `
      )
      .join("");
  }

  function resetInterviewSimulator() {
    stopSpeechRecognition();
    stopRecruiterVoice();
    setSimAiStatus("");
    const scenario = INTERVIEW_SCENARIOS[activeSectorId];
    if (!scenario) return;
    const firstQ = scenario.questions[0];

    simState = {
      step: 0,
      score: 0,
      finished: false,
      history: [{ type: "question", topic: firstQ.topic, text: firstQ.prompt }],
    };

    simAiState = {
      turn: 0,
      totalTurns: 3,
      score: 0,
      finished: false,
      loading: false,
      finalVerdict: "",
      modelUsed: "",
      history: [{ type: "question", topic: firstQ.topic, text: firstQ.prompt }],
    };

    if (simAiInput) {
      simAiInput.value = "";
      updateSimAiCounter();
    }

    renderInterviewSimulator();
    if (simMode === "ai") {
      speakRecruiterText(getLatestRecruiterSpokenText());
    }
  }

  function switchSimMode(nextMode) {
    if (nextMode !== "guided" && nextMode !== "ai") return;
    stopSpeechRecognition();
    stopRecruiterVoice();
    simMode = nextMode;
    simModeButtons.forEach((btn) => {
      const active = btn.dataset.simMode === nextMode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    setSimAiStatus("");
    renderInterviewSimulator();
    if (nextMode === "ai" && !simAiState.finished) {
      unlockSpeechForMobile();
      speakRecruiterText(getLatestRecruiterSpokenText());
      simAiInput?.focus();
    }
  }

  simAiVoiceToggle?.addEventListener("click", () => {
    simVoiceEnabled = !simVoiceEnabled;
    if (!simVoiceEnabled) {
      stopRecruiterVoice();
    } else if (simMode === "ai") {
      unlockSpeechForMobile();
      speakRecruiterText(getLatestRecruiterSpokenText());
    }
    syncVoiceControlsUI();
  });

  simAiReplayVoiceBtn?.addEventListener("click", () => {
    const text = getLatestRecruiterSpokenText();
    if (text) {
      unlockSpeechForMobile();
      speakRecruiterText(text, true);
    }
  });

  simModeButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchSimMode(btn.dataset.simMode));
  });

  simAiInput?.addEventListener("input", updateSimAiCounter);
  simAiInput?.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      simAiComposer?.requestSubmit();
    }
  });

  // Dictado por voz nativo del navegador con transcripción en vivo (Chrome / Edge, costo $0)
  const SpeechRecCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecCtor && simAiMicBtn) {
    simAiMicBtn.hidden = false;
    simAiMicBtn.addEventListener("click", () => {
      if (simAiState.loading) return;
      if (isRecordingSpeech) {
        stopSpeechRecognition();
        return;
      }

      stopRecruiterVoice();
      const speechBaseText = simAiInput ? simAiInput.value.trim() : "";

      try {
        const rec = new SpeechRecCtor();
        rec.lang = "es-MX";
        rec.interimResults = true;
        rec.continuous = true;
        activeSpeechRec = rec;
        isRecordingSpeech = true;
        simAiMicBtn.classList.add("recording");
        simAiMicBtn.setAttribute("aria-pressed", "true");
        if (simAiMicLabel) simAiMicLabel.textContent = "Detener micrófono";

        rec.onresult = (evt) => {
          let finalTranscript = "";
          let interimTranscript = "";
          for (let i = 0; i < evt.results.length; i++) {
            const chunk = evt.results[i][0]?.transcript || "";
            if (evt.results[i].isFinal) {
              finalTranscript += `${chunk} `;
            } else {
              interimTranscript += chunk;
            }
          }
          const combined = `${finalTranscript}${interimTranscript}`.trim();
          if (simAiInput) {
            const full = speechBaseText && combined
              ? `${speechBaseText} ${combined}`
              : combined || speechBaseText;
            simAiInput.value = full.slice(0, SIM_AI_MAX_CHARS);
            updateSimAiCounter();
          }
        };

        rec.onerror = () => {
          stopSpeechRecognition();
          showToast("No se pudo acceder al micrófono. Puedes escribir tu respuesta directamente.");
        };

        rec.onend = () => {
          stopSpeechRecognition();
        };

        rec.start();
      } catch {
        stopSpeechRecognition();
      }
    });
  }

  simAiAccessSaveBtn?.addEventListener("click", () => {
    const code = simAiAccessCodeInput?.value.trim() || "";
    if (!code) {
      setSimAiStatus("Escribe el código de acceso proporcionado en la conferencia.");
      simAiAccessCodeInput?.focus();
      return;
    }
    saveAccessCode(code);
    if (simAiAccessBox) simAiAccessBox.hidden = true;
    setSimAiStatus("");
    showToast("Código de acceso guardado. Ya puedes evaluar tu respuesta.");
    simAiInput?.focus();
  });

  simAiComposer?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (simMode !== "ai" || simAiState.loading || simAiState.finished) return;
    stopSpeechRecognition();
    setSimAiStatus("");

    const answer = simAiInput?.value.trim() || "";
    if (answer.length < 8) {
      setSimAiStatus("Escribe una frase un poco más completa (mínimo 8 caracteres) para evaluarte.");
      simAiInput?.focus();
      return;
    }

    if (window.location.protocol === "file:") {
      setSimAiStatus(
        "El Modo IA requiere ejecutarse sobre Cloudflare Pages (Preview o dominio publicado) para proteger tu API Key de Google Gemini.",
        true
      );
      return;
    }

    // Control de enfriamiento local (5 segundos entre turnos)
    const elapsed = Date.now() - simLastAiCallAt;
    if (simLastAiCallAt && elapsed < SIM_AI_COOLDOWN_MS) {
      const waitSec = Math.ceil((SIM_AI_COOLDOWN_MS - elapsed) / 1000);
      setSimAiStatus(`Espera ${waitSec} segundo(s) antes de enviar la siguiente respuesta.`);
      return;
    }

    // Límite local de 2 entrevistas completas (6 turnos) por día por dispositivo
    const localUsage = readLocalAiUsage();
    if (localUsage.count >= SIM_AI_MAX_DAILY_TURNS) {
      updateSimAiQuotaUI(0);
      setSimAiStatus(
        "Alcanzaste el límite de 2 entrevistas completas con IA por hoy (6 turnos) para cuidar la capa gratuita. Puedes seguir practicando sin límite en el Modo Guiado.",
        true
      );
      return;
    }

    // Desbloquea la síntesis de voz en iOS Safari dentro del gesto síncrono antes del await fetch
    unlockSpeechForMobile();

    const nextTurn = simAiState.turn + 1;
    const apiHistory = simAiState.history
      .filter((h) => h.type === "question" || h.type === "answer")
      .map((h) => ({
        role: h.type === "question" ? "recruiter" : "candidate",
        text: h.text,
      }));

    simAiState.history.push({ type: "answer", text: answer });
    simAiState.loading = true;
    simLastAiCallAt = Date.now();
    if (simAiInput) {
      simAiInput.value = "";
      updateSimAiCounter();
    }
    renderInterviewSimulator();

    try {
      const response = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectorId: activeSectorId,
          turn: nextTurn,
          history: apiHistory,
          answer,
          clientId: getOrCreateSimClientId(),
          accessCode: readSavedAccessCode() || simAiAccessCodeInput?.value.trim() || "",
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data) {
        if (data?.code === "ACCESS_CODE_REQUIRED" && simAiAccessBox) {
          simAiAccessBox.hidden = false;
          simAiAccessCodeInput?.focus();
        }
        if (data?.code === "CLIENT_DAILY_LIMIT") {
          writeLocalAiUsage(SIM_AI_MAX_DAILY_TURNS);
          updateSimAiQuotaUI(0);
        }
        throw {
          status: response.status,
          code: data?.code || "ERROR",
          message:
            data?.error ||
            "No se pudo conectar con Google Gemini en este momento. Puedes continuar en Modo Guiado.",
        };
      }

      // Incrementar uso diario local al completarse exitosamente un turno IA
      const nextCount = localUsage.count + 1;
      writeLocalAiUsage(nextCount);
      updateSimAiQuotaUI(
        typeof data.remaining_turns === "number" ? data.remaining_turns : SIM_AI_MAX_DAILY_TURNS - nextCount
      );

      const labelMap = {
        especialista: "Feedback Gemini · Nivel Especialista",
        intermedio: "Feedback Gemini · Nivel Intermedio",
        escolar: "Feedback Gemini · Brecha Fase 3",
      };

      simAiState.score = Math.min(100, simAiState.score + Number(data.points || 0));
      simAiState.turn = nextTurn;
      simAiState.modelUsed = data.model || "";
      simAiState.history.push({
        type: "feedback",
        level: data.level || "intermedio",
        label: labelMap[data.level] || "Feedback Gemini",
        points: Number(data.points || 0),
        text: data.feedback || "",
      });

      window.dataLayer?.push({
        event: "sim_ai_turn",
        sector_id: activeSectorId,
        turn: nextTurn,
        level: data.level || "intermedio",
        points: Number(data.points || 0),
      });

      if (data.finished || nextTurn >= simAiState.totalTurns) {
        simAiState.finished = true;
        simAiState.finalVerdict = data.final_verdict || "";
        speakRecruiterText(simAiState.finalVerdict);
      } else {
        simAiState.history.push({
          type: "question",
          topic: data.next_topic || "Pregunta de seguimiento",
          text: data.next_question,
        });
        speakRecruiterText(data.next_question);
      }
    } catch (err) {
      // Restaura la respuesta en el campo para no perderla y retira el turno fallido
      simAiState.history.pop();
      if (simAiInput) {
        simAiInput.value = answer;
        updateSimAiCounter();
      }
      const msg =
        err?.message ||
        "No fue posible contactar con /api/interview. Verifica la conexión o usa el Modo Guiado.";
      const showGuidedFallback = err?.code !== "INJECTION_BLOCKED" && err?.code !== "ACCESS_CODE_REQUIRED";
      setSimAiStatus(msg, showGuidedFallback);
    } finally {
      simAiState.loading = false;
      renderInterviewSimulator();
      if (!simAiState.finished && simMode === "ai") {
        simAiInput?.focus();
      }
    }
  });

  simChoices?.addEventListener("click", (event) => {
    if (simMode !== "guided") return;
    const btn = event.target.closest("[data-sim-opt]");
    if (!btn || simState.finished) return;

    const scenario = INTERVIEW_SCENARIOS[activeSectorId];
    const currentQ = scenario?.questions[simState.step];
    const chosen = currentQ?.options[Number(btn.getAttribute("data-sim-opt"))];
    if (!chosen) return;

    const labelMap = {
      especialista: "Feedback Especialista · Alto impacto",
      intermedio: "Feedback Especialista · Mejorable",
      escolar: "Feedback Especialista · Brecha Fase 3",
    };

    simState.score = Math.min(100, simState.score + chosen.points);
    simState.history.push({ type: "answer", text: chosen.text });
    simState.history.push({
      type: "feedback",
      level: chosen.level,
      label: labelMap[chosen.level],
      points: chosen.points,
      text: chosen.feedback,
    });

    if (simState.step + 1 < scenario.questions.length) {
      simState.step += 1;
      const nextQ = scenario.questions[simState.step];
      simState.history.push({ type: "question", topic: nextQ.topic, text: nextQ.prompt });
    } else {
      simState.finished = true;
    }

    renderInterviewSimulator();
  });

  simResetBtn?.addEventListener("click", () => {
    resetInterviewSimulator();
    showToast("Simulador de entrevista reiniciado.");
  });

  // Render inicial
  renderAll();
})();
