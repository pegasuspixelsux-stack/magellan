import type { Metadata } from 'next';
import { pageMeta } from '@/src/lib/seo';
import Link from 'next/link';
import LegalPage, { LegalSection } from '@/src/components/LegalPage';

export const metadata: Metadata = pageMeta({
  title: 'Manual del Propietario — Estándares de calidad',
  description: 'Guía práctica para preparar tu propiedad de alquiler temporario en Uruguay: funcionalidad, equipamiento básico y recomendaciones para recibir huéspedes.',
  path: '/manual-del-propietario',
});

export default function OwnerManualPage() {
  return (
    <LegalPage
      eyebrow="Propietarios"
      title="Manual del Propietario"
      intro="En Magellan no pedimos lujo: pedimos funcionalidad. Una casa sencilla, limpia, ordenada y bien equipada recibe mejores reseñas que una propiedad lujosa pero descuidada."
    >
      <div className="py-8 text-sm text-muted leading-relaxed">
        <p>
          <strong className="text-foreground">Accesible, con estándar:</strong> en Magellan no pedimos lujo, pero las propiedades publicadas parten de
          USD 50 por noche para asegurar condiciones funcionales y un perfil de huésped que cuide la casa.
        </p>
      </div>

      <LegalSection title="Descanso y clima">
        <ul>
          <li>Colchones firmes y en buen estado.</li>
          <li>Almohadas limpias.</li>
          <li>Cortinas <em>blackout</em> o postigos.</li>
          <li>Climatización acorde a la zona: aire acondicionado para el verano y estufa a leña o calefacción para el invierno y el campo.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Conectividad y electricidad">
        <ul>
          <li>Wi-Fi estable y funcional. Si indicás la velocidad, que sea la real.</li>
          <li>Enchufes seguros y cerca de las camas.</li>
          <li>Iluminación funcionando en todos los ambientes.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Cocina funcional">
        <ul>
          <li>Heladera y freezer funcionando.</li>
          <li>Cocina u horno.</li>
          <li>Hervidor eléctrico, para el mate o el café.</li>
          <li>Microondas.</li>
          <li>Vajilla y utensilios completos y sanos para la capacidad declarada: sin platos cachados ni ollas viejas.</li>
          <li>Básicos de arranque: detergente, esponja y bolsas de basura.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Baños y agua">
        <ul>
          <li>Buena presión de agua.</li>
          <li>Agua caliente constante.</li>
          <li>Desagües despejados.</li>
          <li>Tapa de inodoro firme.</li>
          <li>Espejo e iluminación adecuada.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Exteriores (si aplica)">
        <ul>
          <li>Parrillero limpio con utensilios básicos: pinzas y cepillo.</li>
          <li>Mesa y sillas exteriores seguras.</li>
          <li>Sombra o techo.</li>
          <li>Cierre y seguridad básica en puertas y ventanas.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Hoja de bienvenida (física o digital)">
        <ul>
          <li>Contraseña del Wi-Fi.</li>
          <li>Días de recolección de basura.</li>
          <li>Números de emergencia locales.</li>
          <li>Farmacia y almacén más cercanos.</li>
          <li>Reglas claras de la casa.</li>
        </ul>
      </LegalSection>

      <section className="my-8 border-2 border-primary p-5 md:p-6">
        <h2 className="text-lg font-semibold tracking-tight text-primary mb-3">Objetos de valor, obras de arte y pertenencias personales</h2>
        <div className="space-y-3 text-sm text-muted leading-relaxed">
          <p className="font-semibold text-foreground">
            Es una propiedad de renta, no un museo personal. Recomendamos retirar obras de arte, adornos frágiles, vajilla
            heredada, electrónicos costosos o cualquier objeto de valor sentimental o económico.
          </p>
          <p>
            Así evitás fricciones, reclamos, roturas accidentales y estrés innecesario, tanto para el huésped como para
            vos. La excepción son casos muy específicos, donde la propiedad esté expresamente preparada y acordada para ese
            uso.
          </p>
          <p>
            Magellan no media ni responde por daños o pérdidas. La prevención y el estado de la propiedad dependen
            exclusivamente del propietario.
          </p>
        </div>
      </section>

      <LegalSection title="Reputación y reseñas con foto">
        <p>
          Si la propiedad no cumple con estos mínimos de funcionalidad, las reseñas con foto obligatoria lo van a
          evidenciar naturalmente, y Magellan podrá suspender la publicación para proteger la experiencia de la comunidad.
        </p>
        <p className="flex flex-wrap gap-4">
          <Link href="/como-publicar" className="text-secondary underline">Cómo publicar tu propiedad</Link>
          <Link href="/terminos" className="text-secondary underline">Términos y condiciones</Link>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
