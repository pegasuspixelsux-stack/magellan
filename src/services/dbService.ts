import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit as limitTo,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  startAfter,
  updateDoc,
  deleteField,
  where,
  writeBatch,
  type DocumentData,
  type Firestore,
  type QueryConstraint,
  type QueryDocumentSnapshot,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { sampleProperties } from '../data/sampleProperties';
import type {
  Lead,
  LeadChannel,
  LeadStatus,
  Property,
  PropertyInput,
  PropertyUpdate,
} from '../types/firestore';

const PROPERTIES = 'properties';
const LEADS = 'leads';

function requireDb(): Firestore {
  if (!db) {
    throw new Error(
      'Firebase is not configured. Set the NEXT_PUBLIC_FIREBASE_* variables in .env.local and restart the dev server.'
    );
  }
  return db;
}

/** Firestore Timestamp (or anything with toMillis) -> epoch milliseconds. */
function toMillis(value: unknown): number {
  const v = value as { toMillis?: () => number } | number | null | undefined;
  if (typeof v === 'number') return v;
  return v?.toMillis?.() ?? 0;
}

/** Firestore rejects `undefined`; drop those keys (recursively) before writing. */
function clean<T>(value: T): T {
  if (Array.isArray(value)) return value.map(clean) as unknown as T;
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => [k, clean(v)])
    ) as T;
  }
  return value;
}

// ------------------------------------------------------------ Properties

function toProperty(id: string, d: DocumentData): Property {
  return {
    id,
    title: d.title ?? '',
    description: d.description ?? '',
    type: d.type ?? 'house',
    operation: d.operation ?? 'sale',
    price: Number(d.price) || 0,
    currency: d.currency ?? 'USD',
    location: { city: '', country: '', ...(d.location ?? {}) },
    specs: { bedrooms: 0, bathrooms: 0, areaM2: 0, ...(d.specs ?? {}) },
    photos: Array.isArray(d.photos) ? d.photos : [],
    status: d.status ?? 'active',
    featured: d.featured === true,
    registrationNumber: d.registrationNumber ?? undefined,
    declarationAcceptedAt: d.declarationAcceptedAt ?? undefined,
    ownerId: d.ownerId ?? undefined,
    ownerPhone: d.ownerPhone || undefined,
    availableForAdvisors: d.availableForAdvisors === true,
    partiesAllowed: d.partiesAllowed || undefined,
    depositRequired: typeof d.depositRequired === 'boolean' ? d.depositRequired : undefined,
    depositNote: d.depositNote || undefined,
    ownerOnSite: d.ownerOnSite === true,
    services: Array.isArray(d.services) ? d.services : undefined,
    bookedDates: Array.isArray(d.bookedDates) ? d.bookedDates : undefined,
    calendarUpdatedAt: toMillis(d.calendarUpdatedAt) || undefined,
    driveTimeMvd: Number(d.driveTimeMvd) || undefined,
    driveTimeColonia: Number(d.driveTimeColonia) || undefined,
    parkingType: d.parkingType || undefined,
    roadAccess: d.roadAccess || undefined,
    paymentMethods: Array.isArray(d.paymentMethods) ? d.paymentMethods : undefined,
    experienceCategory: d.experienceCategory || undefined,
    amenities: Array.isArray(d.amenities) ? d.amenities : undefined,
    beachDistance: d.beachDistance || undefined,
    agentId: d.agentId ?? '',
    agentName: d.agentName ?? undefined,
    agentPhone: d.agentPhone ?? undefined,
    createdAt: toMillis(d.createdAt),
    updatedAt: toMillis(d.updatedAt),
  };
}

/** Returns the property, or null if it does not exist (or you may not read it). */
export async function getProperty(id: string): Promise<Property | null> {
  const snap = await getDoc(doc(requireDb(), PROPERTIES, id));
  return snap.exists() ? toProperty(snap.id, snap.data()) : null;
}

