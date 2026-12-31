'use client';

import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { MapPin, Mail, Phone, Send } from 'lucide-react';
import { db } from '@/lib/firebase';

/** Contact details and enquiry form. On the homepage (desktop) and on the contact page. */
export default function ContactSection({ className = '' }: { className?: string }) {
  const [lead, setLead] = useState({ name: '', email: '', message: '' });
  const [leadState, setLeadState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) {
      setLeadState('error');
      return;
    }
    setLeadState('sending');
    try {
      await addDoc(collection(db, 'leads'), {
        name: lead.name.trim(),
        email: lead.email.trim(),
        property: 'Consulta general',
        message: lead.message.trim(),
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setLead({ name: '', email: '', message: '' });
      setLeadState('sent');
    } catch {
      setLeadState('error');
    }
  };

  return (
    <section id="contact" className={`scroll-mt-16 py-20 md:py-32 px-6 bg-surface/40 border-b border-border ${className}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Left Column: Company Data & Value Prop */}
        <div>
          <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Consultas</h2>
          <p className="text-primary text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight mb-6">
            Consultas sobre Magellan
          </p>
          <p className="text-muted font-light leading-relaxed mb-12">
            Escríbanos sobre la plataforma o para publicar su propiedad en alquiler. Las fechas, precios y reservas se consultan con cada propietario.
          </p>

          <div className="space-y-6 pt-6 border-t border-border">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-foreground">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-semibold">Oficina</p>
                <p className="text-sm font-medium">Av. Gorlero 1010, Punta del Este, Maldonado</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-foreground">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-semibold">Consultas</p>
                <p className="text-sm font-medium">concierge@magellanweb.estate</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-foreground">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-semibold">Teléfono</p>
                <p className="text-sm font-medium">+598 42 000 000</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Minimalist Contact Form */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-border">
          <form onSubmit={submitLead} className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-muted mb-2">Nombre completo</label>
              <input
                type="text"
                required
                value={lead.name}
                onChange={(e) => setLead({ ...lead, name: e.target.value })}
                placeholder="Juan Pérez"
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-muted mb-2">Correo electrónico</label>
              <input
                type="email"
                required
                value={lead.email}
                onChange={(e) => setLead({ ...lead, email: e.target.value })}
                placeholder="juan@ejemplo.com"
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <p className="bg-surface p-3 text-sm">
              Magellan no responde consultas ni reservas sobre una propiedad: escribile al propietario desde su ficha.
              Este formulario es para consultas sobre la plataforma o para publicar.
            </p>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-muted mb-2">Mensaje</label>
              <textarea
                rows={4}
                value={lead.message}
                onChange={(e) => setLead({ ...lead, message: e.target.value })}
                placeholder="¿En qué podemos ayudarle con la plataforma?"
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={leadState === 'sending'}
              className="w-full bg-primary text-white py-3.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-all flex items-center justify-center space-x-2 shadow-sm disabled:opacity-50"
            >
              <span>{leadState === 'sending' ? 'Enviando…' : 'Enviar consulta'}</span>
              <Send className="w-4 h-4" />
            </button>
            {leadState === 'sent' && (
              <p role="status" className="text-sm text-success text-center">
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
