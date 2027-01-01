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
    <footer className="border-t border-neutral-200 bg-background py-10 text-xs md:py-16">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-8">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="mb-3 font-semibold uppercase tracking-widest text-neutral-500">{column.title}</p>
              <ul className="space-y-2.5 text-primary">
                {column.links.map(([label, href]) => (
                  <li key={label}><a href={href} className="hover:underline">{label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-neutral-200 pt-5 text-neutral-500 md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} Magellan. Todos los derechos reservados.</p>
          <p>Diseño por Pegasus Pixels</p>
        </div>
      </div>
    </footer>
  );
}
