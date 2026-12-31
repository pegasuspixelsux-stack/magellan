import { Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/properties', label: 'Propiedades' },
  { href: '/eventos', label: 'Eventos' },
  { href: '/nosotros', label: 'Quiénes somos' },
  { href: '/contacto#contact', label: 'Contacto' },
];

/**
 * Burger menu for phones; place it inside the fixed site header.
 * A plain <details>, so it opens even before the page's JavaScript has loaded.
 */
export default function MobileMenu() {
  return (
    <details className="group md:hidden">
      <summary aria-label="Menú" className="flex w-10 h-10 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden">
        <Menu className="w-6 h-6 group-open:hidden" aria-hidden="true" />
        <X className="hidden w-6 h-6 group-open:block" aria-hidden="true" />
      </summary>
      <nav className="absolute left-0 right-0 top-16 bg-white text-foreground border-b border-border shadow-lg px-6 py-2">
        {links.map((link) => (
          // Full page loads, so the menu is closed again on arrival.
          <a key={link.href} href={link.href} className="block py-3 text-base">
            {link.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
