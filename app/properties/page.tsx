import type { Metadata } from 'next';
import { pageMeta } from '@/src/lib/seo';
import { fallbackProperties, loadHomeData } from '@/src/lib/homeData';
import PropertiesList from '@/src/components/PropertiesList';
import { PublicHeader } from '@/src/components/PublicChrome';
import RecommendedProperties from '@/src/components/RecommendedProperties';
import SiteFooter from '@/src/components/SiteFooter';

export const metadata: Metadata = pageMeta({
  title: 'Propiedades en alquiler temporario',
  description: 'Casas, chacras y apartamentos en alquiler temporario en Uruguay. Filtrá por departamento, presupuesto y tiempo en auto desde Montevideo.',
  path: '/properties',
});

// Rebuilt at most once a minute, like the homepage.
export const revalidate = 60;

type Props = { searchParams: Promise<{ q?: string | string[]; advanced?: string | string[]; max?: string | string[]; min?: string | string[]; period?: string | string[]; type?: string | string[]; guests?: string | string[]; quick?: string | string[]; department?: string | string[]; category?: string | string[]; modo?: string | string[] }> };

export default async function PropertiesPage({ searchParams }: Props) {
  const { q, advanced, max, min, period, type, guests, quick, department, category, modo } = await searchParams;
  const { properties } = await loadHomeData();
  const everything = properties.length ? properties : fallbackProperties;
  // Advisors may only be shown listings whose owner opted in; everything else is excluded here.
  const advisors = modo === 'asesores';
  const all = advisors ? everything.filter((p) => p.availableForAdvisors === true) : everything;
  // Spotlight the priciest listings; the inventory grid above already shows everything.
  const recommended = [...all]
    .sort((a, b) => (b.pricePerDayUsd ?? 0) - (a.pricePerDayUsd ?? 0))
    .slice(0, 5);

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground font-sans antialiased">
      <PublicHeader />
      <main className="pt-20 pb-14 md:pt-28 md:pb-24">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6 mb-5 md:mb-10">
          <div className="max-w-xl">
          <h1 className="text-xs uppercase tracking-widest text-muted font-semibold mb-2 md:mb-3">Propiedades</h1>
          <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">{advisors ? 'Opciones para Asesores Independientes' : 'Todas las propiedades'}</p>
          {advisors && (
            <p className="mt-2 md:mt-4 bg-surface p-2 md:p-4 text-sm">
              Solo aparecen las propiedades cuyo propietario aceptó estar en este listado. Los asesores son terceros
              independientes: se contratan y se abonan directamente. Magellan no cobra comisiones ni interviene.{' '}
              {all.length === 0 && <strong>Todavía no hay propiedades incluidas. </strong>}
              <a href="/properties" className="text-secondary underline">Ver todas las propiedades</a>
            </p>
          )}
          </div>
        </div>
        <PropertiesList
          properties={all}
          initialQuery={typeof q === 'string' ? q : ''}
          initialFiltersOpen={advanced !== undefined}
          initialPeriod={typeof period === 'string' ? period : ''}
          initialMinPrice={Number(min) || 0}
          initialMaxPrice={Number(max) || 0}
          initialType={typeof type === 'string' ? type : ''}
          initialQuick={typeof quick === 'string' ? quick : ''}
          initialDepartment={typeof department === 'string' ? department : ''}
          initialCategory={typeof category === 'string' ? category : ''}
          initialGuests={Number(guests) || 0}
        />
      </main>
      {!advisors && <RecommendedProperties properties={recommended} />}
      <SiteFooter />
    </div>
  );
}
