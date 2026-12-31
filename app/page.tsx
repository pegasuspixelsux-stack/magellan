import type { Metadata } from 'next';
import HomePage from '@/src/components/HomePage';
import { pageMeta } from '@/src/lib/seo';
import { loadHomeData } from '@/src/lib/homeData';

// Rebuilt at most once a minute, so new or featured listings appear quickly
// without a database request for every visitor.
export const revalidate = 60;

export const metadata: Metadata = pageMeta({
  title: 'Magellan — Alquileres temporarios en la costa uruguaya, campo y estancias',
  description: 'Escapadas de fin de semana y vacaciones en la costa uruguaya, campo y estancias turísticas. Alquiler directo con el dueño, sin comisiones.',
  path: '/',
  absolute: true,
});

export default async function Page() {
  const { properties, slides, highlights } = await loadHomeData();
  return <HomePage initialProperties={properties} initialSlides={slides} highlights={highlights} />;
}
