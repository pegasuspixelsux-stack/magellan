import Link from 'next/link';
import { PublicHeader } from '@/src/components/PublicChrome';
import SiteFooter from '@/src/components/SiteFooter';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 md:px-6 pt-28 pb-16">
        <h1 className="text-3xl font-semibold tracking-tight text-primary">No encontramos esta página</h1>
        <p className="mt-2 text-muted">Puede que el enlace haya cambiado.</p>
        <Link href="/properties" className="btn mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white">
          Ver propiedades
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
