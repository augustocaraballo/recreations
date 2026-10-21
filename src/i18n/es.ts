import type { ProductKey, StageKey, StateKey } from '@/data/backoffice'

export const es = {
  stage: {
    title: 'Recreaciones',
    index: 'Índice',
    notFound: 'No existe la pieza',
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
  },
}
