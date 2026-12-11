"use client";

import { useCallback, useEffect, useState } from "react";
import DestinationSections from "./DestinationSections";
import type { DestinationIndex } from "./content";
import OrbitalHero from "./OrbitalHero";

const sectionIds = ["home", "about", "projects", "services", "journal", "contact"] as const;

export default function OrbitalNavigation() {
  const [selectedIndex, setSelectedIndex] = useState<DestinationIndex>(0);
  const [hoveredIndex, setHoveredIndex] = useState<DestinationIndex | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [sceneError, setSceneError] = useState("");

  const handleSceneError = useCallback((message: string) => {
    setSceneError(message);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsCompact(window.scrollY > 52);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visibleSection) return;
        const index = sectionIds.indexOf(visibleSection.target.id as (typeof sectionIds)[number]);
        if (index >= 0) setSelectedIndex(index);
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: [0, 0.2, 0.6] },
    );

    sectionIds.slice(1).forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      sectionObserver.disconnect();
    };
  }, []);

  const selectDestination = (index: DestinationIndex) => {
    setSelectedIndex(index);
    setHoveredIndex(index);
  };

  return (
    <main className="relative overflow-hidden bg-[#050b12] text-[#f3f6f7] [font-family:var(--font-geist-sans),sans-serif]">
      <OrbitalHero
        hoveredIndex={hoveredIndex}
        isCompact={isCompact}
        onHover={setHoveredIndex}
        onSceneError={handleSceneError}
        onSelect={selectDestination}
        sceneError={sceneError}
        selectedIndex={selectedIndex}
      />
      <DestinationSections
        onHover={setHoveredIndex}
        onSelect={setSelectedIndex}
        selectedIndex={selectedIndex}
      />
    </main>
  );
}
