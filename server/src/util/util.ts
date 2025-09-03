export function convertToCurrencyFormat(price: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    currencyDisplay: 'code',
  }).format(price);
}

export function translateCycleToRate(cycle: string): string {
  switch (cycle) {
    case '0y1m0w0d':
      return 'monatlich';
    case '0y3m0w0d':
      return 'vierteljährlich';
    case '0y6m0w0d':
      return 'halbjährlich';
    case '1y0m0w0d':
      return 'jährlich';
    default:
      return 'unbekannt';
  }
}
