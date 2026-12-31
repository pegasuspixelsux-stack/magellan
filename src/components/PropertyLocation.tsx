import { distancesFrom, zoneCentre } from '@/src/lib/geo';
import { driveLabel } from '@/src/lib/travel';
import type { Property } from '@/src/types/firestore';

const heading = 'text-xs uppercase tracking-widest text-muted font-semibold mb-2 md:mb-4';

/** Map and distances. Without the listing's coordinates it shows the zone, with no pin. */
export default function PropertyLocation({ property }: { property: Property }) {
  const { location } = property;
  const exact = location.coordinates;
  const point = exact ?? zoneCentre(location.neighborhood, location.city);
  const place = [location.neighborhood, location.city, location.state, 'Uruguay'].filter(Boolean).join(', ');
  const span = exact ? 0.012 : 0.05;
  const map = point && `https://www.openstreetmap.org/export/embed.html?bbox=${point.lng - span},${point.lat - span},${point.lng + span},${point.lat + span}&layer=mapnik${exact ? `&marker=${point.lat},${point.lng}` : ''}`;
  const drives = [
    property.driveTimeMvd && `En auto: ${driveLabel(property.driveTimeMvd, 'Montevideo')}`,
    property.driveTimeColonia && `En auto: ${driveLabel(property.driveTimeColonia, 'Colonia')}`,
    property.beachDistance && `Playa: ${property.beachDistance}`,
  ].filter(Boolean);

  return (
    <section aria-label="Ubicación y distancias">
      <h2 className={heading}>Ubicación y distancias</h2>
      <p className="mb-2 md:mb-3 text-sm">{place}</p>
      {map && (
        <iframe title={`Mapa de ${place}`} src={map} loading="lazy" className="h-72 w-full border border-border" />
      )}
      <p className="mt-2 flex flex-wrap items-center gap-x-2 md:gap-x-4 gap-y-1 text-xs text-muted">
        <span>{exact ? 'Ubicación indicada por el propietario.' : 'Mapa de la zona, no de la dirección exacta.'}</span>
        <a className="text-secondary underline" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(exact ? `${exact.lat},${exact.lng}` : place)}`}>
          Cómo llegar
        </a>
      </p>

      {drives.length > 0 && <ul className="mt-2 md:mt-4 space-y-1 text-sm">{drives.map((d) => <li key={String(d)}>{d}</li>)}</ul>}
      {point && (
        <>
          <dl className="mt-2 md:mt-4 divide-y divide-border border-y border-border text-sm">
            {distancesFrom(point).map((d) => (
              <div key={d.name} className="flex justify-between gap-2 md:gap-4 py-2.5">
                <dt>{d.name}</dt>
                <dd className="shrink-0 font-semibold">{d.km} km</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-muted">Distancias aproximadas en línea recta; por ruta son mayores.</p>
        </>
      )}
    </section>
  );
}
