import type { Metadata } from 'next';
import { pageMeta } from '@/src/lib/seo';
import Link from 'next/link';
import LegalPage, { LegalSection } from '@/src/components/LegalPage';

export const metadata: Metadata = pageMeta({
  title: 'Términos y Condiciones',
  description: 'Alcance legal de Magellan como plataforma digital de publicación, trato directo, reseñas con foto obligatoria y Decreto 338/026.',
  path: '/terminos',
});

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Términos y condiciones"
      intro="Publicamos. Vos gestionás. Al usar Magellan o publicar en la plataforma, aceptás las siguientes condiciones."
    >
      <LegalSection title="1. Naturaleza del servicio y deslinde de responsabilidad">
        <p>
          Magellan actúa <strong>únicamente como editor y directorio digital</strong> de alquileres en Uruguay
          y de proveedores de servicios locales.
        </p>
        <p>
          Magellan funciona exclusivamente como un directorio digital de publicación que facilita el contacto directo
          (teléfono / WhatsApp) entre propietarios y viajeros.
        </p>
        <p>
          Magellan no es inmobiliaria, agente de viajes, operador turístico ni intermediario financiero: no interviene en
          reservas, no procesa pagos ni señas, no redacta contratos y no tiene control ni conocimiento sobre si un
          alquiler se concreta o no.
        </p>
        <p>
          Toda transacción (transferencia bancaria, link de pago, seña previa o pago en efectivo al llegar), así como las
          condiciones y responsabilidades del acuerdo, ocurren exclusivamente entre las dos partes.
        </p>
        <p>
          <strong>Obligaciones tributarias (DGI / RUT).</strong> Cada propietario es el único responsable de cumplir con
          sus obligaciones fiscales ante la DGI (contar con número de RUT cuando corresponda según su actividad) y con
          cualquier normativa vigente. Magellan no efectúa reportes fiscales ni verifica la situación tributaria
          individual de los anunciantes.
        </p>
      </LegalSection>

      <LegalSection title="2. Transacciones directas y cero comisión">
        <p>Magellan no cobra comisión sobre los alquileres ni los servicios (0%).</p>
        <p>
          Todos los acuerdos, contratos, señas, depósitos y pagos se realizan <strong>exclusivamente entre viajeros,
          propietarios y proveedores</strong>. Magellan no procesa esos pagos, no gestiona reservas y no administra
          propiedades.
        </p>
      </LegalSection>

      <LegalSection title="3. Ausencia de mediación y responsabilidad">
        <p>
          <strong>No hay reservas en línea.</strong> Los mensajes enviados desde una publicación son solicitudes. No son
          válidas como reserva hasta que el propietario las confirme. Las responde el propietario: Magellan no contesta
          consultas ni reservas sobre una propiedad.
        </p>
        <p>
          <strong>Intercambio directo.</strong> Magellan no ofrece seguros, garantías ni promesas de respaldo ficticio. El
          propietario evita pagar comisiones de intermediación a cambio de asumir el 100% de la responsabilidad sobre su
          propiedad y sus acuerdos; el visitante accede a trato y precio directo aceptando esa misma regla. Todo reclamo,
          reparación o eventual acción judicial es exclusivamente entre las partes involucradas.
        </p>
        <p>
          <strong>Administradores y co-hosts.</strong> Las empresas administradoras o co-hosts externos listados como
          opciones destacadas o preferidas son terceros independientes. Cualquier contrato de administración, manejo de
          llaves, cobros o reclamos entre el propietario y dicha empresa es ajeno a Magellan.
        </p>
        <p>
          Magellan no garantiza la disponibilidad, el estado, la veracidad de las fotos ni la calidad de las propiedades
          o servicios publicados.
        </p>
        <p>Magellan no media en disputas, cancelaciones, daños ni reclamos entre las partes.</p>
      </LegalSection>

      <LegalSection title="4. Planes, prueba gratuita de lanzamiento y ajuste de tarifa">
        <ul>
          <li>Durante la etapa inicial de lanzamiento, la publicación tiene <strong>3 meses gratis</strong>. Una vez cerrada esa etapa, se cobra desde el primer día.</li>
          <li>Planes de propiedades: <strong>Standard</strong> (hasta USD 500.000), <strong>USD 24,99 por mes</strong>; <strong>Premium</strong> (USD 500.000 a USD 1.000.000), <strong>USD 75 por mes</strong>; <strong>Luxury</strong> (más de USD 1.000.000), <strong>USD 100 por mes</strong>.</li>
          <li>Proveedores de servicios locales y empresas administradoras: <strong>USD 50 por mes</strong> en el directorio.</li>
          <li>Cada propiedad publicada tiene su propio plan, también cuando varias las gestiona una misma cuenta.</li>
          <li>Finalizada la prueba gratuita, se puede optar por el plan anual: 12 meses por el precio de 10.</li>
          <li>Las publicaciones <strong>Destacadas</strong> (portada) son un espacio pago, con un costo adicional al plan, y se identifican como tales.</li>
          <li>Durante la prueba, el propietario declara el valor de su propiedad. Antes del primer cobro, Magellan puede revisarlo y ajustar el plan, y lo notificará con anticipación.</li>
          <li>El usuario puede cancelar sin cargo antes de la fecha de cobro.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Cumplimiento normativo (Decreto 338/026, Uruguay)">
        <ul>
          <li>Las publicaciones en Magellan corresponden por defecto <strong>únicamente a alojamiento</strong> (entrega de llaves y limpieza de entrada y salida), sin servicios adicionales incluidos.</li>
          <li>Si un propietario incluye servicios adicionales durante la estadía (como ropa de cama, limpieza intermedia, recepción o desayuno), la inscripción en el <strong>Registro de Prestadores de Servicios Turísticos del Ministerio de Turismo</strong> y la exhibición del número de registro corresponden <strong>exclusivamente al propietario u operador</strong>.</li>
          <li>Magellan no verifica ni asume responsabilidad por el cumplimiento normativo de terceros.</li>
          <li>Los proveedores externos del Directorio de Servicios son independientes. El número de registro o RUT de una empresa de servicios no sustituye el registro de la propiedad.</li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Declaración de veracidad y derecho de suspensión">
        <p>El usuario declara, bajo su responsabilidad, que toda la información y las fotos que sube son reales.</p>
        <p>
          Magellan se reserva el derecho de suspender o eliminar cualquier cuenta ante reportes fundados de fraude o
          incumplimiento, sin obligación de reembolso.
        </p>
        <p>
          La permanencia en Magellan no está garantizada por el pago de un plan. Si una propiedad o proveedor acumula
          reportes reiterados de mal estado, engaño o conducta problemática, Magellan podrá suspender o dar de baja
          definitiva la publicación para proteger la integridad de la plataforma y la experiencia de la comunidad, sin
          obligación de reembolso.
        </p>
        <p>
          El riesgo de incumplimiento de reglas (como fiestas no autorizadas) es inherente al alquiler entre
          particulares. Si una fiesta no permitida es reportada o una propiedad acumula quejas por descontrol o
          incumplimiento de sus propias normas, Magellan se reserva el derecho de dar de baja definitivamente al huésped
          o la publicación responsable para cuidar la reputación de la plataforma.
        </p>
      </LegalSection>

      <LegalSection title="7. Reseñas con foto obligatoria">
        <ul>
          <li>Las reseñas son entre huéspedes y propietarios, y de propietarios a proveedores de servicios.</li>
          <li>Son públicas y Magellan no las edita ni las modera.</li>
          <li>Para enviar una reseña es <strong>obligatorio adjuntar al menos una imagen</strong>.</li>
        </ul>
      </LegalSection>

      <LegalSection title="8. Asesores Independientes">
        <p>
          Los Asesores Independientes son proveedores externos, sin vínculo laboral ni societario con Magellan. Su tarifa
          se acuerda y abona exclusivamente entre el asesor y quien contrata sus servicios. Magellan no cobra comisiones,
          no interviene en ese acuerdo ni responde por su servicio. Solo las propiedades cuyo propietario lo activó en su
          panel aparecen en el listado para asesores.
        </p>
      </LegalSection>

      <LegalSection title="Consultas">
        <p>
          Si tenés dudas sobre estos términos, <Link href="/contacto#contact" className="text-secondary underline">escribinos</Link>.
          Para publicar, leé <Link href="/como-publicar" className="text-secondary underline">Cómo publicar tu propiedad</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
