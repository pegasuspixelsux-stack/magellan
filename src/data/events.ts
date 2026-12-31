/**
 * The events agenda. Edit this list to add or update dates.
 * Dates are approximate on purpose: confirm each one with its organizer before writing an exact day.
 * Add `url` (web or WhatsApp) only when it belongs to the organizer or an event listing you checked.
 */
export const eventCategories = {
  fechas: 'Fechas clave',
  festivales: 'Festivales',
  vinedos: 'Viñedos y Bodegas',
  gastronomia: 'Paradores y Gastronomía',
  autos: 'Autos Clásicos y Caravanas',
} as const;

export type MagellanEvent = {
  name: string;
  category: keyof typeof eventCategories;
  when: string;
  place: string;
  /** Approximate drive from Montevideo. */
  drive: string;
  description: string;
  department: string;
  url?: string;
};

export const events: MagellanEvent[] = [
  { name: 'Festival Internacional de Jazz de Punta del Este', category: 'festivales', when: 'Enero', place: 'Punta Ballena, Maldonado', drive: '1 h 45 min', description: 'Jazz al aire libre en las noches de verano.', department: 'Maldonado' },
  { name: 'Temporada de vendimia', category: 'vinedos', when: 'Febrero y marzo', place: 'Bodegas de Canelones, Maldonado y Colonia', drive: 'de 45 min a 2 h 30 min', description: 'Cosecha de la uva, visitas y degustaciones. Cada bodega define sus actividades.', department: 'Canelones' },
  { name: 'Gran Premio del Uruguay 19 Capitales Histórico', category: 'autos', when: 'Febrero o marzo', place: 'Caravana por todo el país', drive: 'según la etapa', description: 'Autos históricos del Automóvil Club del Uruguay. Consultá el recorrido de cada edición.', department: 'Maldonado', url: 'https://acu.com.uy/' },
  { name: 'Fiesta de la Patria Gaucha', category: 'festivales', when: 'Marzo', place: 'Tacuarembó', drive: '4 h 30 min', description: 'Tradiciones gauchas, jineteadas y fogones en el interior.', department: 'Tacuarembó' },
  { name: 'Semana de Turismo', category: 'fechas', when: '22 al 28 de marzo de 2027', place: 'Todo Uruguay', drive: 'según el destino', description: 'La semana de escapadas del otoño: conviene reservar con tiempo.', department: 'Rocha' },
  { name: 'Vacaciones de julio', category: 'fechas', when: 'Julio (según el calendario escolar)', place: 'Costa y campo', drive: 'según el destino', description: 'Estufa a leña, termas y escapadas en familia.', department: 'Maldonado' },
  { name: 'Fiesta del Chocolate de Piriápolis', category: 'gastronomia', when: 'Septiembre', place: 'Piriápolis, Maldonado', drive: '1 h 15 min', description: 'Chocolate y gastronomía junto a la rambla.', department: 'Maldonado', url: 'https://www.portalesdeluruguay.com.uy/en/conocer/evento/fiesta-del-chocolate-piriapolis-2026-cuando-es-y-quien-toca' },
  { name: 'Semana de Lavalleja', category: 'festivales', when: 'Octubre', place: 'Minas, Lavalleja', drive: '1 h 30 min', description: 'Música, ferias y sierras en la capital de Lavalleja.', department: 'Lavalleja' },
  { name: 'Festival Internacional Piriápolis de Película', category: 'festivales', when: 'Octubre', place: 'Argentino Hotel, Piriápolis', drive: '1 h 15 min', description: 'Cine en la costa durante un fin de semana.', department: 'Maldonado', url: 'https://www.piriapolisdepelicula.com.uy/' },
];
