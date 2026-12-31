import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarDays, Car, MapPin } from 'lucide-react';
import { PublicHeader } from '@/src/components/PublicChrome';
import SiteFooter from '@/src/components/SiteFooter';
import { eventCategories, events } from '@/src/data/events';
import { pageMeta } from '@/src/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Agenda de festivales y escapadas en Uruguay',
  description: 'Festivales, fechas clave, viñedos, gastronomía y autos clásicos para escaparte en auto a la costa y el interior todo el año.',
  path: '/eventos',
});

type Props = { searchParams: Promise<{ categoria?: string | string[] }> };

export default async function EventsPage({ searchParams }: Props) {
  const { categoria } = await searchParams;
  const active = typeof categoria === 'string' && categoria in eventCategories ? categoria : '';
  const list = events.filter((e) => !active || e.category === active);
  const chip = (on: boolean) => `shrink-0 rounded-full border px-4 py-2.5 text-xs font-medium ${on ? 'border-primary bg-primary text-white' : 'border-border bg-white'}`;

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 md:px-6 pt-20 pb-14">
        <p className="text-xs uppercase tracking-widest text-muted font-semibold">Todo el año</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-primary">Agenda de festivales y fechas clave</h1>
        <p className="mt-2 max-w-2xl text-muted">Motivos para salir en auto a la costa y el interior. Las fechas son aproximadas: confirmalas con el organizador.</p>
        <p className="mt-4 max-w-2xl rounded-2xl bg-surface p-4 text-sm">
          Magellan únicamente difunde el evento y conecta con el organizador. La venta de tickets, reservas gastronómicas y
          acuerdos de alojamiento se realizan directamente entre las partes.
        </p>

        <nav aria-label="Categorías" className="mt-4 -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0 [scrollbar-width:none]">
          <Link href="/eventos" aria-current={!active ? 'page' : undefined} className={chip(!active)}>Todos</Link>
          {Object.entries(eventCategories).map(([key, label]) => (
            <Link key={key} href={`/eventos?categoria=${key}`} aria-current={active === key ? 'page' : undefined} className={chip(active === key)}>{label}</Link>
          ))}
        </nav>

        <ul className="mt-4 md:mt-6 grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((e) => (
            <li key={e.name} className="flex flex-col rounded-3xl bg-white p-4 md:p-6 shadow-[0_20px_50px_rgba(15,41,66,0.10)]">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary">{eventCategories[e.category]}</p>
              <h2 className="mt-2 text-lg font-semibold tracking-tight text-primary">{e.name}</h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                <li className="flex gap-2"><CalendarDays className="mt-0.5 w-4 h-4 shrink-0 text-secondary" aria-hidden="true" />{e.when}</li>
                <li className="flex gap-2"><MapPin className="mt-0.5 w-4 h-4 shrink-0 text-secondary" aria-hidden="true" />{e.place}</li>
                <li className="flex gap-2"><Car className="mt-0.5 w-4 h-4 shrink-0 text-secondary" aria-hidden="true" />En auto desde Montevideo: {e.drive}</li>
              </ul>
              <p className="mt-3 mb-4 text-sm text-muted">{e.description}</p>
              <div className="mt-auto flex flex-col gap-2">
                {e.url && (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" className="btn rounded-full bg-accent-cta px-5 py-3 text-center text-sm font-semibold text-white">
                    Ir al evento / Tickets →
                  </a>
                )}
                <Link href={`/properties?department=${encodeURIComponent(e.department)}`} className="btn rounded-full border border-primary px-5 py-3 text-center text-sm font-semibold text-primary">
                  Ver propiedades cerca →
                </Link>
              </div>
            </li>
          ))}
        </ul>
        {!list.length && (
          <p className="mt-4 rounded-2xl bg-surface p-4 text-sm">Todavía no hay eventos en esta categoría.</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
