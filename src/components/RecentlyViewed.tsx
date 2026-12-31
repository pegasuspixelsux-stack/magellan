'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { readViewed, remember, viewedSnapshot, type Viewed } from '@/src/lib/viewed';

const subscribe = (onChange: () => void) => {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
};

/** Records this visit and offers the visitor's other recent properties as alternatives. */
export default function RecentlyViewed({ current }: { current: Viewed }) {
  const raw = useSyncExternalStore(subscribe, viewedSnapshot, () => null);
  const others = readViewed(raw).filter((v) => v.id !== current.id);

  const { id, href, title, place, price, image } = current;
  useEffect(() => {
    remember({ id, href, title, place, price, image });
  }, [id, href, title, place, price, image]);

  if (!others.length) return null;
  return (
    <section aria-label="Propiedades que ya viste" className="max-w-7xl mx-auto px-2 md:px-6 pb-8 md:pb-16">
      <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-2 md:mb-3">Tu recorrido</h2>
      <p className="mb-2 md:mb-4 text-primary text-2xl sm:text-3xl font-semibold tracking-tight">Vistas y solicitadas por vos</p>
      <ul className="-mx-2 md:-mx-6 flex snap-x snap-mandatory gap-2 md:gap-4 overflow-x-auto scroll-px-2 md:scroll-px-4 px-2 md:px-6 pb-2 [scrollbar-width:none]">
        {others.map((v) => (
          <li key={v.id} className="w-[70%] shrink-0 snap-start sm:w-72">
            <a href={v.href} className="lift group block rounded-3xl bg-white p-2 md:p-4 shadow-sm">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element -- address saved from the listing */}
                {v.image && <img src={v.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                {v.requested && <span className="absolute left-3 top-3 rounded-full bg-accent-cta px-3 py-1 text-[11px] font-semibold text-white">Ya solicitada</span>}
              </span>
              <span className="mt-2 md:mt-4 block truncate font-semibold text-primary">{v.title}</span>
              <span className="block truncate text-sm text-muted">{v.place}</span>
              <span className="mt-1 block text-sm font-semibold">{v.price}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
