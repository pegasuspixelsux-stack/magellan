/** Seasons, rental periods and price limits (USD), shared by the homepage, the property pages and the search. */
export const seasons = { summer: 'Verano', winter: 'Invierno' } as const;

export const periods = {
  day: { label: 'Por día', unit: 'por día', fields: { summer: 'pricePerDayUsd', winter: 'pricePerDayWinterUsd' }, prices: [100, 250, 500, 1000, 2000] },
  week: { label: 'Por semana', unit: 'por semana', fields: { summer: 'pricePerWeekUsd', winter: 'pricePerWeekWinterUsd' }, prices: [500, 1000, 2000, 3500, 5000] },
  month: { label: 'Por mes', unit: 'por mes', fields: { summer: 'pricePerMonthUsd', winter: 'pricePerMonthWinterUsd' }, prices: [1500, 3000, 5000, 10000, 20000] },
} as const;

export type Season = keyof typeof seasons;
export type Period = keyof typeof periods;
export type RentalPrices = Partial<Record<(typeof periods)[Period]['fields'][Season], number>>;

export const isSeason = (value: string): value is Season => value === 'summer' || value === 'winter';
export const isPeriod = (value: string): value is Period => value === 'day' || value === 'week' || value === 'month';

/** "Verano US$ 450 · Invierno US$ 220 por día", using the shortest period that has a price. */
export function seasonalPrice(rental: RentalPrices): string | undefined {
  for (const period of Object.values(periods)) {
    const parts = (Object.keys(seasons) as Season[]).flatMap((season) => {
      const value = rental[period.fields[season]];
      return value ? [`${seasons[season]} US$ ${value.toLocaleString('es-UY')}`] : [];
    });
    if (parts.length) return `${parts.join(' · ')} ${period.unit}`;
  }
}

/** The price per day for each season, for the homepage slides. */
export function dayPrice({ pricePerDayUsd, pricePerDayWinterUsd }: RentalPrices): string {
  return seasonalPrice({ pricePerDayUsd, pricePerDayWinterUsd }) ?? 'Consultar precio por día';
}
