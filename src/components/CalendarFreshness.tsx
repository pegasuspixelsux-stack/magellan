const daysSince = (time: number) => Math.max(0, Math.floor((Date.now() - time) / 86_400_000));

/** How recent the owner's calendar is. */
export default function CalendarFreshness({ updatedAt }: { updatedAt: number }) {
  const days = daysSince(updatedAt);
  const when = days === 0 ? 'hoy' : days === 1 ? 'hace 1 día' : `hace ${days} días`;
  const look = days <= 15 ? 'bg-success/10 text-success' : days <= 45 ? 'bg-surface text-muted' : 'bg-accent/20 text-foreground';
  return (
    <p className={`inline-block px-2.5 py-1 text-xs font-medium ${look}`}>
      {days > 45 ? 'Confirmar fechas con el propietario' : `Calendario actualizado ${when}`}
    </p>
  );
}
