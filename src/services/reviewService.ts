import { collection, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface Review {
  id: string;
  author: string;
  text: string;
  photos: string[];
  ownerReply?: string;
}

/** Reviews live under each property. Guests cannot submit them yet: staff add them. */
export async function getReviews(propertyId: string): Promise<Review[]> {
  if (!db) return [];
  const snap = await getDocs(collection(db, 'properties', propertyId, 'reviews'));
  return snap.docs.map((d) => ({ author: '', text: '', photos: [], ...d.data(), id: d.id }) as Review);
}

/** One public reply per review; the rules refuse a second one. */
export async function replyToReview(propertyId: string, reviewId: string, ownerReply: string): Promise<void> {
  await updateDoc(doc(db!, 'properties', propertyId, 'reviews', reviewId), { ownerReply });
}
