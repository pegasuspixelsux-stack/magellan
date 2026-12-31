import { propertyPath } from './seo';
import { getActiveProperties } from '../services/dbService';
import type { Property, PropertyType } from '../types/firestore';
import { formatMoney, operationLabels, typeLabels } from '../utils/format';
import { ikUrl } from '../utils/imagekit';
import { MAX_FEATURED } from './featured';
import { departmentOf } from './zones';
import type { TravelDetails } from './travel';
import { fromPrice, rentalPrice } from './searchOptions';

export type HeroSlide = {
  id: number | string;
  title: string;
  location: string;
  price: string;
  tagline: string;
  image: string;
  /** Photo attribution, when the licence asks for it. */
  credit?: string;
  /** Paid "Destacado" placement. */
  featured?: boolean;
  /** Property detail page; only set for slides built from Firestore properties. */
  href?: string;
};

export type HomeProperty = {
  /** Owner opted in to independent advisors. */
  availableForAdvisors?: boolean;
  /** Paid "Destacado" placement. */
  featured?: boolean;
  /** Trip details, for the search filters. */
  travel?: TravelDetails;
  department?: string;
  id: number | string;
  title: string;
  location: string;
  /** Neighbourhood and department, so the search can match them. */
  region?: string;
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
  /** Weekend rate, or two nights when there is none; used by the price filter. */
  pricePerWeekendUsd?: number;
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
    href: propertyPath(p),
    featured: p.featured,
    title: p.title,
    // Town only on the hero, without the department.
    location: p.location.city || p.location.state || '',
    price: fromPrice(p.specs),
    tagline,
    image: ikUrl(p.photos[0]?.url ?? '', 'w-2000,q-80,f-auto'),
  };
}

function toHomeProperty(p: Property): HomeProperty {
  return {
    availableForAdvisors: p.availableForAdvisors,
    featured: p.featured,
    id: p.id,
    href: propertyPath(p),
    title: p.title,
    type: p.type,
    travel: {
      driveTimeMvd: p.driveTimeMvd,
      parkingType: p.parkingType,
      roadAccess: p.roadAccess,
      experienceCategory: p.experienceCategory,
      amenities: p.amenities,
    },
    department: p.location.state || departmentOf(p.location.neighborhood) || departmentOf(p.location.city),
    maxGuests: p.specs.maxGuests,
    pricePerDayUsd: p.specs.pricePerDayUsd,
    pricePerWeekUsd: p.specs.pricePerWeekUsd,
    pricePerMonthUsd: p.specs.pricePerMonthUsd,
    pricePerWeekendUsd: p.specs.pricePerWeekendUsd || (p.specs.pricePerDayUsd ? p.specs.pricePerDayUsd * 2 : undefined),
    location: place(p),
    region: [p.location.neighborhood, p.location.state || departmentOf(p.location.neighborhood) || departmentOf(p.location.city)].filter(Boolean).join(', '),
    price: rentalPrice(p.specs) ?? formatMoney(p.price, p.currency),
    beds: p.specs.bedrooms,
    baths: p.specs.bathrooms,
    area: `${p.specs.areaM2.toLocaleString('es-UY')} m²`,
    image: p.photos[0]?.url ?? '',
  };
}

/**
 * Homepage data, loaded on the server so the links to each property page are in the
 * HTML that reaches the browser (no client-side database request needed).
 * Hero: up to MAX_FEATURED featured properties (newest first).
 */
export async function loadHomeData(): Promise<{
  properties: HomeProperty[];
  slides: HeroSlide[];
  highlights: HomeProperty[];
}> {
  try {
    const active = await getActiveProperties();
    const featured = active.filter((p) => p.featured);
    // The hero is paid placement: featured listings only. Until there is one, show the newest listings.
    const others = active.filter((p) => !p.featured);
    const hero = (featured.length ? featured : others).slice(0, MAX_FEATURED);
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
    price: "US$ 650 por día",
    pricePerDayUsd: 650,
    beds: 5,
    baths: 6,
    area: "575 m²",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Santuario de la Barra",
    location: "La Barra, Maldonado",
    price: "US$ 500 por día",
    pricePerDayUsd: 500,
    beds: 4,
    baths: 4.5,
    area: "418 m²",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Pabellón de Cristal",
    location: "Manantiales, Maldonado",
    price: "US$ 550 por día",
    pricePerDayUsd: 550,
    beds: 3,
    baths: 3.5,
    area: "362 m²",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Estancia Azul Océano",
    location: "Punta Ballena, Maldonado",
    price: "US$ 900 por día",
    pricePerDayUsd: 900,
    beds: 6,
    baths: 7,
    area: "752 m²",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "La Casa de las Dunas",
    location: "José Ignacio, Maldonado",
    price: "US$ 450 por día",
    pricePerDayUsd: 450,
    beds: 3,
    baths: 3,
    area: "297 m²",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Horizonte Atlántico",
    location: "Punta del Este, Maldonado",
    price: "US$ 600 por día",
    pricePerDayUsd: 600,
    beds: 4,
    baths: 5,
    area: "474 m²",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Terraza de los Eucaliptos",
    location: "Laguna Garzón, Maldonado",
    price: "US$ 350 por día",
    pricePerDayUsd: 350,
    beds: 4,
    baths: 4,
    area: "381 m²",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 8,
    title: "Casa de la Marea",
    location: "La Barra, Maldonado",
    price: "US$ 480 por día",
    pricePerDayUsd: 480,
    beds: 5,
    baths: 5.5,
    area: "502 m²",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Refugio Madera de Mar",
    location: "Punta Ballena, Maldonado",
    price: "US$ 700 por día",
    pricePerDayUsd: 700,
    beds: 5,
    baths: 6,
    area: "539 m²",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=800&auto=format&fit=crop",
  },
];
