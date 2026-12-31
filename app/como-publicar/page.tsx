import type { Metadata } from 'next';
import { pageMeta } from '@/src/lib/seo';
import Link from 'next/link';
import QualityBlock from '@/src/components/QualityBlock';
import LegalPage, { LegalSection } from '@/src/components/LegalPage';

export const metadata: Metadata = pageMeta({
  title: 'Cómo publicar tu propiedad — Planes y precios',
  description: 'Publicá tu casa en la costa uruguaya, chacra o estancia turística en Magellan. 0% comisión, trato directo y planes transparentes.',
  path: '/como-publicar',
});

const plans = [
  { name: 'Standard', detail: 'Propiedades hasta USD 500.000', price: 'USD 24,99', yearly: 'USD 249,90' },
  { name: 'Premium', detail: 'Propiedades de USD 500.000 a USD 1.000.000', price: 'USD 75', yearly: 'USD 750' },
  { name: 'Luxury', detail: 'Propiedades de más de USD 1.000.000', price: 'USD 100', yearly: 'USD 1.000' },
  { name: 'Proveedores de servicios locales', detail: 'Limpieza, ropa blanca, piscinas, parques y mantenimiento', price: 'USD 50', yearly: 'USD 500' },
];

export default function HowToPublishPage() {
  return (
    <LegalPage
      eyebrow="Guía para propietarios"
      title="Publicá tu propiedad sin comisiones"
      intro="Publicamos. Vos gestionás. Magellan es un directorio digital de alquileres de campo y playa en Uruguay, desde Canelones, Maldonado y Rocha: sin comisiones y con trato directo entre vos y el huésped."
    >
      <LegalSection title="1. El estándar de una buena publicación">
        <p>
          <strong>Accesible, con estándar:</strong> en Magellan no pedimos lujo, pero las propiedades publicadas parten de
          USD 50 por noche para asegurar condiciones funcionales y un perfil de huésped que cuide la casa.
        </p>
        <ul>
          <li><strong>Fotos reales con luz natural:</strong> dormitorios, baños, cocina, parrillero, exteriores y frente o entrada.</li>
          <li><strong>Datos exactos:</strong> cantidad y tamaño de las camas, baños, escaleras y distancia a la playa o a la ruta principal.</li>
          <li><strong>Transparencia total:</strong> aclará si UTE, OSE, limpieza o ropa blanca están incluidos o se cobran aparte.</li>
        </ul>
      </LegalSection>

      <LegalSection title="2. Qué busca el huésped de campo y playa">
        <ul>
          <li>Buen colchón y cortinas <em>blackout</em>.</li>
          <li>Aire acondicionado, y estufa a leña en el campo o en temporada baja.</li>
          <li>Wi-Fi estable (indicá la velocidad aproximada).</li>
          <li>Parrillero en buen estado con utensilios básicos, mesa exterior y sombra.</li>
          <li>Sillas de playa y sombrilla: un gran diferencial para las familias.</li>
          <li>Cocina equipada (hervidor eléctrico, heladera, microondas y utensilios de verdad) y una hoja de bienvenida con Wi-Fi, basura y emergencias.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Referencia de precios">
        <p>
          <strong>Accesible, con estándar:</strong> en Magellan no pedimos lujo, pero las propiedades publicadas parten de
          USD 50 por noche para asegurar condiciones funcionales y un perfil de huésped que cuide la casa.
        </p>
        <p>
          Magellan ofrece rangos de referencia del mercado para la zona. Son orientativos:{' '}
          <strong>cada propietario fija libremente sus tarifas y condiciones</strong>.
        </p>
        <ul>
          <li><strong>Temporada alta:</strong> del 20 de diciembre al 15 de febrero.</li>
          <li><strong>Temporada media:</strong> fines de febrero y marzo, Semana de Turismo y noviembre.</li>
          <li><strong>Temporada baja:</strong> de mayo a octubre.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Planes y precios">
        <p><strong>0% de comisión y 3 meses gratis durante el lanzamiento.</strong></p>
        <p>
          Sin comisiones ni imposiciones: vos hablás por WhatsApp con el viajero, acordás la seña (transferencia, link o
          efectivo al llegar) y manejás tu alquiler a tu manera. Magellan solo publica y conecta.
        </p>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-primary text-foreground">
              <th scope="col" className="py-2 pr-3 font-semibold">Plan</th>
              <th scope="col" className="py-2 text-right font-semibold">Por mes</th>
              <th scope="col" className="py-2 pl-3 text-right font-semibold">Plan anual</th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan) => (
              <tr key={plan.name} className="border-b border-border">
                <th scope="row" className="py-3 pr-3 font-normal">
                  <strong className="block">{plan.name}</strong>
                  {plan.detail}
                </th>
                <td className="py-3 text-right whitespace-nowrap font-semibold text-foreground">{plan.price}</td>
                <td className="py-3 pl-3 text-right whitespace-nowrap font-semibold text-foreground">{plan.yearly}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          <strong>Plan anual: 12 meses por el precio de 10 (2 meses de ahorro).</strong> Está disponible cuando termina la
          prueba gratuita y te mantiene publicado también en otoño e invierno.
        </p>
        <p className="rounded-2xl bg-surface p-4 text-foreground">
          En verano alquila cualquiera. Magellan te ayuda a mover tu casa también en invierno, Semana de Turismo, fines de
          semana largos y durante los festivales de tu zona (a solo 2 a 4 horas en auto de Montevideo y Colonia). Mirá la{' '}
          <Link href="/eventos" className="underline underline-offset-4">agenda de eventos</Link>.
        </p>
        <p>
          Durante la prueba declarás vos el valor de tu propiedad. Antes del primer cobro lo revisamos y, si el plan
          cambia, te avisamos con anticipación. Podés cancelar sin cargo antes de la fecha de cobro.
        </p>
        <p>
          La cuenta de Instagram de Magellan difunde la marca y el destino (campo y playa). La promoción individual de
          propiedades está disponible como servicio digital adicional opcional.
        </p>
      </LegalSection>

      <LegalSection title="5. Recordatorio: Decreto 338/026">
        <p>
          Por defecto, los alquileres publicados son <strong>solo alojamiento</strong> (llaves y limpieza de entrada y
          salida). Los servicios extra, como ropa blanca o limpieza intermedia, se pueden contratar directamente en el
          Directorio de Servicios de Magellan.
        </p>
        <p>
          Si elegís incluirlos en tu tarifa, tenés que <strong>registrarte en el Ministerio de Turismo</strong> y cargar
          tu número de registro en el formulario de la propiedad.
        </p>
        <p>
          Más detalles en los <Link href="/terminos" className="text-secondary underline">Términos y condiciones</Link>.
        </p>
      </LegalSection>

      <div className="py-8">
        <div className="border-2 border-primary p-5 md:p-6">
          <p className="text-sm text-muted leading-relaxed">
            ¿Querés saber exactamente cómo preparar tu casa antes de publicar? Consultá el{' '}
            <strong className="text-foreground">Manual del Propietario</strong> con todos los requerimientos de
            funcionalidad, equipamiento y cuidado de tus bienes.
          </p>
          <Link href="/manual-del-propietario" className="mt-4 inline-block bg-primary text-white text-sm font-medium px-6 py-3">
            Ver Manual del Propietario →
          </Link>
        </div>
      </div>

      <div className="py-8">
        <QualityBlock />
      </div>

      <LegalSection title="¿Listo para publicar?">
        <Link href="/contacto#contact" className="btn inline-block rounded-full bg-accent-cta hover:bg-accent-cta-hover text-white text-sm font-semibold px-6 py-3">
          Quiero publicar mi propiedad
        </Link>
      </LegalSection>
    </LegalPage>
  );
}
