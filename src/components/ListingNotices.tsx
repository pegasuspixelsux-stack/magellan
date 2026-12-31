import { extraServices, type ExtraService } from '@/src/lib/ownerServices';

/** Notices shown next to the contact card of a listing. */
export default function ListingNotices({ registrationNumber, services = [] }: { registrationNumber?: string; services?: ExtraService[] }) {
  const box = 'border border-[#000000]/10 bg-white p-5 text-xs leading-relaxed text-[#515154]';
  const heading = 'mb-2 text-xs uppercase tracking-wider font-semibold text-[#1D1D1F]';
  return (
    <>
      <section className={box}>
        <h2 className={heading}>Servicios opcionales</h2>
        <p>
          Salvo indicación expresa del propietario, esta publicación incluye únicamente alojamiento (llaves y limpieza
          de entrada/salida). Ropa de cama, limpieza intermedia y mantenimiento se contratan por separado en nuestro
          <a href="/servicios" className="underline">Directorio de Servicios</a>.
        </p>
        {services.length > 0 && (
          <p className="mt-2 text-[#1D1D1F]">El propietario incluye además: {services.map((s) => extraServices[s]).join(', ')}.</p>
        )}
        {registrationNumber && (
          <p className="mt-2 text-[#1D1D1F]">Nº de Registro (Ministerio de Turismo): {registrationNumber}</p>
        )}
      </section>
      <section className={box}>
        <h2 className={heading}>Seguridad para viajeros</h2>
        <ul className="list-disc space-y-1 pl-4">
          <li>No transfieras señas sin una videollamada o una visita previa.</li>
          <li>Usá transferencias bancarias trazables, nunca giros anónimos.</li>
          <li>Desconfiá de precios muy por debajo de la referencia de la zona.</li>
          <li>
            Ante dudas, consultá la Línea VERIFICA del Ministerio del Interior: WhatsApp{' '}
            <a href="https://wa.me/59898111911" target="_blank" rel="noopener noreferrer" className="underline">098 111 911</a> o{' '}
            <a href="mailto:verifica@minterior.gub.uy" className="underline">verifica@minterior.gub.uy</a>.
          </li>
        </ul>
      </section>
    </>
  );
}
