'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, Bath, Bed, ChevronLeft, ChevronRight, Maximize, Search, SlidersHorizontal } from 'lucide-react';
import type { HomeProperty } from '@/src/lib/homeData';
import PropertyImage from '@/src/components/PropertyImage';
import { isPeriod, periods, type Period } from '@/src/lib/searchOptions';
import { experienceCategories, quickFilters } from '@/src/lib/travel';
import { departments } from '@/src/lib/zones';
import { typeLabels } from '@/src/utils/format';

const PAGE_SIZES = [12, 24, 36, 48];

/** Properties page body: search, filters and the property grid. */
export default function PropertiesList({
  properties,
  initialQuery = '',
  initialFiltersOpen = false,
  initialPeriod = '',
  initialMinPrice = 0,
  initialMaxPrice = 0,
  initialType = '',
  initialGuests = 0,
  initialQuick = '',
  initialDepartment = '',
  initialCategory = '',
}: {
  properties: HomeProperty[];
  initialQuery?: string;
  /** Opens the filter row on mobile (it is always visible on md+). */
  initialFiltersOpen?: boolean;
  initialPeriod?: string;
  initialMinPrice?: number;
  initialMaxPrice?: number;
  initialType?: string;
  initialGuests?: number;
  initialQuick?: string;
  /** One value, or several separated by commas. */
  initialDepartment?: string;
  initialCategory?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [filtersOpen, setFiltersOpen] = useState(initialFiltersOpen);
  const [locationFilter, setLocationFilter] = useState('all');
  const [minBeds, setMinBeds] = useState(0);
  const startPeriod: Period = isPeriod(initialPeriod) ? initialPeriod : 'day';
  const [period, setPeriod] = useState<Period>(startPeriod);
  const priceOptions: readonly number[] = periods[period].prices;
  const [maxPrice, setMaxPrice] = useState(
    (periods[startPeriod].prices as readonly number[]).includes(initialMaxPrice) ? initialMaxPrice : 0 // 0 = any
  );
  const [minPrice, setMinPrice] = useState(
    (periods[startPeriod].prices as readonly number[]).includes(initialMinPrice) ? initialMinPrice : 0 // 0 = any
  );
  const [typeFilter, setTypeFilter] = useState(initialType in typeLabels ? initialType : '');
  const [guests, setGuests] = useState(initialGuests);
  const [quick, setQuick] = useState<string[]>(initialQuick in quickFilters ? [initialQuick] : []);
  const [department, setDepartment] = useState(initialDepartment);
  const [category, setCategory] = useState(initialCategory);
  const [showUnpriced, setShowUnpriced] = useState(false);
  const [pageSize, setPageSize] = useState(12);
  const [page, setPage] = useState(1);
  const gridTop = useRef<HTMLDivElement>(null);

  const locations = Array.from(new Set(properties.map((p) => p.location)));
  const normalizedQuery = query.trim().toLowerCase();
  // With a price range set, a listing without a price for that period cannot be said to be inside it.
  const priceRange = minPrice !== 0 || maxPrice !== 0;
  const matches = properties.filter((p) => {
    const matchesQuery =
      !normalizedQuery || `${p.title} ${p.location} ${p.region ?? ''}`.toLowerCase().includes(normalizedQuery);
    const matchesLocation = locationFilter === 'all' || p.location === locationFilter;
    const matchesBeds = p.beds >= minBeds;
    // Listings without a guest limit yet stay visible.
    const price = p[periods[period].field];
    const matchesPrice = !price || ((maxPrice === 0 || price <= maxPrice) && price >= minPrice);
    const matchesGuests = !guests || !p.maxGuests || p.maxGuests >= guests;
    // The built-in sample listings carry no type; they are all houses.
    const matchesType = !typeFilter || (p.type ?? 'house') === typeFilter;
    const travel = p.travel ?? {};
    if (quick.some((key) => !quickFilters[key].match(travel))) return false;
    if (department && !department.split(',').includes(p.department ?? '')) return false;
    if (category && !category.split(',').includes(travel.experienceCategory ?? '')) return false;
    return matchesQuery && matchesLocation && matchesBeds && matchesPrice && matchesType && matchesGuests;
  });
  const priced = priceRange ? matches.filter((p) => p[periods[period].field]) : matches;
  const unpriced = matches.length - priced.length;
  const filteredProperties = showUnpriced ? [...priced, ...matches.filter((p) => !priced.includes(p))] : priced;
  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const visibleProperties = filteredProperties.slice(pageStart, pageStart + pageSize);
  const goToPage = (n: number) => {
    setPage(Math.min(Math.max(1, n), totalPages));
    gridTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const hasActiveFilters =
    normalizedQuery !== '' || locationFilter !== 'all' || minBeds !== 0 || minPrice !== 0 || maxPrice !== 0 || typeFilter !== '' || guests !== 0 || quick.length > 0 || department !== '' || category !== '';
  const resetFilters = () => {
    setQuery('');
    setLocationFilter('all');
    setMinBeds(0);
    setMinPrice(0);
    setMaxPrice(0);
    setTypeFilter('');
    setGuests(0);
    setQuick([]);
    setDepartment('');
    setCategory('');
    setPage(1);
  };

  return (
    <>
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="bg-white rounded-2xl shadow-lg border border-border p-2 md:p-3 flex flex-col gap-2 md:gap-3"
      >
        <div className="flex items-center gap-2 pl-2 md:pl-3">
          <Search className="hidden md:block w-5 h-5 text-muted shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Buscar por nombre o ubicación…"
            aria-label="Buscar propiedades"
            className="min-w-0 flex-1 bg-transparent px-2 md:px-4 py-2 md:py-3 text-sm text-foreground placeholder:text-muted outline-none"
          />
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-label="Mostrar u ocultar filtros"
            aria-expanded={filtersOpen}
            aria-controls="search-filters"
            className={`md:hidden relative shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
              filtersOpen ? 'bg-secondary text-white' : 'bg-surface text-foreground'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            {hasActiveFilters && !filtersOpen && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary ring-2 ring-white" />
            )}
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto px-2 md:px-3 pb-1 text-xs [scrollbar-width:none]">
          {Object.entries(quickFilters).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              aria-pressed={quick.includes(key)}
              onClick={() => { setQuick((q) => (q.includes(key) ? q.filter((k) => k !== key) : [...q, key])); setPage(1); }}
              className={`shrink-0 rounded-full px-4 py-2.5 ${quick.includes(key) ? 'bg-secondary text-white' : 'bg-surface text-foreground'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <fieldset className="border-t border-border px-2 md:px-3 pt-3 pb-1 text-xs">
          <legend className="sr-only">Rango de precio</legend>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-[auto_1fr_1fr] md:items-center md:gap-3">
            <div role="group" aria-label="Precio por" className="col-span-2 flex gap-1 overflow-x-auto [scrollbar-width:none] md:col-span-1">
              {Object.entries(periods).map(([value, option]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={period === value}
                  onClick={() => { setPeriod(value as Period); setMinPrice(0); setMaxPrice(0); setPage(1); }}
                  className={`shrink-0 grow rounded-full px-3 py-2.5 ${period === value ? 'bg-primary text-white' : 'bg-surface text-foreground'}`}
                >
                  {option.label.replace('Por ', '').replace(/^./, (c) => c.toUpperCase())}
                </button>
              ))}
            </div>
            <select value={minPrice} onChange={(e) => { setMinPrice(Number(e.target.value)); setPage(1); }} aria-label={`Precio mínimo ${periods[period].unit}`} className="min-w-0 w-full rounded-full bg-surface px-4 py-2.5 text-foreground outline-none cursor-pointer">
              <option value={0}>Mínimo</option>
              {priceOptions.map((n) => (
                <option key={n} value={n}>Desde US$ {n.toLocaleString('es-UY')}</option>
              ))}
            </select>
            <select value={maxPrice} onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }} aria-label={`Precio máximo ${periods[period].unit}`} className="min-w-0 w-full rounded-full bg-surface px-4 py-2.5 text-foreground outline-none cursor-pointer">
              <option value={0}>Máximo</option>
              {priceOptions.map((n) => (
                <option key={n} value={n}>Hasta US$ {n.toLocaleString('es-UY')}</option>
              ))}
            </select>
          </div>
          {priceRange && unpriced > 0 && (
            <p className="mt-2 text-muted">
              {unpriced === 1 ? '1 propiedad sin precio' : `${unpriced} propiedades sin precio`} {periods[period].unit} {showUnpriced ? 'incluidas al final.' : 'no se muestran.'}{' '}
              <button type="button" onClick={() => { setShowUnpriced((v) => !v); setPage(1); }} className="text-secondary underline">
                {showUnpriced ? 'Ocultar' : 'Mostrarlas'}
              </button>
            </p>
          )}
        </fieldset>

        <div
          id="search-filters"
          className={`${filtersOpen ? 'flex' : 'hidden'} md:flex flex-wrap items-center gap-2 md:gap-3 px-2 md:px-3 pb-1 pt-2 md:pt-3 border-t border-border text-xs`}
        >
          <select value={department} onChange={(e) => { setDepartment(e.target.value); setPage(1); }} aria-label="Departamento" className="bg-surface rounded-full px-4 py-2.5 text-foreground outline-none cursor-pointer">
            <option value="">Todos los departamentos</option>
            {department.includes(',') && <option value={department}>{department.replaceAll(',', ' y ')}</option>}
            {departments.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} aria-label="Categoría" className="bg-surface rounded-full px-4 py-2.5 text-foreground outline-none cursor-pointer">
            <option value="">Cualquier experiencia</option>
            {category.includes(',') && <option value={category}>Campo y viñedos</option>}
            {experienceCategories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={locationFilter}
            onChange={(e) => { setLocationFilter(e.target.value); setPage(1); }}
            aria-label="Filtrar por ubicación"
            className="bg-surface rounded-full px-4 py-2.5 text-foreground outline-none cursor-pointer"
          >
            <option value="all">Todas las ubicaciones</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
          <select
            value={minBeds}
            onChange={(e) => { setMinBeds(Number(e.target.value)); setPage(1); }}
            aria-label="Dormitorios mínimos"
            className="bg-surface rounded-full px-4 py-2.5 text-foreground outline-none cursor-pointer"
          >
            <option value={0}>Cualquier cantidad de dormitorios</option>
            {[3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n}+ dormitorios</option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}
            aria-label="Tipo de propiedad"
            className="bg-surface rounded-full px-4 py-2.5 text-foreground outline-none cursor-pointer"
          >
            <option value="">Cualquier tipo</option>
            {Object.entries(typeLabels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          <input
            type="number"
            min={1}
            value={guests || ''}
            onChange={(e) => { setGuests(Number(e.target.value)); setPage(1); }}
            placeholder="Huéspedes"
            aria-label="Número de huéspedes"
            className="w-32 bg-surface rounded-full px-4 py-2.5 text-foreground outline-none"
          />
          <span className="text-muted ml-auto">
            {filteredProperties.length} de {properties.length} residencias
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-foreground underline underline-offset-2 hover:text-muted"
            >
              Restablecer
            </button>
          )}
        </div>
      </form>
      </div>

      <div ref={gridTop} className="isolate mt-5 md:mt-10 scroll-mt-16 flex w-full flex-col">
        {filteredProperties.length === 0 && (
          <p className="col-span-full text-center text-muted text-sm">
            Ninguna residencia coincide con su búsqueda y filtros.
          </p>
        )}
        {visibleProperties.map((prop, index) => {
          const content = (
            <>
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                <PropertyImage
                  src={prop.image}
                  alt={`${prop.title}, ${prop.location}`}
                  variant="card"
                  sizes="100vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2330]/80 via-[#163A4D]/25 to-transparent" />
              {/* The bottom padding is what the next card covers, so it never hides the text. */}
              <div className="relative mx-auto w-full max-w-7xl px-6 md:px-10 pt-6 pb-16 md:pb-24 text-white">
                <span className="inline-block rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-black shadow-sm">{prop.price}</span>
                <p className="mt-2 text-xs font-medium uppercase tracking-wide text-white/85">{prop.location}</p>
                <h3 className="mt-1 text-2xl md:text-4xl font-semibold tracking-tight [text-shadow:0_2px_12px_rgba(13,35,48,0.6)]">{prop.title}</h3>
                <div className="mt-2 flex items-center gap-4 text-xs font-medium text-white/90">
                  <span className="flex items-center gap-1.5"><Bed className="w-4 h-4" />{prop.beds} Dorm.</span>
                  <span className="flex items-center gap-1.5"><Bath className="w-4 h-4" />{prop.baths} Baños</span>
                  <span className="flex items-center gap-1.5"><Maximize className="w-4 h-4" />{prop.area}</span>
                  <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </>
          );
          const inner = 'group relative flex min-h-[300px] w-full flex-col justify-end aspect-[16/10] md:aspect-[21/9]';
          return (
            <article
              key={prop.id}
              style={{ zIndex: index + 1 }}
              className={`relative w-full overflow-hidden rounded-t-[32px] md:rounded-t-[44px] bg-primary shadow-[0_-14px_40px_rgba(15,41,66,0.16)] ${index > 0 ? '-mt-10 md:-mt-14' : ''}`}
            >
              {prop.href ? (
                // Plain anchor on purpose: a full page load works on every browser, including iPhones.
                <a href={prop.href} className={inner} aria-label={`Ver ${prop.title}`}>{content}</a>
              ) : (
                <div className={inner}>{content}</div>
              )}
            </article>
          );
        })}
      </div>

      {filteredProperties.length > 0 && (
        <nav
          aria-label="Paginación"
          className="mx-auto w-full max-w-7xl px-4 md:px-6 mt-5 md:mt-10 grid grid-cols-1 md:grid-cols-3 items-center gap-2 md:gap-4 text-sm"
        >
          <label className="justify-self-center md:justify-self-start inline-flex items-center gap-2 text-xs text-muted">
            Por página
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              aria-label="Propiedades por página"
              className="bg-white border border-border rounded-full px-4 py-2.5 text-foreground outline-none cursor-pointer"
            >
              {PAGE_SIZES.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>

          <p className="justify-self-center text-xs text-muted">
            {pageStart + 1}–{Math.min(pageStart + pageSize, filteredProperties.length)} de {filteredProperties.length} propiedades
          </p>

          <div className="justify-self-center md:justify-self-end inline-flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Página anterior"
              className="w-11 h-11 rounded-full bg-white border border-border flex items-center justify-center hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs text-muted min-w-[5.5rem] text-center">
              Página {currentPage} de {totalPages}
            </span>
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Página siguiente"
              className="w-11 h-11 rounded-full bg-white border border-border flex items-center justify-center hover:bg-surface disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </nav>
      )}
    </>
  );
}
