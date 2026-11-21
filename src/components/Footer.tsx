import { ArrowUpRight, MapPin, WhatsappLogo } from "@phosphor-icons/react";
import { getBranchWhatsAppUrl, type Branch } from "../data/branches";
import type { LegalRoute } from "../data/legalRoutes";
import { ConsumerInformation } from "./ConsumerInformation";
import "./LegalPages.css";

export function RestaurantStory() {
  return (
    <section className="story-section" id="nosotros" aria-labelledby="story-title">
      <div className="story-image">
        <img
          src="/images/platos/menu-02.webp"
          alt="Imagen referencial de pollo chijaukay con arroz chaufa"
          loading="lazy"
          width="1200"
          height="800"
        />
      </div>
      <div className="story-copy">
        <h2 id="story-title">Nuestra mesa.</h2>
        <p>En Estrella China, la tradición cantonesa y el gusto peruano se encuentran en cada plato.</p>
        <a href="#carta" className="text-link">
          Volver a la carta <ArrowUpRight size={19} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function Footer({
  branch,
  currentRoute,
}: {
  branch?: Branch | null;
  currentRoute?: LegalRoute;
}) {
  return (
    <footer className="footer restaurant-footer" id="visitanos" aria-label="Información del restaurante">
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/images/logo-oficial-crop.webp" alt="" width="160" height="110" loading="lazy" />
          <div>
            <p className="footer-locationname">Chifa Estrella China</p>
            <p>Cocina cantonesa, corazón peruano.</p>
          </div>
        </div>
        {branch && (
          <div className="footer-contact">
            <h2>Sede {branch.name}</h2>
            {branch.address && (
              branch.mapsUrl ? (
                <a href={branch.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin size={20} aria-hidden="true" />
                  <span>{branch.address}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : <p>{branch.address}</p>
            )}
            <a href={getBranchWhatsAppUrl(branch.id)} target="_blank" rel="noopener noreferrer">
              <WhatsappLogo size={20} aria-hidden="true" />
              <span>WhatsApp · {branch.whatsappDisplay}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            {branch.hours && <p>{branch.hours}</p>}
          </div>
        )}
      </div>
      <ConsumerInformation branch={branch} currentRoute={currentRoute} />
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Chifa Estrella China. Todos los derechos reservados.</p>
        <a href="/images/credits.html">
          Fotografías y créditos <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
