import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createT, LANGUAGES, type LangCode, type TFunc } from './i18n';

interface LanguageCtx {
  lang: LangCode;
  dir: 'ltr' | 'rtl';
  t: TFunc;
  setLang: (l: LangCode) => void;
}

const Ctx = createContext<LanguageCtx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => {
    const saved = localStorage.getItem('travelo-lang') as LangCode | null;
    return saved && LANGUAGES.some((l) => l.code === saved) ? saved : 'en';
  });

  const entry = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = entry.dir;
  }, [lang, entry.dir]);

  const setLang = (l: LangCode) => {
    setLangState(l);
    localStorage.setItem('travelo-lang', l);
  };

  return <Ctx.Provider value={{ lang, dir: entry.dir, t: createT(lang), setLang }}>{children}</Ctx.Provider>;
}

export function useLanguage() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
