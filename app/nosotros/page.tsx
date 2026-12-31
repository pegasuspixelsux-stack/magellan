import type { Metadata } from 'next';
import Link from 'next/link';
import AboutSection from '@/src/components/AboutSection';
import { PublicHeader } from '@/src/components/PublicChrome';
import QualityBlock from '@/src/components/QualityBlock';
import SiteFooter from '@/src/components/SiteFooter';
import TeamSection from '@/src/components/TeamSection';

export const metadata: Metadata = {
  title: 'Nosotros | Magellan',
  description: 'Alquileres en Uruguay con trato directo entre viajeros y propietarios, para todos los presupuestos.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] font-sans antialiased">
      <PublicHeader />
      <main className="pt-16">
        <div className="max-w-3xl mx-auto px-6 py-12">
          <h1 className="text-xs uppercase tracking-widest text-[#515154] font-semibold mb-3">Nosotros</h1>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight mb-8">Publicamos. Vos gestionás.</p>
          <QualityBlock />
          <p className="mt-8 flex flex-wrap gap-4 text-sm">
            <Link href="/como-publicar" className="underline">Cómo publicar tu propiedad</Link>
            <Link href="/terminos" className="underline">Términos y condiciones</Link>
            <Link href="/contacto" className="underline">Contacto</Link>
          </p>
        </div>
        <AboutSection />
        <TeamSection />
      </main>
      <SiteFooter />
    </div>
  );
}
