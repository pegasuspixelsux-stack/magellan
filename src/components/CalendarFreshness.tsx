const daysSince = (time: number) => Math.max(0, Math.floor((Date.now() - time) / 86_400_000));

/** How recent the owner's calendar is. */
export default function CalendarFreshness({ updatedAt }: { updatedAt: number }) {
  const days = daysSince(updatedAt);
  const when = days === 0 ? 'hoy' : days === 1 ? 'hace 1 día' : `hace ${days} días`;
  const look = days <= 15 ? 'bg-green-50 text-green-800' : days <= 45 ? 'bg-[#F5F5F7] text-[#515154]' : 'bg-amber-50 text-amber-800';
  return (
    <p className={`inline-block px-2.5 py-1 text-xs font-medium ${look}`}>
      {days > 45 ? 'Confirmar fechas con el propietario' : `Calendario actualizado ${when}`}
    </p>
  );
}
