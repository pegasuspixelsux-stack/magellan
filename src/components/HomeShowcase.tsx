import Link from 'next/link';
import { Bath, Bed, CalendarDays, Flame, Grape } from 'lucide-react';
import { HomeSearch } from './HomeHero';
import PropertyImage from './PropertyImage';
import Reveal from './Reveal';
import type { HomeProperty } from '@/src/lib/homeData';
import { driveLabel, quickFilters } from '@/src/lib/travel';

/** A stacked "folder" sheet: each one covers the bottom edge of the one above. */
export const sheet = 'relative w-full overflow-hidden -mt-5 md:-mt-14 rounded-t-[20px] md:rounded-t-[28px] shadow-[0_-12px_40px_rgba(15,41,66,0.14)]';

const inner = 'relative mx-auto w-full max-w-7xl px-4 md:px-6';
const eyebrow = 'text-xs uppercase tracking-widest font-semibold mb-2 md:mb-3';
const title = 'text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-balance';
const cta = 'btn inline-block rounded-full bg-accent-cta px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-cta-hover';
// Frosted tags stay dark: listing photos are often bright.
const tag = 'rounded-full border border-white/30 bg-[#0D2330]/55 px-3 py-1.5 text-white backdrop-blur-md';
const zoom = 'absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105';

