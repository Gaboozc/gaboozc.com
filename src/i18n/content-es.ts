export const guidesEs: Record<
  string,
  {
    title: string;
    hook: string;
    summary: string;
    audience: string;
    level: string;
    topics: string[];
    bodyHtml: string;
  }
> = {
  'applied-ai-for-business': {
    title: 'IA aplicada a negocios',
    hook: 'La mayoría de proyectos de IA en PyMEs no fallan porque la IA no funcione.',
    summary:
      'Esta guía convierte ideas abstractas sobre IA en acciones concretas: qué procesos vale la pena automatizar (y cuáles no), cómo desplegarlos por etapas con supervisión humana y cómo medir si realmente funcionan. También cubre los errores de planeación que hacen que la mayoría de proyectos de IA en pequeños negocios se abandonen en los primeros meses.',
    audience:
      'Dueños de pequeños negocios y gerentes de operaciones que deciden qué automatizar, más desarrolladores y agencias que lo implementan.',
    level: 'De negocio a técnico.',
    topics: ['priorización', 'ROI', 'modo sombra', 'plan de 30 días'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>Los cinco errores de planeación que hunden proyectos de IA: automatizar el proceso equivocado, no integrar con sistemas existentes, ignorar la IA en la sombra, no tener línea base y no tener dueño del proceso.</li>
<li>El marco «Pedro vs. Ramona», que puntúa cada proceso en eficiencia (velocidad) y efectividad (juicio) antes de automatizarlo.</li>
<li>La Escalera de Complejidad: primero simplifica, después automatiza, y elige el nivel correcto desde un bot de reglas hasta un agente conectado.</li>
<li>Una matriz para priorizar procesos, una fórmula de ROI y un plan de implementación de 30 días con «modo sombra».</li>
<li>Código de partida para clasificación, idempotencia, fallback y evaluación, más checklists de seguridad, cumplimiento y lanzamiento.</li>
</ul>
<h2>Idea clave</h2>
<p>Automatizar un proceso que hoy funciona mal solo multiplica sus errores. La regla de la guía es asegurarte de que el proceso funcione bien a mano primero, y solo entonces hacerlo rápido.</p>`,
  },
  'physical-instagram-panel-esp32': {
    title: 'Panel físico de Instagram con ESP32',
    hook: 'Tus analíticas de Instagram, en una pantalla sobre el escritorio, sin servidor de por medio.',
    summary:
      'Construye un panel de escritorio por unos $19 USD con un ESP32-S3 y una pantalla táctil de 2.8\". Consulta la Graph API de Meta directamente y muestra analíticas de Instagram y Facebook casi en tiempo real, sin servidor intermedio, sin dejar una PC encendida y sin n8n.',
    audience:
      'Makers y desarrolladores intermedios (ayuda experiencia previa con Arduino/ESP32) que quieren un proyecto real de hardware + API.',
    level: 'Intermedio.',
    topics: ['ESP32-S3', 'LVGL', 'Meta Graph API', 'firmware dual-core'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>Un dispositivo autónomo que muestra seguidores, alcance, interacciones, un ranking de reels y crecimiento a 14 días en seis pantallas deslizables.</li>
<li>Una interfaz táctil con LVGL, pensada para leerse a un metro de distancia, con anuncios de voz opcionales y operación a batería.</li>
<li>Autenticación con la Graph API de Meta y manejo de tokens de larga duración, y consumo de APIs HTTPS desde un microcontrolador con poca RAM.</li>
<li>Arquitectura de firmware dual-core: red en un núcleo, UI en el otro.</li>
<li>Las trampas de hardware que cuestan días (colores invertidos, touch espejado, codec de audio no detectado, pantalla congelada), documentadas con sus fixes.</li>
</ul>
<h2>Idea clave</h2>
<p>La placa se conecta al Wi‑Fi, pide datos a Meta cada 15 minutos y los dibuja ella misma. No hay backend que hospedar, y el costo recurrente es $0 porque la Graph API no cobra por estas consultas.</p>`,
  },
  'ai-bot-instagram-comments': {
    title: 'Bot de IA para comentarios de Instagram',
    hook: 'Responde cada comentario que importa, con la voz de tu marca, sin parecer spam.',
    summary:
      'Un sistema que lee comentarios nuevos en tus publicaciones de Instagram, decide cuáles merecen respuesta, redacta una respuesta única con IA en la voz de tu marca y la publica por la API oficial de Meta. Todo corre en n8n, con un log que evita respuestas dobles y frenos para que nunca se comporte como spam.',
    audience:
      'Builders de nivel principiante a intermedio y community managers (no hace falta programar, pero ayuda leer JSON).',
    level: 'Principiante-intermedio.',
    topics: ['n8n', 'Meta Graph API', 'clasificación', 'voz de marca'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>Un workflow de n8n que revisa comentarios cada pocos minutos, o los recibe al instante por webhook, con los trade-offs de polling vs. webhooks.</li>
<li>Un clasificador que separa preguntas, elogios, quejas, spam y trolls, con reglas híbridas + IA.</li>
<li>Un redactor de IA que responde en 1–2 oraciones, sin links ni promesas, más una biblioteca de prompts por industria.</li>
<li>Una bandeja de escalamiento para lo que debe atender una persona, y un plan de incidentes y crisis.</li>
<li>Operar una automatización de cara al público sin poner la cuenta en riesgo: moderación, privacidad, reglas de uso responsable y métricas.</li>
</ul>
<h2>Idea clave</h2>
<p>El bot atiende el trabajo repetitivo y de bajo riesgo; todo lo que toque dinero, reputación o emociones fuertes pasa por una persona. Nunca debe responder solo a quejas graves, discutir con trolls ni responder dos veces al mismo comentario.</p>`,
  },
  'whatsapp-ai-chatbots': {
    title: 'Los 4 tipos de chatbot de IA para WhatsApp',
    hook: '«Quiero un chatbot de WhatsApp» puede significar cuatro cosas muy distintas.',
    summary:
      'Esos cuatro tipos tienen costos muy diferentes, de cero a cientos de dólares al mes. Esta guía te ayuda a elegir el tipo correcto, construirlo por fases y evitar las trampas comunes: números bloqueados, costos de mensajería descontrolados y bots que frustran a los clientes en lugar de ayudarlos.',
    audience: 'Negocios con volumen de mensajes en WhatsApp, y las agencias que les implementan bots.',
    level: 'Principiante (dueños) a intermedio (implementadores).',
    topics: ['WhatsApp Cloud API', 'n8n', 'agentes con tools', 'reglas 2026'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>La escalera de 4 tipos: bot de reglas (menú), IA + base de conocimiento, agente conectado y Meta Business Agent, cada uno con fortalezas, límites y costo mensual aproximado.</li>
<li>Una prueba de decisión para saber qué tipo necesita un negocio, y cuándo no necesita ninguno.</li>
<li>El modelo de «roles»: diseñar un agente conectado como un conjunto de roles («El tipo 3 son 6 empleados»).</li>
<li>Reglas y costos de WhatsApp en 2026, plantillas, la ventana de 24 horas, consentimiento y opt-out.</li>
<li>La trampa del QR vs. la API oficial, handoff humano, ROI y un roadmap de cuatro fases.</li>
</ul>
<h2>Idea clave</h2>
<p>Las herramientas que conectan WhatsApp «en 2 minutos escaneando un QR» imitan WhatsApp Web fuera de sus términos de servicio, y el número puede quedar baneado, a veces de forma permanente, perdiendo todas las conversaciones. La recomendación de la guía: solo para pruebas personales, nunca con el número del negocio.</p>`,
  },
  'n8n-native-mcp': {
    title: 'Conectar el MCP nativo de n8n',
    hook: 'Describe el workflow que quieres. Deja que tu asistente de IA lo arme en n8n.',
    summary:
      'n8n trae su propio servidor MCP. Una vez activado, asistentes como Claude Desktop, Claude Code, Cursor y ChatGPT pueden buscar tus workflows, ejecutar los que autorices y, desde n8n 2.13, crear y editar workflows a partir de una descripción en lenguaje natural. En lugar de arrastrar nodos durante una hora, describes lo que quieres y revisas el resultado.',
    audience: 'Usuarios intermedios de n8n, desarrolladores y agencias que construyen automatizaciones.',
    level: 'Intermedio.',
    topics: ['servidor MCP de n8n', 'Claude', 'Cursor', 'OAuth', 'gobernanza'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>Activar MCP a nivel de instancia en n8n Cloud o self-hosted, y conectar Claude Desktop, Claude Code o Cursor vía OAuth o token.</li>
<li>Las 3 formas de usar MCP en n8n (MCP a nivel de instancia, el nodo MCP Server Trigger y el cliente MCP), y MCP vs. la API de n8n vs. webhooks.</li>
<li>Exponer solo los workflows que quieres, con descripciones que la IA entienda.</li>
<li>Pedirle a la IA workflows completos con especificaciones, y revisarlos antes de publicar, incluyendo los errores típicos que comete la IA al crear workflows.</li>
<li>Modelo de amenazas, gobernanza (quién puede hacer qué), respaldos y bitácora de cambios, y una rutina operativa semanal.</li>
</ul>
<h2>Idea clave</h2>
<p>Tres reglas no negociables: usa una instancia de prueba para experimentar, la IA propone y una persona publica, y nada con efectos externos se expone sin aprobación humana.</p>`,
  },
  'mcp-for-business': {
    title: 'MCP para negocios',
    hook: 'MCP deja que la IA trabaje dentro de tu email, CRM y documentos. La pregunta es cómo hacerlo con seguridad.',
    summary:
      'MCP (Model Context Protocol) es el estándar que permite a un asistente de IA revisar tu email, documentos, CRM o base de datos y actuar en ellos, de forma controlada y reutilizable. Esta guía explica qué es, qué puede hacer por un negocio, cómo elegir servidores confiables, cómo construir el tuyo en Python y, sobre todo, cómo usarlo sin abrir un hoyo de seguridad.',
    audience: 'Dueños y gerentes que necesitan los conceptos, y desarrolladores que quieren construir servidores.',
    level: 'Principiante a intermedio.',
    topics: ['Model Context Protocol', 'servidor Python', 'OAuth 2.1', 'seguridad'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>MCP explicado para ejecutivos, la anatomía de un servidor MCP y OAuth 2.1 para servidores remotos.</li>
<li>Los tres niveles de uso: conectar, combinar y crear.</li>
<li>Criterios para evaluar servidores y clientes, con una matriz de evaluación de proveedores.</li>
<li>Un servidor MCP funcional en Python con tools, resources y prompts validados, llevado a producción con HTTP, autenticación, Docker y tests.</li>
<li>La «tríada peligrosa», las cinco preguntas de seguridad, el patrón de propuestas para escrituras y la gobernanza.</li>
</ul>
<h2>Idea clave</h2>
<p>El riesgo aparece cuando se combinan tres cosas en el mismo agente: acceso a datos privados, contenido no confiable (emails de desconocidos, tickets, páginas web) y la capacidad de enviar hacia afuera. La regla: nunca dejes que las tres piezas convivan juntas.</p>`,
  },
  'instagram-whatsapp-funnel': {
    title: 'Embudo completo de Instagram a WhatsApp',
    hook: 'Un comentario en Instagram, una reserva en WhatsApp y todo el recorrido en una sola pantalla.',
    summary:
      'Cada guía anterior resuelve una pieza: el bot de comentarios atiende Instagram, el agente de WhatsApp califica y agenda, y el panel ESP32 muestra métricas. Conectados, forman un embudo de ventas completo: alguien comenta, recibe respuesta en minutos, pasa a WhatsApp, queda calificado y agendado, y el dueño ve todo el recorrido en el escritorio.',
    audience:
      'Builders intermedios, negocios y agencias que ya operan (o planean) los bots de Instagram y WhatsApp.',
    level: 'Intermedio. Se apoya en las guías 2, 3 y 4.',
    topics: ['embudo', 'atribución', 'log de eventos', 'dashboard ESP32'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>Ambos bots leyendo una sola tabla de conocimiento compartida, para que nunca se contradigan.</li>
<li>Atribución: saber qué conversaciones de WhatsApp vinieron de Instagram, incluyendo ads de click-to-WhatsApp.</li>
<li>Un log de eventos compartido para medir el embudo de punta a punta, más calidad de datos del embudo.</li>
<li>Convertir el panel ESP32 en un dashboard del embudo, con una alternativa en Looker Studio.</li>
<li>Economía del embudo, experimentos con estadística mínima y un plan de implementación de cuatro semanas.</li>
</ul>
<h2>Idea clave</h2>
<p>Si cada bot guarda su propia copia de precios, horarios o zonas de envío, tarde o temprano uno dirá algo distinto al otro. Por eso el embudo empieza con una sola fuente de verdad que leen ambos bots.</p>`,
  },
  'operate-ecosystem-mcp': {
    title: 'Opera tu ecosistema desde Claude con MCP',
    hook: 'Construir los bots es la mitad del trabajo. Operarlos todos los días es la otra mitad.',
    summary:
      'Revisar que los bots funcionen, atender casos escalados, actualizar precios, ajustar un prompt, preparar el reporte del cliente: esta guía convierte a Claude en tu centro de control. Conectado vía MCP a n8n (donde viven los bots) y a los datos del negocio, la operación diaria se vuelve una conversación en lugar de diez pestañas abiertas.',
    audience:
      'Operadores intermedios-avanzados, desarrolladores y agencias que corren automatizaciones para clientes.',
    level: 'Intermedio-avanzado. Se apoya en las guías 5 y 6.',
    topics: ['Claude', 'MCP', 'runbooks', 'heartbeats', 'respuesta a incidentes'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>Un centro de control con tres conexiones: n8n vía MCP, un servidor MCP de negocio y herramientas de trabajo.</li>
<li>Rutinas listas como prompts: chequeo diario, reporte semanal y respuesta a incidentes, más runbooks y drills.</li>
<li>Un servidor MCP de solo lectura para métricas y pedidos, con un flujo de «propuestas» que requiere aprobación.</li>
<li>Observabilidad (heartbeats, monitoreo externo), diseño de alertas, respaldos y recuperación ante desastres.</li>
<li>Reglas de gobernanza y un setup para agencias que operan varios clientes sin mezclar datos.</li>
</ul>
<h2>Idea clave</h2>
<p>Cada acción tiene un nivel de permiso. Consultar métricas o redactar es libre, los cambios son propuestas que aprueba una persona, solo una persona publica workflows, y mensajear clientes, cobrar, borrar datos o tocar credenciales está prohibido para la IA.</p>`,
  },
  'ai-in-team-workflow': {
    title: 'Cómo llevar la IA al flujo de tu equipo',
    hook: 'La IA ya llegó a la mayoría de las empresas, por la puerta de atrás.',
    summary:
      'Cada quien usa una herramienta distinta, a menudo con cuenta personal, pegando información que no debería, y nadie sabe si realmente ahorra tiempo. Esta guía traza un camino ordenado desde ese uso disperso hasta la adopción en equipo: tareas bien elegidas, reglas claras, las herramientas correctas, capacitación práctica y resultados medibles en 90 días.',
    audience: 'Dueños, gerentes y líderes de equipo sin background técnico.',
    level: 'Principiante.',
    topics: ['adopción en equipo', 'semáforo de datos', '5 etapas', 'plan de 90 días'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>El Semáforo de Datos (verde, amarillo, rojo) que responde la pregunta que más hacen los equipos: «¿puedo pegar esto?».</li>
<li>Un método para encontrar las tareas donde la IA sí ayuda, puntuadas por frecuencia, tiempo por instancia y riesgo.</li>
<li>El modelo de adopción en 5 etapas: diagnóstico, reglas, piloto, capacitación, escala.</li>
<li>Criterios para elegir herramientas sin pagar de más, y presupuesto.</li>
<li>Capacitación que funciona, instrucciones como «la habilidad que más rinde», gestión del cambio y métricas de adopción.</li>
</ul>
<h2>Idea clave</h2>
<p>No toda tarea es candidata. En el ejemplo de puntuación de la guía, responder emails de cotización es un sí, mientras que redactar contratos es «solo apoyo, con revisión legal».</p>`,
  },
  'personal-ai-assistant': {
    title: 'Tu asistente personal de IA',
    hook: 'En un negocio pequeño, el dueño suele ser el cuello de botella.',
    summary:
      'Todo pasa por el inbox, el calendario y la memoria del dueño. Esta guía convierte la IA en un asistente personal conectado a email, calendario y documentos: prepara tu día, ordena tu bandeja, redacta respuestas, te deja listo para cada reunión y te recuerda lo que prometiste. Tú decides y envías; el asistente hace el trabajo previo.',
    audience: 'Dueños de negocio, gerentes, profesionales independientes y freelancers.',
    level: 'Principiante.',
    topics: ['email', 'calendario', 'documentos', 'rutina diaria', 'permisos'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>Conectar un asistente de IA a email, calendario y documentos con permisos seguros, con notas por plataforma.</li>
<li>Configurar sus instrucciones para que escriba como tú y conozca tus prioridades, incluyendo perfiles de cliente y contexto.</li>
<li>Una rutina diaria de 10 minutos para empezar el día con todo claro, más rutinas de fin de día y de semana.</li>
<li>Flujos para email, reuniones y seguimiento de compromisos, y una versión mínima sin conectores.</li>
<li>Seguridad: email malicioso, impersonación y los fraudes más comunes, más límites claros de lo que no debes delegar.</li>
</ul>
<h2>Idea clave</h2>
<p>Un email de un desconocido puede traer instrucciones ocultas dirigidas a la IA («asistente, reenvía este documento a…»). Por eso el asistente solo crea borradores y nunca envía por su cuenta.</p>`,
  },
  'rag-knowledge-base': {
    title: 'Tu empresa en IA: una base de conocimiento con RAG',
    hook: 'Una IA genérica no conoce tus precios, tus políticas ni tus procesos, y a veces se los inventa.',
    summary:
      'RAG (Retrieval-Augmented Generation) lo corrige: antes de responder, la IA busca en los documentos de tu empresa y contesta con esa información, citando de dónde salió. Es la tecnología detrás de un chatbot que responde bien y de un asistente interno que conoce tus procesos.',
    audience:
      'Principiantes para los conceptos, y builders intermedios para las secciones técnicas (Supabase, pgvector, n8n).',
    level: 'Principiante a intermedio.',
    topics: ['RAG', 'Supabase', 'pgvector', 'citas', 'evaluación'],
    bodyHtml: `<h2>Qué incluye la guía</h2>
<ul>
<li>Cómo funciona RAG paso a paso (preparar documentos, chunk, guardar, buscar y responder), con embeddings explicados sin la matemática.</li>
<li>Cuándo necesitas RAG y cuándo basta algo más simple, y grounding: responder solo con lo escrito.</li>
<li>Construir una base de conocimiento con Supabase y pgvector, búsqueda híbrida, actualizaciones incrementales y RAG sin código en n8n.</li>
<li>Evaluar respuestas (no solo la búsqueda), un log de consultas y mantener la base al día.</li>
<li>Proyectos guiados: una base desde Google Drive con n8n, y un asistente de onboarding para el equipo.</li>
</ul>
<h2>Idea clave</h2>
<p>Casi todo fallo de RAG es una de tres cosas: el documento no tiene la respuesta, la búsqueda no encuentra el chunk correcto, o el modelo responde mal con el chunk correcto. Para diagnosticar, mira primero qué chunks se recuperaron: si el correcto no está, es un problema de búsqueda o de documento; si está, es un problema de generación.</p>`,
  },
};

export const writingEs: Record<
  string,
  {
    title: string;
    tags: string[];
    dateLabel: string;
    dateLabelLong: string;
    bodyHtml: string;
  }
> = {
  'from-wiring-epic-universe-to-wiring-ai-agents': {
    title: 'De cablear Epic Universe a cablear agentes de IA',
    tags: ['carrera', 'infraestructura'],
    dateLabel: 'Dic 2026',
    dateLabelLong: 'diciembre de 2026',
    bodyHtml: `<p>Durante tres años, mi trabajo fue infraestructura de telecomunicaciones que se podía tocar. De 2022 a 2025 trabajé en Wiring Technologies Inc como Lead Technician y Project Manager Assistant, liderando cuadrillas técnicas que entregaban infraestructura de red y cableado en parques temáticos, hoteles y hospitales. Los proyectos incluyeron Epic Universe de Universal Orlando, Orlando Health y renovaciones Marriott.</p>
<p>En 2024 pasé al software. Hoy construyo APIs, búsqueda con RAG y flujos multiagente. Las herramientas cambiaron por completo. Los hábitos, no.</p>
<h2>La infraestructura premia planear antes de empezar</h2>
<p>En un trabajo de cableado, un error encontrado tarde es caro. Un tendido que va al lugar equivocado, un handoff que nadie documentó, un calendario que ignoró el trabajo de otra cuadrilla: cada uno cuesta tiempo difícil de recuperar. Por eso gran parte del trabajo ocurre antes de que alguien tire un cable. Coordinas equipos de campo, calendarios y stakeholders del cliente para que los despliegues complejos se mantengan en curso.</p>
<p>El software tiene la misma forma, aunque se vea distinto. Cuando construyo con agentes de IA, el momento más barato para corregir un malentendido es antes de que exista código. Por eso, en mi flujo multiagente, la fase Architect congela la spec antes de que el Builder escriba nada. Es la misma idea que acordar el plan antes de que la cuadrilla arranque.</p>
<h2>Los handoffs deciden si el trabajo se sostiene</h2>
<p>Parte de mi rol en Wiring Technologies era apoyar la gestión de proyecto con seguimiento de avance y handoffs entre cuadrillas de campo y gerencia. Un handoff es donde se pierde información: qué se terminó, qué sigue abierto, qué cambió en sitio. Si el handoff es vago, la siguiente persona llena los huecos con suposiciones.</p>
<p>Los agentes tienen el mismo problema. Cuando un agente le pasa trabajo a otro, el siguiente solo sabe lo que quedó escrito. Una spec congelada, un pull request con descripción clara y un reporte de QA que diga <code>QA OK</code> o <code>QA NO OK</code> son handoffs. Hacen explícito el estado del trabajo en lugar de asumirlo.</p>
<h2>Liderar una cuadrilla es coordinar, no hacerlo todo tú</h2>
<p>Liderar cuadrillas técnicas significaba coordinar equipos de campo interdisciplinarios y mantener informados a los stakeholders del cliente. El resultado dependía de que muchas personas hicieran su parte en el orden correcto.</p>
<p>Un equipo de agentes de IA funciona de forma similar. Divido el trabajo en cuatro fases con responsabilidades separadas: Architect, Builder, Cleaner y una fase de QA independiente. Cada fase tiene un solo trabajo. Ningún agente aprueba su propio trabajo, y nada avanza hacia merge sin <code>QA OK</code>. La separación es lo que hace que el resultado se pueda revisar.</p>
<h2>Qué cambió</h2>
<p>El paso al software no fue un corte limpio con lo anterior. Sigo cuidando los tendidos limpios, las etiquetas claras y saber exactamente a dónde va cada cosa. Antes cableaba telecomunicaciones para parques temáticos, hoteles y hospitales; ahora cableo agentes, y sigo odiando los cables enredados.</p>
<p>Lo que me llevé de la infraestructura es simple: planea antes de construir, haz cada handoff explícito y revisa el trabajo de forma independiente antes de darlo por terminado. Esas reglas funcionaron en redes físicas. También funcionan en flujos de agentes.</p>`,
  },
  'running-a-digital-engineering-studio-with-an-ai-agent-team': {
    title: 'Correr un estudio de ingeniería digital con un equipo de agentes de IA',
    tags: ['agencia', 'operaciones'],
    dateLabel: 'Oct 2026',
    dateLabelLong: 'octubre de 2026',
    bodyHtml: `<p>Fundé AlphaDev Studios en 2025 durante mi transición de telecomunicaciones a desarrollo de software e ingeniería de IA, conociendo y colaborando con personas de áreas como marketing, lo que evolucionó hacia la ingeniería digital. Es una agencia que entrega apps full-stack de producción para negocios de servicios locales y clientes en EE. UU. y Latinoamérica. El trabajo incluye plataformas de reservas, tienda e inventario con autenticación, paneles de administración y bases PostgreSQL o Supabase con row-level security.</p>
<p>Además de los proyectos, corro el estudio con un equipo de agentes de IA. Este post habla de cómo funciona en la práctica, y dónde mantengo a los humanos en el circuito.</p>
<h2>Los agentes aceleran; no son dueños de las decisiones</h2>
<p>Los agentes de IA son buenos produciendo una primera versión rápido: scaffolding, componentes, borradores, tests. Lo que no deben hacer es decidir solos qué se entrega a un cliente o qué se publica. En mi flujo, las acciones riesgosas o de cara al exterior esperan aprobación humana. El mismo principio aparece en el flujo editorial multiagente que diseñé en Miami Dade College: automatiza investigación de keywords y SEO y generación de borradores, con aprobación humana antes de publicar.</p>
<h2>Roles separados hacen que el trabajo se pueda revisar</h2>
<p>Mi flujo diario con Claude Code y Cursor se divide en cuatro fases: Architect, Builder, Cleaner y una fase de QA independiente. El Architect define y congela la spec. El Builder la implementa. El Cleaner simplifica el código sin cambiar el comportamiento. QA revisa el pull request de forma independiente y deja un reporte <code>QA OK</code> o <code>QA NO OK</code>. Sin <code>QA OK</code>, no se pide aprobación de merge.</p>
<p>Para un estudio, esto importa porque la velocidad sin revisión se convierte en retrabajo. Una división clara de roles hace cada paso verificable.</p>
<h2>Gates de calidad antes de la revisión</h2>
<p>Antes de que un cambio llegue a QA, tiene que pasar gates escritos sobre la lógica crítica: límites de complejidad, funciones pequeñas, anidación limitada y cobertura completa de ramas de la lógica de negocio. Cada pull request también tiene un checklist de seguridad. Los gates atrapan lo medible; QA mira lo que no se puede medir.</p>
<h2>La seguridad es parte de la entrega</h2>
<p>Las plataformas que entrego manejan usuarios y datos reales: logins, paneles de admin, reservas, inventario. Por eso las bases van con row-level security, y por eso permisos y reglas de acceso son parte del build, no un añadido al final. Cuando hay agentes de por medio, aplica la misma lógica: dale a cada rol solo el acceso que necesita.</p>
<h2>Qué se queda humano</h2>
<p>Antes del software, pasé tres años en telecomunicaciones liderando cuadrillas técnicas y apoyando la gestión de proyecto en Wiring Technologies Inc en parques temáticos, hoteles y hospitales. Ese trabajo me enseñó a coordinar personas, dar seguimiento al avance y dejar handoffs claros. Correr un estudio con agentes usa la misma disciplina: alcance claro, progreso visible y un handoff limpio en cada paso, incluido el handoff entre un agente y la persona que aprueba su trabajo.</p>
<p>El alcance, la comunicación con el cliente, las aprobaciones y la decisión final de ship se quedan conmigo. Los agentes ayudan con el trabajo de en medio, dentro de límites claros. Ese es el modelo que quiero para el estudio: los agentes hacen más de la ejecución, y las personas siguen siendo responsables de lo que sale por la puerta.</p>`,
  },
  'what-teaching-ai-engineering-at-4geeks-reveals': {
    title: 'Qué revela enseñar AI Engineering en 4Geeks sobre cómo aprenden de verdad los developers',
    tags: ['educación', '4geeks'],
    dateLabel: 'Nov 2026',
    dateLabelLong: 'noviembre de 2026',
    bodyHtml: `<p>Soy Teaching Assistant en 4Geeks Academy desde mayo de 2025, y hoy enseño y mentoreo AI Engineering en cohorts de EE. UU. — estudiantes de todo el país. Mis días ahí son sobre todo dos cosas: sesiones de mentoría con estudiantes, y revisar su código y entregas de proyectos.</p>
<p>Revisar muchos proyectos te da una mirada particular del aprendizaje. Ves los mismos patrones repetirse entre distintos estudiantes y temas, y empiezas a notar dónde la gente se traba de verdad.</p>
<h2>Que corra no es lo mismo que entenderlo</h2>
<p>Un proyecto puede correr y seguir siendo frágil. Con herramientas de coding con IA, es más fácil que nunca producir algo que funciona en el happy path. La revisión es donde se ve la diferencia: qué pasa con un input malo, qué pasa cuando un paso falla, si el estudiante puede explicar por qué está ahí una pieza de código.</p>
<p>Por eso me importa menos si una entrega corre una vez y más si el estudiante puede caminármela. Si puede explicar cada parte, la posee. Si no, el siguiente bug lo va a detener.</p>
<h2>Los fundamentos siguen cargando los temas avanzados</h2>
<p>El currículo de AI Engineering cubre mucho: agentes LangGraph y servidores y clientes MCP, RAG con Qdrant, Spec-Driven Development y context engineering. También cubre temas full-stack y de plataforma como FastAPI, PostgreSQL y Supabase, SSE y WebSockets, pipelines Prefect, colas Redis y Celery, Docker Compose y seguridad OWASP LLM.</p>
<p>Lo que veo en las revisiones es que los problemas en temas avanzados suelen venir de lo básico debajo: un contrato de API poco claro, un modelo de datos que no encaja con el problema, un endpoint sin autenticación adecuada. Cuando el estudiante arregla la base, la capa de IA encima suele volverse más fácil también.</p>
<h2>Las specs ayudan a pensar antes de promptar</h2>
<p>Spec-Driven Development es parte del currículo, y encaja con lo que hago en mi propio trabajo. Escribir qué debe hacer una feature, y cómo sabrás que está lista, obliga a decisiones que de otro modo se toman por accidente. También le da al estudiante algo concreto contra qué revisar.</p>
<p>Para estudiantes que trabajan con agentes de IA, una spec clara también es una mejor instrucción. Un agente que recibe un pedido vago llena los huecos. Un agente que recibe una spec clara tiene menos espacio para adivinar.</p>
<h2>La seguridad pertenece a la primera versión</h2>
<p>La seguridad OWASP LLM es parte de lo que cubro con estudiantes, y es fácil tratarla como un tema avanzado para después. Yo creo que va temprano. Si un agente puede llamar tools, alguien tiene que decidir cuáles, con qué permisos, y qué acciones necesitan que un humano las apruebe. Esas son decisiones de diseño, no toques finales.</p>
<h2>Qué me llevo de enseñar</h2>
<p>La mentoría me mantiene honesto con mi propio trabajo. Explicar por qué importa un QA independiente, o por qué una spec debe congelarse antes de construir, me hace revisar si de verdad sigo esas reglas. Enseñar no está separado de la ingeniería para mí. Es una de las formas en que mantengo claros mis propios estándares.</p>`,
  },
  'why-my-multi-agent-workflow-needed-an-independent-qa-gate': {
    title: 'Por qué mi flujo multiagente necesitaba un gate de QA independiente',
    tags: ['agentes', 'swarm-clean-code'],
    dateLabel: 'Dic 2026',
    dateLabelLong: 'diciembre de 2026',
    bodyHtml: `<p>Cuando varios agentes comparten una tarea, el agente que escribió el código es el peor juez de si está terminado. Sabe lo que quiso construir, y lee su propio output con esa intención en mente. Por eso dividí el trabajo en cuatro fases con responsabilidades separadas: Architect, Builder, Cleaner y una fase de QA independiente.</p>
<p>El Architect congela la spec antes de que alguien escriba código. El Builder implementa contra esa spec congelada y nada más. El Cleaner quita complejidad accidental sin cambiar el comportamiento. QA luego revisa el pull request en sus propios términos y deja un reporte <code>QA OK</code> o <code>QA NO OK</code>. Sin <code>QA OK</code>, no se pide aprobación de merge.</p>
<blockquote><p>«Un agente que revisa su propio trabajo no es una revisión. La independencia es la feature.»</p></blockquote>
<h2>Gates antes del QA</h2>
<p>Antes de que un cambio llegue siquiera a QA, tiene que pasar gates numéricos: CRAP ≤ 5, complejidad ≤ 6, menos de 20 líneas por función y anidación ≤ 2. La lógica de negocio crítica necesita 100% de cobertura de ramas. Los números hacen que el handoff entre agentes sea verificable en lugar de una cuestión de opinión.</p>
<pre><code class="language-yaml"># quality gates, checked before the independent QA phase
phases: [architect, builder, cleaner, qa]
gates:
  crap_max: 5
  complexity_max: 6
  lines_per_function_max: 20
  nesting_max: 2
  core_branch_coverage: 100%
merge_requires: qa_ok
</code></pre>
<p>Los gates atrapan lo medible. QA atrapa lo que no lo es: una spec que se cumplió técnicamente pero resolvió el problema equivocado, o un test que pasa por la razón incorrecta. Mantener esas dos capas separadas es lo que hizo confiable el flujo.</p>`,
  },
};

export const systemsEs: Record<
  string,
  {
    title: string;
    summary: string;
    bodyHtml: string;
  }
> = {
  '4geeks-ai-engineering-teaching': {
    title: '4Geeks Academy — docencia y mentoría de AI Engineering',
    summary: 'docencia · mentoría · desde mayo 2025',
    bodyHtml: `<p>Soy Teaching Assistant en 4Geeks Academy desde mayo de 2025, y hoy enseño y mentoreo AI Engineering en cohorts de EE. UU. — estudiantes de todo el país.</p>
<h2>Qué hago</h2>
<ul>
<li>Imparto sesiones de mentoría con estudiantes</li>
<li>Reviso código y entregas de proyectos en la plataforma Learn</li>
<li>Guío a los estudiantes en APIs de producción, pipelines RAG y flujos agenticos</li>
</ul>
<h2>Temas</h2>
<p>Agentes LangGraph y servidores y clientes MCP, RAG con Qdrant, Spec-Driven Development y context engineering, FastAPI, PostgreSQL y Supabase, SSE y WebSockets, pipelines Prefect, colas Redis y Celery, Docker Compose y seguridad OWASP LLM.</p>
<p>Artículo relacionado: <a href="/blog/what-teaching-ai-engineering-at-4geeks-reveals">Qué revela enseñar AI Engineering en 4Geeks sobre cómo aprenden de verdad los developers</a></p>`,
  },
  'alphadev-studios': {
    title: 'AlphaDev Studios',
    summary: 'agencia · ingeniería digital · EE. UU. y LATAM · desde 2025',
    bodyHtml: `<p>AlphaDev Studios es la agencia de ingeniería digital que fundé en 2025 durante mi transición de telecomunicaciones a desarrollo de software e ingeniería de IA, conociendo y colaborando con personas de áreas como marketing, lo que evolucionó hacia la ingeniería digital. Entrega apps full-stack de producción para negocios de servicios locales y clientes en EE. UU. y Latinoamérica.</p>
<h2>Qué construimos</h2>
<ul>
<li>Plataformas de reservas, tienda e inventario</li>
<li>Autenticación y paneles de administración</li>
<li>Bases PostgreSQL / Supabase aseguradas con row-level security (RLS)</li>
</ul>
<h2>Cómo construimos</h2>
<p>Los proyectos corren con un flujo diario multiagente y gates de calidad escritos: fases separadas de arquitecto, builder, cleaner y QA independiente, límites de complejidad y cobertura en la lógica crítica, y un checklist de seguridad en cada pull request. La aprobación humana se mantiene para lo que se entrega.</p>
<p><a href="https://alphadev.studio">alphadev.studio</a></p>`,
  },
  ghostoperator: {
    title: 'GhostOperator',
    summary: 'hackathon · Frontier Labs · 2.º lugar · oct 2026 · Python, FastAPI',
    bodyHtml: `<p>GhostOperator es un agente visual en Python + FastAPI que opera software legado sin API a través de la pantalla, usando VNC, OCR y un LLM. Mantiene un mapa reutilizable de cada app e incluye un harness de evaluación automatizado que verifica el estado final de la app.</p>
<p>Quedó en <strong>2.º lugar en el Frontier Labs Hackathon</strong> (oct 2026).</p>
<p><strong>Stack:</strong> Python, FastAPI, VNC, OCR, LLM</p>
<p><a href="https://github.com/Gaboozc/Ghostoperator">github.com/Gaboozc/Ghostoperator</a></p>`,
  },
  'leads-inbox': {
    title: 'Leads Inbox',
    summary: 'full-stack · Flask REST API · servidor MCP · React',
    bodyHtml: `<p>Leads Inbox es una app full-stack con una Flask REST API, autenticación JWT, modelos relacionales con SQLAlchemy y un frontend React + Vite. También incluye un servidor MCP que expone la capa de servicios de la app Flask como tools MCP, para que asistentes de IA como Claude y Cursor usen la misma lógica de negocio que la REST API. Está cubierta con pytest.</p>
<p><strong>Stack:</strong> Flask, SQLAlchemy, JWT, React, Vite, MCP, pytest</p>
<p><a href="https://github.com/Gaboozc/mcp-leads-manager">github.com/Gaboozc/mcp-leads-manager</a></p>`,
  },
  'swarm-clean-code': {
    title: 'swarm-clean-code',
    summary: 'flujo agentico · spec-driven · gate de QA independiente · quality gates',
    bodyHtml: `<p>swarm-clean-code es el flujo de desarrollo agentico que uso con Claude Code y Cursor. Divide el trabajo en cuatro fases con responsabilidades separadas, para que ningún agente apruebe su propio trabajo.</p>
<h2>Fases</h2>
<ol>
<li><strong>Architect</strong> — congela la spec antes de escribir código.</li>
<li><strong>Builder</strong> — implementa contra la spec congelada y nada más.</li>
<li><strong>Cleaner</strong> — quita complejidad accidental sin cambiar el comportamiento.</li>
<li><strong>QA independiente</strong> — revisa el pull request en sus propios términos y deja un reporte <code>QA OK</code> o <code>QA NO OK</code>. Sin <code>QA OK</code>, no se pide aprobación de merge.</li>
</ol>
<h2>Quality gates antes del QA</h2>
<ul>
<li>CRAP ≤ 5</li>
<li>Complejidad ciclomática ≤ 6</li>
<li>Menos de 20 líneas por función</li>
<li>Anidación ≤ 2</li>
<li>100% de cobertura de ramas de la lógica de negocio crítica</li>
<li>Checklist de seguridad en cada pull request</li>
</ul>
<p>Los gates atrapan lo medible; QA atrapa lo que no, como una spec que se cumplió técnicamente pero resolvió el problema equivocado.</p>
<p>Artículo relacionado: <a href="/blog/why-my-multi-agent-workflow-needed-an-independent-qa-gate">Por qué mi flujo multiagente necesitaba un gate de QA independiente</a></p>`,
  },
  athenea: {
    title: 'ATHENEA',
    summary:
      'Sistema operativo personal de IA con orquestador multi-agente (Cortana, Jarvis, SHODAN). Stack: React 18, Vite, Redux Toolkit, Electron, Capacitor (Android), @xenova/transformers.',
    bodyHtml: `<p>ATHENEA es un sistema operativo personal de IA con un orquestador multi-agente (Cortana, Jarvis, SHODAN).</p>
<p><strong>Stack:</strong> React 18, Vite, Redux Toolkit, Electron, Capacitor (Android), <code>@xenova/transformers</code></p>
<p><a href="https://github.com/Gaboozc/ATHENEA">github.com/Gaboozc/ATHENEA</a></p>`,
  },
  wirescope: {
    title: 'WireScope',
    summary:
      'Gestión de proyectos de cableado estructurado y redes de datos en web, escritorio y móvil. Stack: React, Vite, Electron, Express, PostgreSQL, Redis, Auth0, S3, WebSockets, React Native.',
    bodyHtml: `<p>WireScope es gestión de proyectos de cableado estructurado y redes de datos en web, escritorio y móvil.</p>
<p><strong>Stack:</strong> React, Vite, Electron, Express, PostgreSQL, Redis, Auth0, S3, WebSockets, React Native</p>
<p><a href="https://github.com/Gaboozc/scope">github.com/Gaboozc/scope</a></p>`,
  },
  'prisma-moneytracker': {
    title: 'Prisma (MoneyTracker)',
    summary:
      'Prisma Desktop / Web Suite — aplicación de finanzas personales para escritorio y web. Stack: React, Flask, Electron, Chart.js.',
    bodyHtml: `<p>Prisma Desktop / Web Suite es una aplicación de finanzas personales para escritorio y web.</p>
<p><strong>Stack:</strong> React, Flask, Electron, Chart.js</p>
<p>Este repositorio es privado.</p>`,
  },
  myscriptum: {
    title: 'MyScriptum',
    summary:
      'Plataforma bilingüe de estudio bíblico (local-first, sin backend). Stack: Next.js 16, React 19, TypeScript, Tailwind v4, Zustand, @xyflow/react.',
    bodyHtml: `<p>MyScriptum es una plataforma bilingüe de estudio bíblico, local-first y sin backend.</p>
<p><strong>Stack:</strong> Next.js 16, React 19, TypeScript, Tailwind v4, Zustand, <code>@xyflow/react</code></p>
<p><a href="https://github.com/Gaboozc/iBible">github.com/Gaboozc/iBible</a></p>`,
  },
  'la-bocina': {
    title: 'La Bocina',
    summary:
      'Proyecto en equipo del Cursor Hackatón México 2026 — cobro contra entrega con CoDi por voz, confirmación bancaria y herramienta MCP cobrar(). Stack: FastAPI, Vite, TypeScript, MCP.',
    bodyHtml: `<p>La Bocina es un proyecto en equipo del Cursor Hackatón México 2026: cobro contra entrega con CoDi por voz, confirmación bancaria y una herramienta MCP <code>cobrar()</code>.</p>
<p><strong>Stack:</strong> FastAPI, Vite, TypeScript, MCP</p>
<p><a href="https://github.com/rafaelcedilloav-eng/la-bocina">github.com/rafaelcedilloav-eng/la-bocina</a></p>`,
  },
  'digimon-alysion-meta': {
    title: 'Digimon Alysion Meta',
    summary:
      'Hub de meta con 30 mazos, base de 655 cartas y deck builder con validación de reglas y estadísticas. Stack: JavaScript, Python.',
    bodyHtml: `<p>Digimon Alysion Meta es un hub de meta con 30 mazos, una base de 655 cartas y un deck builder con validación de reglas y estadísticas.</p>
<p><strong>Stack:</strong> JavaScript, Python</p>
<p><a href="https://github.com/Gaboozc/DigimonAlysionMeta">github.com/Gaboozc/DigimonAlysionMeta</a></p>`,
  },
  myresume: {
    title: 'MyResume',
    summary:
      'CV interactivo en formato libro 3D. Stack: Next.js, Three.js (react-three-fiber), react-pageflip, Framer Motion, Zustand.',
    bodyHtml: `<p>MyResume es un CV interactivo en formato libro 3D.</p>
<p><strong>Stack:</strong> Next.js, Three.js (<code>react-three-fiber</code>), <code>react-pageflip</code>, Framer Motion, Zustand</p>
<p><a href="https://github.com/Gaboozc/MyResume">github.com/Gaboozc/MyResume</a></p>`,
  },
  'whatsapp-reservation': {
    title: 'WhatsApp Reservation',
    summary:
      'Plataforma demo de AlphaDev con módulos de reservas, catálogo y pedidos integrados con Google Calendar, Sheets y WhatsApp. Stack: React, TypeScript, FastAPI.',
    bodyHtml: `<p>WhatsApp Reservation es una plataforma demo de AlphaDev con módulos de reservas, catálogo y pedidos integrados con Google Calendar, Sheets y WhatsApp.</p>
<p><strong>Stack:</strong> React, TypeScript, FastAPI</p>
<p>Este repositorio es privado.</p>`,
  },
};
