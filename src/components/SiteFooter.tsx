import Link from 'next/link';

const linkClass = 'hover:text-white transition-colors';

// lucide-react has no brand icons, so these are drawn here.
const socialLinks = [
  { name: 'Instagram', icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></> },
  { name: 'Facebook', icon: <path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" /> },
  { name: 'WhatsApp', icon: <><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5z" /><path d="M9 8.5c0 4 2.500 6.500 6.500 6.500l1-1.500-2-1-1 1c-1.200-.500-2-1.300-2.500-2.500l1-1-1-2z" /></> },
];

// Pages that do not exist yet point to "#".
const legalLinks = [
  { label: 'Cómo publicar', href: '/como-publicar' },
  { label: 'Directorio de Servicios', href: '/servicios' },
  { label: 'Agenda de eventos', href: '/eventos' },
  { label: 'Panel de propietario', href: '/panel' },
  { label: 'Términos y condiciones', href: '/terminos' },
  { label: 'Política de privacidad', href: '#' },
  { label: 'Gestionar cookies', href: '#' },
  { label: 'Mapa del sitio', href: '#' },
];

/** The four-column site footer, shared by the homepage and the property pages. */
export default function SiteFooter() {
  return (
    <footer className="bg-[#0F2942] text-background py-5 md:py-20 px-2 md:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-12 mb-8 md:mb-16">
        {/* Column 1: Brand */}
        <div className="space-y-2 md:space-y-4">
          <span className="text-lg font-semibold tracking-tight text-white">Magellan.</span>
          <p className="text-xs text-white/60 leading-relaxed font-light">
            Alquileres en la costa y el campo de Uruguay, por día, semana o mes.
          </p>
        </div>

        {/* Column 2: Portfolio */}
        <div className="space-y-2 md:space-y-4">
          <p className="text-xs uppercase tracking-widest text-white/40 font-semibold">Portafolio</p>
          <ul className="space-y-2.5 text-xs text-white/80 font-light">
            <li><Link href="/properties?q=José Ignacio" className={linkClass}>Residencias en José Ignacio</Link></li>
            <li><Link href="/properties?q=La Barra" className={linkClass}>Casas en La Barra</Link></li>
            <li><Link href="/properties?q=Manantiales" className={linkClass}>Chacras en Manantiales</Link></li>
            <li><Link href="/properties?q=Punta Ballena" className={linkClass}>Frente al mar en Punta Ballena</Link></li>
          </ul>
        </div>

        {/* Column 3: Company */}
        <div className="space-y-2 md:space-y-4">
          <p className="text-xs uppercase tracking-widest text-white/40 font-semibold">Empresa</p>
          <ul className="space-y-2.5 text-xs text-white/80 font-light">
            <li><Link href="/nosotros" className={linkClass}>Nuestra visión</Link></li>
            <li><Link href="/contacto#contact" className={linkClass}>Equipo asesor</Link></li>
            <li><Link href="/contacto#contact" className={linkClass}>Prensa y premios</Link></li>
            <li><Link href="/contacto#contact" className={linkClass}>Trabaje con nosotros</Link></li>
          </ul>
        </div>

        {/* Column 4: Legal & Notice */}
        <div className="space-y-2 md:space-y-4">
          <p className="text-xs uppercase tracking-widest text-white/40 font-semibold">Legal</p>
          <ul className="space-y-2.5 text-xs text-white/80 font-light">
            <li><Link href="/admin/login" className={linkClass}>Administración</Link></li>
          </ul>
        </div>
      </div>

      {/* Wordmark */}
      <div className="max-w-7xl mx-auto mb-8 md:mb-16 select-none" aria-hidden="true">
        <p className="text-[22vw] md:text-[18vw] lg:text-[14rem] leading-none font-semibold tracking-tighter text-white/25 text-center">
          Magellan
        </p>
      </div>

      {/* Language and social media, on opposite sides of one row */}
      <div className="max-w-7xl mx-auto py-3 md:py-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 md:gap-4 text-xs">
        {/* English is disabled until the site is translated. */}
        <select aria-label="Idioma" defaultValue="es" className="bg-primary border border-white/20 px-2 md:px-3 py-2 text-white">
          <option value="es">Español</option>
          <option value="en" disabled>English (próximamente)</option>
        </select>
        {/* Add the real profile addresses before going live. */}
        <ul className="flex gap-2 md:gap-3 text-white/80">
          {socialLinks.map(({ name, icon }) => (
            <li key={name}>
              <a href="#" aria-label={name} className={`flex w-10 h-10 items-center justify-center ${linkClass}`}>
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Legal links */}
      <ul className="max-w-7xl mx-auto py-3 md:py-6 border-t border-white/10 flex flex-wrap justify-center gap-x-3 md:gap-x-5 gap-y-2 md:gap-y-3 text-xs text-white/60">
        {legalLinks.map(({ label, href }) => (
          <li key={label}><Link href={href} className={linkClass}>{label}</Link></li>
        ))}
      </ul>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-4 md:pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/40 font-light">
        <p>&copy; {new Date().getFullYear()} Magellan. Todos los derechos reservados.</p>
        <p className="mt-2 md:mt-0">Diseño por Pegasus Pixels · <a href="/images/CREDITS.txt" className="text-secondary underline">Créditos de fotos</a></p>
      </div>
    </footer>
  );
}
