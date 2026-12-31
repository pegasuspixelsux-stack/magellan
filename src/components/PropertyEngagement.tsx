'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { countStat } from '../services/statsService';

/** Counts the visit (once per browser session) and offers to save the property on this device. */
export default function PropertyEngagement({ propertyId }: { propertyId: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- storage only exists in the browser
      setSaved(localStorage.getItem(`magellan:fav:${propertyId}`) === '1');
      if (!sessionStorage.getItem(`magellan:view:${propertyId}`)) {
        sessionStorage.setItem(`magellan:view:${propertyId}`, '1');
        countStat(propertyId, 'views');
      }
    } catch {
      /* storage unavailable: skip */
    }
  }, [propertyId]);

  const toggle = () => {
    const next = !saved;
    setSaved(next);
    try {
      localStorage.setItem(`magellan:fav:${propertyId}`, next ? '1' : '0');
      // Counted the first time only, so saving and unsaving does not inflate the number.
      if (next && !localStorage.getItem(`magellan:faved:${propertyId}`)) {
        localStorage.setItem(`magellan:faved:${propertyId}`, '1');
        countStat(propertyId, 'favorites');
      }
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={saved} className="w-full inline-flex items-center justify-center gap-2 border border-[#000000]/10 bg-white py-3 text-sm font-medium">
      <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} /> {saved ? 'Guardada en este dispositivo' : 'Guardar en favoritos'}
    </button>
  );
}
