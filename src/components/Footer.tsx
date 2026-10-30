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
            src="/images/kam-lu-wantan.webp"
            alt="Kam lu wantán con vegetales y salsa agridulce"
            loading="lazy"
            width="900"
            height="700"
          />
        </div>
        <div className="story-copy">
          <h2 id="story-title">
            De China al Perú.
            <br />
            Del wok a <span>tu mesa.</span>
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
              src="/images/brand-logo.webp"
              alt="Logo Chifa Estrella China"
              width="88"
              height="88"
              loading="lazy"
            />
            <div>
              <h2>
                Siempre hay lugar
                <br />
                para un buen chifa.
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
