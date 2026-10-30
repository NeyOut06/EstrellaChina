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
            width="900"
            height="700"
          />
        </div>
        <div className="story-copy">
          <h2 id="story-title">
            Una mesa para todos.
            <br />
            Un sabor <em>muy nuestro.</em>
          </h2>
          <p>
            Hay sabores que se vuelven parte de nuestra historia. El chaufa del
            domingo, el wantán que se comparte, ese salteado que siempre
            provoca.
          </p>
          <p>
            En Estrella China, la tradición cantonesa y el gusto peruano se
            encuentran en cada plato.
          </p>
          <a href="#carta" className="text-link">
            Encuentra tu favorito <ArrowUpRight size={19} />
          </a>
        </div>
      </section>
      <footer className="footer" id="visitanos">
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
              <h2>
                Nos vemos
                <br />
                en la mesa.
              </h2>
              <p>Estrella China · Sabor que nos une.</p>
            </div>
          </div>
          <div className="footer-contact">
            <h3>Te esperamos</h3>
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
          <span>Hecho para compartir.</span>
        </div>
      </footer>
    </>
  );
}
