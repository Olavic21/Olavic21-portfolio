import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/language'
import { PROFILE } from '../data/content'
import SocialLinks from './SocialLinks'

export default function Footer() {
  const { t } = useLanguage()
  const { footer } = t

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#030611]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-12 lg:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              <span className="text-2xl font-black tracking-wider text-white sm:text-3xl">
                OLA<span className="text-cyan-300">VIC21</span>
              </span>
              <span className="mt-2 block text-xs tracking-[0.3em] text-gray-400">
                {footer.tagline}
              </span>
            </a>

            <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
              {PROFILE.signature}
              <br />
              {footer.description}
            </p>

            <SocialLinks variant="boxed" showEmail className="mt-7" />
          </div>

          <nav aria-label="Navigation de pied de page">
            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-white sm:text-sm">
              {footer.navigation}
            </h2>
            <ul className="space-y-4">
              {t.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-cyan-500/60 transition-transform group-hover:scale-150"
                      aria-hidden="true"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-white sm:text-sm">
              {footer.connect}
            </h2>
            <p className="mb-5 text-sm leading-7 text-gray-400">
              {footer.connectDescription}
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              {footer.contact}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="my-10 h-px bg-white/10" aria-hidden="true" />

        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} OLAVIC21. {footer.rights}
          </p>
          <p className="text-xs tracking-[0.12em] text-gray-400 sm:tracking-[0.2em]">
            {PROFILE.signature.toUpperCase()}
          </p>
          <a
            href="#home"
            aria-label={footer.backToTop}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
