/** Required before seeing a direct contact or sending an enquiry about a property. */
export default function ContactConsent({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <div className="text-xs leading-relaxed text-muted">
      <p className="mb-2 text-sm font-semibold text-foreground">Trato directo con el propietario · Sin comisiones</p>
      <label className="flex items-start gap-3 cursor-pointer">
        <input type="checkbox" required className="mt-1 shrink-0" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span>
          Entiendo que Magellan solo publica el anuncio y que la reserva, el pago y cualquier acuerdo se realizan
          directamente con el propietario.
        </span>
      </label>
      <a href="/terminos" target="_blank" className="text-secondary mt-2 inline-block underline">Ver términos y alcance completo</a>
    </div>
  );
}
