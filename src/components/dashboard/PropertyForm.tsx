'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MAX_FEATURED } from '../../lib/featured';
import { countFeaturedProperties } from '../../services/dbService';
import ImageUpload from '../ImageUpload';
import { parsePoint } from '../../lib/geo';
import { MIN_NIGHT_USD, MIN_PRICE_HELP, MIN_WEEKEND_USD } from '../../lib/searchOptions';
import TravelFields from './TravelFields';
import type { TravelDetails } from '../../lib/travel';
import PropertyImage from '../PropertyImage';
import type {
  Currency,
  Property,
  PropertyInput,
  PropertyOperation,
  PropertyPhoto,
  PropertyStatus,
  PropertyType,
} from '../../types/firestore';
import { operationLabels, statusLabels, typeLabels } from '../../utils/format';
import { allDepartments } from '../../lib/zones';
import { cardClass, inputClass, labelClass } from './ui';

interface FormState {
  title: string;
  description: string;
  operation: PropertyOperation;
  type: PropertyType;
  status: PropertyStatus;
  price: string;
  currency: Currency;
  department: string;
  city: string;
  neighborhood: string;
  address: string;
  coordinates: string;
  country: string;
  bedrooms: string;
  bathrooms: string;
  areaM2: string;
  garages: string;
  maxGuests: string;
  pricePerDay: string;
  pricePerWeek: string;
  pricePerMonth: string;
  pricePerWeekend: string;
  travel: TravelDetails;
  featured: boolean;
  registrationNumber: string;
  ownerId: string;
  ownerPhone: string;
  photos: PropertyPhoto[];
}

const emptyForm: FormState = {
  title: '',
  description: '',
  operation: 'sale',
  type: 'house',
  status: 'active',
  price: '',
  currency: 'USD',
  department: '',
  city: '',
  neighborhood: '',
  address: '',
  coordinates: '',
  country: '',
  bedrooms: '',
  bathrooms: '',
  areaM2: '',
  garages: '',
  maxGuests: '',
  pricePerDay: '',
  pricePerWeek: '',
  pricePerMonth: '',
  pricePerWeekend: '',
  travel: {},
  featured: false,
  registrationNumber: '',
  ownerId: '',
  ownerPhone: '',
  photos: [],
};

const steps = ['Details', 'Location & specs', 'Photos'] as const;
const DRAFT_KEY = 'magellan:property-draft';

function fromProperty(p: Property): FormState {
  return {
    title: p.title,
    description: p.description,
    operation: p.operation,
    type: p.type,
    status: p.status,
    price: String(p.price),
    currency: p.currency,
    department: p.location.state ?? '',
    city: p.location.city,
    neighborhood: p.location.neighborhood ?? '',
    address: p.location.address ?? '',
    coordinates: p.location.coordinates ? `${p.location.coordinates.lat}, ${p.location.coordinates.lng}` : '',
    country: p.location.country,
    bedrooms: String(p.specs.bedrooms),
    bathrooms: String(p.specs.bathrooms),
    areaM2: String(p.specs.areaM2),
    garages: p.specs.parkingSpaces === undefined ? '' : String(p.specs.parkingSpaces),
    maxGuests: p.specs.maxGuests === undefined ? '' : String(p.specs.maxGuests),
    pricePerDay: p.specs.pricePerDayUsd === undefined ? '' : String(p.specs.pricePerDayUsd),
    pricePerWeek: p.specs.pricePerWeekUsd === undefined ? '' : String(p.specs.pricePerWeekUsd),
    pricePerMonth: p.specs.pricePerMonthUsd === undefined ? '' : String(p.specs.pricePerMonthUsd),
    pricePerWeekend: p.specs.pricePerWeekendUsd === undefined ? '' : String(p.specs.pricePerWeekendUsd),
    travel: {
      driveTimeMvd: p.driveTimeMvd,
      driveTimeColonia: p.driveTimeColonia,
      parkingType: p.parkingType,
      roadAccess: p.roadAccess,
      paymentMethods: p.paymentMethods,
      experienceCategory: p.experienceCategory,
      amenities: p.amenities,
      beachDistance: p.beachDistance,
    },
    featured: p.featured ?? false,
    registrationNumber: p.registrationNumber ?? '',
    ownerId: p.ownerId ?? '',
    ownerPhone: p.ownerPhone ?? '',
    photos: p.photos,
  };
}

