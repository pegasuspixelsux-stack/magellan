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

type Props = { searchParams: Promise<{ q?: string | string[]; advanced?: string | string[]; max?: string | string[]; min?: string | string[]; period?: string | string[]; type?: string | string[]; guests?: string | string[]; quick?: string | string[]; department?: string | string[]; category?: string | string[] }> };

export default async function PropertiesPage({ searchParams }: Props) {
  const { q, advanced, max, min, period, type, guests, quick, department, category } = await searchParams;
  const { properties } = await loadHomeData();
  const all = properties.length ? properties : fallbackProperties;
  // Spotlight the priciest listings; the inventory grid above already shows everything.
  const recommended = [...all]
    .sort((a, b) => (b.pricePerDayUsd ?? 0) - (a.pricePerDayUsd ?? 0))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <PublicHeader />
      <main className="pt-28 pb-32 px-6 max-w-7xl mx-auto">
        <div className="max-w-xl mb-10">
          <h1 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Propiedades</h1>
          <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Todas las propiedades</p>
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
      <RecommendedProperties properties={recommended} />
      <SiteFooter />
    </div>
  );
}
