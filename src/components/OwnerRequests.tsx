'use client';

import { useEffect, useState } from 'react';
import { subscribeToOwnerLeads, updateLeadStatus } from '../services/dbService';
import { timeAgo, whatsappUrl } from '../utils/format';
import type { Lead, LeadStatus } from '../types/firestore';

const statusLabels: Record<LeadStatus, string> = { new: 'Nueva', contacted: 'Contactado', closed: 'Cerrada' };

/** Guests' requests for the signed-in owner's listings, updated live while the panel is open. */
export default function OwnerRequests({ ownerId, titles }: { ownerId: string; titles: Record<string, string> }) {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => subscribeToOwnerLeads(ownerId, setLeads, (err) => { console.error('Loading requests failed:', err); setFailed(true); }), [ownerId]);

  const fresh = leads?.filter((l) => l.status === 'new').length ?? 0;
  const setStatus = (id: string, status: LeadStatus) => updateLeadStatus(id, status).catch(() => setFailed(true));

  return (
    <section className="border border-border bg-white p-5 md:p-8">
      <h2 className="text-lg font-semibold tracking-tight text-primary">
        Solicitudes {fresh > 0 && <span className="ml-1 bg-accent-cta px-2 py-0.5 text-xs text-white">{fresh} {fresh === 1 ? 'nueva' : 'nuevas'}</span>}
      </h2>
      <p className="mt-1 text-sm text-muted">
        Vos respondés las consultas y confirmás las estadías. Una solicitud no es una reserva hasta que la confirmes.
      </p>
      {failed && <p role="alert" className="mt-3 text-sm text-red-600">No se pudieron cargar o actualizar las solicitudes.</p>}
      {!failed && !leads && <p className="mt-3 text-sm text-muted">Cargando…</p>}
      {leads?.length === 0 && <p className="mt-3 text-sm text-muted">Todavía no recibiste solicitudes.</p>}
      <ul className="mt-3 divide-y divide-border">
        {leads?.map((lead) => {
          const reply = whatsappUrl(lead.phone, `Hola ${lead.clientName}, recibí tu solicitud por ${titles[lead.propertyId] ?? 'mi propiedad'} en Magellan.`);
          return (
            <li key={lead.id} className="py-4 text-sm">
              <p className="font-semibold">{lead.clientName}</p>
              <p className="text-muted">{titles[lead.propertyId] ?? lead.propertyId} · {timeAgo(lead.createdAt)}</p>
              {lead.message && <p className="mt-2 whitespace-pre-line">{lead.message}</p>}
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                {reply && <a href={reply} target="_blank" rel="noopener noreferrer" className="text-secondary underline">Responder por WhatsApp</a>}
                {lead.phone && <a href={`tel:${lead.phone}`} className="text-secondary underline">{lead.phone}</a>}
                {lead.email && <a href={`mailto:${lead.email}`} className="break-all text-secondary underline">{lead.email}</a>}
                <label className="ml-auto flex items-center gap-2">
                  Estado
                  <select value={lead.status} onChange={(e) => setStatus(lead.id, e.target.value as LeadStatus)} className="border border-border bg-white px-2 py-1.5">
                    {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
