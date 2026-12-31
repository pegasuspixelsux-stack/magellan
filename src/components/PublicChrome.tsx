import Link from 'next/link';
import MobileMenu from './MobileMenu';

/** Slim site header for public pages beyond the homepage (matches the homepage nav). */
export function PublicHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg tracking-tight text-primary">
          Magellan.
        </Link>
        <nav className="hidden md:flex items-center space-x-8 text-sm text-muted">
          <Link href="/properties" className="hover:text-foreground transition-colors">Propiedades</Link>
          <Link href="/nosotros" className="hover:text-foreground transition-colors">Nosotros</Link>
          <Link href="/contacto#contact" className="hover:text-foreground transition-colors">Contacto</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/contacto#contact"
            className="bg-primary text-white text-xs font-medium px-4 py-2 rounded-full hover:bg-primary/90 transition-all"
          >
            Consulta privada
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
