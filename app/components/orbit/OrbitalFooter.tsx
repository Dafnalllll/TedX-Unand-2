"use client";

import { animate, stagger, type JSAnimation } from "animejs";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

const socialLinks = [
  ["LinkedIn", "https://www.linkedin.com/company/tedxuniversitasandalas/"],
  ["Instagram", "https://www.instagram.com/tedxunand/"],
  ["Email", "mailto:hello@tedxunand.com"],
] as const;

function scrollToTop() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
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
    if (
      !footer ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = footer.querySelectorAll<HTMLElement>(
      "[data-footer-reveal]",
    );
    const animations: JSAnimation[] = [];
    targets.forEach((target) => {
      const items =
        target.dataset.footerReveal === "stagger"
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
    <footer
      aria-labelledby="orbital-footer-title"
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_82%_25%,rgba(10,62,100,.24),transparent_39%),radial-gradient(ellipse_at_18%_82%,rgba(12,40,63,.15),transparent_42%),linear-gradient(145deg,#040a11,#07111b_56%,#040910)] px-[21px] pt-[65px] pb-[18px] text-[#eef7fa] min-[391px]:px-[27px] min-[761px]:px-[clamp(28px,9.5vw,154px)] min-[761px]:pt-[clamp(66px,8vw,110px)] min-[761px]:pb-5"
      ref={footerRef}
    >
      <div className="relative z-[1] mx-auto w-full max-w-[1320px]">
        <div className="grid grid-cols-1 items-center gap-[30px] min-[761px]:grid-cols-[minmax(0,1.2fr)_minmax(280px,1fr)] min-[761px]:gap-6 min-[981px]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] min-[981px]:gap-[clamp(32px,4vw,64px)]">
          <div className="min-w-0">
            <p
              className="mb-[22px] flex items-center gap-[9px] font-mono text-[8px] tracking-[.2em] text-[#91b4c2] min-[761px]:mb-[19px] min-[761px]:text-[9px]"
              data-footer-reveal="item"
            >
              <span
                aria-hidden="true"
                className="h-px w-[26px] bg-[#e31b23] shadow-[0_0_12px_rgba(227,27,35,.55)]"
              />
              {t("footerEyebrow")}
            </p>
            <h2
              className="m-0 w-fit max-w-[1030px] text-[clamp(22px,5.7vw,34px)] font-[430] leading-[1.12] tracking-[-.065em] text-[#f0f7f9] min-[761px]:text-[clamp(24px,3.8vw,36px)] min-[981px]:text-[clamp(28px,2.9vw,40px)] min-[981px]:leading-[1.08]"
              data-footer-reveal="stagger"
              id="orbital-footer-title"
            >
              <span className="inline-block">{t("footerTitle1")}</span>{" "}
              <span className="inline-block">{t("footerTitle2")}</span>{" "}
              <span className="inline-block">{t("footerTitle3")}</span>{" "}
              <span className="inline-block font-[350] text-[#9ab4bf]">
                {t("footerTitleAccent")}
              </span>
            </h2>
            <p
              className="mt-[22px] max-w-[520px] text-[clamp(13px,1.15vw,16px)] font-[350] leading-[1.8] text-[#a7b8c0]"
              data-footer-reveal="item"
            >
              {t("footerSupporting")}
            </p>
          </div>

          <div className="grid w-full max-w-[540px] grid-cols-2 justify-self-start gap-x-3 gap-y-[30px] min-[391px]:gap-x-5 min-[391px]:gap-y-7 min-[761px]:justify-self-end min-[761px]:gap-4 min-[981px]:gap-[clamp(18px,2.5vw,36px)]">
            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-3"
              data-footer-reveal="stagger"
            >
              <h3 className="mb-[7px] font-mono text-[8px] font-[450] tracking-[.17em] text-[#708a96]">
                {t("exploreHeader")}
              </h3>
              {mainLinks.map(([label, href]) => (
                <a
                  className="group relative inline-flex w-fit items-center gap-2 text-[12px] font-[350] text-[#d3e2e7] transition-colors duration-[180ms] hover:text-white focus-visible:outline-2 focus-visible:outline-[#6fe2fa] focus-visible:outline-offset-4 motion-reduce:transition-none"
                  href={href}
                  key={href}
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[3px] h-px origin-left scale-x-0 bg-[#67dff7] transition-transform duration-[240ms] ease-[cubic-bezier(.2,.75,.25,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              ))}
            </nav>
            <nav
              aria-label="Social links"
              className="flex flex-col items-start gap-3"
              data-footer-reveal="stagger"
            >
              <h3 className="mb-[7px] font-mono text-[8px] font-[450] tracking-[.17em] text-[#708a96]">
                {t("findUsHeader")}
              </h3>
              <div className="mt-3 flex items-center gap-3.5">
                {socialLinks.map(([label, href]) => {
                  let icon = null;
                  if (label === "LinkedIn") {
                    icon = (
                      <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    );
                  } else if (label === "Instagram") {
                    icon = (
                      <svg
                        className="h-5 w-5 fill-none stroke-current stroke-2"
                        viewBox="0 0 24 24"
                      >
                        <rect
                          width="20"
                          height="20"
                          x="2"
                          y="2"
                          rx="5"
                          ry="5"
                        />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    );
                  } else {
                    icon = (
                      <svg
                        className="h-5 w-5 fill-none stroke-current stroke-2"
                        viewBox="0 0 24 24"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-10 7L2 7" />
                      </svg>
                    );
                  }

                  return (
                    <a
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/75 shadow-sm transition-all duration-300 hover:scale-105 hover:border-[#e31b23] hover:bg-[#e31b23]/20 hover:text-white focus-visible:outline-2 focus-visible:outline-[#6fe2fa] focus-visible:outline-offset-4 motion-reduce:transition-none"
                      href={href}
                      key={label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {icon}
                    </a>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>

        <div className="mt-10 mb-6 h-px w-full bg-[linear-gradient(90deg,rgba(140,206,223,.43),rgba(140,206,223,.11)_72%,transparent)] max-[760px]:mt-12 max-[760px]:mb-7" />

        <div className="flex min-h-[58px] items-center justify-between gap-5 font-mono text-[8px] tracking-[.08em] text-[#738993] max-[760px]:grid max-[760px]:min-h-0 max-[760px]:grid-cols-2 max-[760px]:gap-3 max-[760px]:pt-4 max-[760px]:text-[7px] max-[390px]:gap-x-2">
          <p className="m-0">© {year ?? ""} TEDxUniversitasAndalas</p>
          <button
            className="group inline-flex cursor-pointer items-center gap-[9px] border-0 bg-transparent py-2 pl-2 font-mono text-[8px] tracking-[.1em] text-[#b6c8ce] transition-colors duration-[180ms] hover:text-white focus-visible:outline-2 focus-visible:outline-[#6fe2fa] focus-visible:outline-offset-4 motion-reduce:transition-none max-[760px]:col-start-2 max-[760px]:row-start-2 max-[760px]:justify-self-end"
            onClick={scrollToTop}
            type="button"
          >
            {language === "id" ? "KEMBALI KE ATAS" : "BACK TO TOP"}
            <span
              aria-hidden="true"
              className="text-[14px] text-[#64dff7] transition-transform duration-[180ms] group-hover:-translate-y-[3px] motion-reduce:transition-none"
            >
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
