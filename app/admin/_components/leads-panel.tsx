'use client';

import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore';
import { Mail, Trash2 } from 'lucide-react';
import { db } from '@/lib/firebase';
import type { Lead, LeadStatus } from '@/lib/types';

const statuses: { value: LeadStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'closed', label: 'Closed' },
];

export default function LeadsPanel() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<LeadStatus | 'all'>('all');

  useEffect(() => {
    if (!db) return;
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snap) => {
        setLeads(
          snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              name: data.name ?? '',
              email: data.email ?? '',
              property: data.property ?? '',
              message: data.message ?? '',
              status: (data.status as LeadStatus) ?? 'new',
              createdAt: data.createdAt?.toMillis?.(),
            };
          })
        );
        setLoading(false);
      },
      () => {
        setError('Could not load leads. Check your Firestore rules.');
        setLoading(false);
      }
    );
  }, []);

  const setStatus = async (lead: Lead, status: LeadStatus) => {
    if (!db) return;
    try {
      await updateDoc(doc(db, 'leads', lead.id), { status });
    } catch {
      setError('Could not update the lead.');
    }
  };

  const remove = async (lead: Lead) => {
    if (!db || !window.confirm(`Delete the lead from ${lead.name || lead.email}?`)) return;
    try {
      await deleteDoc(doc(db, 'leads', lead.id));
    } catch {
      setError('Could not delete the lead.');
    }
  };

  const visible = filter === 'all' ? leads : leads.filter((l) => l.status === filter);
  const newCount = leads.filter((l) => l.status === 'new').length;

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Leads</h2>
          <p className="text-sm text-muted font-light">
            Inquiries from the website contact form · {newCount} new
          </p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as LeadStatus | 'all')}
          aria-label="Filter leads by status"
          className="bg-white rounded-full px-4 py-2.5 text-sm outline-none cursor-pointer"
        >
          <option value="all">All statuses</option>
          {statuses.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}

      <div className="bg-white rounded-3xl border border-border overflow-hidden">
        {loading ? (
          <p className="p-8 text-sm text-muted">Loading leads…</p>
        ) : visible.length === 0 ? (
          <p className="p-8 text-sm text-muted">No leads to show.</p>
        ) : (
          <ul className="divide-y divide-border">
            {visible.map((lead) => (
              <li key={lead.id} className="p-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <p className="font-medium">
                    {lead.name || 'Unnamed'}{' '}
                    <span className="text-xs text-muted font-normal">
                      {lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : ''}
                    </span>
                  </p>
                  <a href={`mailto:${lead.email}`} className="text-sm text-muted hover:text-foreground inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> {lead.email}
                  </a>
                  <p className="text-xs uppercase tracking-wider text-muted mt-2">{lead.property}</p>
                  {lead.message && <p className="text-sm font-light mt-1 whitespace-pre-line">{lead.message}</p>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={lead.status}
                    onChange={(e) => setStatus(lead, e.target.value as LeadStatus)}
                    aria-label={`Status for ${lead.name || lead.email}`}
                    className="bg-surface rounded-full px-4 py-2 text-xs outline-none cursor-pointer"
                  >
                    {statuses.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                  <button onClick={() => remove(lead)} aria-label="Delete lead" className="p-2 rounded-full hover:bg-red-50 text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
