'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { fallbackProperties, type HeroSlide, type HomeProperty } from '@/src/lib/homeData';
import { typeLabels, whatsappUrl } from '@/src/utils/format';
import { quickFilters } from '@/src/lib/travel';
import { departments, zones } from '@/src/lib/zones';
import { periods, type Period } from '@/src/lib/searchOptions';
import AboutSection from '@/src/components/AboutSection';
import ContactSection from '@/src/components/ContactSection';
import MobileMenu from '@/src/components/MobileMenu';
import TeamSection from '@/src/components/TeamSection';
import SiteFooter from '@/src/components/SiteFooter';
import SubscribeForm from '@/src/components/SubscribeForm';
import RecommendedProperties from '@/src/components/RecommendedProperties';
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Search,
  Home,
  Key,
  TrendingUp,
  Compass,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';

// --- SERVICES ---
const services = [
  {
    icon: Key,
    title: "Búsqueda a medida",
    description: "Encontramos la casa indicada para sus fechas y nos ocupamos de la reserva de principio a fin.",
  },
  {
    icon: Home,
    title: "Asesoramiento a propietarios",
    description: "Fotografía, publicación y difusión de su propiedad para alquilarla.",
  },
  {
    icon: TrendingUp,
    title: "Precio de alquiler",
    description: "Le orientamos sobre cuánto pedir en verano y en invierno según la zona.",
  },
  {
    icon: Compass,
    title: "Visitas privadas",
    description: "Visitas coordinadas y personalizadas con un especialista que conoce cada propiedad en detalle.",
  },
  {
    icon: ShieldCheck,
    title: "Reserva segura",
    description: "Coordinamos las condiciones, la seña y la entrega de llaves.",
  },
  {
    icon: Sparkles,
    title: "Concierge durante la estadía",
    description: "Acompañamiento durante su estadía: limpieza, traslados y lo que vaya necesitando.",
  },
];

// --- MOBILE HIGHLIGHT BOXES ---
const highlightBoxes = [
  { icon: Home, title: "Casas únicas", text: "Cada uno de nuestros 2.300 alquileres vacacionales es elegido por su singularidad, con alma y carácter." },
  { icon: Sparkles, title: "Estadías a medida", text: "Desde los servicios cotidianos hasta experiencias únicas en la vida, personalizamos cada detalle de su estadía." },
  { icon: Key, title: "Un concierge local", text: "En 50 destinos soñados, nuestros equipos le abren las puertas a lugares sumamente exclusivos." },
];

// --- MOBILE AWARDS ---
// Placeholders, labelled as examples on screen. Replace with awards actually received before going live.
const awards = [
  { name: 'Tripadvisor', logo: '/images/Tripadvisor_Logo.svg' },
  { name: 'Yelp', logo: '/images/Yelp_Logo.svg' },
];

// --- MOBILE CATEGORY CARDS ---
const unsplash = (id: string) => `https://images.unsplash.com/${id}?q=80&w=800&auto=format&fit=crop`;
// Listings have no category field yet, so only Chacras and Condominios can narrow the results.
const categories = [
  { title: "Frente al mar", text: "Despierte con vista al océano.", href: "/properties", image: unsplash("photo-1613490493576-7fde63acd811") },
  { title: "Chacras", text: "Campo, verde y tranquilidad.", href: "/properties?q=Chacra", image: unsplash("photo-1600585154526-990dced4db0d") },
  { title: "Ciudad", text: "Cerca de todo, a pasos del centro.", href: "/properties", image: unsplash("photo-1600596542815-ffad4c1539a9") },
  { title: "Condominios de lujo", text: "Comodidad y servicios en el lugar.", href: "/properties?type=apartment", image: unsplash("photo-1600607687939-ce8a6c25118c") },
  { title: "Para la familia", text: "Espacio para disfrutar todos juntos.", href: "/properties", image: unsplash("photo-1600047509807-ba8f99d2cdde") },
];

// --- MOBILE REVIEWS ---
// Placeholders, labelled as examples on screen. Replace with real client reviews before going live.
const reviews = [
  { id: 1, text: "Aquí irá la opinión de un cliente sobre su estadía de fin de semana.", author: "Nombre del cliente" },
  { id: 2, text: "Aquí irá la opinión de un cliente sobre sus vacaciones de una semana.", author: "Nombre del cliente" },
  { id: 3, text: "Aquí irá la opinión de un cliente sobre su estadía de un mes.", author: "Nombre del cliente" },
];

