'use client';

import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { periods, type Period } from '@/src/lib/searchOptions';
import { departments, zones } from '@/src/lib/zones';
import { typeLabels } from '@/src/utils/format';

const field = 'w-full min-w-0 rounded-full border border-border bg-white px-5 py-3 text-base text-foreground focus:outline-none focus:border-primary';

/** Full-bleed photo with the headline, and a frosted search box shared with the sheet below. */
export default function HomeHero() {
  const [period, setPeriod] = useState<Period>('day');
  const { unit, prices } = periods[period];

  return (
    <>
    {/* The bottom padding keeps the headline clear of the search box, which reaches up into the photo. */}
    <section className="relative z-0 flex min-h-[85svh] w-full flex-col justify-end bg-primary pt-24 pb-36 md:pb-32">
      {/* eslint-disable-next-line @next/next/no-img-element -- full-bleed decorative photo */}
      <img src="/images/punta-del-este.jpg" alt="La península de Punta del Este al atardecer" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D2330]/85 via-[#163A4D]/35 to-transparent" />
      <span className="absolute top-20 right-3 text-[10px] text-white/70">Foto: Jimmy Baikovicius, CC BY-SA 2.0 (Wikimedia Commons)</span>

      <div className="relative mx-auto w-full max-w-7xl px-4 md:px-6">
        <h1 className="settle max-w-3xl text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-white text-balance [text-shadow:0_2px_24px_rgb(13_35_48/0.6)]">
          Escapadas a la Costa y el Campo.
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/95">
          Trato directo con el propietario en Uruguay. Fines de semana y vacaciones en auto.
        </p>

      </div>
    </section>

    {/* Shared by the photo and the sheet below: the sheet's top edge crosses the middle of the closed box. */}
    <div className="relative z-[15] mx-auto w-full max-w-5xl px-4 md:px-6 -mt-32 md:-mt-[6.625rem] -mb-[5.75rem] md:-mb-[4.375rem]">
        <form action="/properties" role="search" className="rounded-3xl border border-white/60 bg-white/85 p-4 md:p-6 backdrop-blur-xl shadow-[0_20px_50px_rgba(15,41,66,0.22)]">
          <div className="grid gap-3 md:grid-cols-[1fr_auto]">
            <div className="relative">
            <select name="q" defaultValue="" aria-label="Departamento o zona" className={`${field} appearance-none pr-16`}>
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
              <span aria-hidden="true" className="pointer-events-none absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white">
                <ChevronDown className="h-4 w-4" />
              </span>
            </div>
            <button type="submit" className="btn inline-flex items-center justify-center gap-2 rounded-full bg-accent-cta px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-cta-hover">
              <Search className="w-4 h-4" />
              Elegir mis vacaciones
            </button>
          </div>
          <details className="group text-primary">
            <summary className="flex cursor-pointer list-none items-center justify-center gap-2 pt-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
              Búsqueda avanzada
              <span aria-hidden="true" className="text-lg font-light transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <fieldset className="grid grid-cols-2 gap-2 md:col-span-2 md:grid-cols-4">
                <legend className="sr-only">Precio por día, fin de semana, semana o mes</legend>
                {Object.entries(periods).map(([value, option]) => (
                  <label key={value} className="cursor-pointer rounded-full border border-border py-2.5 text-center text-sm has-[:checked]:bg-primary has-[:checked]:text-white has-[:focus-visible]:outline-2">
                    <input type="radio" name="period" value={value} checked={period === value} onChange={() => setPeriod(value as Period)} className="sr-only" />
                    {option.label}
                  </label>
                ))}
              </fieldset>
              {/* The key resets the price when the period changes. */}
              <select key={`min-${period}`} name="min" defaultValue="" aria-label={`Precio mínimo ${unit}`} className={field}>
                <option value="">Desde: cualquiera</option>
                {prices.map((n) => <option key={n} value={n}>Desde US$ {n} {unit}</option>)}
              </select>
              <select key={period} name="max" defaultValue="" aria-label={`Precio máximo ${unit}`} className={field}>
                <option value="">Hasta: cualquiera</option>
                {prices.map((n) => <option key={n} value={n}>Hasta US$ {n} {unit}</option>)}
              </select>
              <select name="type" defaultValue="" aria-label="Tipo de propiedad" className={field}>
                <option value="">Tipo</option>
                {Object.entries(typeLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              <input type="number" name="guests" min={1} max={20} inputMode="numeric" placeholder="Huéspedes" aria-label="Número de huéspedes" className={field} />
            </div>
          </details>
        </form>
    </div>
    </>
  );
}
