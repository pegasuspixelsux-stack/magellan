'use client';

import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { MapPin, Mail, Phone, Send } from 'lucide-react';
import { db } from '@/lib/firebase';
import ContactConsent from '@/src/components/ContactConsent';
import type { HomeProperty } from '@/src/lib/homeData';

/** Contact details and enquiry form. On the homepage (desktop) and on the contact page. */
export default function ContactSection({ properties, className = '' }: { properties: HomeProperty[]; className?: string }) {
  const [lead, setLead] = useState({ name: '', email: '', property: '', message: '' });
  const [leadState, setLeadState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const [accepted, setAccepted] = useState(false);
  const needsConsent = lead.property !== '' && !accepted;

  const submitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (needsConsent) return;
    if (!db) {
      setLeadState('error');
      return;
    }
    setLeadState('sending');
    try {
      await addDoc(collection(db, 'leads'), {
        name: lead.name.trim(),
        email: lead.email.trim(),
        property: lead.property || 'Consulta general',
        message: lead.message.trim(),
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setLead({ name: '', email: '', property: '', message: '' });
      setAccepted(false);
      setLeadState('sent');
    } catch {
      setLeadState('error');
    }
  };

  return (
    <section id="contact" className={`scroll-mt-16 py-20 md:py-32 px-6 bg-[#F5F5F7] border-b border-[#000000]/5 ${className}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Left Column: Company Data & Value Prop */}
        <div>
          <h2 className="text-xs uppercase tracking-widest text-[#515154] font-semibold mb-3">Consultas</h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight mb-6">
            Planifique su estadía junto al mar.
          </p>
          <p className="text-[#515154] font-light leading-relaxed mb-12">
            Nuestros asesores le ayudan a elegir la casa indicada en la costa uruguaya. Escríbanos para consultar fechas o para publicar su propiedad en alquiler.
          </p>

          <div className="space-y-6 pt-6 border-t border-[#000000]/10">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-[#1D1D1F]">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-[#515154] uppercase tracking-wider font-semibold">Oficina</p>
                <p className="text-sm font-medium">Av. Gorlero 1010, Punta del Este, Maldonado</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-[#1D1D1F]">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-[#515154] uppercase tracking-wider font-semibold">Consultas</p>
                <p className="text-sm font-medium">concierge@magellanweb.estate</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-[#1D1D1F]">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-[#515154] uppercase tracking-wider font-semibold">Teléfono</p>
                <p className="text-sm font-medium">+598 42 000 000</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Minimalist Contact Form */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-[#000000]/5">
          <form onSubmit={submitLead} className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#515154] mb-2">Nombre completo</label>
              <input
                type="text"
                required
                value={lead.name}
                onChange={(e) => setLead({ ...lead, name: e.target.value })}
                placeholder="Juan Pérez"
                className="w-full bg-[#FBFBFD] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1D1D1F] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#515154] mb-2">Correo electrónico</label>
              <input
                type="email"
                required
                value={lead.email}
                onChange={(e) => setLead({ ...lead, email: e.target.value })}
                placeholder="juan@ejemplo.com"
                className="w-full bg-[#FBFBFD] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1D1D1F] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#515154] mb-2">Propiedad de interés</label>
              <select
                value={lead.property}
                onChange={(e) => { setLead({ ...lead, property: e.target.value }); setAccepted(false); }}
                className="w-full bg-[#FBFBFD] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1D1D1F] transition-colors text-[#1D1D1F]"
              >
                <option value="">Consulta general</option>
                {properties.map((p) => (
                  <option key={p.id} value={`${p.title}, ${p.location}`}>
                    {p.title}, {p.location}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#515154] mb-2">Mensaje</label>
              <textarea
                rows={4}
                value={lead.message}
                onChange={(e) => setLead({ ...lead, message: e.target.value })}
                placeholder="Cuéntenos sus fechas, cuántos son y qué necesitan..."
                className="w-full bg-[#FBFBFD] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1D1D1F] transition-colors resize-none"
              />
            </div>
            {lead.property && <ContactConsent checked={accepted} onChange={setAccepted} />}
            <button
              type="submit"
              disabled={leadState === 'sending' || needsConsent}
              className="w-full bg-[#1D1D1F] text-white py-3.5 rounded-xl text-sm font-medium hover:bg-[#333336] transition-all flex items-center justify-center space-x-2 shadow-sm disabled:opacity-50"
            >
              <span>{leadState === 'sending' ? 'Enviando…' : 'Enviar consulta'}</span>
              <Send className="w-4 h-4" />
            </button>
            {leadState === 'sent' && (
              <p role="status" className="text-sm text-green-700 text-center">
                Gracias: recibimos tu consulta.
              </p>
            )}
            {leadState === 'error' && (
              <p role="alert" className="text-sm text-red-600 text-center">
                Algo salió mal. Inténtelo de nuevo o escríbanos directamente por correo.
              </p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
}
