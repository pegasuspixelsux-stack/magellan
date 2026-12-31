'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { auth } from '@/src/lib/firebase';
import { getOwnerProperties } from '@/src/services/dbService';
import AdvisorsTab from '@/src/components/panel/AdvisorsTab';
import OwnersTab from '@/src/components/panel/OwnersTab';
import { getAllListings, isMagellanAdmin } from '@/src/services/directoryService';
import OwnerRequests from '@/src/components/OwnerRequests';
import OwnerTools from '@/src/components/OwnerTools';
import OwnerListingEditor from '@/src/components/OwnerListingEditor';
import { PublicHeader } from '@/src/components/PublicChrome';
import type { Property } from '@/src/types/firestore';

const field = 'w-full border border-border bg-white px-4 py-3 text-base';

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return setMessage('El acceso no está configurado.');
    setBusy(true);
    setMessage('');
    try {
      await (creating ? createUserWithEmailAndPassword : signInWithEmailAndPassword)(auth, email.trim(), password);
    } catch (err) {
      const code = (err as { code?: string }).code;
      setMessage(
        code === 'auth/email-already-in-use' ? 'Ese correo ya tiene una cuenta. Ingresá con tu contraseña.'
          : code === 'auth/weak-password' ? 'La contraseña debe tener al menos 6 caracteres.'
          : creating ? 'No se pudo crear la cuenta. Probá de nuevo.' : 'Correo o contraseña incorrectos.'
      );
      setBusy(false);
    }
  };

  const reset = async () => {
    if (!auth || !email.trim()) return setMessage('Escribí tu correo primero.');
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch {
      /* same message either way, so it does not reveal which accounts exist */
    }
    setMessage('Si hay una cuenta con ese correo, te enviamos un enlace.');
  };

  return (
    <form onSubmit={submit} className="space-y-3 max-w-sm">
      <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo electrónico" aria-label="Correo electrónico" className={field} />
      <input type="password" required minLength={6} autoComplete={creating ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" aria-label="Contraseña" className={field} />
      <button type="submit" disabled={busy} className="w-full bg-primary py-3 text-sm font-medium text-white disabled:opacity-50">
        {creating ? 'Crear cuenta' : 'Ingresar'}
      </button>
      <div className="flex justify-between text-sm">
        <button type="button" onClick={() => { setCreating(!creating); setMessage(''); }} className="text-secondary underline">
          {creating ? 'Ya tengo cuenta' : 'Crear cuenta'}
        </button>
        <button type="button" onClick={reset} className="text-secondary underline">Olvidé mi contraseña</button>
      </div>
      {message && <p role="alert" className="text-sm text-muted">{message}</p>}
    </form>
  );
}

function Listings({ user }: { user: User }) {
  const [listings, setListings] = useState<Property[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState('');

  useEffect(() => {
    getOwnerProperties(user.uid).then(setListings).catch((err) => {
      console.error('Loading owner listings failed:', err);
      setFailed(true);
    });
  }, [user.uid]);

  // Admins get every listing; owners and co-hosts only the ones linked to their account.
  const [admin, setAdmin] = useState(false);
  const [all, setAll] = useState<Property[]>([]);
  const [tab, setTab] = useState<'mine' | 'owners' | 'advisors'>('mine');
  const loadAll = useCallback(() => {
    getAllListings().then(setAll).catch((err) => console.error('Loading all listings failed:', err));
  }, []);
  useEffect(() => {
    isMagellanAdmin(user.uid).then((yes) => {
      if (!yes) return;
      setAdmin(true);
      setTab('owners');
      loadAll();
    });
  }, [user.uid, loadAll]);

  const options: [typeof tab, string][] = [
    ['mine', 'Mis propiedades'],
    // A co-host manages several listings; a single owner does not need this list.
    ...(admin || (listings?.length ?? 0) > 1 ? [['owners', 'Propietarios'] as [typeof tab, string]] : []),
    ['advisors', 'Asesores Independientes'],
  ];
  const tabs = (
    <nav aria-label="Secciones del panel" className="flex flex-wrap gap-2">
      {options.map(([value, label]) => (
        <button key={value} type="button" aria-pressed={tab === value} onClick={() => setTab(value)} className={`border border-border px-4 py-2.5 text-sm font-medium ${tab === value ? 'bg-primary text-white' : 'bg-white'}`}>
          {label}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="break-all">{user.email}</span>
        <button type="button" onClick={() => auth && signOut(auth)} className="text-secondary underline">Salir</button>
      </div>
      {failed && <p role="alert" className="text-sm text-red-600">No se pudieron cargar tus publicaciones.</p>}
      {!failed && !listings && <p className="text-sm text-muted">Cargando…</p>}
      {tabs}
      {tab === 'mine' && listings?.length === 0 && (
        <div className="border border-border bg-white p-5 text-sm space-y-2">
          <p>Todavía no hay ninguna publicación asociada a tu cuenta.</p>
          <p>Enviá este código para que vinculemos tu propiedad:</p>
          <p className="font-mono select-all break-all bg-surface p-3">{user.uid}</p>
        </div>
      )}
      {tab === 'mine' && listings && listings.length > 0 && (
        <OwnerRequests ownerId={user.uid} titles={Object.fromEntries(listings.map((p) => [p.id, p.title]))} />
      )}
      {tab === 'mine' && listings && listings.length > 1 && (
        <label className="block text-sm font-semibold">
          Propiedad ({listings.length})
          <select value={selected || listings[0].id} onChange={(e) => setSelected(e.target.value)} className={`${field} mt-1 font-normal`}>
            {listings.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
        </label>
      )}
      {/* All stay mounted, so switching never loses unsaved or just-saved changes. */}
      {listings?.map((property) => (
        <div key={property.id} hidden={tab !== 'mine' || property.id !== (selected || listings[0].id)}>
          <OwnerListingEditor property={property} />
          <div className="mt-6 border border-border bg-white p-5 md:p-8">
            <OwnerTools property={property} />
          </div>
        </div>
      ))}
      {tab === 'owners' && <OwnersTab listings={admin ? all : (listings ?? [])} admin={admin} onChanged={loadAll} />}
      {tab === 'advisors' && <AdvisorsTab admin={admin} />}
    </div>
  );
}

export default function OwnerPanelPage() {
  const [user, setUser] = useState<User | null | undefined>(auth ? undefined : null);
  useEffect(() => (auth ? onAuthStateChanged(auth, setUser) : undefined), []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <PublicHeader />
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-24">
        <h1 className="text-xs uppercase tracking-widest text-muted font-semibold mb-3">Propietarios</h1>
        <p className="text-primary text-2xl sm:text-3xl font-semibold tracking-tight">Panel de propietario</p>
        <p className="mt-3 mb-8 bg-surface p-4 text-sm">
          Vos controlás tu disponibilidad, servicios y tarifas. Toda modificación es responsabilidad exclusiva del
          propietario.
        </p>
        {user === undefined ? <p className="text-sm text-muted">Cargando…</p> : user ? <Listings key={user.uid} user={user} /> : <SignIn />}
      </main>
    </div>
  );
}
