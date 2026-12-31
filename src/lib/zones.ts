/** Uruguay's 19 departments, so any of them can be added. A listing stores department -> town/zone. */
export const allDepartments = [
  'Artigas', 'Canelones', 'Cerro Largo', 'Colonia', 'Durazno', 'Flores', 'Florida', 'Lavalleja', 'Maldonado',
  'Montevideo', 'Paysandú', 'Río Negro', 'Rivera', 'Rocha', 'Salto', 'San José', 'Soriano', 'Tacuarembó',
  'Treinta y Tres',
] as const;
export type Department = (typeof allDepartments)[number];

// --- ZONAS ---
// Las zonas con `more: true` se muestran en la franja superior y en "Ver más zonas", sin tarjeta propia.
export const zones: { name: string; department: Department; search: string; description: string; short?: string; image: string; more?: boolean }[] = [
  {
    name: "José Ignacio",
    department: "Maldonado",
    search: "José Ignacio",
    short: "Dunas, faro y estancias frente al mar.",
    description: "El pueblo más reservado de la costa: dunas, faro y estancias frente al mar.",
    image: "/images/playa-jose-ignacio.jpg",
  },
  {
    name: "Manantiales",
    department: "Maldonado",
    search: "Manantiales",
    short: "Diseño entre pinos, dunas y playa elegante.",
    description: "Casas de diseño entre pinos y dunas, a pasos de la playa más elegante del verano.",
    image: "/images/zonas/manantiales.jpg",
  },
  {
    name: "La Barra",
    department: "Maldonado",
    search: "La Barra",
    short: "Chacras y casas entre el arroyo y el mar.",
    description: "Chacras y residencias de autor sobre el arroyo Maldonado y el mar abierto.",
    image: "/images/zonas/la-barra.jpg",
  },
  {
    name: "Punta Ballena",
    department: "Maldonado",
    search: "Punta Ballena",
    short: "Vistas a la bahía desde la ladera.",
    description: "Casas sobre la ladera con vistas panorámicas a la bahía y al atardecer.",
    image: "/images/zonas/punta-ballena.jpg",
  },
  {
    name: "Laguna Garzón",
    department: "Maldonado",
    search: "Laguna Garzón",
    short: "Naturaleza y privacidad junto a la laguna.",
    description: "Naturaleza abierta, privacidad absoluta y terrenos frente a la laguna.",
    image: "/images/zonas/laguna-garzon.jpg",
  },
  {
    name: "Península",
    department: "Maldonado",
    search: "Punta del Este",
    short: "El centro histórico, a pasos del puerto.",
    description: "El corazón histórico de Punta del Este: residencias clásicas y puerto a pasos.",
    image: "/images/zonas/peninsula.jpg",
  },
  { name: "La Brava", department: "Maldonado", search: "Brava", description: "", image: "", more: true },
  { name: "La Mansa", department: "Maldonado", search: "Mansa", description: "", image: "", more: true },
  { name: "Chacras y Campos", department: "Maldonado", search: "Chacra", description: "", image: "", more: true },
  { name: "Neptunia", department: "Canelones", search: "Neptunia", description: "", image: "", more: true },
  { name: "La Floresta", department: "Canelones", search: "La Floresta", description: "", image: "", more: true },
  { name: "Punta del Diablo", department: "Rocha", search: "Punta del Diablo", description: "", image: "", more: true },
  { name: "La Paloma", department: "Rocha", search: "La Paloma", description: "", image: "", more: true },
  { name: "La Pedrera", department: "Rocha", search: "La Pedrera", description: "", image: "", more: true },
  { name: "Rocha", department: "Rocha", search: "Rocha", description: "", image: "", more: true },
  { name: "Piriápolis", department: "Maldonado", search: "Piriápolis", description: "", image: "", more: true },
];

/** Departments that have zones listed above. Add a zone and its department appears in the search. */
export const departments = [...new Set(zones.map((z) => z.department))].sort();

/** The department of a town or zone, for listings saved without one. */
export const departmentOf = (name?: string) => zones.find((z) => z.name === name || z.search === name)?.department;
