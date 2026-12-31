import { getActiveProperties } from '../services/dbService';
import type { Property, PropertyType } from '../types/firestore';
import { formatMoney, operationLabels, typeLabels } from '../utils/format';
import { ikUrl } from '../utils/imagekit';
import { MAX_FEATURED } from './featured';
import { dayPrice, seasonalPrice } from './searchOptions';

export type HeroSlide = {
  id: number | string;
  title: string;
  location: string;
  price: string;
  tagline: string;
  image: string;
  /** Photo attribution, when the licence asks for it. */
  credit?: string;
  /** Property detail page; only set for slides built from Firestore properties. */
  href?: string;
};

export type HomeProperty = {
  id: number | string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
  image: string;
  type?: PropertyType;
  maxGuests?: number;
  pricePerDayUsd?: number;
  pricePerWeekUsd?: number;
  pricePerMonthUsd?: number;
  pricePerDayWinterUsd?: number;
  pricePerWeekWinterUsd?: number;
  pricePerMonthWinterUsd?: number;
  /** Detail page; only set for properties stored in Firestore. */
  href?: string;
};

const MAX_HIGHLIGHTS = 6;

const place = (p: Property) => [p.location.city, p.location.state].filter(Boolean).join(', ');

function toSlide(p: Property): HeroSlide {
  const sentence = p.description.split(/(?<=[.!?])\s/)[0].trim();
  const tagline = sentence
    ? sentence.length > 60
      ? `${sentence.slice(0, 60).replace(/[\s,;:]+\S*$/, '')}…`
      : sentence
    : `${operationLabels[p.operation]} · ${typeLabels[p.type]}`;
  return {
    id: p.id,
    href: `/properties/${p.id}`,
    title: p.title,
    // Town only on the hero, without the department.
    location: p.location.city || p.location.state || '',
    price: dayPrice(p.specs),
    tagline,
    image: ikUrl(p.photos[0]?.url ?? '', 'w-2000,q-80,f-auto'),
  };
}

function toHomeProperty(p: Property): HomeProperty {
  return {
    id: p.id,
    href: `/properties/${p.id}`,
    title: p.title,
    type: p.type,
    maxGuests: p.specs.maxGuests,
    pricePerDayUsd: p.specs.pricePerDayUsd,
    pricePerWeekUsd: p.specs.pricePerWeekUsd,
    pricePerMonthUsd: p.specs.pricePerMonthUsd,
    pricePerDayWinterUsd: p.specs.pricePerDayWinterUsd,
    pricePerWeekWinterUsd: p.specs.pricePerWeekWinterUsd,
    pricePerMonthWinterUsd: p.specs.pricePerMonthWinterUsd,
    location: place(p),
    price: seasonalPrice(p.specs) ?? formatMoney(p.price, p.currency),
    beds: p.specs.bedrooms,
    baths: p.specs.bathrooms,
    area: `${p.specs.areaM2.toLocaleString('es-UY')} m²`,
    image: p.photos[0]?.url ?? '',
  };
}

/**
 * Homepage data, loaded on the server so the links to each property page are in the
 * HTML that reaches the browser (no client-side database request needed).
 * Hero: MAX_FEATURED slides — the featured properties (newest first), then the newest others to fill the gaps.
 */
export async function loadHomeData(): Promise<{
  properties: HomeProperty[];
  slides: HeroSlide[];
  highlights: HomeProperty[];
}> {
  try {
    const active = await getActiveProperties();
    const featured = active.filter((p) => p.featured);
    // Always 5 slides: the featured listings first, topped up with the newest others if fewer are featured.
    const others = active.filter((p) => !p.featured);
    const hero = [...featured.slice(0, MAX_FEATURED), ...others].slice(0, MAX_FEATURED);
    // "Destacados" scroller: every featured listing first, then the newest others.
    const highlights = [...featured, ...others].slice(0, MAX_HIGHLIGHTS);
    return {
      properties: active.map(toHomeProperty),
      slides: hero.map(toSlide),
      highlights: highlights.map(toHomeProperty),
    };
  } catch {
    return { properties: [], slides: [], highlights: [] }; // the page falls back to its built-in samples
  }
}

// --- PROPIEDADES DE EJEMPLO (se muestran si no hay datos) ---
export const fallbackProperties: HomeProperty[] = [
  {
    id: 1,
    title: "Villa Horizonte",
    location: "José Ignacio, Maldonado",
    price: "Verano USD 650 · Invierno USD 300 por día",
    pricePerDayUsd: 650,
    pricePerDayWinterUsd: 300,
    beds: 5,
    baths: 6,
    area: "575 m²",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Santuario de la Barra",
    location: "La Barra, Maldonado",
    price: "Verano USD 500 · Invierno USD 240 por día",
    pricePerDayUsd: 500,
    pricePerDayWinterUsd: 240,
    beds: 4,
    baths: 4.5,
    area: "418 m²",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Pabellón de Cristal",
    location: "Manantiales, Maldonado",
    price: "Verano USD 550 · Invierno USD 260 por día",
    pricePerDayUsd: 550,
    pricePerDayWinterUsd: 260,
    beds: 3,
    baths: 3.5,
    area: "362 m²",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Estancia Azul Océano",
    location: "Punta Ballena, Maldonado",
    price: "Verano USD 900 · Invierno USD 400 por día",
    pricePerDayUsd: 900,
    pricePerDayWinterUsd: 400,
    beds: 6,
    baths: 7,
    area: "752 m²",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "La Casa de las Dunas",
    location: "José Ignacio, Maldonado",
    price: "Verano USD 450 · Invierno USD 220 por día",
    pricePerDayUsd: 450,
    pricePerDayWinterUsd: 220,
    beds: 3,
    baths: 3,
    area: "297 m²",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Horizonte Atlántico",
    location: "Punta del Este, Maldonado",
    price: "Verano USD 600 · Invierno USD 280 por día",
    pricePerDayUsd: 600,
    pricePerDayWinterUsd: 280,
    beds: 4,
    baths: 5,
    area: "474 m²",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Terraza de los Eucaliptos",
    location: "Laguna Garzón, Maldonado",
    price: "Verano USD 350 · Invierno USD 180 por día",
    pricePerDayUsd: 350,
    pricePerDayWinterUsd: 180,
    beds: 4,
    baths: 4,
    area: "381 m²",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 8,
    title: "Casa de la Marea",
    location: "La Barra, Maldonado",
    price: "Verano USD 480 · Invierno USD 230 por día",
    pricePerDayUsd: 480,
    pricePerDayWinterUsd: 230,
    beds: 5,
    baths: 5.5,
    area: "502 m²",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Refugio Madera de Mar",
    location: "Punta Ballena, Maldonado",
    price: "Verano USD 700 · Invierno USD 320 por día",
    pricePerDayUsd: 700,
    pricePerDayWinterUsd: 320,
    beds: 5,
    baths: 6,
    area: "539 m²",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=800&auto=format&fit=crop",
  },
];
