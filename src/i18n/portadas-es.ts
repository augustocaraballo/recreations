// The covers' assets (docs/portadas-assets.md). Spanish only, whatever `?lang` says
// (Augusto, 1 nov): everything from the banks' world, and the capture guide, which only
// Augusto reads. Data (keys, raw values, variable names) is not here: it stays in English
// in src/portadas/data.ts. The one string that changes with the language, the mode
// selector's label, stays in es.ts / en.ts.
export const portadasEs = {
  guide: {
    title: 'Portadas',
    intro: 'Guía de captura: un enlace por asset y por estado, en modo grabación.',
    back: 'Índice',
    covers: {
      c1: 'c1-portada',
      c2: 'c2-portada',
      c3: 'c3-portada',
      figma: 'Piezas para Figma',
    },
    designSystem: 'Design system (Figma)',
    screens: 'Pantallas (c1-portadas)',
    formPreview: 'Vista previa del formulario (c1-portadas)',
    site: 'Sitio completo',
    variables: {
      title: 'Variables de la portada c2',
      note: 'Datos para el panel de variables de Figma. No es un asset.',
      name: 'Variable',
      type: 'Tipo',
    },
    states: {
      vacio: 'vacío',
      escrito: 'escrito',
      vacia: 'vacía',
      llena: 'llena',
    },
  },
  // /figma/prueba-nombres: which attribute the Figma plugin uses for a layer's name.
  nameTest: {
    title: 'Prueba de nombres',
    boxes: ['1 · id', '2 · aria-label', '3 · title', '4 · role + aria-label', '5 · id + aria-label', '6 · sin nombre', '7 · variables'],
  },
  brief: {
    written: 'Banco Cardinal, Chile',
    send: 'Enviar',
  },
  // The Banco Cardinal home (portadas-assets.md §6). Copy marked 🟡 in the spec; usted.
  site: {
    segments: ['Personas', 'Empresas', 'Inversiones', 'Banca Privada'],
    activeSegment: 'Empresas',
    branches: 'Sucursales',
    help: 'Ayuda',
    menu: ['Cuentas', 'Tarjetas', 'Créditos', 'Inversiones', 'Seguros', 'Comercio exterior'],
    search: 'Buscar',
    becomeClient: 'Hágase cliente',
    onlineBanking: 'Banca en línea',
    hero: {
      // The app's own copy (es.ts › bank.panel.product, bankCardinal.panel.tagline).
      title: 'Cuenta Corriente Pyme',
      text: 'Ábrala 100 % en línea en pocos minutos.',
      cta: 'Abrir mi cuenta',
      link: 'Ver requisitos',
      slides: ['01', '02', '03'],
    },
    quick: {
      title: '¿Qué necesita hoy?',
      items: {
        account: 'Abrir una cuenta',
        loan: 'Pedir un crédito',
        cards: 'Tarjetas de crédito',
        leasing: 'Leasing',
        suppliers: 'Pagar a proveedores',
        branches: 'Sucursales',
      },
    },
    featured: {
      title: 'Productos destacados',
      more: 'Conocer más',
      items: {
        capital: {
          name: 'Capital de trabajo',
          text: 'Financie el día a día de su empresa con cuotas a su medida.',
        },
        leasing: {
          name: 'Leasing',
          text: 'Renueve sus equipos y vehículos sin descapitalizar su empresa.',
        },
        card: {
          name: 'Tarjeta de crédito empresas',
          text: 'Ordene los gastos de su empresa con un cupo propio.',
        },
      },
    },
    security: 'Banco Cardinal nunca le pedirá sus claves por correo ni por teléfono.',
    footer: {
      columns: [
        { title: 'Conózcanos', links: ['Quiénes somos', 'Trabaje con nosotros', 'Sostenibilidad'] },
        { title: 'Productos', links: ['Cuentas', 'Tarjetas', 'Créditos', 'Leasing'] },
        { title: 'Ayuda', links: ['Preguntas frecuentes', 'Seguridad', 'Reclamos'] },
        { title: 'Información legal', links: ['Términos y condiciones', 'Privacidad', 'Tasas y tarifas'] },
        { title: 'Encuéntrenos', links: ['Sucursales', 'Cajeros automáticos'] },
      ],
      social: 'Síganos',
      rights: '© 2026 Banco Cardinal',
    },
  },
}
