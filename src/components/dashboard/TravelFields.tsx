import { amenitiesFor, experienceCategories, parkingTypes, paymentOptions, roadAccessTypes, type TravelDetails } from '../../lib/travel';
import { inputClass, labelClass } from './ui';

/** Trip details in the publish form. */
export default function TravelFields({ value, onChange }: { value: TravelDetails; onChange: (value: TravelDetails) => void }) {
  const set = (changes: Partial<TravelDetails>) => onChange({ ...value, ...changes });
  const toggle = (list: string[] = [], item: string) => (list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  const minutes = (key: 'driveTimeMvd' | 'driveTimeColonia', label: string) => (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className="flex gap-2">
        {(['h', 'min'] as const).map((part) => {
          const total = value[key] ?? 0;
          const current = part === 'h' ? Math.floor(total / 60) : total % 60;
          return (
            <label key={part} className="flex items-center gap-2 text-xs">
              <input
                type="number" min={0} max={part === 'h' ? 12 : 59} value={total ? current : ''} className={inputClass}
                onChange={(e) => {
                  const next = Math.max(0, Math.floor(Number(e.target.value) || 0));
                  set({ [key]: (part === 'h' ? next * 60 + (total % 60) : Math.floor(total / 60) * 60 + Math.min(next, 59)) || undefined });
                }}
              />
              {part}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
  const select = (key: 'parkingType' | 'roadAccess' | 'experienceCategory', label: string, options: readonly string[]) => (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <select className={inputClass} value={value[key] ?? ''} onChange={(e) => set({ [key]: e.target.value || undefined, ...(key === 'experienceCategory' && { amenities: (value.amenities ?? []).filter((a) => amenitiesFor(e.target.value).includes(a)) }) })}>
        <option value="">Elegir…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
  const checks = (key: 'paymentMethods' | 'amenities', label: string, options: readonly string[]) => (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {options.map((o) => (
          <label key={o} className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={value[key]?.includes(o) ?? false} onChange={() => set({ [key]: toggle(value[key], o) })} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
  const amenities = amenitiesFor(value.experienceCategory ?? '');

  return (
    <div className="space-y-6 border-t border-[#000000]/10 pt-6">
      <p className="font-semibold">Para quien viaja en auto</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {minutes('driveTimeMvd', 'En auto desde Montevideo')}
        {minutes('driveTimeColonia', 'En auto desde Colonia (opcional)')}
        {select('parkingType', 'Estacionamiento', parkingTypes)}
        {select('roadAccess', 'Acceso vial', roadAccessTypes)}
        {select('experienceCategory', 'Categoría principal', experienceCategories)}
        {(value.experienceCategory === 'Playa' || value.beachDistance) && (
          <label className="block">
            <span className={labelClass}>Distancia a la playa (metros o cuadras)</span>
            <input className={inputClass} maxLength={40} value={value.beachDistance ?? ''} onChange={(e) => set({ beachDistance: e.target.value || undefined })} />
          </label>
        )}
      </div>
      {amenities.length > 0 && checks('amenities', 'Comodidades', amenities)}
      {checks('paymentMethods', 'Medios de pago que aceptás', paymentOptions)}
    </div>
  );
}
