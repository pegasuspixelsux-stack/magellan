/** Trip details shared by the publish form, the property page, the filters and the owner panel. */
export const parkingTypes = ['Cochera techada', 'Entrada privada cerrada', 'Estacionamiento abierto en el predio', 'En la calle'] as const;
export const roadAccessTypes = ['Asfalto hasta la puerta', 'Camino de balastro (apto auto común)', 'Camino de balastro / arena (se recomienda SUV o 4x4)'] as const;
export const paymentOptions = ['Transferencia bancaria', 'Efectivo', 'USD', 'UYU', 'ARS'] as const;
export const experienceCategories = ['Playa', 'Campo / Chacra', 'Viñedo / Enoturismo', 'Escapada Romántica', 'Familia'] as const;

const countryside = ['Estufa a leña', 'Degustación / bodega', 'Senderos / caminatas', 'Piscina / tajamar', 'Parrillero techado', 'Mascotas bienvenidas', 'Tranquilidad total'];
const beach = ['Parrillero techado', 'Sillas y sombrilla', 'Ducha exterior', 'Mascotas bienvenidas'];

/** Tags offered for a category. Romantic and family stays can use any of them. */
export function amenitiesFor(category: string): string[] {
  if (category === 'Playa') return beach;
  if (category === 'Campo / Chacra' || category === 'Viñedo / Enoturismo') return countryside;
  return category ? [...new Set([...countryside, ...beach])] : [];
}

export interface TravelDetails {
  /** Driving time from Montevideo, in minutes. */
  driveTimeMvd?: number;
  /** Driving time from Colonia (arrivals from Argentina), in minutes. */
  driveTimeColonia?: number;
  parkingType?: string;
  roadAccess?: string;
  paymentMethods?: string[];
  experienceCategory?: string;
  amenities?: string[];
  /** Free text, e.g. "300 metros" or "3 cuadras". */
  beachDistance?: string;
}

/** "a 1 h 15 min de Montevideo" */
export function driveLabel(minutes: number, from: string): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `a ${[h && `${h} h`, m && `${m} min`].filter(Boolean).join(' ')} de ${from}`;
}

/** Quick filters for short trips by car. A listing without the data does not match. */
export const quickFilters: Record<string, { label: string; match: (t: TravelDetails) => boolean }> = {
  mvd2: { label: 'A menos de 2 h de MVD', match: (t) => !!t.driveTimeMvd && t.driveTimeMvd < 120 },
  mvd3: { label: 'A menos de 3 h de MVD', match: (t) => !!t.driveTimeMvd && t.driveTimeMvd < 180 },
  invierno: { label: 'Invierno: estufa y parrillero', match: (t) => !!t.amenities?.includes('Estufa a leña') && !!t.amenities.includes('Parrillero techado') },
  vinedos: {
    label: 'Viñedos y chacras con buen acceso',
    match: (t) => (t.experienceCategory === experienceCategories[1] || t.experienceCategory === experienceCategories[2]) && (t.roadAccess === roadAccessTypes[0] || t.roadAccess === roadAccessTypes[1]),
  },
  estufa: { label: 'Estufa a leña', match: (t) => !!t.amenities?.includes('Estufa a leña') },
  pet: { label: 'Pet-friendly', match: (t) => !!t.amenities?.includes('Mascotas bienvenidas') },
  cerrado: { label: 'Estacionamiento cerrado', match: (t) => t.parkingType === parkingTypes[0] || t.parkingType === parkingTypes[1] },
  acceso: { label: 'Acceso apto auto común', match: (t) => t.roadAccess === roadAccessTypes[0] || t.roadAccess === roadAccessTypes[1] },
};
