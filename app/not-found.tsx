"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PortalScene from "./components/not-found/PortalScene";
import { useLanguage } from "./context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  const router = useRouter();
  const [activated, setActivated] = useState(false);
  const [sceneError, setSceneError] = useState("");
  const [isNavigating, setIsNavigating] = useState(false);

  const handleSequenceComplete = useCallback(() => {
    setIsNavigating(true);
  }, []);

  useEffect(() => {
    if (!isNavigating) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push("/");
      return;
    }

    const navigationTimer = window.setTimeout(() => router.push("/"), 480);
    return () => window.clearTimeout(navigationTimer);
  }, [isNavigating, router]);

  return (
    <main className="relative isolate min-h-svh overflow-hidden bg-[#080808] px-5 text-[#f4f0e8] sm:px-8">
      <PortalScene
        activated={activated}
        onError={setSceneError}
        onSequenceComplete={handleSequenceComplete}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1 bg-[radial-gradient(ellipse_at_68%_48%,rgba(195,133,29,0.11),transparent_38%),linear-gradient(90deg,#080808_0%,rgba(8,8,8,0.96)_29%,rgba(8,8,8,0.52)_58%,rgba(8,8,8,0.1)_100%)]"
      />
      <div className="relative z-10 mx-auto flex min-h-svh max-w-360 flex-col">
        <header className="flex items-center justify-between border-b border-white/10 py-6 sm:py-8">
          <Link
            aria-label="TEDx Universitas Andalas"
            className="group inline-flex items-center gap-3"
            href="/"
          >
            <span className="text-xl font-black tracking-[-0.08em] text-white sm:text-2xl">
              TED<span className="text-[#c3851d]">x</span>
            </span>
            <span className="h-7 w-px bg-white/20" />
            <span className="text-[10px] font-medium uppercase leading-tight tracking-[0.18em] text-white/55 sm:text-xs">
              Universitas
              <br />
              Andalas
            </span>
          </Link>
          <p className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.22em] text-white/45 sm:text-[10px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c3851d]/60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e8b75b]" />
            </span>
            {t("portalStandby")}
          </p>
        </header>

        <section
          aria-labelledby="not-found-title"
          className={`flex flex-1 items-center py-16 transition-all duration-700 motion-reduce:transition-none ${
            activated || isNavigating
              ? "translate-y-3 opacity-0 blur-sm"
              : "opacity-100"
          }`}
        >
          <div className="max-w-xl">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#c3851d] sm:text-xs">
              <span className="h-px w-8 bg-[#c3851d]" />
              {t("notFoundEyebrow")}
            </p>
            <p
              aria-hidden="true"
              className="select-none text-[clamp(7rem,20vw,16rem)] font-semibold leading-[0.72] tracking-[-0.11em] text-white/8"
            >
              404
            </p>
            <h1
              id="not-found-title"
              className="mt-8 max-w-lg text-3xl font-semibold uppercase leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
            >
              {t("notFoundTitle")}
            </h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/55 sm:text-base">
              {t("notFoundDescription")}
            </p>
            {sceneError && (
              <p role="status" className="mt-4 text-xs text-[#e8b75b]/80">
                {sceneError}
              </p>
            )}
            <button
              type="button"
              disabled={activated || isNavigating}
              onClick={() => {
                if (sceneError) {
                  setIsNavigating(true);
                  return;
                }
                setActivated(true);
              }}
              className="group mt-9 inline-flex min-h-12 items-center gap-5 border border-[#c3851d]/70 bg-[#c3851d]/10 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f4f0e8] transition duration-300 hover:border-[#e8b75b] hover:bg-[#c3851d]/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8b75b] disabled:cursor-wait disabled:opacity-70 sm:px-6 sm:text-xs"
            >
              {activated || isNavigating ? t("portalOpening") : t("openPortal")}
              <span
                aria-hidden="true"
                className="text-base text-[#e8b75b] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </button>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/10 py-5 text-[8px] font-medium uppercase tracking-[0.18em] text-white/35 sm:py-6 sm:text-[9px]">
          <p>
            <span className="text-white/65">SYS.STATUS:</span> 404
          </p>
          <p>
            <span className="text-white/65">CONNECTION:</span>{" "}
            {t("connectionLost")}
          </p>
          <p className="ml-auto">
            © {new Date().getFullYear()} TEDx Universitas Andalas
          </p>
        </footer>
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-10000 bg-[#080808] transition-opacity duration-500 ease-[cubic-bezier(0.2,0.75,0.25,1)] motion-reduce:transition-none ${
          isNavigating ? "opacity-100" : "opacity-0"
        }`}
      />
    </main>
  );
}
