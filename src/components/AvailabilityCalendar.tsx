'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const pad = (n: number) => String(n).padStart(2, '0');
const iso = (year: number, month: number, day: number) => `${year}-${pad(month + 1)}-${pad(day)}`;
/** Today in Uruguay, so the server and the visitor's browser agree. */
export const todayInUruguay = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Montevideo' }).format(new Date());

/** Every date from a to b, both included, in either order. */
export function datesBetween(a: string, b: string): string[] {
  const [from, to] = a <= b ? [a, b] : [b, a];
  const dates: string[] = [];
  for (const day = new Date(`${from}T00:00:00Z`); ; day.setUTCDate(day.getUTCDate() + 1)) {
    const value = day.toISOString().slice(0, 10);
    if (value > to) return dates;
    dates.push(value);
  }
}

/** One month of availability. Read only unless `onPick` is given. */
export default function AvailabilityCalendar({ booked, selected, onPick, unknown = false }: { booked: string[]; selected?: string | null; onPick?: (date: string) => void; /** No data from the owner: show the month without claiming any day is free. */ unknown?: boolean }) {
  const today = todayInUruguay();
  const [offset, setOffset] = useState(0);
  const first = new Date(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1 + offset, 1);
  const year = first.getFullYear();
  const month = first.getMonth();
  const blanks = (first.getDay() + 6) % 7; // weeks start on Monday
  const length = new Date(year, month + 1, 0).getDate();
  const taken = new Set(booked);
  const title = new Intl.DateTimeFormat('es-UY', { month: 'long', year: 'numeric' }).format(first);
  const arrow = 'w-10 h-10 flex items-center justify-center border border-border disabled:opacity-30';

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <button type="button" className={arrow} disabled={offset === 0} onClick={() => setOffset(offset - 1)} aria-label="Mes anterior">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <p className="text-sm font-semibold first-letter:uppercase" aria-live="polite">{title}</p>
        <button type="button" className={arrow} disabled={offset >= 17} onClick={() => setOffset(offset + 1)} aria-label="Mes siguiente">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].map((d) => (
          <span key={d} className="py-1 font-semibold text-muted">{d}</span>
        ))}
        {Array.from({ length: blanks }, (_, i) => <span key={`blank-${i}`} />)}
        {Array.from({ length }, (_, i) => {
          const date = iso(year, month, i + 1);
          const past = date < today;
          const busy = taken.has(date);
          const look = past ? 'text-muted/50' : unknown ? 'bg-surface/60' : busy ? 'bg-primary text-white line-through' : 'bg-success/15 text-foreground';
          const className = `py-2 ${look} ${selected === date ? 'outline-2 outline-primary' : ''}`;
          const label = `${i + 1} de ${title}: ${unknown ? 'sin datos' : busy ? 'ocupado' : 'disponible'}`;
          return onPick ? (
            <button key={date} type="button" disabled={past} aria-label={label} aria-pressed={busy} onClick={() => onPick(date)} className={className}>
              {i + 1}
            </button>
          ) : (
            <span key={date} title={past ? undefined : label} className={className}>{i + 1}</span>
          );
        })}
      </div>
      <p hidden={unknown} className={`mt-3 gap-4 text-xs text-muted ${unknown ? '' : 'flex'}`}>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-success/15 border border-success" /> Disponible</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-primary" /> Ocupado</span>
      </p>
    </div>
  );
}
