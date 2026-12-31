import type { Metadata } from 'next';
import { fallbackProperties, loadHomeData } from '@/src/lib/homeData';
import AboutSection from '@/src/components/AboutSection';
import ContactSection from '@/src/components/ContactSection';
import TeamSection from '@/src/components/TeamSection';
import { PublicHeader } from '@/src/components/PublicChrome';
import SiteFooter from '@/src/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Contacto | Magellan',
  description: 'Quiénes somos y cómo contactarnos.',
};

// Rebuilt at most once a minute, like the homepage.
export const revalidate = 60;

export default async function ContactPage() {
  const { properties } = await loadHomeData();

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] font-sans antialiased">
      <PublicHeader />
      <main className="pt-16">
        <AboutSection />
        <TeamSection />
        <ContactSection properties={properties.length ? properties : fallbackProperties} />
      </main>
      <SiteFooter />
    </div>
  );
}
