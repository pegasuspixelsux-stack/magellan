'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useProperties } from '@/src/hooks/useProperties';
import { updateProperty } from '@/src/services/dbService';
import { legacyReplacements } from '@/src/data/sampleProperties';
import { PageHeader, cardClass } from '@/src/components/dashboard/ui';

/** Listings whose title or text described something the photo does not show. Photos stay. */
const photoFixes = [
  {
    current: 'Apartamento Penthouse Vista Isla de Lobos',
    title: 'Apartamento en complejo residencial',
    description: 'Unidad en un complejo de casas en hilera, con garaje y balcón.',
  },
  {
    current: 'Departamento Suite en Torre Trump',
    title: 'Casa de un nivel con piscina',
    description: 'Casa de una planta con grandes ventanales, terraza y piscina.',
  },
  {
    current: 'Chalet Colonial en Cantegril',
    title: 'Casa moderna con piscina en Cantegril',
    description: 'Casa de líneas rectas en dos niveles, con grandes ventanales, terraza y piscina.',
  },
  {
    current: 'Apartamento Económico cerca del Seaview',
    title: 'Apartamento luminoso cerca del Seaview',
    description: 'Apartamento de un dormitorio, luminoso, con cocina integrada al living comedor.',
  },
];

/** One-click fix: renames the imported English sample listings to the Punta del Este ones. */
export default function LocalizePage() {
  const { items, loading, error, reload } = useProperties();
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState<number | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  const matches = items.flatMap((p) => {
    const rep = legacyReplacements.find((r) => r.legacyTitle === p.title);
    return rep ? [{ property: p, rep }] : [];
  });

  const fixes = items.flatMap((p) => {
    const fix = photoFixes.find((f) => f.current === p.title);
    return fix ? [{ property: p, fix }] : [];
  });

  const applyFixes = async () => {
    setRunning(true);
    setFailed(null);
    try {
      for (const { property, fix } of fixes) {
        await updateProperty(property.id, { title: fix.title, description: fix.description });
      }
      await reload();
    } catch (err) {
      setFailed(err instanceof Error ? err.message : 'No se pudo actualizar.');
    } finally {
      setRunning(false);
    }
  };

  const apply = async () => {
    setRunning(true);
    setFailed(null);
    try {
      for (const { property, rep } of matches) {
        await updateProperty(property.id, {
          title: rep.title,
          description: rep.description,
          location: rep.location,
          // Only the single imported sample photo is replaced; real uploaded galleries are kept.
          ...(property.photos.length <= 1 ? { photos: rep.photos } : {}),
        });
      }
      setDone(matches.length);
      await reload();
    } catch (err) {
      setFailed(err instanceof Error ? err.message : 'No se pudo actualizar.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Herramientas"
        title="Convertir a Punta del Este"
        description="Reemplaza títulos, descripciones y ubicaciones de las propiedades de ejemplo en inglés y agrega fotos a la galería si solo tienen una. No cambia precios ni medidas."
      />

      <div className={`${cardClass} p-6 space-y-5`}>
        {loading ? (
          <p className="text-sm text-muted">Cargando propiedades…</p>
        ) : error ? (
          <p role="alert" className="text-sm text-red-600">{error}</p>
        ) : matches.length === 0 ? (
          <p className="text-sm text-muted">
            {done ? `Listo: se actualizaron ${done} propiedades.` : 'No hay propiedades con los títulos antiguos.'}
          </p>
        ) : (
          <>
            <ul className="divide-y divide-border text-sm">
              {matches.map(({ property, rep }) => (
                <li key={property.id} className="py-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-muted">
                    {property.title}, {property.location.city}
                  </span>
                  <span aria-hidden="true">→</span>
                  <span className="font-medium">
                    {rep.title}, {rep.location.city}
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={apply}
              disabled={running}
              className="bg-primary text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-primary/90 transition-all disabled:opacity-50"
            >
              {running ? 'Actualizando…' : `Actualizar ${matches.length} propiedades`}
            </button>
          </>
        )}
        {fixes.length > 0 && (
          <div className="border-t border-border pt-5 space-y-3">
            <h2 className="text-sm font-semibold">Títulos y textos que no coinciden con la foto</h2>
            <ul className="divide-y divide-border text-sm">
              {fixes.map(({ property, fix }) => (
                <li key={property.id} className="py-3">
                  <span className="text-muted">{property.title}</span> → <span className="font-medium">{fix.title}</span>
                  <span className="block text-muted">{fix.description}</span>
                </li>
              ))}
            </ul>
            <button type="button" onClick={applyFixes} disabled={running} className="bg-primary text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-primary/90 transition-all disabled:opacity-50">
              {running ? 'Actualizando…' : `Corregir ${fixes.length} propiedades`}
            </button>
          </div>
        )}
        {failed && <p role="alert" className="text-sm text-red-600">{failed}</p>}
        <Link href="/dashboard/properties" className="text-secondary inline-block text-sm text-muted hover:text-foreground underline underline-offset-4">
          Volver a propiedades
        </Link>
      </div>
    </div>
  );
}
