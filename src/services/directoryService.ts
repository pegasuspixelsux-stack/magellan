import {
  addDoc, collection, doc, getDoc, getDocs, limit, query, serverTimestamp, setDoc, updateDoc, where, writeBatch,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Property } from '../types/firestore';
import { getProperty } from './dbService';

const need = () => {
  if (!db) throw new Error('Firebase is not configured.');
  return db;
};

export type OwnerPlan = 'trial' | 'standard' | 'premium' | 'luxury';
export const planLabels: Record<OwnerPlan, string> = {
  trial: 'Prueba gratuita',
  standard: 'Standard USD 24,99',
  premium: 'Premium USD 75',
  luxury: 'Luxury USD 100',
};

/** Private owner data for one listing: readable by its account holder and by admins only. */
export type OwnerContact = { name?: string; email?: string; phone?: string; plan?: OwnerPlan };

export type Advisor = { id: string; name: string; phone: string; email: string; zones: string[]; active: boolean };
export const advisorZones = ['Canelones', 'Maldonado', 'Rocha', 'Campo / Viñedos'];

export async function isMagellanAdmin(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(need(), 'users', uid));
    return snap.data()?.role === 'admin' && snap.data()?.active === true;
  } catch {
    return false;
  }
}

/** Every listing, suspended ones included (admins only). */
export async function getAllListings(): Promise<Property[]> {
  const snap = await getDocs(query(collection(need(), 'properties'), limit(500)));
  const all = await Promise.all(snap.docs.map((d) => getProperty(d.id)));
  return all.filter(Boolean) as Property[];
}

export async function getOwnerContact(propertyId: string): Promise<OwnerContact> {
  const snap = await getDoc(doc(need(), 'propertyContacts', propertyId));
  return (snap.data() as OwnerContact | undefined) ?? {};
}

export async function saveOwnerContact(propertyId: string, contact: OwnerContact): Promise<void> {
  const data = Object.fromEntries(Object.entries(contact).filter(([, value]) => value !== undefined));
  await setDoc(doc(need(), 'propertyContacts', propertyId), data, { merge: true });
}

/** Suspending hides every listing of the account; activating brings the suspended ones back. */
export async function setSuspended(listings: Property[], suspended: boolean): Promise<void> {
  const batch = writeBatch(need());
  for (const p of listings) {
    if (suspended ? p.status !== 'suspended' : p.status === 'suspended') {
      batch.update(doc(need(), 'properties', p.id), { status: suspended ? 'suspended' : 'active', updatedAt: serverTimestamp() });
    }
  }
  await batch.commit();
}

/** Admins see every advisor; everyone else only the published ones. */
export async function getAdvisors(all = false): Promise<Advisor[]> {
  const ref = collection(need(), 'advisors');
  const snap = await getDocs(all ? ref : query(ref, where('active', '==', true)));
  return snap.docs.map((d) => ({ id: d.id, name: '', phone: '', email: '', zones: [], active: false, ...d.data() }) as Advisor);
}

export async function addAdvisor(advisor: Omit<Advisor, 'id'>): Promise<void> {
  await addDoc(collection(need(), 'advisors'), advisor);
}

export async function setAdvisorActive(id: string, active: boolean): Promise<void> {
  await updateDoc(doc(need(), 'advisors', id), { active });
}
