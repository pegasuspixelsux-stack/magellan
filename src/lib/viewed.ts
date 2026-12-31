/** The properties this visitor has opened or requested, kept only in their own browser. */
export type Viewed = { id: string; href: string; title: string; place: string; price: string; image?: string; requested?: boolean };

const KEY = 'magellan:viewed';

export function readViewed(raw: string | null = typeof window === 'undefined' ? null : window.localStorage.getItem(KEY)): Viewed[] {
  try {
    const list = JSON.parse(raw ?? '[]');
    return Array.isArray(list) ? list.filter((v) => v && typeof v.id === 'string' && String(v.href).startsWith('/propiedades/')) : [];
  } catch {
    return [];
  }
}

export const viewedSnapshot = () => window.localStorage.getItem(KEY);

/** Newest first, at most 12. A request stays marked on later visits. */
export function remember(entry: Viewed): void {
  try {
    const list = readViewed();
    const requested = entry.requested || list.some((v) => v.id === entry.id && v.requested);
    window.localStorage.setItem(KEY, JSON.stringify([{ ...entry, requested }, ...list.filter((v) => v.id !== entry.id)].slice(0, 12)));
  } catch {
    /* private mode or full storage: simply no history */
  }
}

export function markRequested(id: string): void {
  const entry = readViewed().find((v) => v.id === id);
  if (entry) remember({ ...entry, requested: true });
}
