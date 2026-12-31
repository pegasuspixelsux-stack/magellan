import type { MetadataRoute } from 'next';
import { propertyPath, SITE_URL } from '@/src/lib/seo';
import { getActiveProperties } from '@/src/services/dbService';

export const revalidate = 3600;

const pages = [
  ['/', 1, 'daily'],
  ['/como-publicar', 0.8, 'weekly'],
  ['/servicios', 0.8, 'daily'],
  ['/eventos', 0.7, 'weekly'],
  ['/properties', 0.8, 'daily'],
  ['/manual-del-propietario', 0.7, 'monthly'],
  ['/nosotros', 0.6, 'monthly'],
  ['/contacto', 0.5, 'monthly'],
  ['/terminos', 0.4, 'monthly'],
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  // A database failure still leaves the static pages listed.
  const properties = await getActiveProperties().catch((err) => {
    console.error('Sitemap: could not load properties', err);
    return [];
  });
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority })),
    ...properties.map((p) => ({
      url: `${SITE_URL}${propertyPath(p)}`,
      lastModified: new Date(p.calendarUpdatedAt || p.updatedAt || now),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];
}
