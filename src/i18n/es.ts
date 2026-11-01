import type { FieldColor, FieldSize, ProductKey, StageKey, StateKey, TabApi, TabType } from '@/data/backoffice'
import type { BadgeColor, BadgeEmphasis } from '@/system/Badge'

export const es = {
  stage: {
    title: 'Recreaciones',
    index: 'Índice',
    notFound: 'No existe la pieza',
    covers: 'Portadas: guía de captura',
  },
  account: {
    initials: 'AC',
    bank: 'Banco Norte',
  },
  backoffice: {
    product: 'Backoffice',
    sidebar: {
      title: 'Financiamiento para empresas',
      requests: 'Solicitudes',
      reports: 'Reportes',
      listView: 'Listado',
      detailView: 'Detalle',
      stages: 'Etapas y estados',
      permissions: 'Permisos',
    },
    stages: {
      registro: 'Registro',
      otp: 'OTP',
      evaluacion: 'Evaluación',
      oferta: 'Oferta',
      firma: 'Firma',
    } satisfies Record<StageKey, string>,
    states: {
      activa: 'Activa',
      en_espera: 'Esperando al cliente',
      rechazada: 'Rechazada',
      finalizada: 'Finalizada',
    } satisfies Record<StateKey, string>,
    products: {
      tarjeta_credito: 'Tarjeta de crédito',
      credito_hipotecario: 'Crédito hipotecario',
      leasing: 'Leasing',
      capital_trabajo: 'Capital de trabajo',
    } satisfies Record<ProductKey, string>,
    list: {
      title: 'Solicitudes',
      filters: {
        requestId: 'N° de solicitud',
        business: 'Empresa',
        createdAt: 'Fecha de creación',
        stage: 'Etapa',
        state: 'Estado',
      },
      apply: 'Aplicar filtros',
      createdAtValue: '4–15 mar',
      shortcuts: ['Últimos 7 días', 'Últimos 30 días', 'Este mes'],
      total: '1.284 solicitudes',
      columns: {
        requestId: 'N° de solicitud',
        applicant: 'Solicitante',
        product: 'Producto',
        stage: 'Etapa',
        state: 'Estado',
      },
    },
    configurator: {
      search: 'Buscar',
      filters: 'Filtros',
      columns: 'Columnas',
      addColumn: 'Añadir columna',
    },
    columnPanel: {
      displayName: 'Nombre visible',
      dataFields: 'Datos',
      dataField: 'Dato',
      addDataField: 'Añadir dato',
      fallbackText: 'Texto si no llega el dato',
      noData: 'Sin datos',
      style: 'Diseño',
      color: 'Color',
      size: 'Tamaño',
      colors: {
        dark_gray: 'Gris oscuro',
        gray: 'Gris',
        blue: 'Azul',
      } satisfies Record<FieldColor, string>,
      sizes: { 14: '14 px', 12: '12 px' } satisfies Record<FieldSize, string>,
      columnOptions: 'Opciones de la columna',
      sortable: 'Permitir ordenar',
      pinColumn: 'Fijar columna',
      deleteColumn: 'Eliminar columna',
    },
    stagesView: {
      modes: { setup: 'Configuración', style: 'Diseño' },
      save: 'Guardar',
      emphasis: 'Jerarquía',
      color: 'Color',
      groups: { stages: 'Etapas', states: 'Estados' },
      // The sample of a style at the end of each row.
      styleSample: 'Aa',
      emphases: {
        solid: 'Relleno oscuro',
        subtle: 'Relleno claro',
        outline: 'Outline',
        text: 'Solo texto',
      } satisfies Record<BadgeEmphasis, string>,
      colors: {
        red: 'Rojo',
        orange: 'Naranja',
        yellow: 'Amarillo',
        green: 'Verde',
        sky: 'Azul',
        royal: 'Azul oscuro',
        gray: 'Gris',
      } satisfies Record<BadgeColor, string>,
    },
    detail: {
      fields: {
        requestId: 'N° de solicitud',
        stage: 'Etapa',
        state: 'Estado',
        createdAt: 'Fecha de creación',
        updatedAt: 'Última actualización',
        legalName: 'Razón social',
        document: 'RUT',
        product: 'Producto',
      },
      overview: 'Información general',
      applicationDetails: 'Datos de la solicitud',
      tabsModal: {
        title: 'Pestañas',
        addTab: 'Añadir pestaña',
        name: 'Nombre',
        type: 'Tipo',
        api: 'API',
        notSet: 'Sin seleccionar',
        // [RECREACIÓN] Help under the API select (backoffice.md §5).
        apiHelp: 'La pestaña muestra la vista que entrega esta API.',
        types: { custom: 'Custom', api: 'API' } satisfies Record<TabType, string>,
        apis: { riesgo: 'Riesgo', firma: 'Firma' } satisfies Record<TabApi, string>,
        cancel: 'Cancelar',
        save: 'Guardar',
      },
    },
  },
  // Fleet UI (docs/products/fleet.md §6). Node and component names are identifiers and
  // live in src/data/fleet.ts.
  fleet: {
    product: 'Fleet',
    space: 'Squad Onboarding',
    sidebar: {
      collapse: 'Colapsar',
      expand: 'Expandir',
      components: 'Componentes',
      info: 'Información',
      users: 'Usuarios y permisos',
      apis: 'APIs',
      tests: 'Pruebas',
      activity: 'Registro de actividad',
    },
    flowTitle: 'Cuenta corriente para empresas',
    modes: {
      settings: 'Configuración',
      design: 'Diseño',
    },
    footer: {
      testBench: 'Test bench',
      devTools: 'DevTools',
      compile: 'Compilar',
      save: 'Guardar',
    },
    canvas: {
      start: 'Entrada',
      end: 'Salida',
      navigator: 'Navegador de nodos',
      addNode: 'Añadir nodo',
      nodeTypes: {
        screen: 'Screen',
        flow: 'Flujo',
        action: 'Acción',
        decision: 'Decisión',
      },
      notSet: 'Sin seleccionar',
    },
    nodePanel: {
      component: 'Elige un componente',
      dataMapping: 'Mapa de datos',
      alerts: 'Alertas',
    },
    // Templates by Squad Identidad, instanced in this space.
    flows: {
      otp: 'OTP por SMS',
      sii: 'Evaluación con SII',
    },
    // The Componentes list (pieces/c1-modal-instanciar.md). {created}, {updated} and {date}
    // are formatted dates.
    componentList: {
      title: 'Componentes',
      create: 'Crear componente',
      modes: { ui: 'UI', figma: 'Figma' },
      search: 'Buscar componente',
      type: 'Tipo',
      sortBy: 'Ordenar por: Última actualización',
      dates: 'Creado {created} · Actualizado {updated}',
      versionUpdated: 'Actualizado {date}',
      showMore: 'Ver más',
      expandThumbnail: 'Ampliar imagen',
      openSettings: 'Ir a Configuración',
      actions: 'Acciones',
    },
    componentNames: {
      contact: 'Contacto con un ejecutivo',
      businessAccount: 'Cuenta corriente para empresas',
    },
    createModal: {
      steps: {
        type: 'Crear componente',
        template: 'Elige una plantilla',
        version: 'Elige una versión',
      },
      types: {
        screen: 'Screen',
        composite: 'Compuesto',
        basic: 'Basic',
        flow: 'Flujo',
      },
      createTemplate: { name: 'Crear plantilla', description: 'Desde un archivo de Figma' },
      instantiate: { name: 'Instanciar plantilla', description: 'Publicada por otro espacio' },
      // The newest version uploaded, beside its badge; not a status.
      latest: 'Latest',
      searchTemplates: 'Buscar plantilla',
      cancel: 'Cancelar',
      back: 'Volver',
      continue: 'Continuar',
      close: 'Cerrar',
      loading: {
        title: 'Instanciando plantilla',
        description: 'Estamos generando los componentes de la plantilla en tu espacio.',
      },
      // Each version's Markdown, as its parts. `code` sits between backticks.
      notes: {
        'v2.1': {
          title: 'Cuenta corriente para empresas',
          intro: 'Apertura 100 % en línea para empresas de un socio.',
          includes: {
            heading: 'Incluye',
            items: [
              'Registro de la empresa con validación de RUT',
              'OTP por SMS (plantilla de Squad Identidad)',
              'Evaluación con clave SII y decisión automática',
              'Oferta, documentos y firma electrónica con proveedor externo',
            ],
          },
          changes: {
            heading: 'Cambios en v2.1',
            items: ['Mensajes del OTP más claros', 'Corrección en el stepper de la firma'],
          },
          variables: {
            heading: 'Variables',
            text: 'Colecciones `data` (textos) y `styles` (marca), con un modo por banco.',
          },
        },
        'v2.0': {
          title: 'Cuenta corriente para empresas',
          intro: 'Apertura 100 % en línea para empresas de un socio.',
          includes: {
            heading: 'Incluye',
            items: [
              'Registro de la empresa con validación de RUT',
              'OTP por SMS (plantilla de Squad Identidad)',
              'Evaluación con clave SII y decisión automática',
              'Oferta, documentos y firma electrónica con proveedor externo',
            ],
          },
          changes: {
            heading: 'Cambios en v2.0',
            items: ['Nuevo modal de rechazo en la evaluación', 'Textos de la oferta revisados'],
          },
          variables: {
            heading: 'Variables',
            text: 'Colecciones `data` (textos) y `styles` (marca), con un modo por banco.',
          },
        },
      },
    },
    // The flow view of an instance (pieces/c1-instanciar-y-cambiar-banco.md). Collection,
    // group and variable names are identifiers and live in src/data/fleet.ts.
    flowView: {
      variablesTab: 'Variables',
      settings: {
        name: 'Nombre',
        version: 'Versión',
        status: 'Estado',
        statuses: { published: 'Publicada', pending: 'Pendiente' },
        created: 'Creado',
        updated: 'Actualizado',
        sourceTemplate: 'Plantilla de origen',
        sourceTemplateValue: '{bank} · {space} · {version}',
        description: 'Descripción',
        actions: 'Acciones',
      },
      variables: {
        collection: 'Colección',
        mode: 'Modo',
        // Figma's own mode name, like the bank names: not translated.
        defaultMode: 'Default',
        all: 'Todas',
        columns: { name: 'Nombre', value: 'Valor', defaultValue: 'Por defecto' },
        sizes: { small: 'Cuadrícula pequeña', large: 'Cuadrícula grande' },
        devices: { desktop: 'Escritorio', tablet: 'Tablet', mobile: 'Celular' },
      },
    },
    // The component editor (pieces/c1-arbol-espejo-de-layers.md). Node, function and prop
    // names are identifiers and live in src/data/fleet.ts.
    editor: {
      sections: { props: 'Props', hooks: 'Hooks', lifecycle: 'Ciclos de vida', triggers: 'Triggers' },
      add: { hooks: 'Añadir hook', lifecycle: 'Añadir ciclo de vida', triggers: 'Añadir trigger' },
      fromFigma: 'Desde Figma',
      notAComponent: 'Este nodo no es un componente.',
      functions: {
        storesFields: 'Guarda y valida los campos',
        looksUpBusiness: 'Consulta la empresa por su RUT',
        onMount: 'Al montar',
      },
    },
    templates: {
      businessAccount: 'Cuenta corriente para empresas',
      otp: 'OTP por SMS',
      sii: 'Evaluación con SII',
    },
  },
  // The comparison sheet of pieces/c1-dos-versiones-plantilla.md: the product of each app
  // whose offer step it shows. Bank names come from the data.
  twoVersions: {
    cardinal: 'Terminales para comercios',
    norte: 'Cuenta corriente para empresas',
  },
  // The bank app (docs/products/app-banco.md §2–§4). Screen names are not strings: they
  // are component names, the same in both languages.
  bank: {
    panel: {
      product: 'Cuenta Corriente Pyme',
      tagline: 'Ábrela 100 % en línea en pocos minutos.',
      steps: [
        'Ten a mano tu cédula de identidad, la clave SII de tu empresa y tu celular.',
        'La evaluación toma menos de un minuto. Tu clave SII solo se usa para esta consulta.',
        'Revisa las condiciones de tu cuenta antes de continuar.',
        'Firmarás en línea con tu cédula de identidad y una foto desde tu celular.',
      ],
    },
    stepper: {
      progress: 'Paso {n} de {total}',
      steps: ['Registro', 'Evaluación', 'Oferta', 'Firma'],
    },
    continue: 'Continuar',
    register: {
      title: 'Registra tu empresa',
      description: 'Usaremos estos datos para validar tu empresa y crear tu cuenta.',
      businessRut: 'RUT de la empresa',
      applicantName: 'Nombre del solicitante',
      applicantRut: 'RUT del solicitante',
      phone: 'Teléfono celular',
      email: 'Correo electrónico',
      // Each checkbox links its policy: [before, link, after].
      consent: ['Acepto el ', 'tratamiento de mis datos personales', '.'],
    },
    otp: {
      title: 'Ingresa el código de verificación',
      description: 'Te enviamos un código de 6 dígitos al {phone}.',
      notReceived: '¿No te llegó?',
      resendIn: 'Reenviar código en 0:30',
      changeNumber: 'Cambiar número',
    },
    modal: {
      close: 'Cerrar',
      gotIt: 'Entendido',
      otpError: {
        title: 'Superaste los intentos permitidos',
        description:
          'Por tu seguridad, bloqueamos la verificación por unos minutos. Vuelve a intentarlo más tarde.',
      },
      evaluationError: {
        title: 'Por ahora no podemos abrir tu cuenta',
        description:
          'Revisamos los antecedentes de tu empresa y hoy no cumple con los requisitos. Puedes volver a solicitarla más adelante.',
      },
    },
    evaluation: {
      title: 'Conecta tu empresa con el SII',
      description: 'Con tu clave SII revisamos los antecedentes tributarios de tu empresa. No la guardamos.',
      verified: 'Empresa verificada',
      password: 'Clave SII',
      showPassword: 'Mostrar clave',
      authorize: ['Autorizo a {bank} a ', 'consultar los antecedentes tributarios', ' de mi empresa en el SII.'],
      terms: ['Acepto las ', 'condiciones de la evaluación', '.'],
    },
    offer: {
      title: '¡Felicitaciones, tu empresa fue aprobada!',
      description: 'Tu cuenta está a un paso. Revisa la oferta y continúa para firmar.',
      includes: 'Incluye tarjeta de débito, chequera digital y transferencias sin costo.',
    },
    documents: {
      title: 'Revisa y acepta tus documentos',
      description: 'Abre cada documento para leerlo.',
      items: ['Contrato de cuenta corriente', 'Condiciones generales', 'Tarifas y comisiones'],
      goToSigning: 'Ir a firmar',
    },
    confirmation: {
      title: '¡Tu cuenta corriente está lista!',
      description:
        'Te enviamos un correo con tus datos de acceso. Un ejecutivo te llamará para activar tus productos.',
      goToAccount: 'Ir a mi cuenta',
    },
    // The contact app, published by Banco Cardinal only (app-banco.md §7.3). It reuses
    // the field labels and the consent of `register`.
    contact: {
      panel: {
        title: 'Banca Empresas',
        tagline: 'Un ejecutivo lo contactará en horario hábil.',
      },
      form: {
        title: 'Hable con un ejecutivo',
        description: 'Déjenos sus datos y un ejecutivo de empresas lo contactará.',
        name: 'Nombre',
        send: 'Enviar',
      },
      success: {
        title: 'Recibimos sus datos',
        description: 'Un ejecutivo lo contactará en las próximas horas hábiles.',
        backToHome: 'Volver al inicio',
      },
    },
    // Banco Cardinal's card terminals app (pieces/c1-dos-versiones-plantilla.md): the offer
    // step, where the merchant picks how many terminals to rent. Only its form block shows,
    // so its own brand panel is not written.
    terminals: {
      title: 'Elija sus terminales',
      description: 'Su empresa fue aprobada. Elija cuántos terminales necesita; el arriendo se cobra cada mes.',
      items: {
        mobile: { name: 'Terminal móvil', description: 'Se conecta a su celular por Bluetooth.', rent: 'UF 0,25 / mes' },
        wireless: {
          name: 'Terminal inalámbrico',
          description: 'Con chip propio e impresora de comprobantes.',
          rent: 'UF 0,45 / mes',
        },
        smartPos: { name: 'Smart POS', description: 'Pantalla táctil; también emite boletas.', rent: 'UF 0,60 / mes' },
      },
      total: 'Total mensual',
      totalValue: 'UF 1,50',
      fee: 'Comisión desde 0,8 % por venta.',
      decrease: 'Quitar uno',
      increase: 'Agregar uno',
    },
  },
  // What Banco Cardinal says differently (usted, app-banco.md §7.2); the rest of `bank`
  // is shared. Arrays replace the whole array.
  bankCardinal: {
    panel: {
      tagline: 'Ábrala 100 % en línea en pocos minutos.',
      steps: [
        'Tenga a mano su cédula de identidad, la clave SII de su empresa y su celular.',
        'La evaluación toma menos de un minuto. Su clave SII solo se usa para esta consulta.',
        'Revise las condiciones de su cuenta antes de continuar.',
        'Firmará en línea con su cédula de identidad y una foto desde su celular.',
      ],
    },
    register: {
      title: 'Registre su empresa',
      description: 'Usaremos estos datos para validar su empresa y crear su cuenta.',
    },
    otp: {
      title: 'Ingrese el código de verificación',
      description: 'Le enviamos un código de 6 dígitos al {phone}.',
      notReceived: '¿No le llegó?',
    },
    modal: {
      otpError: {
        title: 'Superó los intentos permitidos',
        description:
          'Por su seguridad, bloqueamos la verificación por unos minutos. Vuelva a intentarlo más tarde.',
      },
      evaluationError: {
        title: 'Por ahora no podemos abrir su cuenta',
        description:
          'Revisamos los antecedentes de su empresa y hoy no cumple con los requisitos. Puede volver a solicitarla más adelante.',
      },
    },
    evaluation: {
      title: 'Conecte su empresa con el SII',
      description: 'Con su clave SII revisamos los antecedentes tributarios de su empresa. No la guardamos.',
    },
    offer: {
      title: '¡Felicitaciones, su empresa fue aprobada!',
      description: 'Su cuenta está a un paso. Revise la oferta y continúe para firmar.',
    },
    documents: {
      title: 'Revise y acepte sus documentos',
      description: 'Abra cada documento para leerlo.',
    },
    confirmation: {
      title: '¡Su cuenta corriente está lista!',
      description:
        'Le enviamos un correo con sus datos de acceso. Un ejecutivo lo llamará para activar sus productos.',
    },
  },
  // What the Default mode says differently (app-banco.md §8): Norte's copy (tú), with no
  // bank named where Norte says its own name.
  bankDefault: {
    evaluation: {
      authorize: ['Autorizo la ', 'consulta de los antecedentes tributarios', ' de mi empresa en el SII.'],
    },
  },
}
