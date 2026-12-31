import type { Metadata } from 'next';
import { pageMeta } from '@/src/lib/seo';
import Link from 'next/link';
import AdvisorList from '@/src/components/panel/AdvisorList';
import LegalPage, { LegalSection } from '@/src/components/LegalPage';

export const metadata: Metadata = pageMeta({
  title: 'Directorio de Servicios Locales para Alquileres',
  description: 'Proveedores independientes de limpieza, ropa blanca, piscinas, parques y empresas administradoras en la costa uruguaya y el interior.',
  path: '/servicios',
});

const categories = ['Limpieza', 'Ropa blanca', 'Piscinas', 'Jardinería y parques', 'Mantenimiento', 'Recepción'];
const empty = <p className="italic">Todavía no hay proveedores publicados en esta categoría.</p>;

export default function ServicesPage() {
  return (
    <LegalPage
      eyebrow="Servicios"
      title="Directorio de Servicios"
      intro="Proveedores locales independientes. Los contratás, pagás y coordinás directamente con ellos."
    >
      <section className="my-8 border-2 border-primary p-5 md:p-6">
        <span className="btn inline-block rounded-full bg-accent-cta px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">Destacado</span>
        <h2 className="mt-3 text-lg font-semibold tracking-tight text-primary">Empresas Administradoras (Gestión Integral)</h2>
        <div className="mt-3 space-y-3 text-sm text-muted leading-relaxed">
          <p>
            Empresas independientes que se encargan de la operación física y la gestión de propiedades para dueños que
            desean delegar.
          </p>
          <p>
            Pagan la misma tarifa fija de publicación en el directorio (USD 50 por mes). El acuerdo económico y operativo
            es estrictamente personal y directo entre el propietario y la empresa administradora. Magellan no participa,
            no cobra comisión ni responde por su servicio.
          </p>
          {empty}
        </div>
      </section>

      <LegalSection title="Asesores Independientes">
        <p>
          El servicio de asesoría para encontrar propiedad es brindado por personas independientes y se contrata y abona
          directamente entre el viajero y el asesor. Magellan no cobra comisiones ni interviene en dicho acuerdo.
        </p>
        <p><Link href="/properties?modo=asesores" className="text-secondary underline">Ver las propiedades incluidas para asesores</Link></p>
        <div id="asesores" className="scroll-mt-24"><AdvisorList /></div>
      </LegalSection>

      {categories.map((category) => (
        <LegalSection key={category} title={category}>
          {empty}
        </LegalSection>
      ))}

      <LegalSection title="¿Ofrecés un servicio?">
        <p>Publicá tu empresa por USD 50 por mes, sin comisiones.</p>
        <Link href="/contacto#contact" className="btn inline-block rounded-full bg-accent-cta hover:bg-accent-cta-hover text-white text-sm font-semibold px-6 py-3">
          Quiero publicar mi servicio
        </Link>
        <p><Link href="/terminos" className="text-secondary underline">Términos y condiciones</Link></p>
      </LegalSection>
    </LegalPage>
  );
}
