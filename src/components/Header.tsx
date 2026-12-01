import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Globe, Menu, X } from 'lucide-react'
import { useLanguage } from '../context/language'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Header() {
  const { language, toggleLanguage, t } = useLanguage()
  const activeSection = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#050816]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-12">
        <a
          href="#home"
          className="shrink-0 text-lg font-black tracking-widest text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 sm:text-xl"
          onClick={() => setMenuOpen(false)}
        >
          OLAVIC<span className="text-cyan-300">21</span>
          <span className="ml-2 hidden text-xs font-normal text-gray-400 sm:inline">
            .DEV
          </span>
          <span className="sr-only">
            {t.nav[0].label === 'Accueil' ? ' — Accueil' : ' — Home'}
          </span>
        </a>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-4 lg:gap-8">
            {t.nav.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative whitespace-nowrap py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${
                      isActive
                        ? 'text-cyan-300'
                        : 'text-gray-400 hover:text-cyan-300'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-1/2 h-px w-6 -translate-x-1/2 rounded-full bg-cyan-400 transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={
              language === 'FR'
                ? 'FR — Switch language to English'
                : 'EN — Passer la langue en français'
            }
            className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <Globe size={14} className="text-cyan-400" aria-hidden="true" />
            {language}
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navigation mobile"
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/10 bg-[#080d20] md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4 sm:px-6">
              {t.nav.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`block rounded-lg px-3 py-3 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                        isActive
                          ? 'bg-cyan-400/10 text-cyan-300'
                          : 'text-gray-300 hover:bg-white/5 hover:text-cyan-300'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
