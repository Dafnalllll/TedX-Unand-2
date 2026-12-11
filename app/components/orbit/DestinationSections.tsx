"use client";

import { getDestinations, type DestinationIndex } from "./content";
import OrbitalFooter from "./OrbitalFooter";
import { useLanguage } from "../../context/LanguageContext";

type DestinationSectionsProps = {
  selectedIndex: DestinationIndex;
  onSelect: (index: DestinationIndex) => void;
  onHover: (index: DestinationIndex | null) => void;
};

const sectionIds = ["home", "about", "projects", "services", "journal", "contact"];
const destinationSectionClass =
  "relative flex min-h-[530px] items-center justify-between gap-[clamp(45px,11vw,180px)] overflow-hidden border-t border-[rgba(164,218,234,.08)] bg-[radial-gradient(ellipse_at_78%_50%,rgba(12,45,63,.24),transparent_38%),#070e16] px-[clamp(28px,14vw,230px)] py-[100px] scroll-mt-[68px] max-[1050px]:min-h-[480px] max-[1050px]:px-[10vw] max-[760px]:block max-[760px]:min-h-0 max-[760px]:px-7 max-[760px]:pt-[77px] max-[760px]:pb-[82px] max-[760px]:scroll-mt-[62px]";
const alternateSectionClass =
  "bg-[radial-gradient(ellipse_at_22%_55%,rgba(21,54,74,.17),transparent_42%),#060c13]";

