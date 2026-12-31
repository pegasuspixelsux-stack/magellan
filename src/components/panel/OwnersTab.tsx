'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import CalendarFreshness from '@/src/components/CalendarFreshness';
import { propertyPath } from '@/src/lib/seo';
import { getOwnerContact, planLabels, saveOwnerContact, setSuspended, type OwnerContact, type OwnerPlan } from '@/src/services/directoryService';
import { whatsappUrl } from '@/src/utils/format';
import type { Property } from '@/src/types/firestore';

const field = 'w-full border border-border bg-white px-3 py-2 text-base';

type Row = { property: Property; contact: OwnerContact };
type Owner = { key: string; name: string; rows: Row[] };

/** Listings of the same person: matched by email or name, otherwise by their account. */
function group(rows: Row[]): Owner[] {
  const owners = new Map<string, Owner>();
  for (const row of rows) {
    const { property, contact } = row;
    const key = (contact.email || contact.name || property.ownerId || 'sin-vincular').toLowerCase();
    const owner = owners.get(key) ?? { key, name: contact.name || contact.email || (property.ownerId ? 'Propietario sin nombre' : 'Sin propietario vinculado'), rows: [] };
    owner.rows.push(row);
    owners.set(key, owner);
  }
  return [...owners.values()];
}

/** One listing's status, private owner data and, for admins, plan. */
function Listing({ row, admin, onSaved }: { row: Row; admin: boolean; onSaved: (contact: OwnerContact) => void }) {
  const { property } = row;
  const [contact, setContact] = useState(row.contact);
  const [message, setMessage] = useState('');
  const extra = (property.services?.length ?? 0) > 0;
  const compliance = !extra ? 'No incluye servicios extra' : property.registrationNumber ? `Registro Nº ${property.registrationNumber}` : 'Falta el Nº de Registro';

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { plan, ...data } = contact;
      await saveOwnerContact(property.id, admin ? { ...data, plan } : data);
      setMessage('Guardado.');
      onSaved(contact);
    } catch {
      setMessage('No se pudo guardar.');
    }
  };

  return (
    <li className="space-y-2 border border-border p-4">
      <Link href={propertyPath(property)} className="font-semibold text-secondary underline">{property.title}</Link>
      {property.status === 'suspended' && <p className="text-red-600">Suspendida: no se muestra al público.</p>}
      <p>Plan: {planLabels[row.contact.plan ?? 'trial']}</p>
      {property.calendarUpdatedAt ? <CalendarFreshness updatedAt={property.calendarUpdatedAt} /> : <p className="text-muted">Calendario sin cargar</p>}
      <p className={extra && !property.registrationNumber ? 'font-semibold text-red-600' : ''}>Decreto 338/026: {compliance}</p>
      <p>Asesores Independientes: {property.availableForAdvisors ? 'Activo' : 'Inactivo'}</p>
      <details>
        <summary className="cursor-pointer text-secondary">Datos del propietario</summary>
        <form onSubmit={save} className="mt-3 space-y-2">
          <input placeholder="Nombre" aria-label="Nombre" maxLength={120} className={field} value={contact.name ?? ''} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
          <input type="email" placeholder="Correo" aria-label="Correo" maxLength={320} className={field} value={contact.email ?? ''} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
          <input type="tel" placeholder="WhatsApp" aria-label="WhatsApp" maxLength={30} className={field} value={contact.phone ?? ''} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
          {admin && (
            <select aria-label="Plan" className={field} value={contact.plan ?? 'trial'} onChange={(e) => setContact({ ...contact, plan: e.target.value as OwnerPlan })}>
              {Object.entries(planLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          )}
          <button type="submit" className="border border-primary px-4 py-2">Guardar</button>
          {message && <span role="status" className="ml-3">{message}</span>}
        </form>
      </details>
    </li>
  );
}

/** Owners and their listings: everything for admins, the account's own listings for co-hosts. */
export default function OwnersTab({ listings, admin, onChanged }: { listings: Property[]; admin: boolean; onChanged: () => void }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let current = true;
    Promise.all(listings.map(async (property) => ({ property, contact: await getOwnerContact(property.id).catch(() => ({})) })))
      .then((loaded) => { if (current) setRows(loaded); });
    return () => { current = false; };
  }, [listings]);

  const toggle = async (owner: Owner, suspend: boolean) => {
    if (suspend && !window.confirm(`¿Suspender las ${owner.rows.length} publicaciones de ${owner.name}? Dejan de mostrarse al público.`)) return;
    setError('');
    try {
      await setSuspended(owner.rows.map((r) => r.property), suspend);
      onChanged();
    } catch {
      setError('No se pudo cambiar el estado.');
    }
  };

  if (!rows) return <p className="text-sm text-muted">Cargando…</p>;
  const query = search.trim().toLowerCase();
  const owners = group(rows).filter((o) => !query || `${o.name} ${o.rows.map((r) => `${r.property.title} ${r.contact.email ?? ''}`).join(' ')}`.toLowerCase().includes(query));

  return (
    <div className="space-y-4 border border-border bg-white p-5 md:p-8 text-sm">
      <input type="search" placeholder="Buscar por propietario o propiedad" aria-label="Buscar" className={field} value={search} onChange={(e) => setSearch(e.target.value)} />
      {error && <p role="alert" className="text-red-600">{error}</p>}
      {owners.length === 0 && <p className="text-muted">No hay propietarios para mostrar.</p>}
      <ul className="divide-y divide-border">
        {owners.map((owner) => {
          const contact = owner.rows.find((r) => r.contact.phone || r.contact.email)?.contact ?? {};
          const phone = contact.phone || owner.rows.find((r) => r.property.ownerPhone)?.property.ownerPhone || '';
          const wa = whatsappUrl(phone, `Hola, te escribo desde Magellan.`);
          const suspended = owner.rows.every((r) => r.property.status === 'suspended');
          return (
            <li key={owner.key} className="space-y-2 py-4">
              <p className="font-semibold">{owner.name} <span className="font-normal text-muted">· {owner.rows.length} {owner.rows.length === 1 ? 'propiedad' : 'propiedades'}</span></p>
              <p className="flex flex-wrap gap-x-4">
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="text-secondary underline">WhatsApp {phone}</a>}
                {contact.email && <a href={`mailto:${contact.email}`} className="break-all text-secondary underline">{contact.email}</a>}
                {!wa && !contact.email && <span className="text-muted">Sin datos de contacto</span>}
              </p>
              <div className="flex flex-wrap gap-2">
                <button type="button" aria-expanded={open === owner.key} onClick={() => setOpen(open === owner.key ? '' : owner.key)} className="bg-primary px-4 py-2 text-white">
                  {open === owner.key ? 'Ocultar propiedades' : 'Ver propiedades'}
                </button>
                {admin && (
                  <button type="button" onClick={() => toggle(owner, !suspended)} className="border border-accent-cta px-4 py-2 text-accent-cta">
                    {suspended ? 'Activar' : 'Suspender'}
                  </button>
                )}
              </div>
              {open === owner.key && (
                <ul className="space-y-3 pt-2">
                  {owner.rows.map((row) => (
                    <Listing key={row.property.id} row={row} admin={admin} onSaved={(saved) => setRows((all) => all!.map((r) => (r.property.id === row.property.id ? { ...r, contact: saved } : r)))} />
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