function Photo({ src, className = 'absolute inset-0 h-full w-full object-cover' }: { src: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- full-bleed decorative photos
  return <img src={src} alt="" loading="lazy" className={className} />;
}

/** Large cards. Paid "Destacado" listings come first. */
function FeaturedSheet({ properties }: { properties: HomeProperty[] }) {
  return (
    <section id="destacados" className={`${sheet} rise max-md:-mt-[40svh] scroll-mt-16 z-10 bg-[#FAF9F7] pt-4 md:pt-6 pb-14 md:pb-20`}>
      <div className={inner}>
        <div className="mb-6"><HomeSearch /></div>
        <Reveal>
          <h2 className={`${eyebrow} text-muted`}>Alquileres temporarios</h2>
        <p className={`${title} text-primary`}>Vacaciones cerca, sin complicaciones</p>
          <p className="mt-2 max-w-2xl text-muted">En la costa uruguaya, con opciones para cada presupuesto.</p>
          </Reveal>
        <nav aria-label="Escapadas en auto" className="mt-2 md:mt-4 -mx-4 md:-mx-6 flex gap-4 overflow-x-auto px-4 md:px-6 text-xs [scrollbar-width:none]">
          {Object.entries(quickFilters).map(([key, { label }]) => (
            <a key={key} href={`/properties?quick=${key}`} className="btn shrink-0 rounded-full border border-border bg-white/80 px-4 py-2.5 font-medium backdrop-blur-xl">{label}</a>
          ))}
        </nav>

        <ul className="mt-4 md:mt-6 grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p, i) => {
            const price = p.pricePerDayUsd ? `Desde US$ ${p.pricePerDayUsd.toLocaleString('es-UY')} / noche` : 'Precio a consultar';
            const stove = p.travel?.amenities?.includes('Estufa a leña');
            const drive = p.travel?.driveTimeMvd;
            return (
              <li key={p.id}>
                <Reveal delay={(i % 3) * 0.07}>
                <a href={p.href ?? '/properties'} className="lift group block overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_rgba(15,41,66,0.12)]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface">
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                      <PropertyImage src={p.image} alt={`${p.title}, ${p.location}`} variant="card" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                    </div>
                    {p.featured && <span className="absolute top-3 left-3 rounded-full bg-accent-cta px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">Destacado</span>}
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-4 text-[11px] font-semibold">
                      <span className={tag}>{price}</span>
                      {stove && <span className={tag}>Estufa a leña</span>}
                      {drive && <span className={tag}>{driveLabel(drive, 'MVD').replace(/^a /, 'A ')}</span>}
                    </div>
                  </div>
                  <div className="p-4 md:p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-primary">{p.title}</h3>
                  <p className="mt-1 flex items-center gap-4 md:gap-4 text-sm text-muted">
                    <span className="min-w-0 truncate">{p.location}</span>
                    <span className="ml-auto flex shrink-0 items-center gap-1"><Bed className="w-4 h-4 text-secondary" />{p.beds}</span>
                    <span className="flex shrink-0 items-center gap-1"><Bath className="w-4 h-4 text-secondary" />{p.baths}</span>
                  </p>
                  </div>
                </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <Link href="/properties" className="btn mt-4 md:mt-6 inline-block rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary">Ver todas las propiedades</Link>
      </div>
    </section>
  );
}

const experiences = [
  { name: 'Playa', text: 'Canelones, Maldonado y Rocha frente al mar.', category: 'Playa', image: '/images/playa-jose-ignacio.jpg', shade: 'from-[#0D2330]/90 via-[#163A4D]/40' },
  { name: 'Campo / Chacra', text: 'Estufa a leña, tranquilidad y naturaleza.', category: 'Campo / Chacra', image: '/images/campo.jpg', shade: 'from-[#3B2413]/90 via-[#7A4A22]/35' },
  { name: 'Viñedos', text: 'Bodegas, degustaciones y atardeceres entre parras.', category: 'Viñedo / Enoturismo', image: '/images/vinedo.jpg', shade: 'from-[#35141A]/90 via-[#7A2E2A]/35' },
];

const seasons = [
  { name: 'Invierno con estufa a leña y asado', text: 'Casas con estufa y parrillero techado.', href: '/properties?quick=invierno', icon: Flame, tone: 'bg-[#7A3B22]' },
  { name: 'Viñedos y chacras con buen acceso', text: 'Se llega en auto común.', href: '/properties?quick=vinedos', icon: Grape, tone: 'bg-[#4A1F2C]' },
  { name: 'Festivales y eventos en la costa', text: 'La agenda para elegir tu próxima salida.', href: '/eventos', icon: CalendarDays, tone: 'bg-[#163A4D]' },
];

/** The stacked sheets between the hero and the rest of the homepage. */
export default function HomeShowcase({ properties, listings }: { properties: HomeProperty[]; listings: HomeProperty[] }) {
  // Same match as the category filter the card opens, so the number is what the visitor finds.
  const countLabel = (category: string) => {
    const n = listings.filter((p) => p.travel?.experienceCategory === category).length;
    return n === 0 ? 'Próximamente' : `${n} ${n === 1 ? 'propiedad' : 'propiedades'}`;
  };
  return (
    <>
      <FeaturedSheet properties={properties} />

      <section id="cerca" className={`${sheet} scroll-mt-16 z-20 flex min-h-[70svh] flex-col justify-end bg-primary pt-24 pb-14 md:pb-20`}>
        <Photo src="/images/zonas/la-floresta.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2330]/90 via-[#163A4D]/45 to-transparent" />
        <div className={`${inner} text-white`}>
          <Reveal>
          <h2 className={`${title} max-w-2xl`}>A menos de 2 horas de Montevideo</h2>
          <p className="mt-2 md:mt-4 max-w-xl text-base sm:text-lg text-white/95">La Floresta, Neptunia, Piriápolis y Punta del Este: playa cerca para el finde.</p>
          <div className="mt-2 md:mt-6 flex flex-wrap gap-4 md:gap-3">
            <Link href="/properties?quick=mvd2" className={cta}>Ver escapadas cercanas</Link>
            <Link href="/properties?department=Canelones" className="btn rounded-full border border-white/30 bg-white/20 px-7 py-3.5 text-sm font-semibold backdrop-blur-md">Canelones</Link>
          </div>
          </Reveal>
        </div>
      </section>

      <section id="experiencias" className={`${sheet} scroll-mt-16 z-30 bg-[#F2ECE3] pt-6 md:pt-6 pb-14 md:pb-20`}>
        <div className={inner}>
          <Reveal>
          <h2 className={`${eyebrow} text-muted`}>Zonas y experiencias</h2>
          <p className={`${title} text-primary`}>Elegí tu escapada</p>
          </Reveal>
          <ul className="mt-4 md:mt-6 grid gap-4 md:gap-6 md:grid-cols-3">
            {experiences.map((e, i) => (
              <li key={e.name}>
                <Reveal delay={i * 0.07}>
                <Link href={`/properties?category=${encodeURIComponent(e.category)}`} className="lift group relative flex aspect-square items-end overflow-hidden rounded-3xl bg-primary p-4 md:p-6 shadow-[0_20px_50px_rgba(15,41,66,0.12)]">
                  <Photo src={e.image} className={zoom} />
                  <span className={`absolute inset-0 bg-gradient-to-t ${e.shade} to-transparent`} />
                  <span className="absolute top-4 left-4 md:top-6 md:left-6 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-primary">{countLabel(e.category)}</span>
                  <span className="relative text-white">
                    <span className="block text-3xl font-semibold tracking-tight">{e.name}</span>
                    <span className="mt-2 block text-sm text-white/95">{e.text}</span>
                  </span>
                </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <h3 id="temporada" className="scroll-mt-20 mt-6 md:mt-10 text-2xl font-semibold tracking-tight text-primary">Escapadas todo el año</h3>
          <ul className="mt-4 grid gap-4 md:gap-6 md:grid-cols-3">
            {seasons.map(({ name, text, href, icon: Icon, tone }) => (
              <li key={name}>
                <Link href={href} className={`lift flex h-full flex-col rounded-3xl p-4 md:p-6 text-white shadow-[0_20px_50px_rgba(15,41,66,0.18)] ${tone}`}>
                  <Icon className="w-7 h-7" aria-hidden="true" />
                  <span className="mt-3 block text-xl font-semibold tracking-tight">{name}</span>
                  <span className="mt-1 block text-sm text-white/95">{text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${sheet} z-40 bg-[#163A4D] pt-5 md:pt-14 pb-10 md:pb-28 text-white`}>
        <Photo src="/images/la-paloma.jpg" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#163A4D] via-[#163A4D]/90 to-[#163A4D]/60" />
        <div className={`${inner}`}>
          <Reveal>
          <p className={`${eyebrow} text-accent`}>Propietarios</p>
          <h2 className={`${title} max-w-3xl`}>¿Tenés casa en la costa o el campo?</h2>
          <p className="mt-2 md:mt-4 max-w-xl text-base sm:text-lg text-white/95">Publicá en Magellan con 0% comisión y gestioná todo desde tu panel.</p>
          <Link href="/como-publicar" className={`mt-2 md:mt-6 ${cta}`}>Publicar mi propiedad</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/** Services directory band, the opening of the dark footer sheet. */
export function ServicesBand() {
  return (
    <section className="relative pt-5 md:pt-14 pb-5 md:pb-14 text-white">
      <Photo src="/images/casa-jose-ignacio.jpg" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F2942]/95 via-[#0F2942]/80 to-[#0F2942]/55" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F2942] to-transparent" />
      <div className={`${inner}`}>
        <Reveal>
        <p className={`${eyebrow} text-accent`}>Directorio de Servicios</p>
        <h2 className={`${title} max-w-2xl`}>Servicios locales para propietarios y huéspedes</h2>
        <p className="mt-2 md:mt-4 max-w-xl text-base text-white/90">Ropa blanca, limpieza, piscinas, mantenimiento y empresas administradoras independientes.</p>
        <Link href="/servicios" className={`mt-2 md:mt-6 ${cta}`}>Ver servicios</Link>
        </Reveal>
      </div>
    </section>
  );
}
