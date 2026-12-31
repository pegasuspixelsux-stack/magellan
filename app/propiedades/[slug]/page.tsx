import { rentalPrice } from '@/src/lib/searchOptions';
import { cache } from 'react';
import type { Metadata } from 'next';
import { MapPin } from 'lucide-react';
import { notFound, permanentRedirect } from 'next/navigation';
import { driveLabel } from '@/src/lib/travel';
import { idFromSlug, jsonLd, pageMeta, propertyPath, SITE_URL } from '@/src/lib/seo';
import { getProperty, getSimilarProperties } from '@/src/services/dbService';
import type { Property } from '@/src/types/firestore';
import { formatPriceWithCode, typeLabels } from '@/src/utils/format';
import { IK, ikUrl } from '@/src/utils/imagekit';
import PropertyGallery from '@/src/components/PropertyGallery';
import PropertySpecs from '@/src/components/PropertySpecs';
import PropertyContactCard from '@/src/components/PropertyContactCard';
import AvailabilityCalendar from '@/src/components/AvailabilityCalendar';
import TripDetails from '@/src/components/TripDetails';
import CalendarFreshness from '@/src/components/CalendarFreshness';
import PropertyEngagement from '@/src/components/PropertyEngagement';
import PropertyReviews from '@/src/components/PropertyReviews';
import { getReviews } from '@/src/services/reviewService';
import HouseRules from '@/src/components/HouseRules';
import PropertyFeatures from '@/src/components/PropertyFeatures';
import PropertyLocation from '@/src/components/PropertyLocation';
import ListingNotices from '@/src/components/ListingNotices';
import { PublicHeader } from '@/src/components/PublicChrome';
import RecentlyViewed from '@/src/components/RecentlyViewed';
import SimilarProperties from '@/src/components/SimilarProperties';
import SiteFooter from '@/src/components/SiteFooter';

type Props = { params: Promise<{ slug: string }> };

// Shared by generateMetadata and the page so the property is only fetched once per request.
// Only `active` properties are publicly readable: Firestore rejects reads of anything else,
// which we treat the same as "not found".
const loadProperty = cache(async (id: string): Promise<Property | null> => {
  try {
    const property = await getProperty(id);
    return property && property.status === 'active' ? property : null;
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = await loadProperty(idFromSlug(slug));
  if (!property) {
    return { title: 'Propiedad no encontrada', robots: { index: false, follow: false } };
  }

  const place = [property.location.neighborhood || property.location.city, property.location.state].filter(Boolean).join(', ');
  const description = [
    `${property.experienceCategory ?? typeLabels[property.type]} en ${place}`,
    property.driveTimeMvd && driveLabel(property.driveTimeMvd, 'Montevideo'),
    `${property.specs.bedrooms} dormitorios y ${property.specs.bathrooms} baños`,
    'Trato directo con el propietario, sin comisiones',
  ].filter(Boolean).join('. ') + '.';

  return pageMeta({
    title: `${property.title} en ${property.location.neighborhood || property.location.city}`,
    description,
    path: propertyPath(property),
    image: property.photos[0] ? ikUrl(property.photos[0].url, IK.og) : undefined,
  });
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const property = await loadProperty(idFromSlug(slug));
  if (!property) notFound();
  // One address per listing: old or renamed links move to the current one.
  if (`/propiedades/${slug}` !== propertyPath(property)) permanentRedirect(propertyPath(property));

  const listingData = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: property.title,
    url: `${SITE_URL}${propertyPath(property)}`,
    description: property.description || undefined,
    image: property.photos[0] ? ikUrl(property.photos[0].url, IK.og) : undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.location.neighborhood || property.location.city,
      addressRegion: property.location.state,
      addressCountry: 'UY',
    },
    priceRange: rentalPrice(property.specs),
  };

  // A failure here must never break the page, so fall back to no suggestions.
  const similar = await getSimilarProperties(property).catch(() => []);
  const reviews = await getReviews(property.id).catch(() => []);
  const price = rentalPrice(property.specs) ?? formatPriceWithCode(property.price, property.currency);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white font-sans antialiased">
      <PublicHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(listingData)} />

      <PropertyGallery photos={property.photos} title={property.title}>
        <p className="flex flex-wrap items-center gap-x-2 text-white/80 text-sm font-medium tracking-wide uppercase mb-2 md:mb-3">
          <MapPin className="w-4 h-4" />
          <span>{[property.location.neighborhood, property.location.city].filter(Boolean).join(', ') || property.location.country}</span>
          <span aria-hidden="true" className="text-white/40">·</span>
          <span className="text-white">{price}</span>
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">{property.title}</h1>
      </PropertyGallery>

      <main className="max-w-7xl mx-auto px-3 md:px-6 py-8 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-10 lg:gap-12 items-start">
          <div className="slide-children lg:col-span-2 space-y-5 md:space-y-10 min-w-0">
            <PropertySpecs property={property} showHeader={false} />

            {property.description && (
              <section aria-label="Sobre esta propiedad">
                <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-2 md:mb-4">Sobre esta propiedad</h2>
                <p className="text-muted font-light leading-relaxed whitespace-pre-line max-w-2xl">
                  {property.description}
                </p>
              </section>
            )}

            <PropertyFeatures property={property} />
            <HouseRules property={property} />
            <TripDetails property={property} />

            <section aria-label="Disponibilidad" className="max-w-sm">
              <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-2 md:mb-4">Disponibilidad</h2>
              {property.calendarUpdatedAt ? (
                <div className="mb-2 md:mb-3"><CalendarFreshness updatedAt={property.calendarUpdatedAt} /></div>
              ) : !property.bookedDates && (
                <p className="mb-2 md:mb-3 bg-surface p-2 md:p-3 text-sm">El propietario todavía no cargó su calendario. Consultale las fechas.</p>
              )}
              <AvailabilityCalendar booked={property.bookedDates ?? []} unknown={!property.bookedDates} />
              <p className="mt-2 text-xs text-muted">
                Calendario orientativo del propietario. No hay reservas en línea: enviás una solicitud y no es válida hasta
                que el propietario la confirme.
              </p>
            </section>

            <PropertyLocation property={property} />

            <PropertyReviews reviews={reviews} />
          </div>

          <div className="space-y-2 md:space-y-4">
            <PropertyEngagement propertyId={property.id} />
            <PropertyContactCard property={property} />
            <ListingNotices registrationNumber={property.registrationNumber} services={property.services} />
          </div>
        </div>
      </main>

      <SimilarProperties properties={similar} />
      <RecentlyViewed
        current={{
          id: property.id,
          href: propertyPath(property),
          title: property.title,
          place: [property.location.neighborhood, property.location.city].filter(Boolean).join(', '),
          price,
          image: property.photos[0] ? ikUrl(property.photos[0].url, IK.thumb) : undefined,
        }}
      />

      <SiteFooter />
    </div>
  );
}
