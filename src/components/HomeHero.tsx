'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { periods, type Period } from '@/src/lib/searchOptions';
import { departments, zones } from '@/src/lib/zones';
import { typeLabels } from '@/src/utils/format';
import { container } from './HomeUi';
import { quickFilters } from '@/src/lib/travel';

const field = 'w-full min-w-0 rounded-full border border-border bg-white px-5 py-3 text-base text-foreground focus:outline-none focus:border-primary';

/** The search box under the hero photo. */
export function HomeSearch() {
  const [period, setPeriod] = useState<Period>('day');
  const { unit, prices } = periods[period];

  return (
    <>
      <div className="flex w-full items-center rounded-full border border-neutral-200/80 bg-card px-4 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
        <button type="button" popoverTarget="filtros" className="flex min-w-0 flex-1 cursor-pointer items-center text-left">
          <Search className="mr-3 h-5 w-5 shrink-0 text-neutral-500" aria-hidden="true" />
          <span className="truncate text-sm text-neutral-500">Busque propiedades, zonas y precios</span>
        </button>
        <span aria-hidden="true" className="mx-3 h-6 w-px shrink-0 bg-neutral-200" />
        <button type="button" popoverTarget="filtros" aria-label="Filtros" className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-primary transition-colors hover:bg-neutral-50">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div id="filtros" popover="auto" className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[85svh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-white p-5 text-foreground shadow-2xl backdrop:bg-black/40 md:inset-0 md:m-auto md:h-fit md:max-w-lg md:rounded-3xl md:p-8">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-lg font-semibold tracking-tight text-[#163A4D]">Filtros</p>
          <button type="button" popoverTarget="filtros" popoverTargetAction="hide" aria-label="Cerrar" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-200">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <form action="/properties" role="search">
          <div className="grid gap-3">
            <div className="relative">
            <select name="q" defaultValue="" aria-label="Departamento o zona" className={`${field} appearance-none pr-8 md:pr-16`}>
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
          </div>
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
          <div className="mt-5 grid">
            <button type="submit" className="btn inline-flex items-center justify-center gap-2 rounded-full bg-accent-cta px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-cta-hover">
              <Search className="w-4 h-4" />
              Elegir mis vacaciones
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

/** Quick filters on one row that scrolls sideways. Picking one opens the listing with it applied. */
function QuickPills() {
  const [selected, setSelected] = useState('');
  return (
    <div role="group" aria-label="Escapadas en auto" className="-mx-5 mt-3 flex flex-nowrap items-center gap-2.5 overflow-x-auto whitespace-nowrap px-5 py-1 md:mx-0 md:mt-4 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {Object.entries(quickFilters).map(([key, { label }]) => (
        <button
          key={key}
          type="button"
          aria-pressed={selected === key}
          onClick={() => {
            setSelected(key);
            window.location.assign(`/properties?quick=${key}`);
          }}
          className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
            selected === key
              ? 'border-[#163A4D] bg-[#163A4D] text-white'
              : 'border-neutral-200/80 bg-card text-[#163A4D] shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:bg-neutral-50'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

const ease = 'duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

/**
 * Opens full screen, then settles to three quarters while the photo zooms in and the
 * search sheet slides up over its lower edge. Reduced motion starts in the settled state.
 */
export default function HomeHero() {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), 250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <section className={`relative w-full overflow-hidden bg-primary transition-[height] ${ease} motion-reduce:h-[75dvh] md:motion-reduce:h-[75vh] ${settled ? 'h-[75dvh] md:h-[75vh]' : 'h-[100dvh]'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- full-bleed decorative photo */}
        <img
          src="/images/punta-del-este.jpg"
          alt="La península de Punta del Este al atardecer"
          fetchPriority="high"
          className={`h-full w-full object-cover transition-transform ${ease} motion-reduce:scale-100 ${settled ? 'scale-110' : 'scale-100'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
        <div className={`${container} absolute inset-x-0 bottom-0 pb-24`}>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-white text-balance [text-shadow:0_2px_24px_rgb(0_0_0/0.55)] md:text-6xl">
            Escapadas a la Costa y el Campo.
          </h1>
          <p className="mt-2 max-w-2xl text-base text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.6)] md:text-lg">
            Trato directo con el propietario en Uruguay. Fines de semana y vacaciones en auto.
          </p>
        </div>
      </section>

      <div className={`relative z-10 -mt-10 w-full rounded-t-[32px] bg-background pb-8 pt-6 shadow-[0_-12px_32px_rgba(0,0,0,0.08)] transition-all md:-mt-12 md:rounded-t-[40px] ${ease} motion-reduce:translate-y-0 motion-reduce:opacity-100 ${settled ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        <div className={container}>
          <HomeSearch />
          <QuickPills />
        </div>
      </div>
    </>
  );
}
