// The seven covers of case 1, screen and brand, in this order (exports/portadas/). Its own
// file so scripts/covers.ts reads the list without loading the screens.
export const covers = [
  { screen: 'ScreenRegister', bank: 'default' },
  { screen: 'ScreenRegister', bank: 'norte' },
  { screen: 'ScreenRegister', bank: 'cardinal' },
  { screen: 'ScreenOtp', bank: 'norte' },
  { screen: 'ScreenOtp', bank: 'cardinal' },
  { screen: 'ScreenEvaluation', bank: 'cardinal' },
  { screen: 'ScreenEvaluation', bank: 'default' },
] as const
