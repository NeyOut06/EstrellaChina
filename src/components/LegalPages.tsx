import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react";
import { useEffect } from "react";
import { branchList, getBranchWhatsAppUrl, type Branch } from "../data/branches";
import { legalMetadata, legalPaths, type LegalRoute } from "../data/legalRoutes";
import { getClaimsBookUrl } from "../lib/claims";
import { formatPrice } from "../lib/utils";
import { Footer } from "./Footer";
import "./LegalPages.css";

export { getLegalRoute, legalPaths, type LegalRoute } from "../data/legalRoutes";

function Privacy() {
  return (
    <>
      <section>
        <h2>Qué datos usa el restaurante</h2>
        <p>
          La sede de Chifa Estrella China que atiende tu pedido recibe los productos y sus opciones,
          tu nombre y tu celular. Para delivery también necesita el distrito y la dirección. Puedes añadir
          una referencia o indicaciones de entrega. Evita incluir documentos de identidad, información de
          salud u otros datos sensibles.
        </p>
        <p>
          Usamos los datos necesarios para preparar, confirmar y atender el pedido que solicitas, según
          el artículo 14.5 de la Ley 29733. Sin nombre y celular no puedes preparar el pedido desde
          este formulario. Si eliges delivery, también se requiere la información de entrega. La carta
          no solicita consentimiento para publicidad ni te suscribe a ella.
        </p>
      </section>
      <section>
        <h2>Qué ocurre al abrir WhatsApp</h2>
        <p>
          Mientras completas el formulario, los datos se mantienen en la página. Al abrir WhatsApp,
          un enlace transmite los datos a ese servicio para preparar el mensaje. Puedes revisarlo
          antes de enviarlo. La sede recibe el pedido cuando envías el mensaje desde WhatsApp y lo usa
          para coordinar la atención.
        </p>
        <p>
          WhatsApp procesa la información según sus propias condiciones. El alojamiento en Cloudflare Pages
          puede procesar datos técnicos de conexión, como la dirección IP, al entregar el sitio. Google Maps
          recibe datos de conexión si abres el enlace de ubicación. Estos servicios pueden procesar datos
          fuera del Perú.
        </p>
        <ul>
          <li><a href="https://www.whatsapp.com/legal/privacy-policy">Privacidad de WhatsApp</a></li>
          <li><a href="https://www.cloudflare.com/privacypolicy/">Privacidad de Cloudflare</a></li>
          <li><a href="https://policies.google.com/privacy?hl=es">Privacidad de Google</a></li>
        </ul>
      </section>
      <section>
        <h2>Almacenamiento y derechos</h2>
        <p>
          Tu nombre, teléfono, dirección y observaciones no se guardan en el almacenamiento web de la
          carta. El restaurante gestiona en su canal de atención las conversaciones que le envías.
          Consulta <a href={legalPaths.cookies}>qué se guarda en el navegador</a> y cómo ejercer tus{" "}
          <a href={legalPaths.arco}>derechos sobre tus datos</a>.
        </p>
        <p>
          La carta se sirve por HTTPS. Antes de abrir WhatsApp, verifica que la sede, el número y los
          datos del pedido sean correctos.
        </p>
      </section>
    </>
  );
}

