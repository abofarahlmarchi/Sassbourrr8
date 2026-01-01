"use client";

import { useState, useEffect, type ReactNode } from 'react';
import { LanguageContext, translations, getDirection, type TranslationKeys } from '@/lib/i18n';
import type { Language } from '@/lib/types';

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('fr');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('language') as Language;
    if (saved && ['ar', 'fr', 'en'].includes(saved)) {
      setLanguageState(saved);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      const dir = getDirection(language);
      document.documentElement.setAttribute('dir', dir);
      document.documentElement.setAttribute('lang', language);
      localStorage.setItem('language', language);
    }
  }, [language, mounted]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const direction = getDirection(language);
  const t = translations[language] as TranslationKeys;

  if (!mounted) {
    return null;
  }

  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
