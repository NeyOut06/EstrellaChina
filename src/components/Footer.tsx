import { ArrowUpRight, MapPin, WhatsappLogo } from "@phosphor-icons/react";

export function Footer() {
  return (
    <>
      <section
        className="story-section"
        id="nosotros"
        aria-labelledby="story-title"
      >
        <div className="story-image">
          <img
            src="/images/pollo-chijaukay.webp"
            alt="Pollo chi jau kay acompañado de arroz chaufa"
            loading="lazy"
            width="1280"
            height="576"
          />
        </div>
        <div className="story-copy">
          <h2 id="story-title">Nuestra mesa.</h2>
          <p>
            En Estrella China, la tradición cantonesa y el gusto peruano se
            encuentran en cada plato. Chaufas, wantanes y salteados para elegir
            a tu gusto y compartir.
          </p>
          <a href="#carta" className="text-link">
            Volver a la carta <ArrowUpRight size={19} />
          </a>
        </div>
      </section>
      <footer
        className="footer"
        id="visitanos"
        aria-label="Información del restaurante"
      >
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src="/images/logo-oficial-crop.webp"
              alt="Logo Chifa Estrella China"
              width="160"
              height="110"
              loading="lazy"
            />
            <div>
              <p className="footer-locationname">Chifa Estrella China</p>
              <p>Cocina cantonesa en Chorrillos.</p>
            </div>
          </div>
          <div className="footer-contact">
            <h3>Visítanos en Chorrillos</h3>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Defensores+del+Morro+375+Chorrillos+Lima"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={20} />
              <span>
                Defensores del Morro 375
                <br />
                Chorrillos, Lima
              </span>
              <ArrowUpRight size={18} />
            </a>
            <a
              href="https://wa.me/51927038094"
              target="_blank"
              rel="noreferrer"
            >
              <WhatsappLogo size={20} />
              <span>927 038 094</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Chifa Estrella China.</p>
          <a href="/images/credits.html" target="_blank" rel="noreferrer">
            Fotografías y créditos <ArrowUpRight size={13} />
          </a>
          <span>Delivery y recojo en local.</span>
        </div>
      </footer>
    </>
  );
}
