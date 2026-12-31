import type { MetadataRoute } from 'next';
import { SITE_TITLE } from '@/src/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_TITLE,
    short_name: 'Magellan',
    lang: 'es-UY',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF9F7',
    theme_color: '#163A4D',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
