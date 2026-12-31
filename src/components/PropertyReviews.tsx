import type { Review } from '@/src/services/reviewService';

/** Published reviews with their photos and the owner's single reply. */
export default function PropertyReviews({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) return null;
  return (
    <section aria-label="Reseñas">
      <h2 className="text-xs uppercase tracking-widest text-[#515154] font-semibold mb-4">Reseñas</h2>
      <ul className="space-y-6">
        {reviews.map((r) => (
          <li key={r.id} className="space-y-2 text-sm">
            <p className="font-semibold">{r.author}</p>
            <p className="text-[#515154]">{r.text}</p>
            <div className="flex flex-wrap gap-2">
              {r.photos.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element -- review photos, small thumbnails
                <img key={src} src={src} alt={`Foto de la reseña de ${r.author}`} className="h-24 w-24 object-cover" />
              ))}
            </div>
            {r.ownerReply && <p className="border-l-2 border-[#1D1D1F] pl-3"><strong>Respuesta del propietario:</strong> {r.ownerReply}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
