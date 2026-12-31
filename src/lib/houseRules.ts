export const partyPolicies = {
  none: 'No se permiten fiestas ni eventos',
  quiet: 'Reuniones familiares / celebraciones tranquilas con aviso previo',
  agreement: 'Permitidas bajo acuerdo directo con el propietario',
} as const;

export type PartyPolicy = keyof typeof partyPolicies;
