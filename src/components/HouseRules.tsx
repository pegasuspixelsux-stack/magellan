import { DoorOpen, PartyPopper, ShieldCheck, Users } from 'lucide-react';
import { partyPolicies } from '@/src/lib/houseRules';
import type { Property } from '@/src/types/firestore';

/** The owner's own conditions. Magellan shows them and takes no part in them. */
export default function HouseRules({ property }: { property: Property }) {
  const { maxGuests } = property.specs;
  const rules = [
    { icon: Users, label: 'Capacidad máxima', value: maxGuests ? `${maxGuests} ${maxGuests === 1 ? 'persona' : 'personas'}` : 'Consultar con el propietario' },
    { icon: PartyPopper, label: 'Fiestas y eventos', value: property.partiesAllowed ? partyPolicies[property.partiesAllowed] : 'Consultar con el propietario' },
    {
      icon: ShieldCheck,
      label: 'Garantía o depósito',
      value: property.depositRequired === undefined ? 'Consultar con el propietario' : property.depositRequired ? property.depositNote || 'Sí, se solicita garantía' : 'No se solicita',
    },
    ...(property.ownerOnSite ? [{ icon: DoorOpen, label: 'Propietario cerca', value: 'El propietario vive en la misma propiedad, al lado o en una casa al fondo' }] : []),
  ];
  return (
    <section aria-label="Reglas de la casa">
      <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-2 md:mb-4">Reglas de la casa</h2>
      <ul className="divide-y divide-border border-y border-border">
        {rules.map(({ icon: Icon, label, value }) => (
          <li key={label} className="flex gap-2 md:gap-4 py-2 md:py-3 text-sm">
            <Icon className="mt-0.5 w-5 h-5 shrink-0 text-secondary" aria-hidden="true" />
            <span>
              <span className="block text-xs uppercase tracking-wider font-semibold text-muted">{label}</span>
              {value}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted">
        Las condiciones, depósitos de garantía o firmas de acuerdo se coordinan directamente entre el propietario y el
        huésped. Magellan no media ni gestiona estos arreglos.
      </p>
    </section>
  );
}
