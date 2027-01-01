import Link from 'next/link';
import { Bath, Bed } from 'lucide-react';
import PropertyImage from './PropertyImage';
import { CardArrow, OverlayCard, Section, card, cta, grid } from './HomeUi';
import type { HomeProperty } from '@/src/lib/homeData';
import { driveLabel } from '@/src/lib/travel';

const experiences = [
  { name: 'Playa', text: 'Canelones, Maldonado y Rocha frente al mar.', category: 'Playa', image: '/images/playa-jose-ignacio.jpg' },
  { name: 'Campo / Chacra', text: 'Estufa a leña, tranquilidad y naturaleza.', category: 'Campo / Chacra', image: '/images/campo.jpg' },
  { name: 'Viñedos', text: 'Bodegas, degustaciones y atardeceres entre parras.', category: 'Viñedo / Enoturismo', image: '/images/vinedo.jpg' },
];

/** The first homepage sections after the hero. */
export default function HomeShowcase({ properties, listings }: { properties: HomeProperty[]; listings: HomeProperty[] }) {
  // Same match as the category filter the card opens, so the number is what the visitor finds.
  const countLabel = (category: string) => {
    const n = listings.filter((p) => p.travel?.experienceCategory === category).length;
    return n === 0 ? 'Próximamente' : `${n} ${n === 1 ? 'propiedad' : 'propiedades'}`;
  };
  return (
    <>
      <Section id="destacados" title="Propiedades destacadas" subtitle="Vacaciones cerca, para cada presupuesto.">
        <ul className={grid}>
          {properties.slice(0, 6).map((p) => {
            const price = p.pricePerDayUsd ? `Desde US$ ${p.pricePerDayUsd.toLocaleString('es-UY')} / noche` : 'Precio a consultar';
            const drive = p.travel?.driveTimeMvd;
            return (
              <li key={p.id}>
                <a href={p.href ?? '/properties'} className={`${card} flex h-full flex-col`}>
                  <div className="relative aspect-[4/3] bg-surface">
                    <PropertyImage src={p.image} alt={`${p.title}, ${p.location}`} variant="card" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                    {p.featured && <span className="absolute left-3 top-3 rounded-full bg-accent-cta px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">Destacado</span>}
                    <CardArrow />
                  </div>
                  <div className="p-4 md:p-5">
                    <p className="truncate text-xs font-semibold uppercase tracking-widest text-neutral-500">{p.location}</p>
                    <h3 className="mt-1 truncate text-lg font-semibold tracking-tight text-[#163A4D]">{p.title}</h3>
                    <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                      <span className="flex min-w-0 items-center gap-3 text-neutral-500">
                        <span className="flex shrink-0 items-center gap-1"><Bed className="h-4 w-4 text-secondary" />{p.beds}</span>
                        <span className="flex shrink-0 items-center gap-1"><Bath className="h-4 w-4 text-secondary" />{p.baths}</span>
                        {drive && <span className="truncate">{driveLabel(drive, 'MVD')}</span>}
                      </span>
                      <span className="shrink-0 font-semibold text-foreground">{price}</span>
                    </div>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 text-center md:mt-8">
          <Link href="/properties" className="btn inline-block rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white">Ver todas las propiedades</Link>
        </div>
      </Section>

      <Section id="experiencias" title="Escapadas y Zonas" subtitle="Playa, campo y viñedos.">
        <div className={grid}>
          {experiences.map((e) => (
            <OverlayCard key={e.name} href={`/properties?category=${encodeURIComponent(e.category)}`} image={e.image} eyebrow={countLabel(e.category)} title={e.name} text={e.text} />
          ))}
        </div>
      </Section>

      <Section id="cerca" title="A menos de 2 horas de Montevideo" subtitle="Playa cerca para el finde.">
        <div className={grid}>
          <OverlayCard href="/properties?quick=mvd2" image="/images/zonas/la-floresta.jpg" title="Ver escapadas cercanas" text="La Floresta, Neptunia, Piriápolis y Punta del Este." />
        </div>
      </Section>

      <Section>
        <div className={`${card} relative p-6 md:p-10`}>
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Propietarios</p>
          <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-[#163A4D]">¿Tenés casa en la costa o el campo?</h2>
          <p className="mt-1 max-w-xl text-neutral-500">Publicá en Magellan con 0% comisión y gestioná todo desde tu panel.</p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <Link href="/como-publicar" className={`${cta.replace('btn ', '')} after:absolute after:inset-0`}>Publicar mi propiedad</Link>
            <Link href="/servicios#asesores" className="relative z-10 text-sm font-semibold text-primary underline underline-offset-4">Asesores independientes</Link>
          </div>
        </div>
      </Section>

      <Section>
        <div className={`${card} relative p-6 md:p-10`}>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#163A4D]">Servicios locales</h2>
          <p className="mt-1 max-w-xl text-neutral-500">Ropa blanca, limpieza, piscinas, mantenimiento y empresas administradoras independientes.</p>
          <Link href="/servicios" className={`mt-5 ${cta.replace('btn ', '')} after:absolute after:inset-0`}>Ver servicios</Link>
        </div>
      </Section>
    </>
  );
}
