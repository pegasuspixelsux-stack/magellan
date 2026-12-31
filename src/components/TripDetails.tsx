import { Car, MapPinned, Route, Sparkles, Umbrella, Wallet, CalendarRange } from 'lucide-react';
import { driveLabel } from '@/src/lib/travel';
import type { Property } from '@/src/types/firestore';

/** Trip details on the public property page. Only what the owner filled in is shown. */
export default function TripDetails({ property }: { property: Property }) {
  const { specs } = property;
  // Without a weekend rate, two nights at the daily price is shown as an estimate.
  const weekend = specs.pricePerWeekendUsd
    ? `US$ ${specs.pricePerWeekendUsd.toLocaleString('es-UY')}`
    : specs.pricePerDayUsd && `US$ ${(specs.pricePerDayUsd * 2).toLocaleString('es-UY')} (estimado)`;
  const rows = [
    { icon: CalendarRange, label: 'Fin de semana (2 noches)', value: weekend },
    { icon: MapPinned, label: 'En auto', value: [property.driveTimeMvd && driveLabel(property.driveTimeMvd, 'Montevideo'), property.driveTimeColonia && driveLabel(property.driveTimeColonia, 'Colonia')].filter(Boolean).join(' · ') },
    { icon: Car, label: 'Estacionamiento', value: property.parkingType },
    { icon: Route, label: 'Acceso', value: property.roadAccess },
    { icon: Umbrella, label: 'Playa', value: property.beachDistance },
    { icon: Sparkles, label: property.experienceCategory ?? 'Comodidades', value: property.amenities?.join(' · ') || (property.experienceCategory && 'Categoría principal') },
    { icon: Wallet, label: 'Medios de pago', value: property.paymentMethods?.join(' · ') },
  ].filter((row) => row.value);
  if (!rows.length) return null;

  return (
    <section aria-label="Datos para tu viaje">
      <h2 className="text-xs uppercase tracking-widest text-[#515154] font-semibold mb-4">Datos para tu viaje</h2>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex gap-3">
            <Icon className="w-5 h-5 shrink-0 text-[#1D1D1F]" strokeWidth={1.5} />
            <div>
              <dt className="text-xs uppercase tracking-wider font-semibold text-[#515154]">{label}</dt>
              <dd className="text-sm">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
