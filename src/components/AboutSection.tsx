import { ArrowUpRight } from 'lucide-react';

/** "Quiénes somos". On the homepage (desktop) and on the contact page. */
export default function AboutSection({ className = '' }: { className?: string }) {
  return (
    <section id="vision" className={`scroll-mt-16 bg-white py-20 md:py-32 px-[max(1.5rem,calc(50%-38.5rem))] ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="space-y-6">
          <h2 className="text-xs uppercase tracking-widest text-[#515154] font-semibold">Quiénes somos</h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">
            Una inmobiliaria boutique dedicada a Punta del Este.
          </p>
          <p className="text-[#515154] font-light leading-relaxed">
            Magellan alquila una colección pequeña y cuidadosamente elegida de residencias de
            autor, de Punta del Este a José Ignacio. Trabajamos con un número limitado de
            clientes a la vez, para dedicar toda nuestra atención a cada estadía.
          </p>
          <p className="text-[#515154] font-light leading-relaxed">
            Nuestro equipo combina un profundo conocimiento local con pasión por el diseño, y
            acompaña a cada huésped en todos los pasos con discreción, precisión y cuidado.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 text-sm font-medium text-[#1D1D1F] hover:text-[#515154] transition-colors"
          >
            <span>Contáctenos</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
        <div
          className="aspect-square rounded-2xl bg-cover bg-center bg-[#E5E5EA]"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop)',
          }}
        />
      </div>
    </section>
  );
}
