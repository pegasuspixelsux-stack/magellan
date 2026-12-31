import Link from 'next/link';
import { Bath, Bed } from 'lucide-react';
import PropertyImage from './PropertyImage';
import type { HomeProperty } from '@/src/lib/homeData';
import { driveLabel, quickFilters } from '@/src/lib/travel';

const eyebrow = 'text-xs uppercase tracking-widest font-semibold mb-3';
const title = 'text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight';
const cta = 'inline-block bg-accent-cta px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-cta-hover';

/** Large cards. Paid "Destacado" listings come first. */
function FeaturedRow({ properties }: { properties: HomeProperty[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 md:py-24">
      <h2 className={`${eyebrow} text-muted`}>Destacados</h2>
      <p className={`${title} text-primary`}>Lujosas villas en la Costa Uruguaya</p>
      <nav aria-label="Escapadas en auto" className="mt-5 -mx-6 flex gap-2 overflow-x-auto px-6 text-xs [scrollbar-width:none]">
        {Object.entries(quickFilters).map(([key, { label }]) => (
          <a key={key} href={`/properties?quick=${key}`} className="shrink-0 border border-border bg-white px-4 py-2.5 font-medium">{label}</a>
        ))}
      </nav>

      <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((p) => {
          const price = p.pricePerDayUsd ? `Desde US$ ${p.pricePerDayUsd.toLocaleString('es-UY')} / noche` : 'Precio a consultar';
          const stove = p.travel?.amenities?.includes('Estufa a leña');
          const drive = p.travel?.driveTimeMvd;
          return (
            <li key={p.id}>
              <a href={p.href ?? '/properties'} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                    <PropertyImage src={p.image} alt={`${p.title}, ${p.location}`} variant="card" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  </div>
                  {p.featured && <span className="absolute top-3 left-3 bg-accent-cta px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">Destacado</span>}
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 text-[11px] font-semibold">
                    <span className="bg-primary px-2.5 py-1.5 text-white">{price}</span>
                    {stove && <span className="bg-white/90 px-2.5 py-1.5 text-foreground">Estufa a leña</span>}
                    {drive && <span className="bg-white/90 px-2.5 py-1.5 text-foreground">{driveLabel(drive, 'MVD').replace(/^a /, 'A ')}</span>}
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-primary">{p.title}</h3>
                <p className="mt-1 flex items-center gap-4 text-sm text-muted">
                  <span className="min-w-0 truncate">{p.location}</span>
                  <span className="ml-auto flex shrink-0 items-center gap-1"><Bed className="w-4 h-4 text-secondary" />{p.beds}</span>
                  <span className="flex shrink-0 items-center gap-1"><Bath className="w-4 h-4 text-secondary" />{p.baths}</span>
                </p>
              </a>
            </li>
          );
        })}
      </ul>
      <Link href="/properties" className="mt-10 inline-block text-sm font-medium text-secondary underline">Ver todas las propiedades</Link>
    </section>
  );
}

const escapes = [
  { name: 'Canelones', text: 'La Floresta y Neptunia: playa cerca para el finde.', href: '/properties?department=Canelones', image: '/images/zonas/la-floresta.jpg' },
  { name: 'Maldonado y Rocha', text: 'José Ignacio, La Paloma, Punta del Diablo.', href: '/properties?department=Maldonado,Rocha', image: '/images/playa-jose-ignacio.jpg' },
  { name: 'Campo y Viñedos', text: 'Estufa a leña, tranquilidad y naturaleza.', href: `/properties?category=${encodeURIComponent('Campo / Chacra,Viñedo / Enoturismo')}`, image: '/images/campo.jpg' },
];

/** Magazine-style blocks between the listings and the rest of the homepage. */
export default function HomeShowcase({ properties }: { properties: HomeProperty[] }) {
  return (
    <>
      <FeaturedRow properties={properties} />

      <section className="bg-primary px-6 py-16 md:py-24 text-white">
        <div className="mx-auto max-w-5xl">
          <p className={`${eyebrow} text-accent`}>Propietarios</p>
          <p className={`${title} max-w-3xl text-balance`}>
            ¿Tenés casa en la costa, chacra o viñedo? Publicá en Magellan con 0% comisión y gestioná todo desde tu panel.
          </p>
          <Link href="/como-publicar" className={`mt-8 ${cta}`}>Publicar mi propiedad</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-24">
        <h2 className={`${eyebrow} text-muted`}>Cerca y lejos, siempre en auto</h2>
        <p className={`${title} text-primary`}>Escapadas en auto desde Montevideo</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {escapes.map((e) => (
            <li key={e.name}>
              <Link href={e.href} className="group relative flex aspect-[16/10] md:aspect-[4/5] items-end overflow-hidden bg-surface p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="relative text-white">
                  <span className="block text-2xl font-semibold tracking-tight">{e.name}</span>
                  <span className="mt-1 block text-sm text-white/90">{e.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface px-6 py-12 md:py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xl sm:text-2xl font-semibold tracking-tight text-primary">Servicios locales para propietarios y huéspedes</p>
            <p className="mt-2 max-w-xl text-sm">Ropa blanca, limpieza, piscinas, mantenimiento y empresas administradoras independientes.</p>
          </div>
          <Link href="/servicios" className="shrink-0 self-start border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white">
            Ver servicios
          </Link>
        </div>
      </section>
    </>
  );
}
