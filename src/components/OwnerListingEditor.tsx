'use client';

import { propertyPath } from '@/src/lib/seo';
import { useState } from 'react';
import Link from 'next/link';
import ImageUpload from './ImageUpload';
import { MIN_NIGHT_USD, MIN_PRICE_HELP, MIN_WEEKEND_USD } from '../lib/searchOptions';
import AvailabilityCalendar, { datesBetween, todayInUruguay } from './AvailabilityCalendar';
import { confirmCalendar, updateOwnerListing } from '../services/dbService';
import { partyPolicies, type PartyPolicy } from '../lib/houseRules';
import { baseServices, extraServices, type ExtraService } from '../lib/ownerServices';
import type { Property } from '../types/firestore';

const field = 'w-full border border-border bg-white px-4 py-3 text-base';
const heading = 'text-lg font-semibold tracking-tight text-primary mb-3';
const prices = [
  ['pricePerDayUsd', 'Precio por día (USD)'],
  ['pricePerWeekendUsd', 'Fin de semana, 2 noches (USD)'],
  ['pricePerWeekUsd', 'Precio por semana (USD)'],
  ['pricePerMonthUsd', 'Precio por mes (USD)'],
] as const;

/** Everything an owner can change on their own listing. */
export default function OwnerListingEditor({ property }: { property: Property }) {
  const [booked, setBooked] = useState<string[]>(property.bookedDates ?? []);
  const [photos, setPhotos] = useState(property.photos);
  const [mode, setMode] = useState<'busy' | 'free'>('busy');
  const [start, setStart] = useState<string | null>(null);
  const [services, setServices] = useState<ExtraService[]>(property.services ?? []);
  const [phone, setPhone] = useState(property.ownerPhone ?? '');
  const [forAdvisors, setForAdvisors] = useState(property.availableForAdvisors === true);
  const [guests, setGuests] = useState(String(property.specs.maxGuests ?? ''));
  const [parties, setParties] = useState<PartyPolicy>(property.partiesAllowed ?? 'none');
  const [deposit, setDeposit] = useState(property.depositRequired === true);
  const [depositNote, setDepositNote] = useState(property.depositNote ?? '');
  const [onSite, setOnSite] = useState(property.ownerOnSite === true);
  const [registration, setRegistration] = useState(property.registrationNumber ?? '');
  const [rates, setRates] = useState(() => Object.fromEntries(prices.map(([key]) => [key, String(property.specs[key] ?? '')])));
  const [state, setState] = useState<'idle' | 'dirty' | 'saving' | 'saved' | 'error'>('idle');

  // First tap sets the start of the range, the second applies it (tap the same day twice for one day).
  const pick = (date: string) => {
    if (!start) return setStart(date);
    const range = datesBetween(start, date);
    setBooked((current) => (mode === 'busy' ? [...new Set([...current, ...range])] : current.filter((d) => !range.includes(d))));
    setStart(null);
    setCalendarDirty(true);
    setState('dirty');
  };

  const [priceError, setPriceError] = useState('');
  const [calendarDirty, setCalendarDirty] = useState(false);
  const [confirmed, setConfirmed] = useState<'' | 'ok' | 'error'>('');
  const confirm = async () => {
    try {
      await confirmCalendar(property.id, [...booked].sort());
      setCalendarDirty(false);
      setConfirmed('ok');
    } catch {
      setConfirmed('error');
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const tooLow = (key: string, min: number) => rates[key] !== '' && Number(rates[key]) < min;
    if (tooLow('pricePerDayUsd', MIN_NIGHT_USD) || tooLow('pricePerWeekendUsd', MIN_WEEKEND_USD)) {
      setPriceError(`${MIN_PRICE_HELP} El fin de semana (2 noches) parte de USD ${MIN_WEEKEND_USD}.`);
      return;
    }
    setPriceError('');
    setState('saving');
    const today = todayInUruguay();
    try {
      await updateOwnerListing(property.id, {
        bookedDates: calendarDirty ? booked.filter((d) => d >= today).sort() : undefined,
        photos,
        services,
        registrationNumber: registration.trim(),
        ownerPhone: phone.trim(),
        availableForAdvisors: forAdvisors,
        maxGuests: Number(guests),
        partiesAllowed: parties,
        depositRequired: deposit,
        depositNote: deposit ? depositNote.trim() : '',
        ownerOnSite: onSite,
        prices: Object.fromEntries(prices.map(([key]) => [key, Number(rates[key]) > 0 ? Number(rates[key]) : null])),
      });
      setCalendarDirty(false);
      setState('saved');
    } catch (err) {
      console.error('Saving the listing failed:', err);
      setState('error');
    }
  };

  return (
    <form onSubmit={save} onChange={() => setState('dirty')} className="border border-border bg-white p-5 md:p-8 space-y-10">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">{property.title}</h2>
        <Link href={propertyPath(property)} className="text-secondary text-sm underline">Ver la ficha pública</Link>
      </div>

      <section>
        <h3 className={heading}>Contacto</h3>
        <label className="block text-sm font-semibold">
          Tu WhatsApp (se muestra en la ficha)
          <input type="tel" maxLength={30} placeholder="+598 99 000 000" value={phone} onChange={(e) => setPhone(e.target.value)} className={`${field} mt-1 font-normal`} />
        </label>
        <p className="mt-2 text-xs text-muted">Los huéspedes te escriben a este número para avisarte de cada solicitud. Magellan no responde por vos.</p>
      </section>

      <section>
        <h3 className={heading}>Asesores Independientes</h3>
        <label className="flex cursor-pointer items-start gap-3 text-sm font-semibold">
          <input type="checkbox" role="switch" checked={forAdvisors} onChange={(e) => setForAdvisors(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
          Incluir esta propiedad en las opciones de Asesores Independientes
        </label>
        <p className="mt-2 text-xs text-muted">
          Los asesores son terceros independientes contratados y pagados directamente por el viajero que busca propiedad.
          Si no activás esta opción, tu propiedad no aparecerá en el listado de los asesores.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className={heading}>Reglas de la casa</h3>
        <label className="block text-sm font-semibold">
          Máximo de personas
          <input type="number" required min={1} max={50} step={1} inputMode="numeric" value={guests} onChange={(e) => setGuests(e.target.value)} className={`${field} mt-1 font-normal`} />
        </label>
        <label className="block text-sm font-semibold">
          Fiestas y eventos
          <select value={parties} onChange={(e) => setParties(e.target.value as PartyPolicy)} className={`${field} mt-1 font-normal`}>
            {Object.entries(partyPolicies).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
          <input type="checkbox" role="switch" checked={deposit} onChange={(e) => setDeposit(e.target.checked)} className="h-5 w-5" />
          Solicito garantía o depósito
        </label>
        {deposit && (
          <input maxLength={200} aria-label="Detalle de la garantía" placeholder="Se solicita garantía o firma de acuerdo al entregar las llaves" value={depositNote} onChange={(e) => setDepositNote(e.target.value)} className={field} />
        )}
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input type="checkbox" checked={onSite} onChange={(e) => setOnSite(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
          El propietario vive en la misma propiedad o al lado / casa al fondo
        </label>
      </section>

      <section>
        <h3 className={heading}>Disponibilidad</h3>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {([['busy', 'Marcar ocupado'], ['free', 'Marcar disponible']] as const).map(([value, label]) => (
            <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)} className={`py-3 text-sm font-medium border border-border ${mode === value ? 'bg-secondary text-white' : ''}`}>
              {label}
            </button>
          ))}
        </div>
        <p className="mb-3 text-sm text-muted" role="status">
          {start ? 'Ahora tocá el último día del rango.' : 'Tocá el primer día y después el último. Para un solo día, tocalo dos veces.'}
        </p>
        <AvailabilityCalendar booked={booked} selected={start} onPick={pick} />
        <button type="button" onClick={confirm} className="mt-3 w-full border border-primary py-3 text-sm font-medium">
          Confirmar que sigue actualizado
        </button>
        {confirmed === 'ok' && <p role="status" className="mt-2 text-sm text-success">Listo: calendario confirmado hoy.</p>}
        {confirmed === 'error' && <p role="alert" className="mt-2 text-sm text-red-600">No se pudo confirmar. Probá de nuevo.</p>}
      </section>

      <section>
        <h3 className={heading}>Fotos</h3>
        {photos.length > 0 && (
          <ul className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-3">
            {photos.map((photo, i) => (
              <li key={photo.url}>
                {/* eslint-disable-next-line @next/next/no-img-element -- small thumbnails of owner uploads */}
                <img src={photo.url} alt={`Foto ${i + 1}`} className="aspect-square w-full object-cover" />
                <button
                  type="button"
                  disabled={photos.length === 1}
                  onClick={() => { setPhotos((current) => current.filter((p) => p.url !== photo.url)); setState('dirty'); }}
                  className="mt-1 w-full border border-border py-1 text-xs disabled:opacity-40"
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        )}
        <ImageUpload spanish multiple onUploaded={({ url, fileId }) => { setPhotos((current) => [...current, { url, fileId }]); setState('dirty'); }} />
        <p className="mt-2 text-xs text-muted">Las fotos nuevas y las quitadas se aplican al guardar.</p>
      </section>

      <section>
        <h3 className={heading}>Servicios incluidos</h3>
        <div className="space-y-2 text-sm">
          {baseServices.map((label) => (
            <label key={label} className="flex items-center gap-3 text-muted">
              <input type="checkbox" checked disabled /> {label}
            </label>
          ))}
          {(Object.entries(extraServices) as [ExtraService, string][]).map(([key, label]) => (
            <label key={key} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={services.includes(key)}
                onChange={(e) => setServices((current) => (e.target.checked ? [...current, key] : current.filter((s) => s !== key)))}
              />
              {label}
            </label>
          ))}
        </div>
        <div className="mt-4 bg-surface p-4">
          {services.length > 0 && (
            <p className="text-sm mb-3">
              Según el Decreto 338/026, al incluir servicios adicionales durante la estadía debés inscribir tu propiedad en
              el Ministerio de Turismo y exhibir tu número. Si preferís no incluirlos, podés derivar a los huéspedes a
              nuestro <Link href="/servicios" className="text-secondary underline">Directorio de Servicios</Link> externos.
            </p>
          )}
            <label className="block text-sm font-semibold">
              Nº de Registro (Ministerio de Turismo){services.length === 0 && ' (opcional)'}
              <input maxLength={50} value={registration} onChange={(e) => setRegistration(e.target.value)} className={`${field} mt-1 font-normal`} />
            </label>
        </div>
      </section>

      <section>
        <h3 className={heading}>Tarifas</h3>
        <p className="mb-3 text-sm text-muted">{MIN_PRICE_HELP}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {prices.map(([key, label]) => (
            <label key={key} className="block text-sm">
              {label}
              <input type="number" min={key === 'pricePerDayUsd' ? MIN_NIGHT_USD : key === 'pricePerWeekendUsd' ? MIN_WEEKEND_USD : 1} step="any" value={rates[key]} onChange={(e) => setRates({ ...rates, [key]: e.target.value })} className={`${field} mt-1`} />
            </label>
          ))}
        </div>
      </section>

      <div>
        {priceError && <p role="alert" className="mb-2 text-sm text-red-600">{priceError}</p>}
        <button type="submit" disabled={state === 'saving'} className="w-full bg-primary py-3.5 text-sm font-medium text-white disabled:opacity-50">
          {state === 'saving' ? 'Guardando…' : 'Guardar cambios'}
        </button>
        {state === 'dirty' && <p className="mt-2 text-sm text-muted">Tenés cambios sin guardar.</p>}
        {state === 'saved' && <p role="status" className="mt-2 text-sm text-success">Cambios guardados.</p>}
        {state === 'error' && <p role="alert" className="mt-2 text-sm text-red-600">No se pudo guardar. Probá de nuevo.</p>}
      </div>
    </form>
  );
}
