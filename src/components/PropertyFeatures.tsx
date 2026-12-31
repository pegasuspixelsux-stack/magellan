import { Check } from 'lucide-react';
import { baseServices, extraServices } from '@/src/lib/ownerServices';
import type { Property } from '@/src/types/firestore';

/** Amenities and the services included during the stay. */
export default function PropertyFeatures({ property }: { property: Property }) {
  const groups = [
    { title: 'Comodidades', items: property.amenities ?? [], empty: 'El propietario todavía no detalló las comodidades. Preguntale antes de solicitar.' },
    { title: 'Servicios incluidos', items: [...baseServices, ...(property.services ?? []).map((s) => extraServices[s])], empty: '' },
  ];
  return (
    <section aria-label="Comodidades y servicios" className="grid gap-4 md:gap-8 sm:grid-cols-2">
      {groups.map((group) => (
        <div key={group.title}>
          <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-2 md:mb-4">{group.title}</h2>
          {group.items.length ? (
            <ul className="space-y-2.5 text-sm">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2 md:gap-3">
                  <Check className="w-4 h-4 shrink-0 text-secondary" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">{group.empty}</p>
          )}
        </div>
      ))}
    </section>
  );
}
