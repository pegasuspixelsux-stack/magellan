import { doc, getDoc, increment, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export type StatName = 'views' | 'contacts' | 'favorites';
export type Stats = Record<StatName, number>;

const month = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Montevideo' }).format(new Date()).slice(0, 7);
const period = (propertyId: string, name: string) => doc(db!, 'propertyStats', propertyId, 'periods', name);

/** Adds one to this month's and the all-time counter. Never breaks the page. */
export function countStat(propertyId: string, stat: StatName): void {
  if (!db) return;
  for (const name of ['total', month()]) {
    setDoc(period(propertyId, name), { [stat]: increment(1) }, { merge: true }).catch(() => {});
  }
}

export async function getStats(propertyId: string): Promise<{ month: Stats; total: Stats }> {
  const read = async (name: string): Promise<Stats> => ({ views: 0, contacts: 0, favorites: 0, ...(await getDoc(period(propertyId, name))).data() });
  const [current, total] = await Promise.all([read(month()), read('total')]);
  return { month: current, total };
}
