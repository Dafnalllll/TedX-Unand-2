"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function TransitionContent({ children }: { children: React.ReactNode }) {
  const { isTransitioning } = useLanguage();
  return (
    <div
      className={`flex-1 flex flex-col transition-all duration-300 ease-out ${
        isTransitioning ? "opacity-0 blur-sm scale-[0.99]" : "opacity-100 blur-0 scale-100"
      }`}
    >
      {children}
    </div>
  );
}
