'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { fallbackProperties, type HomeProperty } from '@/src/lib/homeData';
import { whatsappUrl } from '@/src/utils/format';
import { zones } from '@/src/lib/zones';
import MobileMenu from '@/src/components/MobileMenu';
import SiteFooter from '@/src/components/SiteFooter';
import SubscribeForm from '@/src/components/SubscribeForm';
import HomeHero from '@/src/components/HomeHero';
import HomeShowcase from '@/src/components/HomeShowcase';
import { OverlayCard, Section, card, grid, surface } from '@/src/components/HomeUi';
import { Home, Key, MessageCircle, Sparkles, Star } from 'lucide-react';

// --- HIGHLIGHT BOXES ---
const highlightBoxes = [
  { icon: Home, title: "Casas únicas", text: "Cada uno de nuestros 2.300 alquileres vacacionales es elegido por su singularidad, con alma y carácter." },
  { icon: Sparkles, title: "Estadías a medida", text: "Desde los servicios cotidianos hasta experiencias únicas en la vida, personalizamos cada detalle de su estadía." },
  { icon: Key, title: "Un concierge local", text: "En 50 destinos soñados, nuestros equipos le abren las puertas a lugares sumamente exclusivos." },
];

// --- AWARDS ---
// Placeholders, labelled as examples on screen. Replace with awards actually received before going live.
const awards = [
  { name: 'Tripadvisor', logo: '/images/Tripadvisor_Logo.svg' },
  { name: 'Yelp', logo: '/images/Yelp_Logo.svg' },
];

// --- REVIEWS ---
// Placeholders, labelled as examples on screen. Replace with real client reviews before going live.
const reviews = [
  { id: 1, text: "Aquí irá la opinión de un cliente sobre su estadía de fin de semana.", author: "Nombre del cliente" },
  { id: 2, text: "Aquí irá la opinión de un cliente sobre sus vacaciones de una semana.", author: "Nombre del cliente" },
  { id: 3, text: "Aquí irá la opinión de un cliente sobre su estadía de un mes.", author: "Nombre del cliente" },
];

// --- FAQS ---
// Draft answers: confirm they match how the business works.
const faqs = [
  { question: "¿Puedo alquilar por día, semana o mes?", answer: "Sí. Cada propietario fija sus opciones: consúltele las fechas desde la ficha." },
  { question: "¿Cómo solicito una estadía?", answer: "Envíe una solicitud desde la ficha con sus fechas y la cantidad de huéspedes. No es una reserva: no es válida hasta que el propietario la confirme." },
  { question: "¿Se pide seña o depósito?", answer: "Depende de cada propietario. Consúltele las condiciones antes de confirmar." },
  { question: "¿Qué incluye el precio?", answer: "Varía según la propiedad. La ficha indica los servicios incluidos; confirme los detalles con el propietario." },
  { question: "Tengo una propiedad, ¿puedo publicarla?", answer: "Sí. Escríbanos y conversemos sobre cómo publicar su casa o apartamento." },
  { question: "¿Cuándo conviene viajar?", answer: "De diciembre a febrero es la temporada alta, con playas y pueblos llenos de vida. En primavera y otoño hay más calma, ideal para descansar." },
  { question: "¿Qué debo confirmar antes de llegar?", answer: "El horario de entrada, cómo recibir las llaves y qué incluye la propiedad, como ropa de cama, limpieza o internet." },
  {
    question: "¿Dónde están nuestras villas en Uruguay?",
    answer: zones.map((zone, i) => (
      <span key={zone.name}>
        {i > 0 && ' · '}
        <a href={`/properties?q=${encodeURIComponent(zone.search)}`} className="text-secondary underline underline-offset-2">{zone.name}</a>
      </span>
    )),
  },
  { question: "¿Magellan responde consultas sobre una propiedad?", answer: "No. Las preguntas y las reservas las responde el propietario. Magellan solo publica el anuncio." },
];

const whatsappHref = whatsappUrl(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '', 'Hola, tengo una consulta sobre Magellan.');

