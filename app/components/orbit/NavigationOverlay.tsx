"use client";

import { animate, type JSAnimation } from "animejs";
import { useEffect, useRef, useState } from "react";
import { getDestinations, type DestinationIndex } from "./content";
import NavigationNode from "./NavigationNode";
import { useLanguage } from "../../context/LanguageContext";

type NavigationOverlayProps = {
  selectedIndex: DestinationIndex;
  hoveredIndex: DestinationIndex | null;
  onSelect: (index: DestinationIndex) => void;
  onHover: (index: DestinationIndex | null) => void;
};

function getNodePosition(
  index: number,
  hoveredIndex: DestinationIndex | null,
  width: number,
  height: number,
  rotation: number,
) {
  const radiusX = Math.min(width * 0.32, 260);
  const radiusY = Math.min(height * 0.38, 250);
  const angle = -Math.PI / 2 + (index * Math.PI) / 3 + rotation;
  const radius = hoveredIndex === index ? 1.055 : 1;

  return {
    x: Math.cos(angle) * radiusX * radius,
    y: Math.sin(angle) * radiusY * radius,
  };
}

export default function NavigationOverlay({
  selectedIndex,
  hoveredIndex,
  onSelect,
  onHover,
}: NavigationOverlayProps) {
  const navRef = useRef<HTMLElement>(null);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const detailRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<JSAnimation | null>(null);
  const layoutAnimationsRef = useRef<JSAnimation[]>([]);
  const rotationRef = useRef(0);
  const hasEnteredRef = useRef(false);
  const previousSelectionRef = useRef(selectedIndex);
  const [navSize, setNavSize] = useState({ width: 0, height: 0 });
  const { language, t } = useLanguage();
  const destinations = getDestinations(language);
  const sectionIds = ["home", "about", "projects", "services", "journal", "contact"];

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const measure = () => {
      const { width, height } = nav.getBoundingClientRect();
      setNavSize({ width, height });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!navSize.width || !navSize.height) return;
    const nodes = nodeRefs.current.slice(0, destinations.length);
    if (nodes.some((node) => !node)) return;

    layoutAnimationsRef.current.forEach((animation) => animation.cancel());
    layoutAnimationsRef.current = [];

    const entering = !hasEnteredRef.current;
    const selectionChanged =
      !entering && previousSelectionRef.current !== selectedIndex;

    if (entering) {
      rotationRef.current = -selectedIndex * (Math.PI / 3);
      hasEnteredRef.current = true;
    } else if (selectionChanged) {
      const selectionDelta = selectedIndex - previousSelectionRef.current;
      let shortestStep = ((selectionDelta % 6) + 6) % 6;
      if (shortestStep > 3) shortestStep -= 6;
      rotationRef.current -= shortestStep * (Math.PI / 3);
    }

    const targets = nodes.map((_, index) =>
      getNodePosition(
        index,
        hoveredIndex,
        navSize.width,
        navSize.height,
        rotationRef.current,
      ),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      nodes.forEach((node, index) => {
        if (!node) return;
        node.style.marginLeft = `${targets[index].x}px`;
        node.style.marginTop = `${targets[index].y}px`;
        node.style.opacity = "1";
      });
    } else {
      nodes.forEach((node, index) => {
        if (!node) return;
        layoutAnimationsRef.current.push(
          animate(node, {
            marginLeft: targets[index].x,
            marginTop: targets[index].y,
            opacity: 1,
            delay: entering ? index * 68 : selectionChanged ? index * 24 : 0,
            duration: entering ? 720 : selectionChanged ? 620 : 360,
            ease: selectionChanged ? "inOut(3)" : "out(3)",
          }),
        );
      });
    }

    previousSelectionRef.current = selectedIndex;
  }, [destinations.length, hoveredIndex, navSize, selectedIndex]);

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

  useEffect(
    () => () => {
      layoutAnimationsRef.current.forEach((animation) => animation.cancel());
    },
    [],
  );

  return (
    <>
      <nav
        aria-label={t("mainNavigation")}
        className="pointer-events-none absolute inset-0 z-[4] overflow-visible"
        ref={navRef}
      >
        {destinations.map((destination, index) => (
          <NavigationNode
            hoveredIndex={hoveredIndex}
            index={index}
            key={destination.name}
            onNodeRef={(element) => {
              nodeRefs.current[index] = element;
            }}
            onHover={onHover}
            onSelect={onSelect}
            selectedIndex={selectedIndex}
          />
        ))}
      </nav>
      <div
        className="absolute top-[5%] right-[3%] z-[5] w-[min(250px,34%)] border-l border-[rgba(117,216,237,.35)] bg-[linear-gradient(90deg,rgba(5,11,18,.8),transparent)] pt-3 pb-1 pl-4 max-[1050px]:right-[2%] max-[760px]:hidden"
        ref={detailRef}
        aria-live="polite"
      >
        <div className="flex items-center gap-2 whitespace-nowrap font-mono text-[7px] tracking-[.15em] text-[#75909c]">
          <span className="inline-block h-[5px] w-[5px] flex-none rounded-full bg-[#62d8ef] shadow-[0_0_11px_rgba(98,216,239,.9)]" />
          <span>{t("selectedSection")}</span>
          <span className="text-[#b6dce5]">
            — {destinations[selectedIndex].number}
          </span>
        </div>
        <p className="mt-[26px] mb-[9px] font-mono text-[8px] tracking-[.12em] text-[#62d8ef] uppercase">
          {destinations[selectedIndex].eyebrow}
        </p>
        <h2 className="m-0 whitespace-pre-line text-[clamp(22px,2vw,29px)] font-[450] leading-[1.13] tracking-[-.055em] text-[#f0f7f9]">
          {destinations[selectedIndex].title}
        </h2>
        <p className="mt-3 mb-0 text-[10px] font-[350] leading-[1.75] text-[#99aab3]">
          {destinations[selectedIndex].description}
        </p>
        <a
          className="mt-4 inline-flex items-center gap-[18px] font-mono text-[8px] tracking-[.08em] text-[#e2f5f8] no-underline transition-colors duration-[180ms] hover:text-[#62d8ef] focus-visible:outline-2 focus-visible:outline-[#6fe2fa] focus-visible:outline-offset-4 motion-reduce:transition-none"
          href={`#${sectionIds[selectedIndex]}`}
        >
          <span>{t("explore")} {destinations[selectedIndex].name}</span>
          <span aria-hidden="true" className="text-[14px] text-[#62d8ef]">
            ↗
          </span>
        </a>
      </div>
    </>
  );
}