interface PropertyFormProps {
  /** Existing property when editing; omit to create a new one. */
  initial?: Property;
  submitLabel: string;
  onSubmit: (data: PropertyInput) => Promise<void>;
}

export default function PropertyForm({ initial, submitLabel, onSubmit }: PropertyFormProps) {
  const router = useRouter();
  const { agent } = useAuth();
  const [form, setForm] = useState<FormState>(initial ? fromProperty(initial) : emptyForm);
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  // Kept out of the saved draft, so a new listing always needs a fresh tick.
  const [declared, setDeclared] = useState(Boolean(initial?.declarationAcceptedAt));
  const [error, setError] = useState<string | null>(null);
  const [draftRestored, setDraftRestored] = useState(false);
  const loadedDraft = useRef(Boolean(initial)); // editing never uses the draft

  // Restore an unsaved draft (new listings only).
  useEffect(() => {
    if (loadedDraft.current) return;
    loadedDraft.current = true;
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const draft = { ...emptyForm, ...JSON.parse(raw) } as FormState;
        queueMicrotask(() => {
          setForm(draft);
          setDraftRestored(true);
        });
      }
    } catch {
      /* storage unavailable or corrupt: start empty */
    }
  }, []);

  // Auto-save the draft as you type (new listings only).
  useEffect(() => {
    if (initial || !loadedDraft.current) return;
    const t = window.setTimeout(() => {
      try {
        window.localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
      } catch {
        /* ignore */
      }
    }, 600);
    return () => window.clearTimeout(t);
  }, [form, initial]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = (): { step: number; message: string } | null => {
    if (!form.title.trim()) return { step: 0, message: 'Add a title.' };
    const price = Number(form.price);
    if (form.price === '' || Number.isNaN(price) || price < 0)
      return { step: 0, message: 'Enter a valid price.' };
    if (form.pricePerDay !== '' && Number(form.pricePerDay) < MIN_NIGHT_USD) return { step: 1, message: MIN_PRICE_HELP };
    if (form.pricePerWeekend !== '' && Number(form.pricePerWeekend) < MIN_WEEKEND_USD)
      return { step: 1, message: `El precio por fin de semana (2 noches) parte de USD ${MIN_WEEKEND_USD}.` };
    if (!form.city.trim()) return { step: 1, message: 'Add the city.' };
    if (form.coordinates.trim() && !parsePoint(form.coordinates)) return { step: 1, message: 'Coordinates must look like -34.91, -54.86.' };
    if (!form.country.trim()) return { step: 1, message: 'Add the country.' };
    return null;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agent || !declared) return;
    const problem = validate();
    if (problem) {
      setStep(problem.step);
      setError(problem.message);
      return;
    }
    setSaving(true);
    setError(null);
    try {
      // The hero shows at most MAX_FEATURED slides, so refuse a new featured listing beyond that.
      if (form.featured && form.status === 'active' && !(initial?.featured && initial.status === 'active')) {
        if ((await countFeaturedProperties(initial?.id)) >= MAX_FEATURED) {
          setError(`Only ${MAX_FEATURED} listings can be featured. Remove the star from another listing first.`);
          setSaving(false);
          return;
        }
      }
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        operation: form.operation,
        type: form.type,
        status: form.status,
        price: Number(form.price),
        currency: form.currency,
        location: {
          city: form.city.trim(),
          neighborhood: form.neighborhood.trim() || undefined,
          address: form.address.trim() || undefined,
          coordinates: parsePoint(form.coordinates),
          state: form.department || undefined,
          country: form.country.trim(),
        },
        specs: {
          ...initial?.specs, // keep stored fields the form does not edit
          maxGuests: Number(form.maxGuests) || undefined,
          pricePerDayUsd: Number(form.pricePerDay) || undefined,
          pricePerWeekUsd: Number(form.pricePerWeek) || undefined,
          pricePerMonthUsd: Number(form.pricePerMonth) || undefined,
          pricePerWeekendUsd: Number(form.pricePerWeekend) || undefined,
          bedrooms: Number(form.bedrooms) || 0,
          bathrooms: Number(form.bathrooms) || 0,
          areaM2: Number(form.areaM2) || 0,
          parkingSpaces: form.garages === '' ? undefined : Number(form.garages) || 0,
        },
        photos: form.photos,
        // Keys are listed so a cleared field is removed, not kept.
        driveTimeMvd: form.travel.driveTimeMvd,
        driveTimeColonia: form.travel.driveTimeColonia,
        parkingType: form.travel.parkingType,
        roadAccess: form.travel.roadAccess,
        experienceCategory: form.travel.experienceCategory,
        beachDistance: form.travel.beachDistance,
        paymentMethods: form.travel.paymentMethods ?? [],
        amenities: form.travel.amenities ?? [],
        featured: form.featured,
        registrationNumber: form.registrationNumber.trim(),
        ownerId: form.ownerId.trim(),
        ownerPhone: form.ownerPhone.trim(),
        declarationAcceptedAt: initial?.declarationAcceptedAt ?? new Date().toISOString(),
        agentId: initial?.agentId ?? agent.id,
        // Public pages cannot read agent profiles, so the contact details live on the listing.
        agentName: initial ? initial.agentName : agent.name || undefined,
        agentPhone: initial ? initial.agentPhone : agent.phone || undefined,
      });
      if (!initial) window.localStorage.removeItem(DRAFT_KEY);
    } catch (err) {
      const code = (err as { code?: string }).code;
      setError(
        code === 'permission-denied'
          ? 'Permission denied. Check that the Firestore rules are published and that you own this listing.'
          : err instanceof Error
            ? err.message
            : 'Could not save the property.'
      );
      setSaving(false);
    }
  };

  const discardDraft = () => {
    window.localStorage.removeItem(DRAFT_KEY);
    setForm(emptyForm);
    setDraftRestored(false);
    setStep(0);
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      {draftRestored && (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface px-5 py-3 text-sm">
          <span>We restored your unsaved draft.</span>
          <button type="button" onClick={discardDraft} className="text-secondary text-xs underline underline-offset-2">
            Discard draft
          </button>
        </div>
      )}

      {/* Step tabs */}
      <div role="tablist" aria-label="Listing steps" className="flex flex-wrap gap-2">
        {steps.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={step === i}
            onClick={() => setStep(i)}
            className={`text-sm font-medium px-5 py-2.5 rounded-full transition-colors ${
              step === i ? 'bg-primary text-white' : 'bg-white border border-border hover:bg-surface'
            }`}
          >
            <span className="opacity-60 mr-2">{i + 1}</span>
            {label}
          </button>
        ))}
      </div>

      <div className={`${cardClass} p-6 md:p-8`}>
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <label htmlFor="p-title" className={labelClass}>Title</label>
              <input id="p-title" className={inputClass} value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Oceanfront villa with private beach" />
            </div>
            <div>
              <label htmlFor="p-desc" className={labelClass}>Description</label>
              <textarea id="p-desc" rows={5} className={`${inputClass} resize-none`} value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Highlights, layout, views, what makes it special…" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label htmlFor="p-op" className={labelClass}>Operation</label>
                <select id="p-op" className={inputClass} value={form.operation} onChange={(e) => set('operation', e.target.value as PropertyOperation)}>
                  {Object.entries(operationLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="p-type" className={labelClass}>Property type</label>
                <select id="p-type" className={inputClass} value={form.type} onChange={(e) => set('type', e.target.value as PropertyType)}>
                  {Object.entries(typeLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="p-status" className={labelClass}>Status</label>
                <select id="p-status" className={inputClass} value={form.status} onChange={(e) => set('status', e.target.value as PropertyStatus)}>
                  {Object.entries(statusLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="p-registration" className={labelClass}>Nº de Registro (Ministerio de Turismo)</label>
              <input id="p-registration" maxLength={50} aria-describedby="p-registration-help" className={inputClass} value={form.registrationNumber} onChange={(e) => set('registrationNumber', e.target.value)} />
              <p id="p-registration-help" className="mt-2 text-xs text-muted">
                Opcional. Obligatorio por Decreto 338/026 únicamente si incluís ropa de cama u otros servicios adicionales durante la estadía.
              </p>
            </div>
            <div>
              <label htmlFor="p-owner-phone" className={labelClass}>WhatsApp del propietario</label>
              <input id="p-owner-phone" type="tel" maxLength={30} className={inputClass} value={form.ownerPhone} onChange={(e) => set('ownerPhone', e.target.value)} />
              <p className="mt-2 text-xs text-muted">Se muestra en la ficha. Las consultas van al propietario, nunca a Magellan.</p>
            </div>
            <div>
              <label htmlFor="p-owner" className={labelClass}>Código del propietario (opcional)</label>
              <input id="p-owner" className={inputClass} value={form.ownerId} onChange={(e) => set('ownerId', e.target.value)} />
              <p className="mt-2 text-xs text-muted">El propietario lo ve al ingresar en /panel. Con él puede editar disponibilidad, servicios y tarifas.</p>
            </div>
            <label className="flex items-start gap-3 rounded-2xl bg-surface px-5 py-4 text-sm cursor-pointer">
              <input type="checkbox" className="mt-0.5" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} />
              <span>
                <span className="font-medium">Feature on the homepage</span>
                <span className="block text-xs text-muted mt-0.5">Shown as a slide in the hero. Up to 5 listings can be featured.</span>
              </span>
            </label>
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2">
                <label htmlFor="p-price" className={labelClass}>Price{form.operation === 'rent' ? ' (per month)' : ''}</label>
                <input id="p-price" type="number" min={0} step="any" className={inputClass} value={form.price} onChange={(e) => set('price', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-cur" className={labelClass}>Currency</label>
                <select id="p-cur" className={inputClass} value={form.currency} onChange={(e) => set('currency', e.target.value as Currency)}>
                  <option value="USD">USD</option>
                  <option value="UYU">UYU</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="p-department" className={labelClass}>Departamento</label>
                <select id="p-department" className={inputClass} value={form.department} onChange={(e) => set('department', e.target.value)}>
                  <option value="">Elegir…</option>
                  {allDepartments.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="p-city" className={labelClass}>City</label>
                <input id="p-city" className={inputClass} value={form.city} onChange={(e) => set('city', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-hood" className={labelClass}>Neighborhood</label>
                <input id="p-hood" className={inputClass} value={form.neighborhood} onChange={(e) => set('neighborhood', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-addr" className={labelClass}>Address (optional)</label>
                <input id="p-addr" className={inputClass} value={form.address} onChange={(e) => set('address', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-coords" className={labelClass}>Coordenadas para el mapa (opcional)</label>
                <input id="p-coords" placeholder="-34.91, -54.86" className={inputClass} value={form.coordinates} onChange={(e) => set('coordinates', e.target.value)} />
                <p className="mt-2 text-xs text-muted">En Google Maps, mantené apretado sobre la casa y copiá los dos números. Se muestran en la ficha.</p>
              </div>
              <div>
                <label htmlFor="p-country" className={labelClass}>Country</label>
                <input id="p-country" className={inputClass} value={form.country} onChange={(e) => set('country', e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <label htmlFor="p-beds" className={labelClass}>Bedrooms</label>
                <input id="p-beds" type="number" min={0} className={inputClass} value={form.bedrooms} onChange={(e) => set('bedrooms', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-baths" className={labelClass}>Bathrooms</label>
                <input id="p-baths" type="number" min={0} step={0.5} className={inputClass} value={form.bathrooms} onChange={(e) => set('bathrooms', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-area" className={labelClass}>Area (m²)</label>
                <input id="p-area" type="number" min={0} className={inputClass} value={form.areaM2} onChange={(e) => set('areaM2', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-garages" className={labelClass}>Garages</label>
                <input id="p-garages" type="number" min={0} className={inputClass} value={form.garages} onChange={(e) => set('garages', e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label htmlFor="p-guests" className={labelClass}>Max guests</label>
                <input id="p-guests" type="number" min={1} className={inputClass} value={form.maxGuests} onChange={(e) => set('maxGuests', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-day" className={labelClass}>Price per day (USD)</label>
                <input id="p-day" type="number" min={MIN_NIGHT_USD} step="any" aria-describedby="p-day-help" className={inputClass} value={form.pricePerDay} onChange={(e) => set('pricePerDay', e.target.value)} />
                <p id="p-day-help" className="mt-2 text-xs text-muted">{MIN_PRICE_HELP}</p>
              </div>
              <div>
                <label htmlFor="p-week" className={labelClass}>Price per week (USD)</label>
                <input id="p-week" type="number" min={0} step="any" className={inputClass} value={form.pricePerWeek} onChange={(e) => set('pricePerWeek', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-month" className={labelClass}>Price per month (USD)</label>
                <input id="p-month" type="number" min={0} step="any" className={inputClass} value={form.pricePerMonth} onChange={(e) => set('pricePerMonth', e.target.value)} />
              </div>
              <div>
                <label htmlFor="p-weekend" className={labelClass}>Fin de semana, 2 noches (USD)</label>
                <input id="p-weekend" type="number" min={MIN_WEEKEND_USD} step="any" className={inputClass} value={form.pricePerWeekend} onChange={(e) => set('pricePerWeekend', e.target.value)} />
              </div>
            </div>
            <TravelFields value={form.travel} onChange={(travel) => set('travel', travel)} />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <ImageUpload
              multiple
              onUploaded={({ url, fileId }) => setForm((f) => ({ ...f, photos: [...f.photos, { url, fileId }] }))}
              onError={setError}
            />
            {form.photos.length > 0 && (
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {form.photos.map((photo, i) => (
                  <li key={photo.url} className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface">
                    <PropertyImage src={photo.url} alt={`Photo ${i + 1}`} variant="thumb" sizes="(min-width: 640px) 25vw, 50vw" />
                    {i === 0 && (
                      <span className="absolute top-2 left-2 bg-white/90 text-black text-[10px] font-semibold px-2.5 py-1 rounded-full">Cover</span>
                    )}
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, photos: f.photos.filter((_, idx) => idx !== i) }))}
                      aria-label={`Remove photo ${i + 1}`}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-xs text-muted">The first photo is the cover image shown on cards.</p>
          </div>
        )}
      </div>

      <label className="flex items-start gap-3 text-sm cursor-pointer">
        <input type="checkbox" required className="mt-1 shrink-0" checked={declared} onChange={(e) => setDeclared(e.target.checked)} />
        <span>
          Declaro que los datos, fotos y tarifas son verídicos y que soy el único responsable del cumplimiento legal y
          normativo (incluyendo Decreto 338/026 si corresponde). Entiendo que Magellan es únicamente una plataforma
          digital de publicación y no media en transacciones ni disputas.
        </span>
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (step === 0 ? router.back() : setStep(step - 1))}
          className="text-sm px-5 py-3 rounded-full hover:bg-surface"
        >
          {step === 0 ? 'Cancel' : 'Back'}
        </button>
        <div className="flex items-center gap-3">
          {step < steps.length - 1 && (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="text-sm font-medium px-6 py-3 rounded-full bg-white border border-border hover:bg-surface"
            >
              Next
            </button>
          )}
          <button
            type="submit"
            disabled={saving || !declared}
            className="bg-primary text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-primary/90 transition-all disabled:opacity-50"
          >
            {saving ? 'Saving…' : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
