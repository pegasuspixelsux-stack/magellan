import type { ReactNode } from 'react';
import type { PropertyStatus } from '../../types/firestore';
import { statusLabels } from '../../utils/format';

export const inputClass =
  'w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors';
export const labelClass = 'block text-xs uppercase tracking-wider font-semibold text-muted mb-2';
export const cardClass = 'bg-white rounded-2xl border border-border shadow-sm';

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
      <div>
        <h2 className="text-xs uppercase tracking-widest text-muted font-semibold mb-2">{eyebrow}</h2>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted font-light mt-2">{description}</p>}
      </div>
      {action}
    </div>
  );
}

const statusStyles: Record<PropertyStatus, string> = {
  active: 'bg-success/10 text-success',
  reserved: 'bg-accent/20 text-amber-700',
  sold: 'bg-surface text-muted',
  suspended: 'bg-red-100 text-red-700',
};

export function StatusPill({ status }: { status: PropertyStatus }) {
  return (
    <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusStyles[status]}`}>
      {statusLabels[status]}
    </span>
  );
}
