'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { periods, type Period } from '@/src/lib/searchOptions';
import { departments, zones } from '@/src/lib/zones';
import { typeLabels } from '@/src/utils/format';

const field = 'w-full min-w-0 border border-border bg-background px-3 py-3 text-base text-foreground focus:outline-none focus:border-primary';

/** Panoramic hero with the search box shared between it and the section below. */
export default function HomeHero() {
  const [period, setPeriod] = useState<Period>('day');
  const { unit, prices } = periods[period];

  return (
    <>
    <section className="relative flex min-h-[80svh] flex-col justify-end bg-primary px-6 pb-32 md:pb-24 pt-24">
      {/* eslint-disable-next-line @next/next/no-img-element -- full-bleed decorative photo */}
      <img src="/images/punta-del-este.jpg" alt="La península de Punta del Este al atardecer" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      {/* Darker at the bottom for the title, and a little at the top for the white navigation. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/40" />
      <span className="absolute top-20 right-3 text-[10px] text-white/70">Foto: Jimmy Baikovicius, CC BY-SA 2.0 (Wikimedia Commons)</span>

      <div className="relative mx-auto w-full max-w-5xl">
        <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight text-white text-balance">
          Escapadas a la Costa y el Campo.
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/90">
          Trato directo con el propietario en Uruguay. Fines de semana y vacaciones en auto.
        </p>
      </div>
    </section>

    {/* Pulled up by half its closed height, so it is shared by the photo and the next section. */}
    <div className="relative z-10 mx-auto w-full max-w-5xl px-6 -mt-[5.5rem] md:-mt-[3.9rem]">
        <form action="/properties" role="search" className="border border-border bg-white p-4 shadow-2xl">
          <div className="grid gap-3 md:grid-cols-[1fr_auto]">
            <select name="q" defaultValue="" aria-label="Departamento o zona" className={field}>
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
            <button type="submit" className="inline-flex items-center justify-center gap-2 bg-accent-cta px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-cta-hover">
              <Search className="w-4 h-4" />
              Elegir mis vacaciones
            </button>
          </div>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-center gap-2 pt-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
              Búsqueda avanzada
              <span aria-hidden="true" className="text-lg font-light transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <fieldset className="grid grid-cols-2 gap-2 md:col-span-2 md:grid-cols-4">
                <legend className="sr-only">Precio por día, fin de semana, semana o mes</legend>
                {Object.entries(periods).map(([value, option]) => (
                  <label key={value} className="cursor-pointer border border-border py-2.5 text-center text-sm has-[:checked]:bg-secondary has-[:checked]:text-white has-[:focus-visible]:outline-2">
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
