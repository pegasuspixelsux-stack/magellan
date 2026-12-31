/** Always part of a listing (lodging only). */
export const baseServices = ['Entrega de llaves', 'Limpieza de entrada y salida'];

/** Optional services during the stay. Including any of them falls under Decreto 338/026. */
export const extraServices = {
  linen: 'Ropa de cama y toallas',
  midCleaning: 'Limpieza intermedia',
  breakfast: 'Desayuno',
  reception: 'Recepción',
} as const;

export type ExtraService = keyof typeof extraServices;
