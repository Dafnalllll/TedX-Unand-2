"use client";

import { getDestinations, type DestinationIndex } from "./content";
import OrbitalFooter from "./OrbitalFooter";
import { useLanguage } from "../../context/LanguageContext";

type DestinationSectionsProps = {
  selectedIndex: DestinationIndex;
  onSelect: (index: DestinationIndex) => void;
  onHover: (index: DestinationIndex | null) => void;
};

export default function DestinationSections({
  selectedIndex,
  onSelect,
  onHover,
}: DestinationSectionsProps) {
  const { language, t } = useLanguage();
  const destinations = getDestinations(language);

  return (
    <>
      <nav aria-label="Site sections" className="mobile-navigation">
        <div className="mobile-menu-detail" aria-live="polite">
          <p>{destinations[selectedIndex].eyebrow}</p>
          <span>{destinations[selectedIndex].detail}</span>
        </div>
        {destinations.map((destination, index) => {
          const sectionIds = ["home", "about", "projects", "services", "journal", "contact"];
          return (
            <a
              aria-current={selectedIndex === index ? "page" : undefined}
              className={selectedIndex === index ? "is-active" : ""}
              href={`#${sectionIds[index]}`}
              key={destination.name}
              onClick={() => {
                onSelect(index);
                onHover(null);
              }}
            >
              <span>{destination.number}</span>
              {destination.name}
              <span aria-hidden="true" className="mobile-nav-arrow">↗</span>
            </a>
          );
        })}
      </nav>

      <section
        aria-labelledby="about-title"
        className="destination-section"
        id="about"
      >
        <div className="section-heading">
          <p className="section-eyebrow"><span>02</span> {t("aboutEyebrow")}</p>
          <h2 id="about-title" dangerouslySetInnerHTML={{ __html: t("aboutTitle") }} />
        </div>
        <div className="section-copy">
          <span className="section-star" aria-hidden="true">✳</span>
          <p>{t("aboutDesc")}</p>
          <a href="#projects" className="text-link" dangerouslySetInnerHTML={{ __html: t("aboutLink") }} />
        </div>
        <span className="section-watermark" aria-hidden="true">02</span>
      </section>

      <section
        aria-labelledby="projects-title"
        className="destination-section section-alt"
        id="projects"
      >
        <div className="section-heading">
          <p className="section-eyebrow"><span>03</span> {t("projectsEyebrow")}</p>
          <h2 id="projects-title" dangerouslySetInnerHTML={{ __html: t("projectsTitle") }} />
        </div>
        <div className="section-copy">
          <span className="section-star" aria-hidden="true">✳</span>
          <p>{t("projectsDesc")}</p>
          <a href="#services" className="text-link" dangerouslySetInnerHTML={{ __html: t("projectsLink") }} />
        </div>
        <span className="section-watermark" aria-hidden="true">03</span>
      </section>

      <section
        aria-labelledby="services-title"
        className="destination-section"
        id="services"
      >
        <div className="section-heading">
          <p className="section-eyebrow"><span>04</span> {t("servicesEyebrow")}</p>
          <h2 id="services-title" dangerouslySetInnerHTML={{ __html: t("servicesTitle") }} />
        </div>
        <div className="section-copy">
          <span className="section-star" aria-hidden="true">✳</span>
          <p>{t("servicesDesc")}</p>
          <a href="#contact" className="text-link" dangerouslySetInnerHTML={{ __html: t("servicesLink") }} />
        </div>
        <span className="section-watermark" aria-hidden="true">04</span>
      </section>

      <section
        aria-labelledby="journal-title"
        className="destination-section section-alt"
        id="journal"
      >
        <div className="section-heading">
          <p className="section-eyebrow"><span>05</span> {t("journalEyebrow")}</p>
          <h2 id="journal-title" dangerouslySetInnerHTML={{ __html: t("journalTitle") }} />
        </div>
        <div className="section-copy">
          <span className="section-star" aria-hidden="true">✳</span>
          <p>{t("journalDesc")}</p>
          <a href="#contact" className="text-link" dangerouslySetInnerHTML={{ __html: t("journalLink") }} />
        </div>
        <span className="section-watermark" aria-hidden="true">05</span>
      </section>

      <section
        aria-labelledby="contact-title"
        className="destination-section contact-section"
        id="contact"
      >
        <div className="section-heading">
          <p className="section-eyebrow"><span>06</span> {t("contactEyebrow")}</p>
          <h2 id="contact-title" dangerouslySetInnerHTML={{ __html: t("contactTitle") }} />
        </div>
        <div className="section-copy">
          <span className="section-star" aria-hidden="true">✳</span>
          <p>{t("contactDesc")}</p>
          <a className="text-link" href="mailto:hello@tedxunand.com">
            hello@tedxunand.com <span>↗</span>
          </a>
        </div>
        <span className="section-watermark" aria-hidden="true">06</span>
      </section>

      <OrbitalFooter />
    </>
  );
}
