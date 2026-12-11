"use client";

import Image from "next/image";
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
      <header
        className={`fixed inset-x-0 top-0 z-20 flex h-[88px] items-center justify-between border-b border-transparent bg-transparent px-[clamp(24px,6.2vw,104px)] transition-[height,background-color,border-color] duration-[450ms] ease-[cubic-bezier(.2,.75,.25,1)] max-[760px]:h-[72px] max-[760px]:px-[23px] ${
          isCompact
            ? "h-[68px] border-[rgba(187,226,240,.12)] bg-[rgba(5,11,18,.94)] backdrop-blur-[12px] max-[760px]:h-[62px]"
            : ""
        }`}
      >
        <a
          aria-label={`TEDxUniversitasAndalas ${t("home")}`}
          className="inline-flex items-center gap-[13px] text-inherit no-underline"
          href="#home"
        >
          <Image
            alt=""
            aria-hidden="true"
            className="h-18 w-auto object-contain"
            height={3402}
            src="/TEDxUniversitasAndalas.webp"
            width={8395}
          />
        </a>
      </header>

      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[max(760px,100svh)] items-center px-[clamp(24px,8.3vw,150px)] pt-[100px] pb-[70px] max-[1050px]:min-h-[850px] max-[1050px]:pl-[6vw] max-[760px]:block max-[760px]:min-h-[1000px] max-[760px]:px-[25px] max-[760px]:pt-[138px] max-[760px]:pb-0 max-[390px]:min-h-[930px]"
        id="home"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-[1] overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_48%,rgba(10,68,96,.22),transparent_42%),radial-gradient(ellipse_at_13%_88%,rgba(21,53,73,.12),transparent_43%),linear-gradient(125deg,#050b12_0%,#07101a_53%,#050a11_100%)]" />
          <svg
            className="absolute inset-0 h-full w-full opacity-[0.2] max-[760px]:opacity-[0.12]"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            viewBox="0 0 1600 900"
          >
            <g
              stroke="#78929d"
              strokeLinecap="round"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            >
              <path d="M-45 153C70 130 146 166 232 151S386 129 494 160" />
              <path d="M-38 161C72 141 148 176 230 160S389 140 487 169" />
              <path d="M1034 95C1172 68 1328 113 1403 215S1502 392 1464 494" />
              <path d="M1022 105C1162 80 1312 126 1389 224S1486 394 1452 482" />
              <path d="M1517 599C1421 694 1298 765 1167 789S937 805 842 855" />
              <path d="M1542 609C1447 704 1314 778 1181 802S951 818 861 870" />
              <path d="M57 681C118 659 174 668 222 694M76 700L151 690M1303 61L1364 53M1390 58L1432 64" />
            </g>
            <g
              stroke="#e31b23"
              strokeLinecap="round"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            >
              <path d="M1428 162L1471 155M1441 170L1487 163" />
              <path d="M110 732L147 724M121 741L158 734" />
            </g>
            <g fill="#9bb1ba">
              <circle cx="494" cy="160" r="2" />
              <circle cx="1464" cy="494" r="2" />
              <circle cx="842" cy="855" r="2" />
              <circle cx="222" cy="694" r="2" />
            </g>
          </svg>
        </div>
        <div className="relative z-[3] -mt-[1.5vh] w-[min(43%,510px)] max-[1050px]:w-[38%] max-[760px]:mt-0 max-[760px]:w-full">
          <p className="mb-6 flex items-center gap-3 font-mono text-[9px] tracking-[.15em] text-[#8eabb6] max-[760px]:mb-[17px] max-[760px]:text-[8px]">
            <span className="h-px w-[31px] bg-[#e31b23] shadow-[0_0_12px_rgba(227,27,35,.58)]" />
            {t("ideasWorthSpreading")}
          </p>
          <h1
            className="m-0 text-[clamp(48px,6vw,88px)] font-[480] leading-[.98] tracking-[-.075em] text-[#f5f8fa] max-[760px]:text-[clamp(49px,12vw,72px)]"
            id="hero-title"
          >
            {t("heroTitleLine1")}
            <br />
            <span className="font-[390] text-[#8ba3ae]">
              {t("heroTitleSpan")}
            </span>
          </h1>
          <p className="mt-[27px] mb-0 text-[clamp(13px,1.05vw,15px)] font-[350] leading-[1.9] text-[#a6b5bc] max-[760px]:mt-[17px] max-[760px]:text-[12px]">
            {t("heroIntroLine1")}
            <br />
            {t("heroIntroLine2")}
          </p>
        </div>

        <div
          className="absolute top-1/2 right-0 isolate h-[min(90vh,850px)] min-h-[610px] w-[min(69vw,1040px)] -translate-y-[49%] min-[1600px]:right-[2%] max-[1050px]:right-[-9%] max-[1050px]:h-[740px] max-[1050px]:w-[76vw] max-[760px]:top-[475px] max-[760px]:right-1/2 max-[760px]:h-[480px] max-[760px]:min-h-0 max-[760px]:w-screen max-[760px]:translate-x-1/2 max-[760px]:translate-y-0 max-[390px]:top-[455px] max-[390px]:h-[430px]"
        >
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
          <p
            className="empty:hidden absolute top-[13%] right-[10%] z-[8] m-0 max-w-[220px] text-[11px] text-[#b6dce5]"
            role="status"
          >
            {sceneError}
          </p>
        </div>
        <span
          className="absolute right-[clamp(24px,6.2vw,104px)] bottom-[33px] font-mono text-[8px] tracking-[.15em] text-[#73858e] max-[760px]:right-[23px] max-[760px]:bottom-[25px]"
          aria-hidden="true"
        >
          01 / 06
        </span>
      </section>
    </>
  );
}
