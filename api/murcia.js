const { handler } = require('../lib/localPage');

module.exports = handler({
  path: '/automatizacion-ia-murcia',
  title: 'Automatización con IA en la Región de Murcia | Telkora',
  description: 'Chatbots, WhatsApp, CRM, marketing e integraciones con IA para empresas de la Región de Murcia. Cliente real en Yecla y diagnóstico gratuito de 30 minutos.',
  breadcrumb: 'Automatización con IA en la Región de Murcia',
  eyebrow: 'Región de Murcia',
  h1: 'Automatización con IA para empresas en la Región de Murcia',
  answer: 'Telkora es una agencia de automatización con IA que trabaja con empresas de la Región de Murcia en remoto: chatbots y WhatsApp, CRM y seguimiento de contactos, informes automáticos e integraciones entre las herramientas que ya usas. Tenemos un cliente en Yecla y atendemos pymes y autónomos de toda la región.',
  intro: 'El diagnóstico y el seguimiento son por videollamada y los sistemas funcionan en la nube, así que da igual que tu empresa esté en Murcia capital, Cartagena, Lorca, Molina de Segura, Yecla, Jumilla o cualquier otro municipio.',
  services: [
    'Chatbots y asistentes con IA para atender consultas en la web, WhatsApp y email.',
    'Automatización de WhatsApp: respuestas, reservas y aviso a una persona cuando el caso lo requiere.',
    'Automatización de marketing: captación, seguimiento de contactos y avisos al comercial.',
    'CRM automatizado y seguimiento de leads.',
    'Informes automáticos con IA a partir de tus datos de publicidad, ventas u operaciones.',
    'Integraciones entre las herramientas que ya usas (n8n, Make, HubSpot, WhatsApp Business, Stripe y más).',
  ],
  extra: `
    <h2>Chatbot inteligente con IA en Murcia</h2>
    <p>Un chatbot con IA responde a tus clientes con la información real de tu negocio, recoge reservas y datos de contacto y avisa a una persona cuando no debe resolverlo él. Se identifica como IA desde el primer mensaje. Más en <a href="/chatbots-whatsapp-ia">chatbots y WhatsApp con IA</a>.</p>

    <h2>Automatización de marketing en la Región de Murcia</h2>
    <p>Conectamos formularios, WhatsApp y campañas con tu CRM para que ningún contacto se quede sin respuesta y el comercial sepa cuándo llamar. No gestionamos campañas de publicidad: automatizamos lo que ocurre alrededor. Más en <a href="/automatizacion-crm-ia">CRM automatizado</a> y <a href="/informes-automaticos-ia">informes automáticos con IA</a>.</p>

    <h2>Ejemplos de uso en sectores de la región</h2>
    <p>Son ejemplos habituales; no son clientes nuestros, salvo Goala.</p>
    <ul>
      <li><strong>Industria del mueble, agroalimentación y distribución:</strong> pedidos y presupuestos que entran por email o WhatsApp, ordenados y pasados a tu programa de gestión.</li>
      <li><strong>Agricultura y exportación:</strong> avisos, documentación y seguimiento de pedidos entre varios programas.</li>
      <li><strong>Comercio y tiendas online:</strong> dudas de producto, stock y envíos por WhatsApp.</li>
      <li><strong>Turismo y hostelería:</strong> reservas y preguntas frecuentes a cualquier hora.</li>
      <li><strong>Servicios, clínicas y despachos:</strong> citas, recordatorios y primera atención.</li>
      <li><strong>Agencias de marketing:</strong> informes periódicos para clientes.</li>
    </ul>

    <h2>Ayudas del INFO para implantar IA</h2>
    <p>El Instituto de Fomento de la Región de Murcia convoca ayudas como el Cheque TIC 2026 para que pymes y autónomos incorporen soluciones digitales. Te explicamos qué cubre y cómo comprobar si te encaja en <a href="/subvencion-ia-murcia">subvención para implantar IA en Murcia</a>. Comprueba siempre las bases oficiales vigentes.</p>

    <h2>Cuánto tarda y cuánto cuesta</h2>
    <p>Los proyectos más pequeños parten de 1.500 € + IVA y se entregan en 7-10 días hábiles (plan Starter); los de mayor alcance, en 2-4 semanas (plan Growth). Tras el diagnóstico gratuito recibes un alcance por escrito y un importe cerrado. Método completo en <a href="/presupuesto-automatizacion-ia">cómo presupuestamos</a>.</p>
`,
  projectsHeading: 'Clientes en la Región de Murcia',
  projects: [{
    title: 'Goala, agencia de marketing de Yecla',
    paragraphs: [
      'Goala gestiona campañas de Google Ads para decenas de clientes finales. Cada mes preparar un informe por cliente era trabajo manual. Automatizamos el proceso: el sistema extrae las métricas de cada cuenta, las compara con el mes anterior y con los objetivos, redacta el análisis con IA y genera el PDF. El equipo de Goala los revisa antes de enviarlos. En la primera ejecución real se generaron 51 informes sin errores.',
    ],
    href: '/blog/caso-de-exito-goala-informes-ads-ia',
    cta: 'Leer el caso de Goala completo',
  }, {
    title: 'VickFlex Descanso, fabricante de colchones',
    paragraphs: [
      'VickFlex Descanso vende colchones por su web de WooCommerce. Le entregamos un recomendador de colchones por cuestionario de seis preguntas, sin IA generativa, y un seguimiento de envíos por número de albarán, con MRW comprobado con envíos reales. El proyecto se entregó en noviembre de 2026.',
    ],
    href: '/blog/caso-vickflex-recomendador-colchones-seguimiento-envios',
    cta: 'Leer el caso VickFlex completo',
  }],
  faq: [
    {
      q: '¿Trabajáis con empresas de la Región de Murcia?',
      a: 'Sí. Tenemos un cliente en Yecla, Goala, y trabajamos por videollamada con empresas de toda la región. Los sistemas funcionan en la nube.',
    },
    {
      q: '¿Qué puede automatizar con IA una empresa de Murcia?',
      a: 'Lo que se repite: responder las mismas preguntas por WhatsApp o email, pasar datos de un programa a otro, hacer seguimiento de contactos o generar informes. En el diagnóstico gratuito vemos qué compensa automatizar.',
    },
    {
      q: '¿Cuánto cuesta automatizar con IA en Murcia?',
      a: 'Depende del alcance; los proyectos más pequeños parten de 1.500 € + IVA. Tras el diagnóstico gratuito te damos un presupuesto cerrado (<a href="/presupuesto-automatizacion-ia">así presupuestamos</a>).',
    },
    {
      q: '¿Hay subvenciones para implantar IA en la Región de Murcia?',
      a: 'El INFO convoca ayudas como el Cheque TIC. Lo explicamos en <a href="/subvencion-ia-murcia">subvención para implantar IA en Murcia</a>; comprueba siempre las bases vigentes.',
    },
    {
      q: '¿Cumple el RGPD y el aviso de IA?',
      a: 'Sí. Los asistentes se identifican como IA en el primer mensaje, documentamos qué datos se tratan y con qué proveedores, y mantenemos la política de privacidad al día.',
    },
  ],
  closing: 'Si tu empresa en la Región de Murcia dedica horas a tareas repetitivas, cuéntanoslo.',
  related: [
    { href: '/automatizacion-ia-yecla', label: 'Automatización con IA en Yecla' },
    { href: '/subvencion-ia-murcia', label: 'Subvención para implantar IA en Murcia (Cheque TIC)' },
    { href: '/chatbots-whatsapp-ia', label: 'Chatbots y WhatsApp con IA' },
    { href: '/informes-automaticos-ia', label: 'Informes automáticos con IA' },
    { href: '/automatizacion-ia-zaragoza', label: 'Automatización con IA en Zaragoza' },
    { href: '/sobre-telkora', label: 'Sobre Telkora' },
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Región de Murcia' },
    { '@type': 'City', name: 'Yecla' },
    { '@type': 'Country', name: 'España' },
  ],
});
