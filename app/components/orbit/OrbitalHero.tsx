"use client";

import type { DestinationIndex } from "./content";
import OrbitalScene from "./OrbitalScene";
import NavigationOverlay from "./NavigationOverlay";
import { useLanguage } from "../../context/LanguageContext";

type OrbitalHeroProps = {
  selectedIndex: DestinationIndex;
  hoveredIndex: DestinationIndex | null;
  isCompact: boolean;
  sceneError: string;
  onSelect: (index: DestinationIndex) => void;
  onHover: (index: DestinationIndex | null) => void;
  onSceneError: (message: string) => void;
};

export default function OrbitalHero({
  selectedIndex,
  hoveredIndex,
  isCompact,
  sceneError,
  onSelect,
  onHover,
  onSceneError,
}: OrbitalHeroProps) {
  const { t } = useLanguage();

  return (
    <>
      <header className={`site-header${isCompact ? " is-compact" : ""}`}>
        <a aria-label="TEDxUniversitasAndalas home" className="brand-lockup" href="#home">
          <span className="brand-mark" aria-hidden="true">
            TED<span className="brand-x">x</span>
          </span>
          <span className="brand-divider" />
          <span className="brand-campus">UNIVERSITAS<br />ANDALAS</span>
        </a>
        <p className="header-coordinate">
          <span className="signal-dot" />
          {t("spaceForIdeas")}
        </p>
        <a className="header-contact" href="#contact">
          <span>{t("getInTouch")}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section aria-labelledby="hero-title" className="orbital-hero" id="home">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="kicker-line" />
            {t("ideasWorthSpreading")}
          </p>
          <h1 id="hero-title">
            {t("heroTitleLine1")}
            <br />
            <span>{t("heroTitleSpan")}</span>
          </h1>
          <p className="hero-intro">
            {t("heroIntroLine1")}
            <br />
            {t("heroIntroLine2")}
          </p>
          <a className="hero-scroll" href="#about">
            <span className="scroll-indicator" />
            {t("scrollToExplore")}
          </a>
        </div>

        <div className="orbital-stage" aria-label="Interactive orbital navigation">
          <div className="stage-grid" aria-hidden="true" />
          <OrbitalScene
            hoveredIndex={hoveredIndex}
            onError={onSceneError}
            selectedIndex={selectedIndex}
          />
          <NavigationOverlay
            hoveredIndex={hoveredIndex}
            onHover={onHover}
            onSelect={onSelect}
            selectedIndex={selectedIndex}
          />
          <p className="scene-fallback" role="status">{sceneError}</p>
          <p className="stage-caption" aria-hidden="true">
            <span>FIG. 01</span>
            <span>{t("ideaConstellation")}</span>
          </p>
        </div>
        <span className="hero-index" aria-hidden="true">01 / 06</span>
      </section>
    </>
  );
}
