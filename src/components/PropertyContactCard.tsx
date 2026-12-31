'use client';

import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import ContactConsent from './ContactConsent';
import { markRequested } from '../lib/viewed';
import { countStat } from '../services/statsService';
import { createLead } from '../services/dbService';
import type { Property } from '../types/firestore';
import { whatsappUrl } from '../utils/format';

const inputClass =
  'w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors';
const labelClass = 'block text-xs uppercase tracking-wider font-semibold text-muted mb-2';

const intro = (property: Property) =>
  `Hola, quiero solicitar una estadía en: ${property.title} (ID: ${property.id}). Entiendo que no es válida hasta que la confirmes.`;

const empty = { name: '', phone: '', email: '', checkIn: '', checkOut: '', message: '' };

export default function PropertyContactCard({ property }: { property: Property }) {
  const [form, setForm] = useState(empty);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [accepted, setAccepted] = useState(false);
  // Only the owner's own channels: Magellan does not answer about a listing.
  const wa = whatsappUrl(property.ownerPhone ?? '', intro(property));
  /** After sending, the guest alerts the owner with the same details. */
  const [alertLink, setAlertLink] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accepted) return;
    if (!form.name.trim()) {
      setFormError('Ingrese su nombre.');
      return;
    }
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) {
      setFormError('La salida debe ser posterior a la entrada.');
      return;
    }
    if (!form.email.trim() && !form.phone.trim()) {
      setFormError('Agregue un correo o un teléfono para que podamos contactarlo.');
      return;
    }
    setFormError(null);
    setState('sending');
    countStat(property.id, 'contacts');
    try {
      await createLead({
        propertyId: property.id,
        clientName: form.name,
        phone: form.phone,
        email: form.email,
        // Dates travel inside the message: they are a request, not a booking.
        message: [form.checkIn && `Entrada: ${form.checkIn}`, form.checkOut && `Salida: ${form.checkOut}`, form.message].filter(Boolean).join('\n'),
        channel: 'Portal',
        ownerId: property.ownerId,
      });
      const dates = [form.checkIn && `Entrada: ${form.checkIn}`, form.checkOut && `Salida: ${form.checkOut}`].filter(Boolean).join(', ');
      setAlertLink(whatsappUrl(property.ownerPhone ?? '', `${intro(property)} Soy ${form.name.trim()}.${dates ? ` ${dates}.` : ''} Te envié la solicitud por Magellan.`));
      setForm(empty);
      markRequested(property.id);
      setState('sent');
    } catch {
      setState('error');
    }
  };

  return (
    <aside className="bg-white rounded-2xl border border-border shadow-sm p-3 md:p-8 lg:sticky lg:top-24">
      <div className="flex items-center gap-2 md:gap-4 mb-3 md:mb-6">
        <div className="w-12 h-12 rounded-full bg-primary text-white font-medium flex items-center justify-center">
          P
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-muted font-semibold">Publicado por</p>
          <p className="font-medium">Propietario</p>
        </div>
      </div>

      <p className="mb-2 md:mb-4 bg-surface p-2 md:p-3 text-sm">
        Es una solicitud, no una reserva: no es válida hasta que el propietario la confirme. El propietario responde las
        consultas; Magellan no responde sobre propiedades ni reservas.
      </p>

      <div className="mb-2 md:mb-4">
        <ContactConsent checked={accepted} onChange={setAccepted} />
      </div>

      {wa && !accepted ? (
        <button type="button" disabled className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-3.5 rounded-xl text-sm font-medium opacity-40 cursor-not-allowed">
          <MessageCircle className="w-4 h-4" /> Contactar propietario
        </button>
      ) : wa ? (
        <a
          href={wa}
          onClick={() => countStat(property.id, 'contacts')}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-3.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-all shadow-sm"
        >
          <MessageCircle className="w-4 h-4" /> Contactar propietario
        </a>
      ) : (
        <p className="text-xs text-muted bg-surface rounded-xl px-2 md:px-4 py-2 md:py-3">
          {property.ownerId
            ? 'El propietario no publicó su WhatsApp. Podés enviarle tu solicitud abajo.'
            : 'El propietario todavía no activó los contactos de esta publicación.'}
        </p>
      )}

      <p className="mt-2 text-xs text-muted">
        Contacto y acuerdo 100% directo con el propietario. Magellan solo publica el anuncio y no interviene en pagos,
        reservas ni obligaciones fiscales.
      </p>

      {property.ownerId && (<>
      <div className="flex items-center gap-2 md:gap-3 my-3 md:my-6 text-xs uppercase tracking-widest text-muted">
        <span className="h-px flex-1 bg-border" /> o <span className="h-px flex-1 bg-border" />
      </div>

      {state === 'sent' ? (
        <div role="status" className="space-y-2 md:space-y-3 text-sm bg-success/10 px-2 md:px-4 py-2 md:py-4">
          <p className="text-success">Tu solicitud quedó en el panel del propietario. No hay reserva hasta que la confirme.</p>
          {alertLink && (
            <a href={alertLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] py-2 md:py-3 font-semibold text-[#0B2E17]">
              <MessageCircle className="w-4 h-4" /> Avisar al propietario por WhatsApp
            </a>
          )}
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-3 md:space-y-5" noValidate>
          <div>
            <label htmlFor="c-name" className={labelClass}>Nombre completo</label>
            <input id="c-name" autoComplete="name" className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 md:gap-5">
            <div>
              <label htmlFor="c-phone" className={labelClass}>Teléfono</label>
              <input id="c-phone" type="tel" autoComplete="tel" className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <label htmlFor="c-email" className={labelClass}>Correo electrónico</label>
              <input id="c-email" type="email" autoComplete="email" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            <div>
              <label htmlFor="c-in" className={labelClass}>Entrada</label>
              <input id="c-in" type="date" className={inputClass} value={form.checkIn} onChange={(e) => setForm({ ...form, checkIn: e.target.value })} />
            </div>
            <div>
              <label htmlFor="c-out" className={labelClass}>Salida</label>
              <input id="c-out" type="date" min={form.checkIn || undefined} className={inputClass} value={form.checkOut} onChange={(e) => setForm({ ...form, checkOut: e.target.value })} />
            </div>
          </div>
          <div>
            <label htmlFor="c-msg" className={labelClass}>Mensaje</label>
            <textarea
              id="c-msg"
              rows={4}
              className={`${inputClass} resize-none`}
              placeholder={`Quisiera más información sobre ${property.title}…`}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>

          {(formError || state === 'error') && (
            <p role="alert" className="text-sm text-red-600">
              {formError ?? 'Algo salió mal. Inténtelo de nuevo o use WhatsApp.'}
            </p>
          )}

          <button
            type="submit"
            disabled={state === 'sending' || !accepted}
            className="w-full bg-white border border-primary text-foreground py-3.5 rounded-xl text-sm font-medium hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{state === 'sending' ? 'Enviando…' : 'Enviar solicitud'}</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
      </>)}
    </aside>
  );
}
