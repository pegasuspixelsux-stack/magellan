import type { Metadata } from 'next';
import { pageMeta } from '@/src/lib/seo';
import { fallbackProperties, loadHomeData } from '@/src/lib/homeData';
import ContactSection from '@/src/components/ContactSection';
import { PublicHeader } from '@/src/components/PublicChrome';
import SiteFooter from '@/src/components/SiteFooter';

export const metadata: Metadata = pageMeta({
  title: 'Contacto',
  description: 'Escribinos para consultar o para publicar tu propiedad o servicio en Magellan.',
  path: '/contacto',
});

// Rebuilt at most once a minute, like the homepage.
export const revalidate = 60;

export default async function ContactPage() {
  const { properties } = await loadHomeData();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <PublicHeader />
      <main className="pt-16">
        <ContactSection properties={properties.length ? properties : fallbackProperties} />
      </main>
      <SiteFooter />
    </div>
  );
}
