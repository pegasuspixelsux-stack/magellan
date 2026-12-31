'use client';

import { useState } from 'react';

export interface ReviewDraft {
  name: string;
  text: string;
  rating: number;
  images: File[];
}

/**
 * Review form for properties and service providers. At least one photo is required.
 * Not placed on any page yet: there is nowhere to store reviews, so `onSubmit` must be supplied.
 */
export default function ReviewForm({ onSubmit }: { onSubmit: (review: ReviewDraft) => Promise<void> }) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [images, setImages] = useState<File[]>([]);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const missingPhoto = images.length === 0;
  const field = 'w-full border border-[#000000]/10 bg-white px-4 py-3 text-base';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (missingPhoto) return;
    setState('sending');
    try {
      await onSubmit({ name: name.trim(), text: text.trim(), rating, images });
      setState('sent');
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') return <p role="status" className="text-sm">Gracias: tu reseña fue enviada.</p>;

  return (
    <form onSubmit={submit} className="space-y-3">
      <input required maxLength={200} value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" aria-label="Nombre" className={field} />
      <select value={rating} onChange={(e) => setRating(Number(e.target.value))} aria-label="Puntuación" className={field}>
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>{n} de 5 estrellas</option>
        ))}
      </select>
      <textarea required rows={4} maxLength={3000} value={text} onChange={(e) => setText(e.target.value)} placeholder="Contá tu experiencia" aria-label="Reseña" className={field} />
      <label className="block text-sm">
        Fotos (obligatorio)
        <input type="file" accept="image/*" multiple required onChange={(e) => setImages(Array.from(e.target.files ?? []).filter((f) => f.type.startsWith('image/')))} className="mt-1 block w-full text-sm" />
      </label>
      {missingPhoto && <p className="text-sm text-[#515154]">Subí al menos una foto para publicar tu reseña.</p>}
      <button type="submit" disabled={missingPhoto || state === 'sending'} className="w-full bg-[#1D1D1F] py-3 text-sm font-medium text-white disabled:opacity-40">
        {state === 'sending' ? 'Enviando…' : 'Publicar reseña'}
      </button>
      {state === 'error' && <p role="alert" className="text-sm text-red-600">No se pudo enviar. Probá de nuevo.</p>}
    </form>
  );
}
