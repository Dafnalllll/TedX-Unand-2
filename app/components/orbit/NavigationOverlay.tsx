"use client";

import { animate, type JSAnimation } from "animejs";
import { useEffect, useRef } from "react";
import { getDestinations, type DestinationIndex } from "./content";
import NavigationNode from "./NavigationNode";
import { useLanguage } from "../../context/LanguageContext";

type NavigationOverlayProps = {
  selectedIndex: DestinationIndex;
  hoveredIndex: DestinationIndex | null;
  onSelect: (index: DestinationIndex) => void;
  onHover: (index: DestinationIndex | null) => void;
};

export default function NavigationOverlay({
  selectedIndex,
  hoveredIndex,
  onSelect,
  onHover,
}: NavigationOverlayProps) {
  const detailRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<JSAnimation | null>(null);
  const { language, t } = useLanguage();
  const destinations = getDestinations(language);
  const sectionIds = ["home", "about", "projects", "services", "journal", "contact"];

  useEffect(() => {
    if (!detailRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    animationRef.current?.cancel();
    animationRef.current = animate(detailRef.current, {
      opacity: [0.35, 1],
      translateY: [7, 0],
      duration: 480,
      ease: "out(3)",
    });

    return () => {
      animationRef.current?.cancel();
    };
  }, [language, selectedIndex]);

  return (
    <>
      <nav aria-label={t("orbitalNavigation")} className="orbital-node-layer">
        {destinations.map((destination, index) => (
          <NavigationNode
            hoveredIndex={hoveredIndex}
            index={index}
            key={destination.name}
            onHover={onHover}
            onSelect={onSelect}
            selectedIndex={selectedIndex}
          />
        ))}
      </nav>
      <div className="orbital-detail" ref={detailRef} aria-live="polite">
        <div className="orbital-detail-index">
          <span className="signal-dot" />
          <span>{t("selectedCoordinate")}</span>
          <span className="detail-coordinate">— {destinations[selectedIndex].number}</span>
        </div>
        <p className="orbital-detail-eyebrow">{destinations[selectedIndex].eyebrow}</p>
        <h2>{destinations[selectedIndex].title}</h2>
        <p className="orbital-detail-description">
          {destinations[selectedIndex].description}
        </p>
        <a
          className="orbital-detail-link"
          href={`#${sectionIds[selectedIndex]}`}
        >
          <span>{t("explore")} {destinations[selectedIndex].name}</span>
          <span aria-hidden="true" className="detail-link-arrow">
            ↗
          </span>
        </a>
      </div>
      <div className="orbital-readout" aria-hidden="true">
        <span>ORBITAL SYSTEM</span>
        <span className="readout-line" />
        <span>TEDx / UNAND</span>
      </div>
      <div className="orbital-crosshair" aria-hidden="true">
        <span />
        <span />
      </div>
    </>
  );
}
