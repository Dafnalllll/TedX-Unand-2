"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, type JSAnimation } from "animejs";

export default function GlobalLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const animations: JSAnimation[] = [];

    if (!reducedMotion) {
      if (eyebrowRef.current) {
        animations.push(
          animate(eyebrowRef.current, {
            opacity: [0, 1],
            translateY: [8, 0],
            duration: 500,
            delay: 180,
            ease: "out(3)",
          }),
        );
      }

      if (beamRef.current) {
        animations.push(
          animate(beamRef.current, {
            scaleX: [0, 1],
            opacity: [0, 1, 0.35],
            duration: 850,
            delay: 180,
            ease: "inOut(3)",
          }),
        );
      }

      if (logoRef.current) {
        animations.push(
          animate(logoRef.current, {
            opacity: [0, 1],
            translateY: [22, 0],
            scale: [0.94, 1],
            duration: 900,
            delay: 400,
            ease: "out(4)",
          }),
        );
      }
    }

    let hideTimer: number | undefined;
    let exitAnimation: JSAnimation | undefined;
    const hideAfterLoad = () => {
      hideTimer = window.setTimeout(() => {
        if (reducedMotion || !loaderRef.current) {
          setIsVisible(false);
          return;
        }

        exitAnimation = animate(loaderRef.current, {
          opacity: [1, 0],
          duration: 400,
          ease: "in(3)",
          onComplete: () => setIsVisible(false),
        });
      }, 1800);
    };

    if (document.readyState === "complete") {
      hideAfterLoad();
    } else {
      window.addEventListener("load", hideAfterLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", hideAfterLoad);
      if (hideTimer) window.clearTimeout(hideTimer);
      animations.forEach((animation) => animation.cancel());
      exitAnimation?.cancel();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-label="Memuat aplikasi"
      className="fixed inset-0 z-9999 grid place-items-center overflow-hidden bg-[#020304] text-[#f7f7f7] [font-family:var(--font-geist-sans),sans-serif]"
      ref={loaderRef}
      role="status"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(115,8,15,.2),transparent_34%),radial-gradient(ellipse_at_50%_100%,rgba(59,9,14,.16),transparent_58%),linear-gradient(180deg,#020304_0%,#080708_52%,#020304_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0,transparent_3px,rgba(255,255,255,.05)_4px)] opacity-[.18]"
      />

      <div className="relative flex w-[min(680px,calc(100vw-48px))] flex-col items-center">
        <div className="relative grid h-[clamp(220px,31vw,290px)] w-full place-items-center">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-[-30vw] h-px w-[160vw] origin-center transform-[scaleX(0)] bg-[linear-gradient(90deg,transparent_0%,rgba(227,27,35,.1)_27%,rgba(255,106,112,.88)_50%,rgba(227,27,35,.14)_73%,transparent_100%)] shadow-[0_0_28px_4px_rgba(227,27,35,.35)] motion-reduce:transform-none motion-reduce:opacity-50"
            ref={beamRef}
          />
          <div
            className="relative aspect-square w-[min(256px,70vw)] opacity-0 filter-[drop-shadow(0_0_34px_rgba(227,27,35,.18))] motion-reduce:transform-none motion-reduce:opacity-100"
            ref={logoRef}
          >
            <Image
              alt="TEDx Universitas Andalas"
              className="h-full w-full object-contain"
              height={256}
              priority
              src="/TEDxUniversitasAndalas.webp"
              width={256}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