// --- MOBILE FAQS ---
// Draft answers: confirm they match how the business works.
const faqs = [
  { question: "¿Puedo alquilar por día, semana o mes?", answer: "Sí. Consúltenos las fechas y le enviaremos las opciones disponibles." },
  { question: "¿Cómo hago una reserva?", answer: "Envíenos una consulta con sus fechas y la cantidad de huéspedes, y un asesor le confirmará la disponibilidad, el precio y las condiciones antes de reservar." },
  { question: "¿Se pide seña o depósito?", answer: "Las condiciones dependen de cada propiedad. Se las detallamos antes de confirmar." },
  { question: "¿Qué incluye el precio?", answer: "Varía según la propiedad. Le indicamos qué servicios están incluidos, como limpieza, ropa de cama o internet." },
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
  { question: "¿Qué hace su concierge personal?", answer: "Le ayudamos a organizar traslados, compras antes de su llegada, limpieza, chef a domicilio o reservas en restaurantes. Los servicios disponibles y su costo dependen de la propiedad y la fecha." },
];

// --- SLIDES DEL HERO ---
// Se muestran hasta que carguen las propiedades destacadas (o si todavía no hay).
const fallbackSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Fin de semana en el campo",
    location: "Sierras de Maldonado",
    price: "Desde US$ 180",
    tagline: "Sierras, campo abierto y cielo grande.",
    image: "/images/campo.jpg",
    credit: "Marcelo Campi, CC BY-SA 3.0",
  },
  {
    id: 2,
    title: "Días en José Ignacio",
    location: "José Ignacio",
    price: "Desde US$ 450",
    tagline: "Casa blanca frente al mar, cerca del faro.",
    image: "/images/casa-jose-ignacio.jpg",
    credit: "Casaseneleste, CC BY-SA 4.0",
  },
  {
    id: 3,
    title: "Fin de semana en La Paloma",
    location: "La Paloma",
    price: "Desde US$ 150",
    tagline: "El faro, las playas y el pueblo junto al mar.",
    image: "/images/la-paloma.jpg",
    credit: "Jimmy Baikovicius, CC BY-SA 2.0",
  },
  {
    id: 4,
    title: "Días en Punta del Este",
    location: "Punta del Este",
    price: "Desde US$ 260",
    tagline: "La península entre el puerto y el mar.",
    image: "/images/punta-del-este.jpg",
    credit: "Jimmy Baikovicius, CC BY-SA 2.0",
  },
  {
    id: 5,
    title: "Escapada frente al mar",
    location: "José Ignacio",
    price: "Desde US$ 320",
    tagline: "Playa y rambla para vivir la costa sin apuro.",
    image: "/images/playa-jose-ignacio.jpg",
    credit: "Casaseneleste, CC BY-SA 4.0",
  },
];

const whatsappHref = whatsappUrl(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '', 'Hola, quisiera hablar con un asesor.');

