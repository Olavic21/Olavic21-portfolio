import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { content, type Language } from '../data/content'
import { LanguageContext, type LanguageContextValue } from './language'

const STORAGE_KEY = 'olavic21-language'

function readInitialLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'FR' || stored === 'EN') return stored
  } catch {
    // Stockage indisponible (navigation privée) : valeur par défaut conservée.
  }
  return 'FR'
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language === 'FR' ? 'fr' : 'en'
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Écriture impossible : la langue reste valable pour la session.
    }
  }, [language])

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => (current === 'FR' ? 'EN' : 'FR'))
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, toggleLanguage, t: content[language] }),
    [language, toggleLanguage],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
