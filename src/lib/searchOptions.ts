/** Rental periods and price limits (USD), shared by the homepage, the property pages and the search. */
export const periods = {
  day: { label: 'Por día', unit: 'por día', field: 'pricePerDayUsd', prices: [100, 250, 500, 1000, 2000] },
  week: { label: 'Por semana', unit: 'por semana', field: 'pricePerWeekUsd', prices: [500, 1000, 2000, 3500, 5000] },
  month: { label: 'Por mes', unit: 'por mes', field: 'pricePerMonthUsd', prices: [1500, 3000, 5000, 10000, 20000] },
} as const;

export type Period = keyof typeof periods;
export type RentalPrices = Partial<Record<(typeof periods)[Period]['field'], number>>;

export const isPeriod = (value: string): value is Period => value === 'day' || value === 'week' || value === 'month';

/** "US$ 450 por día", using the shortest period that has a price. */
export function rentalPrice(rental: RentalPrices): string | undefined {
  for (const { field, unit } of Object.values(periods)) {
    const value = rental[field];
    if (value) return `US$ ${value.toLocaleString('es-UY')} ${unit}`;
  }
}

/** The "from" price on the homepage slides; without a price per day it is confirmed on request. */
export const fromPrice = ({ pricePerDayUsd }: RentalPrices) =>
  pricePerDayUsd ? `Desde US$ ${pricePerDayUsd.toLocaleString('es-UY')}` : 'Precio a consultar';
