'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import AdvisorList from './AdvisorList';
import { addAdvisor, advisorZones, getAdvisors, setAdvisorActive, type Advisor } from '@/src/services/directoryService';
import { whatsappUrl } from '@/src/utils/format';

const field = 'w-full border border-border bg-white px-3 py-2.5 text-base';
const blank = { name: '', phone: '', email: '', zones: [] as string[] };

export default function AdvisorsTab({ admin }: { admin: boolean }) {
  const [advisors, setAdvisors] = useState<Advisor[]>([]);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    if (!admin) return;
    getAdvisors(true).then(setAdvisors).catch(() => setError('No se pudo cargar el listado.'));
  }, [admin]);
  useEffect(load, [load]);

  const run = async (action: () => Promise<void>) => {
    setError('');
    try {
      await action();
      load();
    } catch {
      setError('No se pudo guardar. Probá de nuevo.');
    }
  };

  return (
    <div className="space-y-5 border border-border bg-white p-5 md:p-8 text-sm">
      <p className="bg-surface p-4">
        Los asesores son terceros independientes contratados y pagados directamente por quien busca propiedad. Solo
        acceden al listado de inmuebles cuyos propietarios activaron esta opción.
      </p>
      <Link href="/properties?modo=asesores" className="inline-block bg-accent-cta px-4 py-3 font-semibold text-white hover:bg-accent-cta-hover">
        Ver propiedades habilitadas para asesores
      </Link>
      {error && <p role="alert" className="text-red-600">{error}</p>}

      {!admin ? <AdvisorList /> : (
        <>
          <ul className="divide-y divide-border border-y border-border">
            {advisors.length === 0 && <li className="py-3 text-muted">Todavía no hay asesores cargados.</li>}
            {advisors.map((a) => {
              const wa = whatsappUrl(a.phone, `Hola ${a.name}, te escribo desde Magellan.`);
              return (
                <li key={a.id} className="space-y-1 py-4">
                  <p className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">{a.name}</span>
                    <span className={`px-2.5 py-1 text-xs font-medium ${a.active ? 'bg-success/10 text-success' : 'bg-surface text-muted'}`}>
                      {a.active ? 'Activo' : 'Pausado'} · USD 50/mes
                    </span>
                  </p>
                  <p className="text-muted">{a.zones.join(' · ') || 'Sin zonas'}</p>
                  <p className="flex flex-wrap gap-x-4 gap-y-1">
                    {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="text-secondary underline">WhatsApp {a.phone}</a>}
                    {a.email && <a href={`mailto:${a.email}`} className="break-all text-secondary underline">{a.email}</a>}
                    <Link href="/servicios#asesores" className="text-secondary underline">Ver en el directorio</Link>
                    <button type="button" onClick={() => run(() => setAdvisorActive(a.id, !a.active))} className="ml-auto border border-primary px-3 py-1.5">
                      {a.active ? 'Pausar' : 'Activar'}
                    </button>
                  </p>
                </li>
              );
            })}
          </ul>

          <form
            onSubmit={(e) => { e.preventDefault(); void run(async () => { await addAdvisor({ ...form, name: form.name.trim(), active: true }); setForm(blank); }); }}
            className="space-y-3"
          >
            <h3 className="font-semibold text-primary">Agregar asesor</h3>
            <input required placeholder="Nombre" aria-label="Nombre" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input required type="tel" placeholder="WhatsApp" aria-label="WhatsApp" className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input type="email" placeholder="Correo" aria-label="Correo" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <fieldset className="flex flex-wrap gap-x-4 gap-y-2">
              <legend className="sr-only">Zonas</legend>
              {advisorZones.map((zone) => (
                <label key={zone} className="flex items-center gap-2">
                  <input type="checkbox" checked={form.zones.includes(zone)} onChange={(e) => setForm({ ...form, zones: e.target.checked ? [...form.zones, zone] : form.zones.filter((z) => z !== zone) })} />
                  {zone}
                </label>
              ))}
            </fieldset>
            <button type="submit" className="bg-primary px-4 py-3 font-medium text-white">Agregar y publicar</button>
          </form>
        </>
      )}
    </div>
  );
}
