import { DELIVERY_DISTRICTS, DELIVERY_FEE } from "../lib/whatsapp";
import { formatPrice } from "../lib/utils";

function officialClaimsBookUrl() {
  const configured = import.meta.env.VITE_LIBRO_RECLAMACIONES_URL;
  if (!configured) return undefined;
  try {
    const url = new URL(configured);
    if (url.protocol === "https:" && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    return undefined;
  }
}

export function ConsumerInformation() {
  const claimsBook = officialClaimsBookUrl();

  return (
    <div className="consumer-information">
      <nav className="consumer-links" aria-label="Información al consumidor">
        <a href="#privacidad">Política de privacidad</a>
        <a href="#terminos">Términos del pedido</a>
        {claimsBook && (
          <a href={claimsBook} target="_blank" rel="noopener noreferrer">
            Libro de Reclamaciones
          </a>
        )}
      </nav>
      <section id="terminos" className="consumer-section" aria-labelledby="terminos-titulo" tabIndex={-1}>
        <h2 id="terminos-titulo">Términos del pedido</h2>
        <p>
          El delivery cuesta {formatPrice(DELIVERY_FEE)} y está disponible en{" "}
          {DELIVERY_DISTRICTS.slice(0, -1).join(", ")} y{" "}
          {DELIVERY_DISTRICTS.at(-1)}. También puedes recoger tu pedido en
          Defensores del Morro 375, Chorrillos, sin cargo de entrega.
        </p>
        <p>
          Los precios se muestran en soles. Antes de abrir WhatsApp puedes
          revisar los productos, el cargo de delivery y el total. El restaurante
          confirma la disponibilidad y coordina la entrega o el recojo por chat.
          Si un menú exige la Tarjeta Dcto. Estrella China, lo verás junto al precio.
        </p>
        <p>Las imágenes identificadas como referenciales ilustran la presentación del plato.</p>
      </section>
      <section id="privacidad" className="consumer-section" aria-labelledby="privacidad-titulo" tabIndex={-1}>
        <h2 id="privacidad-titulo">Política de privacidad</h2>
        <p>
          Chifa Estrella China usa tu nombre, teléfono y selección de productos
          para atender y coordinar el pedido. Para delivery también pide
          dirección y distrito. La referencia y las observaciones son opcionales.
          Evita incluir información sensible en las observaciones.
        </p>
        <p>
          La carta conserva los productos y sus cantidades y opciones en este
          navegador. Los datos de contacto, la dirección y las observaciones se
          mantienen en el formulario durante la sesión de la página. Al abrir
          WhatsApp, la aplicación recibe esos datos para preparar el mensaje.
          Cuando envías el mensaje, el restaurante recibe tu pedido y lo
          utiliza para atenderte.{" "}
          <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            Política de privacidad de WhatsApp
          </a>
        </p>
        <p>
          Puedes solicitar acceso, rectificación, cancelación u oposición
          al uso de tus datos en el local de Defensores del Morro 375,
          Chorrillos. La carta no solicita suscripciones publicitarias.
        </p>
      </section>
    </div>
  );
}
