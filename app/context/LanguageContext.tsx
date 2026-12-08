"use client";

import React, { createContext, useContext, useSyncExternalStore, useState } from "react";
import { Language, translations, TranslationKey } from "../locales/translations";

const LANGUAGE_CHANGE_EVENT = "tedx-language-change";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
  isTransitioning: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function subscribeToLanguage(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, onStoreChange);
  };
}

function getLanguageSnapshot(): Language {
  const saved = localStorage.getItem("tedx_lang");
  return saved === "id" || saved === "en" ? saved : "id";
}

function getServerLanguageSnapshot(): Language {
  return "id";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

  const setLanguage = (lang: Language) => {
    if (lang === language || isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      localStorage.setItem("tedx_lang", lang);
      window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
      setTimeout(() => {
        setIsTransitioning(false);
      }, 150);
    }, 180);
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isTransitioning }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
