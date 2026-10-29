// The bank app's fixtures (docs/products/app-banco.md §5): the same business as base A2.
// The banks that publish the app (app-banco.md §1 and §7). Names are not translated.
export const banks = {
  norte: { name: 'Banco Norte' },
  cardinal: { name: 'Banco Cardinal' },
}

export type BankId = keyof typeof banks

export const business = {
  name: 'Panadería Los Almendros',
  rut: '76.482.193-9',
}

export const maskedPhone = '+56 9 •••• 4821'

// Chile, for both banks: the prefix inside the phone field.
export const phonePrefix = '+56'

export const otpLength = 6

// The stepper's steps, in order (app-banco.md §2). Labels live in src/i18n/.
export const stepCount = 4

// Banco Cardinal's card terminals app (pieces/c1-dos-versiones-plantilla.md): how many of
// each terminal the offer step shows picked. 2 × UF 0.45 + 1 × UF 0.60 = the UF 1.50 total.
export const terminalQuantities = { mobile: 0, wireless: 2, smartPos: 1 }

export type TerminalKey = keyof typeof terminalQuantities
