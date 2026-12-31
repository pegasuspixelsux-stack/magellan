const linkClass = 'hover:text-white transition-colors';

// lucide-react has no brand icons, so these are drawn here.
const socialLinks = [
  { name: 'Instagram', icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></> },
  { name: 'Facebook', icon: <path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" /> },
  { name: 'WhatsApp', icon: <><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5z" /><path d="M9 8.5c0 4 2.500 6.500 6.500 6.500l1-1.500-2-1-1 1c-1.200-.500-2-1.300-2.500-2.500l1-1-1-2z" /></> },
];

// Every public page, and the homepage sections that exist on both phones and desktop.
const columns = [
  {
    title: 'Explorar',
    links: [
      ['Inicio', '/'],
      ['Todas las propiedades', '/properties'],
      ['Destacados', '/#destacados'],
      ['Escapadas en auto', '/#cerca'],
      ['Elegí tu escapada', '/#experiencias'],
      ['Escapadas todo el año', '/#temporada'],
      ['Agenda de eventos', '/eventos'],
    ],
  },
  {
    title: 'Propietarios',
    links: [
      ['Cómo publicar y planes', '/como-publicar'],
      ['Manual del propietario', '/manual-del-propietario'],
      ['Panel de propietario', '/panel'],
      ['Directorio de Servicios', '/servicios'],
      ['Asesores Independientes', '/servicios#asesores'],
      ['Propiedades para asesores', '/properties?modo=asesores'],
    ],
  },
  {
    title: 'Magellan',
    links: [
      ['Quiénes somos', '/nosotros'],
      ['Nuestro equipo', '/nosotros#team'],
      ['Contacto', '/contacto#contact'],
      ['Términos y condiciones', '/terminos'],
      ['Créditos de fotos', '/images/CREDITS.txt'],
      ['Administración', '/admin/login'],
    ],
  },
  {
    title: 'Zonas',
    links: [
      ['José Ignacio', '/properties?q=José Ignacio'],
      ['La Barra', '/properties?q=La Barra'],
      ['Manantiales', '/properties?q=Manantiales'],
      ['Punta Ballena', '/properties?q=Punta Ballena'],
      ['Canelones', '/properties?department=Canelones'],
      ['Maldonado', '/properties?department=Maldonado'],
      ['Rocha', '/properties?department=Rocha'],
    ],
  },
];

/** The site footer, shared by every public page. */
export default function SiteFooter() {
  return (
    <footer className="bg-[#0F2942] text-background py-5 md:py-20 px-4 md:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-[1.4fr_repeat(4,1fr)] gap-x-4 gap-y-6 md:gap-12 mb-8 md:mb-16">
        <div className="col-span-2 md:col-span-1 space-y-2 md:space-y-4">
          <span className="text-lg font-semibold tracking-tight text-white">Magellan.</span>
          <p className="text-xs text-white/60 leading-relaxed font-light">
            Alquileres en la costa y el campo de Uruguay, por día, semana o mes.
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="space-y-2 md:space-y-4">
            <p className="text-xs uppercase tracking-widest text-white/50 font-semibold">{column.title}</p>
            <ul className="space-y-2.5 text-xs text-white/80 font-light">
              {column.links.map(([label, href]) => (
                // Plain anchors, so links to a section of the current page always scroll to it.
                <li key={label}><a href={href} className={linkClass}>{label}</a></li>
              ))}
            </ul>
          </nav>
        ))}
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

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-4 md:pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/40 font-light">
        <p>&copy; {new Date().getFullYear()} Magellan. Todos los derechos reservados.</p>
        <p className="mt-2 md:mt-0">Diseño por Pegasus Pixels</p>
      </div>
    </footer>
  );
}
