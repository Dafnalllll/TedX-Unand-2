"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function TransitionContent({ children }: { children: React.ReactNode }) {
  const { isTransitioning } = useLanguage();
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const [isEntering, setIsEntering] = useState(false);

  useLayoutEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    setIsEntering(true);
    const frame = window.requestAnimationFrame(() => setIsEntering(false));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div
      className={`flex-1 flex flex-col transition-all duration-500 ease-out motion-reduce:transition-none ${
        isTransitioning || isEntering
          ? "opacity-0 blur-sm scale-[0.99]"
          : "opacity-100 blur-0 scale-100"
      }`}
    >
      {children}
    </div>
  );
}
