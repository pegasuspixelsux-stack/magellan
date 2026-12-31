import type { Metadata } from 'next';
import { pageMeta } from '@/src/lib/seo';
import ContactSection from '@/src/components/ContactSection';
import { PublicHeader } from '@/src/components/PublicChrome';
import SiteFooter from '@/src/components/SiteFooter';

export const metadata: Metadata = pageMeta({
  title: 'Contacto',
  description: 'Escribinos para consultar o para publicar tu propiedad o servicio en Magellan.',
  path: '/contacto',
});

export default function ContactPage() {

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <PublicHeader />
      <main className="folder-stack overflow-x-clip pt-16">
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
