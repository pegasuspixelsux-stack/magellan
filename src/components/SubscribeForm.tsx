'use client';

import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

/** Newsletter sign-up. Each subscription is saved as a lead, so it shows up in the admin lead list. */
export default function SubscribeForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) {
      setState('error');
      return;
    }
    setState('sending');
    try {
      // Only the fields that the Firestore rules allow for a public lead.
      await addDoc(collection(db, 'leads'), {
        name: name.trim(),
        email: email.trim(),
        property: 'Suscripción',
        message: 'Quiere recibir novedades por correo.',
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setName('');
      setEmail('');
      setState('sent');
    } catch {
      setState('error');
    }
  };

  const field = 'w-full rounded-2xl border border-border bg-card px-4 py-3 text-base focus:outline-none focus:border-primary';

  return (
    <form onSubmit={submit} className="space-y-3">
      <input type="text" required maxLength={200} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" aria-label="Nombre" className={field} />
      <input type="email" required maxLength={320} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo electrónico" aria-label="Correo electrónico" className={field} />
      <button type="submit" disabled={state === 'sending'} className="w-full rounded-2xl bg-primary py-3 text-sm font-medium text-white disabled:opacity-50">
        {state === 'sending' ? 'Enviando…' : 'Suscribirme'}
      </button>
      {state === 'sent' && <p role="status" className="text-center text-sm text-success">Gracias por suscribirse.</p>}
      {state === 'error' && <p role="alert" className="text-center text-sm text-red-600">No se pudo enviar. Inténtelo de nuevo.</p>}
    </form>
  );
}
