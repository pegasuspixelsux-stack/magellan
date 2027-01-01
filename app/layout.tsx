import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { jsonLd, SITE_TITLE, SITE_URL } from "@/src/lib/seo";
import MotionProvider from "@/src/components/MotionProvider";
import BottomNav from "@/src/components/BottomNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Colours the phone's status bar and browser bar above the navigation. */
export const viewport: Viewport = { themeColor: "#163A4D" };

// Each page sets its own canonical: one here would be inherited and point every page at the home.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Magellan — Plataforma para alquileres temporarios en la costa uruguaya', template: '%s | Magellan' },
  description: 'Plataforma 100% digital para alquileres temporarios en la costa uruguaya, campo y estancias turísticas. Escapadas cortas y vacaciones sin comisiones ni intermediarios.',
  keywords: [
    'alquileres temporarios costa uruguaya',
    'alquileres Uruguay sin comisiones',
    'escapadas fin de semana Uruguay',
    'estancias turísticas Uruguay',
    'chacras turísticas Uruguay',
    'casas en la playa Uruguay',
    'alquileres Maldonado Rocha Canelones',
    'alquileres Punta del Este',
    'alquileres La Paloma',
    'alquileres Punta del Diablo',
    'alquileres Colonia',
    'viñedos Uruguay',
    'Magellan',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_UY',
    siteName: 'Magellan',
    title: SITE_TITLE,
    description: 'Encontrá casas en la playa, chacras y estancias turísticas en la costa uruguaya. Trato directo con el propietario y 0% comisión.',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: 'Encontrá casas en la playa, chacras y estancias turísticas en la costa uruguaya. Trato directo con el propietario y 0% comisión.', images: ['/og.png'] },
  robots: { index: true, follow: true },
};

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Magellan',
  url: SITE_URL,
  inLanguage: 'es-UY',
  description: 'Alquileres temporarios en la costa uruguaya, campo y estancias turísticas, con trato directo con el propietario.',
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-UY"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(website)} />
        <MotionProvider>{children}</MotionProvider>
        <BottomNav />
      </body>
    </html>
  );
}