export default function MagellanWebHome({
  initialProperties = [],
  highlights = [],
}: {
  /** Active properties loaded on the server; the built-in samples show if there are none. */
  initialProperties?: HomeProperty[];
  highlights?: HomeProperty[];
}) {
  // Over the photo the bar is a fade from the phone's frame color; once scrolling it turns solid.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const zoneCount = (search: string) => {
    const n = initialProperties.filter((p) => p.location.toLowerCase().includes(search.toLowerCase())).length;
    return n === 0 ? 'Próximamente' : `${n} ${n === 1 ? 'propiedad' : 'propiedades'}`;
  };
  return (
    <div className="min-h-screen overflow-x-hidden bg-background [--background:#F5F5F7] [--card:#FFFFFF] font-sans text-foreground antialiased selection:bg-primary selection:text-white">
      <header className={`fixed left-0 right-0 top-0 z-[100] text-white md:border-b md:border-neutral-200 md:bg-white md:bg-none md:text-primary ${scrolled ? 'bg-primary' : 'bg-gradient-to-b from-primary via-primary/70 to-transparent'}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <span className="text-lg font-semibold tracking-tight">Magellan.</span>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link href="/properties">Propiedades</Link>
            <Link href="/nosotros">Nosotros</Link>
            <Link href="/contacto#contact">Contacto</Link>
          </nav>
          <div className="flex items-center gap-4">
            <a href="/contacto#contact" className="rounded-full bg-white px-4 py-2 text-xs font-medium text-primary md:bg-primary md:text-white">Consulta privada</a>
            <MobileMenu />
          </div>
        </div>
      </header>

      <HomeHero />
      <HomeShowcase properties={highlights.length ? highlights : fallbackProperties.slice(0, 6)} listings={initialProperties} />

      <Section title="Zonas exclusivas de la costa" subtitle="De los pueblos de faro y dunas a la rambla de Punta del Este.">
        <div className={grid}>
          {zones.filter((z) => !z.more).map((zone) => (
            <OverlayCard key={zone.name} href={`/properties?q=${encodeURIComponent(zone.search)}`} image={zone.image ?? '/images/punta-del-este.jpg'} eyebrow={zoneCount(zone.search)} title={zone.name} text={zone.short ?? zone.department} />
          ))}
        </div>
      </Section>

      <Section title="Cómo alquilar" subtitle="Una opción para cada estadía.">
        <div className={grid}>
          {highlightBoxes.map((box) => (
            <a key={box.title} href="/properties" className={`${card} block p-4 md:p-5`}>
              <box.icon className="mb-3 h-8 w-8 text-secondary" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-lg font-semibold tracking-tight text-[#163A4D]">{box.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-500">{box.text}</p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <figure className={`${card} relative flex min-h-[34rem] flex-col justify-between gap-10 p-5 text-white md:min-h-[36rem] md:p-8`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/punta-del-este.jpg" alt="Vista aérea de la península de Punta del Este al atardecer" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 to-black/85" />
          <h2 className="relative max-w-xl text-2xl font-semibold tracking-tight md:text-3xl">
            <a href="/properties" className="after:absolute after:inset-0">El lujo de unas vacaciones en Uruguay</a>
          </h2>
          <figcaption className="relative max-w-2xl leading-relaxed">
            <p>Playas abiertas, sierras, viñedos, pueblos con historia y una mesa que se disfruta sin apuro. En Uruguay, cada rincón tiene algo propio.</p>
            <details className="group relative z-10 mt-3">
              <summary className="cursor-pointer list-none text-sm font-medium underline underline-offset-4 [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Leer más</span>
                <span className="hidden group-open:inline">Leer menos</span>
              </summary>
              <div className="mt-3 space-y-3">
                <p>Alójese en José Ignacio o Punta del Este para vivir el mar con estilo, o en las sierras de Maldonado para visitar bodegas y estar en plena naturaleza. En Rocha, La Pedrera y Punta del Diablo conservan su aire de pueblo costero, con playas amplias y atardeceres largos. Y Colonia del Sacramento invita a caminar entre calles empedradas junto al Río de la Plata.</p>
                <p>Ya sea una escapada en familia, unos días en pareja o una ocasión especial, le ayudamos a encontrar la casa indicada para usted y los suyos.</p>
              </div>
            </details>
            <p className="relative z-10 mt-3 text-[10px] text-white/80">
              Foto:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Punta_del_Este_in_amazing_colors.jpg" target="_blank" rel="noopener noreferrer" className="underline">Jimmy Baikovicius</a>
              , <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY-SA 2.0</a>
            </p>
          </figcaption>
        </figure>
      </Section>

      <Section title="¿Dudas sobre Magellan?" subtitle="Las consultas sobre una propiedad van a su propietario.">
        <div className={`${card} relative p-4 md:p-5`}>
          <p className="text-neutral-500">Respondemos sobre la plataforma y cómo publicar.</p>
          <div className="mt-5 flex flex-wrap gap-5">
            <a href="/contacto#contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white after:absolute after:inset-0">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enviar consulta
            </a>
            {/* Uses NEXT_PUBLIC_WHATSAPP_NUMBER; hidden until that number is set. */}
            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn relative z-10 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-[#0B2E17]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Conectar por WhatsApp
              </a>
            )}
          </div>
        </div>
      </Section>

      <Section title="Todos los destinos">
        <ul className="grid grid-cols-2 gap-x-5 sm:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
          {zones.map((zone) => (
            <li key={zone.name}>
              <a href={`/properties?q=${encodeURIComponent(zone.search)}`} className="block py-2.5 text-sm font-medium text-primary hover:underline">{zone.name}</a>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Lo que dicen nuestros huéspedes" subtitle="Reseñas de Google">
        <div className={grid}>
          {reviews.map((review) => (
            <figure key={review.id} className={`${surface} flex flex-col justify-between gap-4 p-4 md:p-5`}>
              <div className="flex items-center gap-3">
                <span className="flex gap-0.5" role="img" aria-label="5 de 5 estrellas">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-4 w-4 fill-[#FBBC04] text-[#FBBC04]" aria-hidden="true" />
                  ))}
                </span>
                <span className="text-xs font-semibold text-neutral-500">Ejemplo</span>
              </div>
              <blockquote className="leading-relaxed">{review.text}</blockquote>
              <figcaption className="text-sm font-semibold">{review.author}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Preguntas frecuentes" subtitle="Antes de solicitar.">
        <div className="w-full">
          {faqs.map((faq) => (
            <details key={faq.question} className="group w-full border-b border-neutral-200">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span aria-hidden="true" className="text-lg font-light text-neutral-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-neutral-500">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section title="Suscríbase" subtitle="Reciba nuevas propiedades y novedades por correo.">
        <div className={`${surface} p-4 md:p-5`}>
          <SubscribeForm />
        </div>
      </Section>

      <Section title="Reconocimientos" subtitle="Certificaciones y premios que respaldan nuestro trabajo.">
        <ul className="grid grid-cols-2 gap-5 md:gap-8 lg:grid-cols-3">
          {awards.map((award) => (
            <li key={award.name} className="flex flex-col items-center gap-3 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={award.logo} alt={award.name} className="h-10 w-full object-contain" />
              <span className="text-[11px] text-neutral-500">Ejemplo</span>
            </li>
          ))}
        </ul>
      </Section>

      <SiteFooter />
    </div>
  );
}
