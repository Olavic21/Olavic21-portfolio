import { Suspense, lazy } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { useLanguage } from '../context/language'
import { PROFILE } from '../data/content'
import SocialLinks from './SocialLinks'
import DomainExplorer from './DomainExplorer'

const DigitalUniverse = lazy(() => import('../scenes/DigitalUniverse'))

function SceneLoading() {
  const { language } = useLanguage()
  return (
    <div className="relative flex h-[320px] w-full items-center justify-center sm:h-[420px] lg:h-[520px]">
      <div className="h-32 w-32 animate-pulse rounded-full border border-cyan-400/15 bg-cyan-400/[0.04]" />
      <span className="sr-only">
        {language === 'FR'
          ? 'Chargement de la scène 3D'
          : 'Loading the 3D scene'}
      </span>
    </div>
  )
}

export default function Hero() {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative z-10 scroll-mt-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-14 pt-12 sm:px-6 md:gap-16 lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-[1.05fr_1fr] lg:px-12 lg:py-16">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 inline-flex max-w-full items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-4 py-2">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-cyan-400" />
            <span className="text-xs leading-5 text-cyan-300">
              {t.hero.availability}
            </span>
          </div>

          <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-cyan-300 sm:text-sm sm:tracking-[0.35em]">
            {t.hero.greeting}
          </p>

          <h1
            id="hero-heading"
            className="font-black leading-[1.06] tracking-tight [font-size:clamp(2.75rem,8vw,5rem)]"
          >
            OLAMA
            <br />
            <span className="text-gradient">VICTOIRE</span>
            <br />
            AIMÉ<span className="text-cyan-300">.</span>
          </h1>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <h2 className="text-lg font-medium leading-8 text-gray-300 sm:text-xl md:text-2xl">
              {t.hero.role}
            </h2>
            <span className="rounded-md border border-cyan-400/25 bg-cyan-400/[0.06] px-2.5 py-1 text-[11px] font-bold tracking-widest text-cyan-300">
              {t.hero.level}
            </span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            {t.hero.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="#about"
              className="group inline-flex items-center gap-3 rounded-lg bg-cyan-400 px-5 py-3.5 text-sm font-bold text-[#050816] transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:px-6 sm:py-4"
            >
              {t.hero.explore}
              <ArrowDown
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-y-1"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-lg border border-white/15 px-5 py-3.5 text-sm font-semibold text-gray-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:px-6 sm:py-4"
            >
              {t.hero.contact}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <SocialLinks />
            <span className="hidden h-px w-12 bg-white/20 sm:block" aria-hidden="true" />
            <span className="flex items-center gap-2 text-xs text-gray-400">
              <MapPin size={14} className="text-cyan-400" aria-hidden="true" />
              {t.hero.location}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="w-full min-w-0"
        >
          <DomainExplorer>
            <Suspense fallback={<SceneLoading />}>
              <DigitalUniverse />
            </Suspense>
          </DomainExplorer>
        </motion.div>
      </div>

      <p className="relative z-10 px-4 pb-8 text-center text-xs tracking-[0.16em] text-gray-400 sm:tracking-[0.5em]">
        {PROFILE.signature.toUpperCase()}
      </p>
    </section>
  )
}
