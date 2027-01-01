'use client';

import { usePathname } from 'next/navigation';
import { CalendarDays, House, LayoutGrid, Search, SquarePlus } from 'lucide-react';

const items = [
  { label: 'Inicio', href: '/', icon: House },
  { label: 'Propiedades', href: '/properties', icon: LayoutGrid },
  { label: 'Buscar', href: '/properties?advanced', icon: Search, center: true },
  { label: 'Eventos', href: '/eventos', icon: CalendarDays },
  { label: 'Publicar', href: '/como-publicar', icon: SquarePlus },
];

/** Floating bar over the lower part of phone screens, on public pages only. */
export default function BottomNav() {
  const path = usePathname();
  if (/^\/(admin|dashboard|panel)/.test(path)) return null;
  return (
    <>
      {/* Keeps the end of the page clear of the bar. */}
      <div aria-hidden="true" className="h-[calc(5.5rem+env(safe-area-inset-bottom))] md:hidden" />
      <nav aria-label="Accesos principales" className="fixed inset-x-4 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[90] mx-auto max-w-md rounded-full border border-white/60 bg-white/75 shadow-[0_8px_30px_rgba(0,0,0,0.14)] backdrop-blur-xl md:hidden">
        <ul className="grid h-16 grid-cols-5 px-2">
          {items.map(({ label, href, icon: Icon, center }) => {
            const active = !center && path === href;
            return (
              <li key={label}>
                {/* Plain anchor: a full page load works on every browser, including iPhones. */}
                <a href={href} aria-current={active ? 'page' : undefined} className={`flex h-full flex-col items-center justify-center gap-1 text-[10px] font-medium ${active ? 'text-primary' : 'text-neutral-500'}`}>
                  {center ? (
                    <>
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-md">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="sr-only">{label}</span>
                    </>
                  ) : (
                    <>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      {label}
                    </>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