/** Creates a property and returns its new id. `data.agentId` must be the signed-in agent. */
export async function createProperty(data: PropertyInput): Promise<string> {
  const ref = await addDoc(collection(requireDb(), PROPERTIES), {
    ...clean(data),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

/** Updates only the supplied fields. The owner (agentId) cannot be changed. */
export async function updateProperty(id: string, data: PropertyUpdate): Promise<void> {
  const cleared = ['driveTimeMvd', 'driveTimeColonia', 'parkingType', 'roadAccess', 'experienceCategory', 'beachDistance']
    .filter((key) => key in data && data[key as keyof PropertyUpdate] === undefined);
  await updateDoc(doc(requireDb(), PROPERTIES, id), {
    ...clean(data),
    ...Object.fromEntries(cleared.map((key) => [key, deleteField()])),
    updatedAt: serverTimestamp(),
  });
}

/** Imports the website mockup properties for the given agent. Returns how many were created. */
export async function seedSampleProperties(
  agentId: string,
  contact: { name?: string; phone?: string } = {}
): Promise<number> {
  const firestore = requireDb();
  const batch = writeBatch(firestore);
  for (const [index, sample] of sampleProperties.entries()) {
    batch.set(doc(collection(firestore, PROPERTIES)), {
      ...clean(sample),
      agentId,
      featured: index < 5, // the first five become the homepage hero slides
      ...clean({ agentName: contact.name || undefined, agentPhone: contact.phone || undefined }),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  await batch.commit();
  return sampleProperties.length;
}

/** The listings an owner was linked to (any status). */
export async function getOwnerProperties(ownerId: string): Promise<Property[]> {
  const snap = await getDocs(query(collection(requireDb(), PROPERTIES), where('ownerId', '==', ownerId)));
  return snap.docs.map((d) => toProperty(d.id, d.data()));
}

/** The only fields an owner may change (the Firestore rules enforce the same list). A null price removes it. */
export async function updateOwnerListing(
  id: string,
  { prices, bookedDates, maxGuests, ...changes }: Pick<Property, 'bookedDates' | 'photos' | 'services' | 'registrationNumber' | 'ownerPhone' | 'availableForAdvisors' | 'partiesAllowed' | 'depositRequired' | 'depositNote' | 'ownerOnSite'> & { prices: Record<string, number | null>; maxGuests: number }
): Promise<void> {
  await updateDoc(doc(requireDb(), PROPERTIES, id), {
    ...changes,
    'specs.maxGuests': maxGuests,
    // Only a real calendar change (or confirmation) renews its date.
    ...(bookedDates && { bookedDates, calendarUpdatedAt: serverTimestamp() }),
    ...Object.fromEntries(Object.entries(prices).map(([key, value]) => [`specs.${key}`, value ?? deleteField()])),
    updatedAt: serverTimestamp(),
  });
}

/** "Confirmar que sigue actualizado": renews the calendar date without other changes. */
export async function confirmCalendar(id: string, bookedDates: string[]): Promise<void> {
  await updateDoc(doc(requireDb(), PROPERTIES, id), { bookedDates, calendarUpdatedAt: serverTimestamp(), updatedAt: serverTimestamp() });
}

export async function deleteProperty(id: string): Promise<void> {
  await deleteDoc(doc(requireDb(), PROPERTIES, id));
}

/** How many active listings are currently featured on the homepage hero (optionally ignoring one). */
export async function countFeaturedProperties(exceptId?: string): Promise<number> {
  const snap = await getDocs(
    query(collection(requireDb(), PROPERTIES), where('featured', '==', true), where('status', '==', 'active'))
  );
  return snap.docs.filter((d) => d.id !== exceptId).length;
}

/** Active (publicly visible) properties, newest first. */
export async function getActiveProperties(maxResults = 300): Promise<Property[]> {
  const snap = await getDocs(
    query(collection(requireDb(), PROPERTIES), where('status', '==', 'active'), limitTo(maxResults))
  );
  return snap.docs.map((d) => toProperty(d.id, d.data())).sort((a, b) => b.createdAt - a.createdAt);
}

/**
 * Active properties most similar to `base` (same area, type, operation and a close price),
 * best match first. Uses one simple query (no index needed) and ranks the results here.
 */
export async function getSimilarProperties(base: Property, maxResults = 8): Promise<Property[]> {
  const snap = await getDocs(
    query(collection(requireDb(), PROPERTIES), where('status', '==', 'active'), limitTo(60))
  );

  // The same zone (neighbourhood, or town) always ranks first; other similar listings fill the rest.
  const zoneOf = (p: Property) => (p.location.neighborhood || p.location.city).trim().toLowerCase();

  const score = (p: Property) => {
    let points = zoneOf(p) === zoneOf(base) ? 20 : 0;
    if (p.location.city && p.location.city === base.location.city) points += 3;
    if (p.location.neighborhood && p.location.neighborhood === base.location.neighborhood) points += 2;
    if (p.type === base.type) points += 2;
    if (p.operation === base.operation) points += 1;
    if (p.currency === base.currency && base.price > 0) {
      const ratio = p.price / base.price;
      if (ratio >= 0.7 && ratio <= 1.3) points += 2;
      else if (ratio >= 0.5 && ratio <= 1.5) points += 1;
    }
    return points;
  };

  return snap.docs
    .filter((d) => d.id !== base.id)
    .map((d) => toProperty(d.id, d.data()))
    .sort((a, b) => score(b) - score(a) || b.createdAt - a.createdAt)
    .slice(0, maxResults);
}

export interface PropertyPageOptions {
  /** Page size. Default 12, max 100. */
  pageSize?: number;
  sortBy?: 'createdAt' | 'price';
  direction?: 'asc' | 'desc';
  /** Pass `nextCursor` from the previous page to load the next one. */
  cursor?: PropertyCursor | null;
}

/** Opaque pagination cursor returned by getPropertiesByAgent. */
export type PropertyCursor = QueryDocumentSnapshot<DocumentData>;

export interface PropertyPage {
  items: Property[];
  /** Null when there are no more pages. */
  nextCursor: PropertyCursor | null;
}

async function fetchPropertyPage(
  filters: QueryConstraint[],
  { pageSize = 12, sortBy = 'createdAt', direction = 'desc', cursor = null }: PropertyPageOptions
): Promise<PropertyPage> {
  const size = Math.min(Math.max(pageSize, 1), 100);
  const constraints = [
    ...filters,
    orderBy(sortBy, direction),
    ...(cursor ? [startAfter(cursor)] : []),
    limitTo(size + 1), // one extra document tells us whether another page exists
  ];
  const snap = await getDocs(query(collection(requireDb(), PROPERTIES), ...constraints));

  const hasMore = snap.docs.length > size;
  const docs = hasMore ? snap.docs.slice(0, size) : snap.docs;
  return {
    items: docs.map((d) => toProperty(d.id, d.data())),
    nextCursor: hasMore ? docs[docs.length - 1] : null,
  };
}

/**
 * One page of an agent's properties, sorted and cursor-paginated.
 *
 * Note: filtering by agentId and sorting by another field needs a composite index.
 * The first time you run it, Firestore logs a link that creates the index in one click.
 */
export function getPropertiesByAgent(
  agentId: string,
  options: PropertyPageOptions = {}
): Promise<PropertyPage> {
  return fetchPropertyPage([where('agentId', '==', agentId)], options);
}

/** One page of every agent's properties (for admins). */
export function getProperties(options: PropertyPageOptions = {}): Promise<PropertyPage> {
  return fetchPropertyPage([], options);
}

// ----------------------------------------------------------------- Leads

export interface NewLeadInput {
  propertyId: string;
  clientName: string;
  phone: string;
  email: string;
  message: string;
  channel?: LeadChannel;
  /** Set for requests about a listing: its owner reads and answers them. */
  ownerId?: string;
}

/** Public lead capture (no sign-in needed): the security rules allow creating, not reading. */
export async function createLead(input: NewLeadInput): Promise<void> {
  await addDoc(collection(requireDb(), LEADS), {
    propertyId: input.propertyId,
    ...(input.ownerId && { ownerId: input.ownerId }),
    clientName: input.clientName.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    channel: input.channel ?? 'Portal',
    status: 'new',
    createdAt: serverTimestamp(),
  });
}

/**
 * Leads captured by the website contact form use the older shape
 * ({ name, property }); accept both so the CRM shows every lead.
 */
function toLead(id: string, d: DocumentData): Lead {
  return {
    id,
    propertyId: d.propertyId ?? d.property ?? '',
    ownerId: d.ownerId ?? undefined,
    clientName: d.clientName ?? d.name ?? '',
    email: d.email ?? '',
    phone: d.phone ?? '',
    channel: (d.channel as LeadChannel) ?? 'Direct',
    message: d.message ?? '',
    status: (d.status as LeadStatus) ?? 'new',
    assignedAgentId: d.assignedAgentId ?? undefined,
    notes: d.notes ?? undefined,
    createdAt: toMillis(d.createdAt),
  };
}

/** Newest leads first (agents only; the security rules block everyone else). */
export async function getLeads(maxResults = 100): Promise<Lead[]> {
  const snap = await getDocs(
    query(collection(requireDb(), LEADS), orderBy('createdAt', 'desc'), limitTo(maxResults))
  );
  // Requests about a listing belong to its owner, so Magellan's dashboard leaves them out.
  return snap.docs.map((d) => toLead(d.id, d.data())).filter((l) => !l.ownerId);
}

/** Live requests for one owner's listings, newest first. */
export function subscribeToOwnerLeads(
  ownerId: string,
  onLeads: (leads: Lead[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    query(collection(requireDb(), LEADS), where('ownerId', '==', ownerId), limitTo(200)),
    (snap) => onLeads(snap.docs.map((d) => toLead(d.id, d.data())).sort((a, b) => b.createdAt - a.createdAt)),
    (err) => onError?.(err)
  );
}

export async function updateLeadStatus(leadId: string, status: LeadStatus): Promise<void> {
  await updateDoc(doc(requireDb(), LEADS, leadId), { status });
}

/**
 * Real-time listener for incoming leads. Returns an unsubscribe function;
 * call it on unmount (the `useLeads` hook does this for you).
 */
export function subscribeToLeads(
  onLeads: (leads: Lead[]) => void,
  onError?: (error: Error) => void,
  maxResults = 100
): Unsubscribe {
  const q = query(
    collection(requireDb(), LEADS),
    orderBy('createdAt', 'desc'),
    limitTo(maxResults)
  );
  return onSnapshot(
    q,
    (snap) => onLeads(snap.docs.map((d) => toLead(d.id, d.data())).filter((l) => !l.ownerId)),
    (err) => onError?.(err)
  );
}