export default function DestinationSections({
  selectedIndex,
  onSelect,
  onHover,
}: DestinationSectionsProps) {
  const { language, t } = useLanguage();
  const destinations = getDestinations(language);

  return (
    <>
      <nav
        aria-label="Site sections"
        className="hidden border-t border-[rgba(164,218,234,.09)] bg-[#07101a] px-[25px] pt-[34px] pb-[42px] max-[760px]:block"
      >
        <div
          className="mb-[22px] border-b border-[rgba(164,218,234,.11)] pb-[19px]"
          aria-live="polite"
        >
          <p className="mb-2 font-mono text-[8px] tracking-[.13em] text-[#62d8ef] uppercase">
            {destinations[selectedIndex].eyebrow}
          </p>
          <span className="text-[12px] leading-[1.7] text-[#a3b2b9]">
            {destinations[selectedIndex].detail}
          </span>
        </div>
        {destinations.map((destination, index) => {
          const isActive = selectedIndex === index;
          return (
            <a
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-[51px] items-center gap-[17px] border-b border-[rgba(164,218,234,.08)] text-[15px] no-underline transition-colors duration-[180ms] ${
                isActive
                  ? "text-[#f4fbfc]"
                  : "text-[#b9c6cb] hover:text-[#f4fbfc]"
              }`}
              href={`#${sectionIds[index]}`}
              key={destination.name}
              onClick={() => {
                onSelect(index);
                onHover(null);
              }}
            >
              <span
                className={`font-mono text-[8px] ${
                  isActive ? "text-[#62d8ef]" : "text-[#617984]"
                }`}
              >
                {destination.number}
              </span>
              {destination.name}
              <span aria-hidden="true" className="ml-auto text-[#62d8ef]">
                ↗
              </span>
            </a>
          );
        })}
      </nav>

      <section
        aria-labelledby="about-title"
        className={destinationSectionClass}
        id="about"
      >
        <div className="relative z-[1] w-[min(50%,510px)] max-[760px]:w-full">
          <p className="mb-[27px] font-mono text-[8px] tracking-[.15em] text-[#7d969f] max-[760px]:mb-5 max-[760px]:text-[7px]">
            <span className="text-[#62d8ef]">02</span> {t("aboutEyebrow")}
          </p>
          <h2
            className="m-0 text-[clamp(42px,5.2vw,76px)] font-[420] leading-none tracking-[-.075em] text-[#ecf4f6] max-[760px]:text-[clamp(48px,12vw,67px)] [&_em]:font-[360] [&_em]:text-[#839aa4]"
            id="about-title"
            dangerouslySetInnerHTML={{ __html: t("aboutTitle") }}
          />
        </div>
        <div className="relative z-[1] w-[min(50%,510px)] max-w-[370px] pt-[27px] max-[760px]:w-full max-[760px]:pt-[38px]">
          <span className="text-[18px] text-[#62d8ef]" aria-hidden="true">✳</span>
          <p className="my-6 text-[14px] font-[350] leading-[1.95] text-[#9aabb3] max-[760px]:mt-4 max-[760px]:mb-[22px] max-[760px]:max-w-[420px] max-[760px]:text-[13px]">
            {t("aboutDesc")}
          </p>
          <a
            href="#projects"
            className="inline-flex items-center gap-5 font-mono text-[9px] tracking-[.05em] text-[#e5f5f8] no-underline transition-colors duration-[180ms] hover:text-[#62d8ef] focus-visible:outline-2 focus-visible:outline-[#6fe2fa] focus-visible:outline-offset-4 motion-reduce:transition-none [&_span]:text-[14px] [&_span]:text-[#62d8ef]"
            dangerouslySetInnerHTML={{ __html: t("aboutLink") }}
          />
        </div>
        <span
          className="pointer-events-none absolute right-[7%] bottom-[-.23em] text-[clamp(200px,35vw,510px)] font-[650] leading-none tracking-[-.12em] text-[rgba(164,218,234,.03)] max-[760px]:right-[6%] max-[760px]:bottom-[-.2em] max-[760px]:text-[230px]"
          aria-hidden="true"
        >
          02
        </span>
      </section>

      <section
        aria-labelledby="projects-title"
        className={`${destinationSectionClass} ${alternateSectionClass}`}
        id="projects"
      >
        <div className="relative z-[1] w-[min(50%,510px)] max-[760px]:w-full">
          <p className="mb-[27px] font-mono text-[8px] tracking-[.15em] text-[#7d969f] max-[760px]:mb-5 max-[760px]:text-[7px]">
            <span className="text-[#62d8ef]">03</span> {t("projectsEyebrow")}
          </p>
          <h2
            className="m-0 text-[clamp(42px,5.2vw,76px)] font-[420] leading-none tracking-[-.075em] text-[#ecf4f6] max-[760px]:text-[clamp(48px,12vw,67px)] [&_em]:font-[360] [&_em]:text-[#839aa4]"
            id="projects-title"
            dangerouslySetInnerHTML={{ __html: t("projectsTitle") }}
          />
        </div>
        <div className="relative z-[1] w-[min(50%,510px)] max-w-[370px] pt-[27px] max-[760px]:w-full max-[760px]:pt-[38px]">
          <span className="text-[18px] text-[#62d8ef]" aria-hidden="true">✳</span>
          <p className="my-6 text-[14px] font-[350] leading-[1.95] text-[#9aabb3] max-[760px]:mt-4 max-[760px]:mb-[22px] max-[760px]:max-w-[420px] max-[760px]:text-[13px]">
            {t("projectsDesc")}
          </p>
          <a
            href="#services"
            className="inline-flex items-center gap-5 font-mono text-[9px] tracking-[.05em] text-[#e5f5f8] no-underline transition-colors duration-[180ms] hover:text-[#62d8ef] focus-visible:outline-2 focus-visible:outline-[#6fe2fa] focus-visible:outline-offset-4 motion-reduce:transition-none [&_span]:text-[14px] [&_span]:text-[#62d8ef]"
            dangerouslySetInnerHTML={{ __html: t("projectsLink") }}
          />
        </div>
        <span className="pointer-events-none absolute right-[7%] bottom-[-.23em] text-[clamp(200px,35vw,510px)] font-[650] leading-none tracking-[-.12em] text-[rgba(164,218,234,.03)] max-[760px]:right-[6%] max-[760px]:bottom-[-.2em] max-[760px]:text-[230px]" aria-hidden="true">03</span>
      </section>

      <section
        aria-labelledby="services-title"
        className={destinationSectionClass}
        id="services"
      >
        <div className="relative z-[1] w-[min(50%,510px)] max-[760px]:w-full">
          <p className="mb-[27px] font-mono text-[8px] tracking-[.15em] text-[#7d969f] max-[760px]:mb-5 max-[760px]:text-[7px]">
            <span className="text-[#62d8ef]">04</span> {t("servicesEyebrow")}
          </p>
          <h2
            className="m-0 text-[clamp(42px,5.2vw,76px)] font-[420] leading-none tracking-[-.075em] text-[#ecf4f6] max-[760px]:text-[clamp(48px,12vw,67px)] [&_em]:font-[360] [&_em]:text-[#839aa4]"
            id="services-title"
            dangerouslySetInnerHTML={{ __html: t("servicesTitle") }}
          />
        </div>
        <div className="relative z-[1] w-[min(50%,510px)] max-w-[370px] pt-[27px] max-[760px]:w-full max-[760px]:pt-[38px]">
          <span className="text-[18px] text-[#62d8ef]" aria-hidden="true">✳</span>
          <p className="my-6 text-[14px] font-[350] leading-[1.95] text-[#9aabb3] max-[760px]:mt-4 max-[760px]:mb-[22px] max-[760px]:max-w-[420px] max-[760px]:text-[13px]">
            {t("servicesDesc")}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-5 font-mono text-[9px] tracking-[.05em] text-[#e5f5f8] no-underline transition-colors duration-[180ms] hover:text-[#62d8ef] focus-visible:outline-2 focus-visible:outline-[#6fe2fa] focus-visible:outline-offset-4 motion-reduce:transition-none [&_span]:text-[14px] [&_span]:text-[#62d8ef]"
            dangerouslySetInnerHTML={{ __html: t("servicesLink") }}
          />
        </div>
        <span className="pointer-events-none absolute right-[7%] bottom-[-.23em] text-[clamp(200px,35vw,510px)] font-[650] leading-none tracking-[-.12em] text-[rgba(164,218,234,.03)] max-[760px]:right-[6%] max-[760px]:bottom-[-.2em] max-[760px]:text-[230px]" aria-hidden="true">04</span>
      </section>

      <section
        aria-labelledby="journal-title"
        className={`${destinationSectionClass} ${alternateSectionClass}`}
        id="journal"
      >
        <div className="relative z-[1] w-[min(50%,510px)] max-[760px]:w-full">
          <p className="mb-[27px] font-mono text-[8px] tracking-[.15em] text-[#7d969f] max-[760px]:mb-5 max-[760px]:text-[7px]">
            <span className="text-[#62d8ef]">05</span> {t("journalEyebrow")}
          </p>
          <h2
            className="m-0 text-[clamp(42px,5.2vw,76px)] font-[420] leading-none tracking-[-.075em] text-[#ecf4f6] max-[760px]:text-[clamp(48px,12vw,67px)] [&_em]:font-[360] [&_em]:text-[#839aa4]"
            id="journal-title"
            dangerouslySetInnerHTML={{ __html: t("journalTitle") }}
          />
        </div>
        <div className="relative z-[1] w-[min(50%,510px)] max-w-[370px] pt-[27px] max-[760px]:w-full max-[760px]:pt-[38px]">
          <span className="text-[18px] text-[#62d8ef]" aria-hidden="true">✳</span>
          <p className="my-6 text-[14px] font-[350] leading-[1.95] text-[#9aabb3] max-[760px]:mt-4 max-[760px]:mb-[22px] max-[760px]:max-w-[420px] max-[760px]:text-[13px]">
            {t("journalDesc")}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-5 font-mono text-[9px] tracking-[.05em] text-[#e5f5f8] no-underline transition-colors duration-[180ms] hover:text-[#62d8ef] focus-visible:outline-2 focus-visible:outline-[#6fe2fa] focus-visible:outline-offset-4 motion-reduce:transition-none [&_span]:text-[14px] [&_span]:text-[#62d8ef]"
            dangerouslySetInnerHTML={{ __html: t("journalLink") }}
          />
        </div>
        <span className="pointer-events-none absolute right-[7%] bottom-[-.23em] text-[clamp(200px,35vw,510px)] font-[650] leading-none tracking-[-.12em] text-[rgba(164,218,234,.03)] max-[760px]:right-[6%] max-[760px]:bottom-[-.2em] max-[760px]:text-[230px]" aria-hidden="true">05</span>
      </section>

      <section
        aria-labelledby="contact-title"
        className={`${destinationSectionClass} min-h-[480px] max-[760px]:min-h-0`}
        id="contact"
      >
        <div className="relative z-[1] w-[min(50%,510px)] max-[760px]:w-full">
          <p className="mb-[27px] font-mono text-[8px] tracking-[.15em] text-[#7d969f] max-[760px]:mb-5 max-[760px]:text-[7px]">
            <span className="text-[#62d8ef]">06</span> {t("contactEyebrow")}
          </p>
          <h2
            className="m-0 text-[clamp(42px,5.2vw,76px)] font-[420] leading-none tracking-[-.075em] text-[#ecf4f6] max-[760px]:text-[clamp(48px,12vw,67px)] [&_em]:font-[360] [&_em]:text-[#839aa4]"
            id="contact-title"
            dangerouslySetInnerHTML={{ __html: t("contactTitle") }}
          />
        </div>
        <div className="relative z-[1] w-[min(50%,510px)] max-w-[370px] pt-[27px] max-[760px]:w-full max-[760px]:pt-[38px]">
          <span className="text-[18px] text-[#62d8ef]" aria-hidden="true">✳</span>
          <p className="my-6 text-[14px] font-[350] leading-[1.95] text-[#9aabb3] max-[760px]:mt-4 max-[760px]:mb-[22px] max-[760px]:max-w-[420px] max-[760px]:text-[13px]">
            {t("contactDesc")}
          </p>
          <a
            className="inline-flex items-center gap-5 font-mono text-[9px] tracking-[.05em] text-[#e5f5f8] no-underline transition-colors duration-[180ms] hover:text-[#62d8ef] focus-visible:outline-2 focus-visible:outline-[#6fe2fa] focus-visible:outline-offset-4 motion-reduce:transition-none [&_span]:text-[14px] [&_span]:text-[#62d8ef]"
            href="mailto:hello@tedxunand.com"
          >
            hello@tedxunand.com <span>↗</span>
          </a>
        </div>
        <span className="pointer-events-none absolute right-[7%] bottom-[-.23em] text-[clamp(200px,35vw,510px)] font-[650] leading-none tracking-[-.12em] text-[rgba(164,218,234,.03)] max-[760px]:right-[6%] max-[760px]:bottom-[-.2em] max-[760px]:text-[230px]" aria-hidden="true">06</span>
      </section>

      <OrbitalFooter />
    </>
  );
}
