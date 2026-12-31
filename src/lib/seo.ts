import type { Metadata } from 'next';

/** Public address of the site. Set NEXT_PUBLIC_SITE_URL when the own domain is connected. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://magellan-psi.vercel.app').replace(/\/+$/, '');

export const SITE_TITLE = 'Magellan — Alquileres temporarios en la costa uruguaya y campo';
const OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: SITE_TITLE };

/** "/propiedades/casa-en-jose-ignacio-<id>". The id is the part after the last hyphen. */
export function propertyPath({ id, title }: { id: string; title: string }): string {
  const words = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return `/propiedades/${words ? `${words.slice(0, 60).replace(/-+$/, '')}-` : ''}${id}`;
}

export const idFromSlug = (slug: string) => slug.slice(slug.lastIndexOf('-') + 1);

/** Title, description, canonical and social cards for one public page. */
export function pageMeta({ title, description, path, absolute = false, image }: { title: string; description: string; path: string; absolute?: boolean; image?: string }): Metadata {
  const images = [image ? { url: image, width: 1200, height: 630, alt: title } : OG_IMAGE];
  const social = absolute ? title : `${title} | Magellan`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'es_UY', siteName: 'Magellan', url: path, title: social, description, images },
    twitter: { card: 'summary_large_image', title: social, description, images: images.map((i) => i.url) },
  };
}

/** A JSON-LD block; "<" is escaped so listing text can never close the script tag. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });
