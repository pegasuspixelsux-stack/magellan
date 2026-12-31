'use client';

import { useEffect, useState } from 'react';
import { getAdvisors, type Advisor } from '@/src/services/directoryService';
import { whatsappUrl } from '@/src/utils/format';

/** Published advisors, read only. Shown on /servicios and to single owners in their panel. */
export default function AdvisorList() {
  const [advisors, setAdvisors] = useState<Advisor[] | null>(null);
  useEffect(() => {
    getAdvisors().then(setAdvisors).catch(() => setAdvisors([]));
  }, []);

  if (!advisors) return <p className="italic">Cargando…</p>;
  if (advisors.length === 0) return <p className="italic">Todavía no hay asesores publicados.</p>;
  return (
    <ul className="divide-y divide-border border-y border-border">
      {advisors.map((a) => {
        const wa = whatsappUrl(a.phone, `Hola ${a.name}, te encontré en el directorio de Magellan.`);
        return (
          <li key={a.id} className="py-3 text-foreground">
            <p className="font-semibold">{a.name}</p>
            <p className="text-muted">{a.zones.join(' · ')}</p>
            <p className="mt-1 flex flex-wrap gap-x-4">
              {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="text-secondary underline">WhatsApp</a>}
              {a.email && <a href={`mailto:${a.email}`} className="break-all text-secondary underline">{a.email}</a>}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
