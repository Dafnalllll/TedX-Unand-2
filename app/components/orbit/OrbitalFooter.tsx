"use client";

import { animate, stagger, type JSAnimation } from "animejs";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

const socialLinks = [
  ["GitHub", "https://github.com/Dafnalllll/TedX-Unand-2"],
  ["LinkedIn", "https://www.linkedin.com/"],
  ["Instagram", "https://www.instagram.com/"],
  ["Email", "mailto:hello@tedxunand.com"],
] as const;

function scrollToTop() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
}

export default function OrbitalFooter() {
  const { language, t } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);
  const [year, setYear] = useState<number | null>(null);

  const mainLinks = [
    [t("home"), "#home"],
    [t("about"), "#about"],
    [t("projects"), "#projects"],
    [t("services"), "#services"],
    [t("contact"), "#contact"],
  ] as const;

  useEffect(() => {
    const timer = window.setTimeout(() => setYear(new Date().getFullYear()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const targets = footer.querySelectorAll<HTMLElement>("[data-footer-reveal]");
    const animations: JSAnimation[] = [];
    targets.forEach((target) => {
      const items = target.dataset.footerReveal === "stagger"
        ? Array.from(target.children)
        : [target];
      items.forEach((item) => {
        if (!(item instanceof HTMLElement)) return;
        item.style.opacity = "0";
        item.style.transform = "translateY(18px)";
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = entry.target as HTMLElement;
          observer.unobserve(target);
          const isStaggered = target.dataset.footerReveal === "stagger";
          animations.push(
            animate(isStaggered ? target.children : target, {
              opacity: [0, 1],
              translateY: [18, 0],
              delay: isStaggered ? stagger(70) : 0,
              duration: 760,
              ease: "out(3)",
            }),
          );
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -5% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <footer aria-labelledby="orbital-footer-title" className="orbital-footer" ref={footerRef}>
      <div className="orbital-footer-content">
        <div className="orbital-footer-main">
          <div className="orbital-footer-message">
            <p className="orbital-footer-eyebrow" data-footer-reveal="item">
              {t("footerEyebrow")}
            </p>
            <h2
              className="orbital-footer-title"
              data-footer-reveal="stagger"
              id="orbital-footer-title"
            >
              <span>{t("footerTitle1")}</span>{" "}
              <span>{t("footerTitle2")}</span>{" "}
              <span>{t("footerTitle3")}</span>{" "}
              <span className="footer-title-accent">
                {t("footerTitleAccent")}
              </span>
            </h2>
            <p className="orbital-footer-supporting" data-footer-reveal="item">
              {t("footerSupporting")}
            </p>
          </div>

          <div className="orbital-footer-links">
            <nav aria-label="Footer navigation" data-footer-reveal="stagger">
              <h3>{t("exploreHeader")}</h3>
              {mainLinks.map(([label, href]) => (
                <a className="orbital-footer-link" href={href} key={href}>
                  {label}
                </a>
              ))}
            </nav>
            <nav aria-label="Social links" data-footer-reveal="stagger">
              <h3>{t("findUsHeader")}</h3>
              {socialLinks.map(([label, href]) => (
                <a className="orbital-footer-link" href={href} key={label} target="_blank" rel="noopener noreferrer">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="orbital-footer-divider" />

        <div className="orbital-footer-bottom">
          <a className="orbital-footer-brand" href="#home">
            TED<span>x</span> UNIVERSITAS ANDALAS
          </a>
          <p>© {year ?? ""} TEDxUniversitasAndalas</p>
          <p>
            {language === "id"
              ? "PADANG, SUMATERA BARAT, INDONESIA"
              : "PADANG, WEST SUMATRA, INDONESIA"}
          </p>
          <button className="orbital-back-to-top" onClick={scrollToTop} type="button">
            {language === "id" ? "KEMBALI KE ATAS" : "BACK TO TOP"}
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
