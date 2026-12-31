export type Point = { lat: number; lng: number };

/** Approximate centres of the towns and zones, used when a listing has no coordinates of its own. */
const places: Record<string, Point> = {
  'josé ignacio': { lat: -34.84, lng: -54.634 },
  manantiales: { lat: -34.913, lng: -54.846 },
  'la barra': { lat: -34.911, lng: -54.86 },
  'punta ballena': { lat: -34.91, lng: -55.04 },
  'laguna garzón': { lat: -34.8, lng: -54.57 },
  península: { lat: -34.963, lng: -54.948 },
  brava: { lat: -34.945, lng: -54.933 },
  mansa: { lat: -34.945, lng: -54.963 },
  'punta del este': { lat: -34.956, lng: -54.94 },
  piriápolis: { lat: -34.863, lng: -55.275 },
  neptunia: { lat: -34.779, lng: -55.855 },
  'la floresta': { lat: -34.755, lng: -55.683 },
  'la paloma': { lat: -34.662, lng: -54.164 },
  'la pedrera': { lat: -34.592, lng: -54.125 },
  'punta del diablo': { lat: -34.045, lng: -53.542 },
  rocha: { lat: -34.483, lng: -54.333 },
};

const landmarks: [string, Point][] = [
  ['Montevideo (centro)', { lat: -34.906, lng: -56.191 }],
  ['Aeropuerto de Carrasco', { lat: -34.838, lng: -56.031 }],
  ['Punta del Este', places['punta del este']],
  ['Aeropuerto Laguna del Sauce', { lat: -34.855, lng: -55.094 }],
  ['Colonia del Sacramento', { lat: -34.472, lng: -57.851 }],
];

/** The zone's centre, matched on the neighbourhood first and then the town. */
export function zoneCentre(...names: (string | undefined)[]): Point | undefined {
  for (const name of names) {
    const value = name?.toLowerCase();
    if (!value) continue;
    const key = Object.keys(places).find((k) => value.includes(k));
    if (key) return places[key];
  }
}

/** Straight-line distance in whole kilometres. */
function km(a: Point, b: Point): number {
  const rad = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)));
}

/** Nearby references; places within 3 km are the listing's own town. */
export const distancesFrom = (point: Point) =>
  landmarks.map(([name, at]) => ({ name, km: km(point, at) })).filter((d) => d.km >= 3);

/** "-34.91, -54.86" as copied from Google Maps. */
export function parsePoint(text: string): Point | undefined {
  const match = text.trim().match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if (!match) return undefined;
  const lat = Number(match[1]);
  const lng = Number(match[2]);
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : undefined;
}
