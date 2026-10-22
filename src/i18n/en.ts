import type { Dict } from './index'

export const en: Dict = {
  stage: {
    title: 'Recreations',
    index: 'Index',
    notFound: 'Piece not found',
  },
  account: {
    initials: 'AC',
    bank: 'Banco Norte',
  },
  backoffice: {
    product: 'Backoffice',
    sidebar: {
      title: 'Business financing',
      requests: 'Applications',
      reports: 'Reports',
    },
    stages: {
      registro: 'Sign-up',
      otp: 'Verification',
      evaluacion: 'Underwriting',
      oferta: 'Offer',
      firma: 'Signing',
    },
    states: {
      activa: 'Active',
      en_espera: 'Awaiting applicant',
      rechazada: 'Declined',
      finalizada: 'Completed',
    },
    products: {
      tarjeta_credito: 'Business credit card',
      credito_hipotecario: 'Commercial real estate loan',
      leasing: 'Equipment leasing',
      capital_trabajo: 'Working capital',
    },
    list: {
      title: 'Applications',
      filters: {
        requestId: 'Application ID',
        business: 'Business',
        createdAt: 'Date created',
        stage: 'Stage',
        state: 'Status',
      },
      apply: 'Apply filters',
      createdAtValue: 'Mar 4–15',
      shortcuts: ['Last 7 days', 'Last 30 days', 'This month'],
      total: '1,284 applications',
      columns: {
        requestId: 'Application ID',
        applicant: 'Applicant',
        product: 'Product',
        stage: 'Stage',
        state: 'Status',
      },
    },
    columnPanel: {
      displayName: 'Display name',
      dataFields: 'Data fields',
      dataField: 'Data field',
      addDataField: 'Add data field',
      fallbackText: 'Fallback text',
      noData: 'No data',
      style: 'Style',
      color: 'Color',
      size: 'Size',
      colors: {
        dark_gray: 'Dark gray',
        gray: 'Gray',
        blue: 'Blue',
      },
      sizes: { 14: '14 px', 12: '12 px' },
      columnOptions: 'Column options',
      sortable: 'Sortable',
      pinColumn: 'Pin column',
      deleteColumn: 'Delete column',
    },
  },
}
