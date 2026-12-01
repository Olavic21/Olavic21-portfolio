import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLanguage } from '../context/language'
import type { Accent, DomainKey } from '../data/content'

const ACCENT_BORDER: Record<Accent, string> = {
  cyan: 'border-cyan-400/40 text-cyan-300',
  blue: 'border-blue-400/40 text-blue-300',
  purple: 'border-purple-400/40 text-purple-300',
}

export default function DomainExplorer({ children }: { children: ReactNode }) {
  const { language, t } = useLanguage()
  const [activeDomain, setActiveDomain] = useState<DomainKey | null>(null)
  const reducedMotion = useReducedMotion()
  const active = t.domains.find((domain) => domain.key === activeDomain)

  return (
    <div className="relative w-full">
      {children}

      <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3 lg:contents">
        {t.domains.map((domain) => {
          const isActive = activeDomain === domain.key
          return (
            <button
              key={domain.key}
              type="button"
              onClick={() =>
                setActiveDomain(isActive ? null : domain.key)
              }
              aria-pressed={isActive}
              className={`min-w-0 rounded-lg border px-3 py-3 text-[11px] font-bold tracking-wide backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:px-4 sm:text-xs lg:absolute ${
                isActive
                  ? `${ACCENT_BORDER[domain.color]} bg-[#0a1025]/95`
                  : 'border-white/10 bg-[#0a1025]/85 text-gray-300 hover:border-white/25'
              } ${
                domain.key === 'cloud'
                  ? 'lg:left-0 lg:top-[22%]'
                  : domain.key === 'network'
                    ? 'lg:right-0 lg:top-[30%]'
                    : 'col-span-2 sm:col-span-1 lg:bottom-4 lg:left-1/2 lg:-translate-x-1/2'
              }`}
            >
              {domain.label}
            </button>
          )
        })}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            key={active.key}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="relative mt-4 rounded-xl border border-cyan-400/20 bg-[#0a1025]/95 p-5 shadow-[0_0_40px_rgba(34,211,238,0.06)] backdrop-blur-xl sm:p-6 lg:absolute lg:bottom-8 lg:left-1/2 lg:mt-0 lg:w-[85%] lg:max-w-md lg:-translate-x-1/2"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">DIGITAL EXPERTISE</p>
                <h3 className="mt-2 text-lg font-bold text-white">
                  {active.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDomain(null)}
                aria-label={language === 'FR' ? 'Fermer' : 'Close'}
                className="rounded-md p-1 text-gray-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-sm font-medium text-cyan-300">
              {active.subtitle}
            </p>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              {active.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