export default function MagellanWebHome({
  initialProperties = [],
  initialSlides = [],
  highlights = [],
}: {
  /** Active properties loaded on the server; the built-in samples show if there are none. */
  initialProperties?: HomeProperty[];
  initialSlides?: HeroSlide[];
  highlights?: HomeProperty[];
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [period, setPeriod] = useState<Period>('day');
  const [slides] = useState<HeroSlide[]>(initialSlides.length ? initialSlides : fallbackSlides);
  const [properties] = useState<HomeProperty[]>(initialProperties.length ? initialProperties : fallbackProperties);
  const [showMoreZones, setShowMoreZones] = useState(false);
  // On mobile the top nav is transparent only at the very top, so scrolled text never runs under it.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-advance slideshow every 6 seconds
  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);


  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white font-sans antialiased">

      {/* --- NAVIGATION --- */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 md:bg-background/80 md:text-foreground md:backdrop-blur-md md:border-border ${
          scrolled ? 'bg-background/80 backdrop-blur-md border-border' : 'bg-transparent border-transparent text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className={`font-semibold text-lg tracking-tight md:text-primary ${scrolled ? 'text-primary' : ''}`}>Magellan.</span>
          <nav className="hidden md:flex items-center space-x-8 text-sm text-muted">
            <Link href="/properties" className="hover:text-foreground transition-colors">Propiedades</Link>
            <a href="#vision" className="hover:text-foreground transition-colors">Nosotros</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contacto</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="/contacto#contact"
              className={`text-xs font-medium px-4 py-2 rounded-full transition-all md:bg-primary md:text-white md:hover:bg-primary/90 ${
                scrolled ? 'bg-primary text-white' : 'bg-white text-foreground'
              }`}
            >
              Consulta privada
            </a>
  <MobileMenu />
          </div>
        </div>
      </header>

      {/* --- ZONES STRIP (transparent, horizontally scrolling) --- */}
      <div className="hidden md:block fixed top-16 left-0 right-0 z-40 bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex gap-6 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {zones.map((zone) => (
            <a
              key={zone.name}
              href={`/properties?q=${encodeURIComponent(zone.search)}`}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-white/90 hover:text-white transition-colors"
            >
              {zone.name}
            </a>
          ))}
        </div>
      </div>

      {/* --- HERO SLIDESHOW (5-slide full-width) --- */}
      <section className="relative w-full h-[72svh] min-h-[30rem] bg-primary md:h-auto md:aspect-square lg:aspect-auto lg:h-screen overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              index === currentSlide ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Background Image with subtle zoom */}
            <div
              className={`absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms] ease-out ${
                index === currentSlide ? 'scale-105' : 'scale-100'
              }`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Gradient Overlay for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
            </div>

            {/* Content Container */}
            {slide.credit && (
              <span className="absolute top-20 md:top-32 right-3 z-10 text-[10px] text-white/70">Foto: {slide.credit} (Wikimedia Commons)</span>
            )}

            {/* The whole slide links to its property. Hidden slides are skipped by the keyboard. */}
            <a
              href={slide.href ?? '/properties'}
              tabIndex={index === currentSlide ? undefined : -1}
              aria-hidden={index === currentSlide ? undefined : true}
              className="relative max-w-7xl mx-auto h-full px-6 flex flex-col justify-end md:flex-row md:items-end gap-8 pb-32 md:pb-14 items-start text-left text-white">
              <div className="w-full min-w-0 max-w-2xl md:mr-auto transform transition-all duration-700 translate-y-0">
                {slide.featured && <span className="mb-3 inline-block bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-foreground">Destacado</span>}
                <div className="flex w-full items-center gap-2 text-white/80 text-sm font-medium tracking-wide mb-3 uppercase">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span className="min-w-0 truncate">{slide.location}</span>
                  <span className="ml-auto shrink-0 text-white normal-case">{slide.price}</span>
                </div>
                <h1 className="truncate text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-4">
                  {slide.title}
                </h1>
                <p className="truncate text-base sm:text-lg lg:text-xl text-white/90 font-light">
                  {slide.tagline}
                </p>
              </div>
            </a>
          </div>
        ))}

        {/* Slideshow indicator: one dot per slide, stacked (the active one is solid) */}
        <div className={`absolute top-[28%] md:top-1/2 -translate-y-1/2 right-3 z-20 flex flex-col items-center gap-1 ${slides.length < 2 ? "hidden" : ""}`}>
          {slides.map((slide, slideIndex) => {
            const active = slideIndex === currentSlide;
            return (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(slideIndex)}
                aria-label={`Ir a la diapositiva ${slideIndex + 1}`}
                aria-current={active ? "true" : undefined}
                className="group px-3 py-1.5 flex justify-center"
              >
                <span
                  className={`dot block w-2 h-2 transition-all duration-300 ${
                    active ? "bg-white scale-125" : "bg-white/40 group-hover:bg-white/70"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Slide Indicators Progress Bar */}
        <div className="hidden md:block absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
          <div
            className="h-full bg-white transition-all duration-500 ease-out"
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          />
        </div>
      </section>

      {/* --- SEARCH BOX (mobile) --- */}
      <div className="md:hidden relative z-10 -mt-[5.5rem]">
        <form action="/properties" role="search" className="w-[90%] mx-auto flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 shadow-lg">
          <select name="q" defaultValue="" aria-label="Departamento o zona" className="w-full min-w-0 rounded-xl border border-border bg-background px-3 py-3 text-base text-foreground focus:outline-none focus:border-primary">
            <option value="">Todos los departamentos</option>
            {departments.map((department) => (
              <optgroup key={department} label={department}>
                <option value={department}>Todo {department}</option>
                {zones.filter((z) => z.department === department && z.name !== department).map((zone) => (
                  <option key={zone.name} value={zone.search}>{zone.name}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-white text-sm font-medium hover:bg-primary/90 transition-colors">
            <Search className="w-4 h-4" />
            Elegir mis vacaciones
          </button>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-center gap-2 pt-1 text-sm font-medium [&::-webkit-details-marker]:hidden">
              Búsqueda avanzada
              <span aria-hidden="true" className="text-lg font-light transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="mt-3 flex flex-col gap-3">
              <fieldset className="grid grid-cols-2 gap-2">
                <legend className="sr-only">Precio por día, fin de semana, semana o mes</legend>
                {Object.entries(periods).map(([value, option]) => (
                  <label key={value} className="cursor-pointer border border-border py-2.5 text-center text-sm has-[:checked]:bg-primary has-[:checked]:text-white has-[:focus-visible]:outline-2">
                    <input type="radio" name="period" value={value} checked={period === value} onChange={() => setPeriod(value as Period)} className="sr-only" />
                    {option.label}
                  </label>
                ))}
              </fieldset>
              {/* The key resets the price when the period changes. */}
          <select key={`min-${period}`} name="min" defaultValue="" aria-label={`Precio mínimo ${periods[period].unit}`} className="w-full min-w-0 rounded-xl border border-border bg-background px-3 py-3 text-base text-foreground focus:outline-none focus:border-primary">
            <option value="">Desde: cualquiera</option>
            {periods[period].prices.map((n) => (
              <option key={n} value={n}>Desde US$ {n} {periods[period].unit}</option>
            ))}
          </select>
              <select key={period} name="max" defaultValue="" aria-label={`Precio ${periods[period].unit}`} className="w-full min-w-0 rounded-xl border border-border bg-background px-3 py-3 text-base text-foreground focus:outline-none focus:border-primary">
                <option value="">Precio {periods[period].unit}: cualquiera</option>
                {periods[period].prices.map((n) => (
                  <option key={n} value={n}>Hasta US$ {n} {periods[period].unit}</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <select name="type" defaultValue="" aria-label="Tipo de propiedad" className="w-full min-w-0 rounded-xl border border-border bg-background px-3 py-3 text-base text-foreground focus:outline-none focus:border-primary">
                  <option value="">Tipo</option>
                  {Object.entries(typeLabels).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
                <input type="number" name="guests" min={1} max={20} inputMode="numeric" placeholder="Huéspedes" aria-label="Número de huéspedes" className="w-full min-w-0 rounded-xl border border-border bg-background px-3 py-3 text-base text-foreground focus:outline-none focus:border-primary" />
              </div>
            </div>
          </details>
        </form>
      </div>

      {/* --- WHAT WE DO, ZONES AND HIGHLIGHT BOXES (mobile) --- */}
      <div className="md:hidden">
        <nav aria-label="Escapadas en auto" className="flex gap-2 overflow-x-auto px-6 py-4 text-xs [scrollbar-width:none] md:justify-center">
          {Object.entries(quickFilters).map(([key, { label }]) => (
            <a key={key} href={`/properties?quick=${key}`} className="shrink-0 border border-border bg-white px-4 py-2.5 font-medium">
              {label}
            </a>
          ))}
        </nav>

        <section className="bg-surface/40 px-6 py-10 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-muted font-semibold">Qué hacemos</h2>
          <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">
            Alquile en la Costa y el Campo uruguayo, por día, semana o mes.
          </p>
          <p className="text-muted font-light leading-relaxed">
            Casas, apartamentos y chacras con trato local. Le acompañamos desde la primera
            consulta hasta el final de su estadía.
          </p>
        </section>

        <section className="bg-white py-10">
          <div className="px-6 mb-6">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Zonas</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Zonas exclusivas de la costa</p>
          </div>
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {zones.filter((z) => !z.more).map((zone) => (
              <a
                key={zone.name}
                href={`/properties?q=${encodeURIComponent(zone.search)}`}
                className="relative shrink-0 snap-start w-[70%] aspect-[4/5] rounded-2xl overflow-hidden bg-surface bg-cover bg-center flex items-end p-5"
                style={{ backgroundImage: `url(${zone.image})` }}
              >
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="relative w-full text-white">
                  <span className="block truncate text-xl font-semibold tracking-tight">{zone.name}</span>
                  <span className="mt-1 h-10 line-clamp-2 text-sm leading-5 font-light text-white/85">{zone.short}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="bg-surface/40 px-6 py-10 grid grid-cols-1 gap-3">
          <div className="mb-3">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Cómo alquilar</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Una opción para cada estadía</p>
          </div>
          {highlightBoxes.map((box) => (
            <div key={box.title} className="py-3">
              <span className="mb-3 block">
                <box.icon className="w-10 h-10 text-secondary" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold tracking-tight mb-2">{box.title}</h3>
              <p className="text-sm text-muted font-light leading-relaxed">{box.text}</p>
            </div>
          ))}
        </section>

        <div className="bg-white">
          <RecommendedProperties
            properties={highlights.length ? highlights : fallbackProperties.slice(0, 6)}
            eyebrow="Destacados"
            title="Lujosas villas en la Costa Uruguaya"
            className="py-10"
          />
        </div>

        <section className="bg-surface/40 px-6 py-10">
          <figure className="mb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/punta-del-este.jpg" alt="Vista aérea de la península de Punta del Este al atardecer" width={1280} height={774} loading="lazy" className="w-full h-auto" />
            <figcaption className="mt-1 text-[10px] text-muted">
              Foto:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Punta_del_Este_in_amazing_colors.jpg" target="_blank" rel="noopener noreferrer" className="text-secondary underline">Jimmy Baikovicius</a>
              , <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener noreferrer" className="text-secondary underline">CC BY-SA 2.0</a>
            </figcaption>
          </figure>
          <div className="mb-4">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Uruguay</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">El lujo de unas vacaciones en Uruguay</p>
          </div>
          <div className="text-muted font-light leading-relaxed">
            <p>
              Playas abiertas, sierras, viñedos, pueblos con historia y una mesa que se disfruta sin
              apuro. En Uruguay, cada rincón tiene algo propio.
            </p>
            <details className="group mt-3">
              <summary className="text-secondary cursor-pointer list-none text-sm font-medium text-foreground underline underline-offset-4 [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Leer más</span>
                <span className="hidden group-open:inline">Leer menos</span>
              </summary>
              <div className="mt-3 space-y-3">
                <p>
                  Alójese en José Ignacio o Punta del Este para vivir el mar con estilo, o en las sierras de
                  Maldonado para visitar bodegas y estar en plena naturaleza. En Rocha, La Pedrera y Punta del
                  Diablo conservan su aire de pueblo costero, con playas amplias y atardeceres largos. Y
                  Colonia del Sacramento invita a caminar entre calles empedradas junto al Río de la Plata.
                </p>
                <p>
                  Ya sea una escapada en familia, unos días en pareja o una ocasión especial, le ayudamos a
                  encontrar la casa indicada para usted y los suyos.
                </p>
              </div>
            </details>
          </div>
        </section>

        <section className="bg-surface/40 px-6 py-10">
          <p className="mb-6 text-3xl font-semibold tracking-tight text-primary">Magellan.</p>
          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Asesoramiento</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Hable con un asesor</p>
            <p className="mt-3 text-muted font-light leading-relaxed">Después de reservar, cada cliente puede contar con un asesor dedicado, si lo prefiere.</p>
          </div>
          <a href="/contacto#contact" className="flex items-center justify-center gap-2 bg-primary text-white py-3 text-sm font-medium">
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Enviar consulta
          </a>
          {/* Uses NEXT_PUBLIC_WHATSAPP_NUMBER; hidden until that number is set. */}
          {whatsappHref && (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-2 bg-[#25D366] text-[#0B2E17] py-3 text-sm font-semibold">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Conectar por WhatsApp
            </a>
          )}
        </section>

        <section className="bg-surface/40 py-10">
          <div className="px-6 mb-6">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Estilos</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Explore por estilo</p>
          </div>
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => (
              <a
                key={category.title}
                href={category.href}
                className="relative shrink-0 snap-start w-[calc((100%+0.5rem)/1.5)] aspect-[4/5] rounded-2xl overflow-hidden bg-surface bg-cover bg-center flex items-end p-5"
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="relative w-full text-white">
                  <span className="block text-xl font-semibold tracking-tight">{category.title}</span>
                  <span className="mt-1 h-10 line-clamp-2 text-sm leading-5 font-light text-white/85">{category.text}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="bg-surface/40 px-6 py-10">
          <div className="mb-4">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Destinos</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Todos los destinos</p>
          </div>
          <ul className="divide-y divide-border">
            {zones.map((zone) => (
              <li key={zone.name}>
                <a href={`/properties?q=${encodeURIComponent(zone.search)}`} className="block py-3 text-sm">{zone.name}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white py-10">
          <div className="px-6 mb-6">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Reseñas</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Lo que dicen nuestros huéspedes</p>
            <p className="mt-3 text-sm text-muted">
              Reseñas de{' '}
              <span className="text-lg font-medium" aria-label="Google">
                {[['G', '#4285F4'], ['o', '#EA4335'], ['o', '#FBBC05'], ['g', '#4285F4'], ['l', '#34A853'], ['e', '#EA4335']].map(([letter, color], n) => (
                  <span key={n} aria-hidden="true" style={{ color }}>{letter}</span>
                ))}
              </span>
            </p>
          </div>
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {reviews.map((review) => (
              <figure
                key={review.id}
                className="shrink-0 snap-start w-[85%] flex flex-col justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex gap-0.5" role="img" aria-label="5 de 5 estrellas">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-[#FBBC04] text-[#FBBC04]" aria-hidden="true" />
                    ))}
                  </span>
                  <span className="text-xs font-semibold text-muted">Ejemplo</span>
                </div>
                <blockquote className="text-base font-light leading-relaxed">{review.text}</blockquote>
                <figcaption className="text-sm font-semibold">{review.author}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="bg-surface/40 px-6 py-10">
          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Preguntas frecuentes</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Antes de reservar</p>
          </div>
          <div className="divide-y divide-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span aria-hidden="true" className="text-lg font-light text-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-sm text-muted font-light leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-white px-6 py-10">
          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Novedades</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Suscríbase</p>
            <p className="mt-3 text-muted font-light leading-relaxed">Reciba nuevas propiedades y novedades por correo.</p>
          </div>
          <SubscribeForm />
        </section>
      </div>

      {/* --- INTRO --- */}
      <section className="hidden md:block bg-surface/40 py-20 md:py-32 px-[max(1.5rem,calc(50%-38.5rem))]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-20 items-stretch">
          <div className="flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <h2 className="text-xs uppercase tracking-widest text-muted font-semibold">Vivir en Punta del Este</h2>
              <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">
                Casas de autor, elegidas con criterio.
              </p>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center space-x-2 text-sm font-medium text-foreground hover:text-muted transition-colors"
            >
              <span>Ver todas las propiedades</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-5 text-muted font-light leading-relaxed md:pt-8">
            <p>
              Desde Punta del Este hasta José Ignacio, ofrecemos en alquiler una colección acotada de residencias de diseño excepcional, con entorno y privacidad únicos. Cada casa se
              elige tanto por cómo se asienta en el paisaje como por su arquitectura, desde
              refugios entre las dunas hasta casas tranquilas a pasos del mar.
            </p>
            <p>
              Explore las zonas, recorra todas las propiedades o solicite una presentación
              privada. Trabajamos con un número limitado de clientes a la vez, para que cada estadía reciba nuestra atención personal desde la primera conversación hasta la entrega de llaves.
            </p>
          </div>
        </div>
      </section>

      {/* --- DESTACADOS (desktop; on mobile it sits higher up) --- */}
      <div className="hidden md:block bg-white">
        <RecommendedProperties
          properties={highlights.length ? highlights : fallbackProperties.slice(0, 6)}
          eyebrow="Destacados"
          title="Lujosas villas en la Costa Uruguaya"
          className="py-20 md:py-32"
        />
      </div>

      {/* --- FOCUS AREAS --- */}
      <section id="areas" className="hidden md:block bg-surface/40py-20 md:py-32 px-[max(1.5rem,calc(50%-38.5rem))]">
        <div className="max-w-xl mb-16">
          <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Zonas en las que trabajamos</h2>
          <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">
            Seis zonas exclusivas de la costa, conocidas a fondo.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {zones.filter((z) => !z.more).map((zone) => (
            <a
              key={zone.name}
              href={`/properties?q=${encodeURIComponent(zone.search)}`}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-surface text-left p-8 flex flex-col justify-end transition-transform duration-500 hover:-translate-y-1"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${zone.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute top-6 left-6 bg-white/90 backdrop-blur-md text-black text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm">
                {(() => {
                  const count = properties.filter((p) =>
                    p.location.toLowerCase().includes(zone.search.toLowerCase())
                  ).length;
                  return `${count} ${count === 1 ? 'propiedad' : 'propiedades'}`;
                })()}
              </span>
              <span className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <div className="relative z-10 text-white">
                <h3 className="text-2xl font-semibold tracking-tight mb-1">{zone.name}</h3>
                <p className="text-sm text-white/80 font-light">{zone.description}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Inventory links */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 items-center gap-4 text-sm">
          <Link
            href="/properties"
            className="justify-self-center md:justify-self-start inline-flex items-center space-x-2 font-medium text-foreground hover:text-muted transition-colors"
          >
            <span>Ver todas las propiedades</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/properties?advanced"
            className="justify-self-center inline-flex items-center space-x-2 bg-primary text-white text-xs font-medium px-6 py-3 rounded-full hover:bg-primary/90 transition-all"
          >
            <Search className="w-4 h-4" />
            <span>Búsqueda avanzada</span>
          </Link>
          <button
            type="button"
            onClick={() => setShowMoreZones((o) => !o)}
            aria-expanded={showMoreZones}
            className="justify-self-center md:justify-self-end inline-flex items-center space-x-2 font-medium text-foreground hover:text-muted transition-colors"
          >
            <span>{showMoreZones ? "Ver menos zonas" : "Ver más zonas"}</span>
            <ArrowUpRight className={`w-4 h-4 transition-transform ${showMoreZones ? "rotate-90" : ""}`} />
          </button>
        </div>

        {showMoreZones && (
          <ul className="mt-6 flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2 text-sm">
            {zones.filter((z) => z.more).map((zone) => (
              <li key={zone.name}>
                <Link
                  href={`/properties?q=${encodeURIComponent(zone.search)}`}
                  className="inline-flex items-center space-x-1 text-muted hover:text-foreground transition-colors"
                >
                  <span>{zone.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* --- WHO WE ARE --- */}
      <AboutSection className="hidden md:block" />

      {/* --- SERVICES --- */}
      <section id="services" className="hidden md:block bg-surface/40 py-20 md:py-32 px-[max(1.5rem,calc(50%-38.5rem))]">
        <div className="max-w-xl mb-16">
          <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Nuestros servicios</h2>
          <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">
            Todo lo que necesita, resuelto con cuidado.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="aspect-[4/3] flex flex-col rounded-2xl bg-white border border-border p-8 shadow-sm transition-transform duration-500 hover:-translate-y-1"
            >
              <span className="w-11 h-11 rounded-full bg-surface flex items-center justify-center mb-auto">
                <Icon className="w-5 h-5 text-secondary" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-primary mb-2">{title}</h3>
              <p className="text-sm text-muted font-light leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- TEAM --- */}
      <TeamSection className="hidden md:block" />

      {/* --- CALL TO ACTION & CONTACT FORM --- */}
      <ContactSection properties={properties} className="hidden md:block" />

        <section className="md:hidden bg-white px-6 py-10">
          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Certificados y premios</h2>
            <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">Reconocimientos</p>
            <p className="mt-3 text-muted font-light leading-relaxed">
              Aquí presentaremos las certificaciones y los premios que respaldan nuestro trabajo.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {awards.map((award) => (
              <li key={award.name} className="flex flex-col items-center gap-2 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={award.logo} alt={award.name} className="h-10 w-full object-contain" />
                <span className="text-[11px] text-muted">Ejemplo</span>
              </li>
            ))}
          </ul>
        </section>

      <SiteFooter />

    </div>
  );
}