function Terms({ branches }: { branches: readonly Branch[] }) {
  const districtList = new Intl.ListFormat("es-PE", { type: "conjunction" });

  return (
    <>
      <section>
        <h2>Cómo se confirma tu pedido</h2>
        <p>
          Elige una sede, configura tus platos y revisa el resumen. La carta prepara el mensaje para
          que lo envíes por WhatsApp. La sede confirma por chat la disponibilidad y coordina el pedido,
          el medio de pago y la entrega o el recojo. Abrir WhatsApp no confirma el pedido.
        </p>
        <p>
          Los precios se muestran en soles. El resumen detalla el precio de los productos, el cargo
          de delivery y el total. Cuando un menú requiere la Tarjeta Dcto. Estrella China, la carta
          muestra esa condición junto al precio.
        </p>
      </section>
      <section>
        <h2>Delivery y recojo</h2>
        <ul className="legal-branch-list">
          {branches.map((branch) => (
            <li key={branch.id}>
              <h3>{branch.name}</h3>
              <p>
                Delivery a {districtList.format([...branch.deliveryDistricts])} por{" "}
                {formatPrice(branch.deliveryFee)}.
              </p>
              <p>
                {branch.address
                  ? <>Recojo en {branch.address}, sin cargo de entrega.</>
                  : <>Coordina el punto de recojo por{" "}
                      <a href={getBranchWhatsAppUrl(branch.id)}>WhatsApp de {branch.name}</a>.
                      El recojo no tiene cargo de entrega.</>}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Consultas y problemas con un pedido</h2>
        <p>
          Si necesitas cambiar o cancelar un pedido, o si lo recibiste con un error o en mal estado,
          contacta a la sede que lo confirmó por el mismo chat. También puedes consultar el{" "}
          <a href={legalPaths.claims}>Libro de Reclamaciones</a>.
        </p>
        <p>
          Las imágenes de los platos son referenciales. Si necesitas comprobar los ingredientes o
          alérgenos de un plato, pregunta a la sede antes de confirmar.
        </p>
      </section>
    </>
  );
}

function Cookies() {
  return (
    <section>
      <h2>Datos que se guardan en este navegador</h2>
      <p>La carta usa el almacenamiento del navegador para recordar tu selección.</p>
      <ul>
        <li>
          <strong>Carrito.</strong> Conserva los identificadores de productos, las opciones y las
          cantidades hasta que los retires o borres los datos del sitio.
        </li>
        <li>
          <strong>Sede.</strong> Conserva el identificador de la sede durante la sesión de la pestaña,
          incluso si recargas.
        </li>
        <li>
          <strong>Confirmación del pedido.</strong> Conserva la selección de productos y la sede
          de la confirmación pendiente en la sesión para actualizar el carrito después de tu respuesta.
        </li>
      </ul>
      <p>
        La carta no instala cookies de publicidad ni scripts de analítica. Si visitas WhatsApp o
        Google Maps, cada servicio aplica sus propias prácticas de privacidad.
      </p>
      <p>
        Puedes borrar los datos de este sitio desde los ajustes del navegador. Se borrará también el
        carrito guardado.
      </p>
    </section>
  );
}

function Arco({ branches }: { branches: readonly Branch[] }) {
  return (
    <>
      <section>
        <h2>Tus derechos sobre tus datos</h2>
        <ul>
          <li><strong>Acceso.</strong> Saber qué datos se tienen sobre ti y para qué se usan.</li>
          <li><strong>Rectificación.</strong> Corregir o actualizar datos inexactos o incompletos.</li>
          <li><strong>Cancelación.</strong> Solicitar que se suprima el tratamiento cuando corresponda.</li>
          <li><strong>Oposición.</strong> Pedir que cese un tratamiento en los supuestos previstos por ley.</li>
        </ul>
      </section>
      <section>
        <h2>Cómo presentar una solicitud</h2>
        <p>
          Presenta tu solicitud al responsable del tratamiento. Indica qué derecho deseas ejercer.
          Puedes consultar a la sede que atendió tu pedido por el canal para presentarla.
        </p>
        <ul>{branches.map((branch) => (
          <li key={branch.id}>
            <a href={getBranchWhatsAppUrl(branch.id)}>Consultar a la sede {branch.name}</a>
          </li>
        ))}</ul>
        <p>
          Si no recibes respuesta en el plazo aplicable o no estás de acuerdo con la respuesta, puedes
          solicitar la tutela de tus derechos ante la Autoridad Nacional de Protección de Datos Personales.
        </p>
        <a href="https://www.gob.pe/9269-iniciar-procedimiento-para-el-ejercicio-de-derechos-de-acceso-rectificacion-cancelacion-y-oposicion">
          Consultar el trámite oficial de la ANPD
        </a>
      </section>
    </>
  );
}

function Claims({ branches }: { branches: readonly Branch[] }) {
  const books = branches.flatMap((branch) => {
    const url = getClaimsBookUrl(branch.id);
    return url ? [{ branch, url }] : [];
  });
  const sharesBook = branches.length > 1
    && books.length === branches.length
    && books.every(({ url }) => url === books[0].url);
  const unavailable = branches.filter((branch) => !books.some((book) => book.branch.id === branch.id));

  return (
    <>
      <section>
        <h2>Acceso en línea</h2>
        {sharesBook ? (
          <a className="claims-entry" href={books[0].url}>
            Abrir el Libro de Reclamaciones <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ) : books.map(({ branch, url }) => (
          <p key={branch.id}>
            <a className="claims-entry" href={url}>
              Libro de Reclamaciones de {branch.name} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </p>
        ))}
        {!!unavailable.length && (
          <p>El acceso en línea de {unavailable.map(({ name }) => name).join(" y ")} no está disponible desde esta página.</p>
        )}
        <p>El plazo legal de respuesta al reclamo o queja registrada es de hasta 15 días hábiles.</p>
      </section>
      <section>
        <h2>Orientación al consumidor</h2>
        <p>Indecopi explica cómo usar el Libro de Reclamaciones y qué puedes hacer si necesitas ayuda.</p>
        <a href="https://consumidor.gob.pe/libro-de-reclamaciones/">Ver la guía de Indecopi</a>
      </section>
    </>
  );
}

export function LegalPage({ route, branch }: { route: LegalRoute; branch?: Branch | null }) {
  const { title, description } = legalMetadata[route];
  const branches = branch ? [branch] : branchList;

  useEffect(() => {
    const fullTitle = `${title} · Chifa Estrella China`;
    const previousTitle = document.title;
    document.title = fullTitle;

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const url = canonical && new URL(legalPaths[route], canonical.href).href;
    const changes = [
      ["meta[name=description]", "content", description],
      ['meta[property="og:title"]', "content", fullTitle],
      ['meta[property="og:description"]', "content", description],
      ['link[rel="canonical"]', "href", url],
      ['meta[property="og:url"]', "content", url],
    ] as const;
    const previousAttributes = changes.flatMap(([selector, attribute, value]) => {
      const element = document.querySelector(selector);
      if (!element || !value) return [];
      const previous = element.getAttribute(attribute);
      element.setAttribute(attribute, value);
      return [{ element, attribute, previous }];
    });
    return () => {
      document.title = previousTitle;
      for (const { element, attribute, previous } of previousAttributes) {
        if (previous === null) element.removeAttribute(attribute);
        else element.setAttribute(attribute, previous);
      }
    };
  }, [title, description, route]);

  return (
    <div className="legal-layout">
      <a className="legal-skip" href="#contenido-legal">Ir al contenido</a>
      <header className="legal-header">
        <div className="legal-header-inner">
          <a href="/" className="legal-logo" aria-label="Chifa Estrella China, inicio">
            <img src="/images/logo-oficial-crop.webp" alt="" width="96" height="66" />
          </a>
          <a href="/#carta" className="legal-return"><ArrowLeft size={17} aria-hidden="true" /> Volver a la carta</a>
        </div>
      </header>
      <main id="contenido-legal" className="legal-main" tabIndex={-1}>
        <article aria-labelledby="legal-title">
          <div className="legal-heading">
            <h1 id="legal-title">{title}</h1>
            <p>Actualizado el <time dateTime="2026-11-28">28 de noviembre de 2026</time></p>
          </div>
          <div className="legal-content">
            {route === "privacy" && <Privacy />}
            {route === "terms" && <Terms branches={branches} />}
            {route === "cookies" && <Cookies />}
            {route === "arco" && <Arco branches={branches} />}
            {route === "claims" && <Claims branches={branches} />}
          </div>
        </article>
      </main>
      <Footer branch={branch} currentRoute={route} />
    </div>
  );
}
