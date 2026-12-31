'use client';

import { propertyPath } from '@/src/lib/seo';
import { useEffect, useState } from 'react';
import { getStats, type Stats } from '../services/statsService';
import { getReviews, replyToReview, type Review } from '../services/reviewService';
import type { Property } from '../types/firestore';

const heading = 'text-lg font-semibold tracking-tight text-primary mb-3';
const button = 'border border-border bg-white px-4 py-3 text-sm font-medium';
const counters = [['views', 'Visitas a la ficha'], ['contacts', 'Clics en contactar'], ['favorites', 'Guardados en favoritos']] as const;

function Reply({ propertyId, review }: { propertyId: string; review: Review }) {
  const [text, setText] = useState('');
  const [reply, setReply] = useState(review.ownerReply);
  const [failed, setFailed] = useState(false);
  const send = async () => {
    if (!text.trim() || !window.confirm('La respuesta es pública, única y no se puede editar. ¿Publicarla?')) return;
    try {
      await replyToReview(propertyId, review.id, text.trim());
      setReply(text.trim());
    } catch {
      setFailed(true);
    }
  };
  return (
    <li className="border border-border p-4 text-sm space-y-2">
      <p className="font-semibold">{review.author}</p>
      <p className="text-muted">{review.text}</p>
      {reply ? (
        <p className="border-l-2 border-primary pl-3">Tu respuesta: {reply}</p>
      ) : (
        <>
          <textarea rows={3} maxLength={1000} value={text} onChange={(e) => setText(e.target.value)} aria-label="Respuesta pública" className="w-full border border-border p-3 text-base" />
          <button type="button" onClick={send} disabled={!text.trim()} className={`${button} disabled:opacity-40`}>Publicar respuesta</button>
          {failed && <p role="alert" className="text-red-600">No se pudo publicar.</p>}
        </>
      )}
    </li>
  );
}

/** Counters, share link and review replies for one listing. */
export default function OwnerTools({ property }: { property: Property }) {
  const [stats, setStats] = useState<{ month: Stats; total: Stats } | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [copied, setCopied] = useState(false);
  const path = propertyPath(property);
  const url = typeof window === 'undefined' ? path : window.location.origin + path;

  useEffect(() => {
    getStats(property.id).then(setStats).catch(() => setStats(null));
    getReviews(property.id).then(setReviews).catch(() => setReviews([]));
  }, [property.id]);

  return (
    <div className="space-y-10">
      <section>
        <h3 className={heading}>Tu publicación en números</h3>
        {stats ? (
          <dl className="grid grid-cols-3 gap-2 text-center">
            {counters.map(([key, label]) => (
              <div key={key} className="bg-surface p-3">
                <dt className="text-[11px] text-muted">{label}</dt>
                <dd className="text-2xl font-semibold">{stats.month[key]}</dd>
                <dd className="text-[11px] text-muted">este mes · {stats.total[key]} en total</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm text-muted">Sin datos por ahora.</p>
        )}
      </section>

      <section>
        <h3 className={heading}>Tu link para compartir</h3>
        <p className="mb-3 break-all select-all bg-surface p-3 text-sm">{url}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={button} onClick={() => navigator.clipboard.writeText(url).then(() => setCopied(true)).catch(() => setCopied(false))}>
            {copied ? '¡Copiado!' : 'Copiar enlace'}
          </button>
          <a className={button} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${property.title}: ${url}`)}`}>
            Compartir por WhatsApp
          </a>
        </div>
      </section>

      {reviews.length > 0 && (
        <section>
          <h3 className={heading}>Reseñas recibidas</h3>
          <ul className="space-y-3">{reviews.map((r) => <Reply key={r.id} propertyId={property.id} review={r} />)}</ul>
        </section>
      )}
    </div>
  );
}
