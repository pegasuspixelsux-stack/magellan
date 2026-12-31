import type { Metadata } from 'next';
import { pageMeta } from '@/src/lib/seo';
import Link from 'next/link';
import AboutSection from '@/src/components/AboutSection';
import { PublicHeader } from '@/src/components/PublicChrome';
import QualityBlock from '@/src/components/QualityBlock';
import SiteFooter from '@/src/components/SiteFooter';
import TeamSection from '@/src/components/TeamSection';

export const metadata: Metadata = pageMeta({
  title: 'Sobre Magellan — Calidad y acceso para todos',
  description: 'Conectamos viajeros con propietarios en la costa uruguaya, campo y estancias turísticas sin comisiones abusivas.',
  path: '/nosotros',
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <PublicHeader />
      <main className="folder-stack overflow-x-clip pt-16">
        <div className="max-w-3xl mx-auto px-6 py-12">
          <h1 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Nosotros</h1>
          <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight mb-8">Publicamos. Vos gestionás.</p>
          <QualityBlock />
          <p className="mt-8 flex flex-wrap gap-4 text-sm">
            <Link href="/como-publicar" className="text-secondary underline">Cómo publicar tu propiedad</Link>
            <Link href="/terminos" className="text-secondary underline">Términos y condiciones</Link>
            <Link href="/contacto" className="text-secondary underline">Contacto</Link>
          </p>
        </div>
        <AboutSection />
        <TeamSection />
      </main>
      <SiteFooter />
    </div>
  );
}
