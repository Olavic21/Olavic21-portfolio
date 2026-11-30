import { motion } from 'framer-motion'
import {
  ArrowUp,
Code2,
BriefcaseBusiness,
  Mail,
  Heart,
  ArrowUpRight,
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const links = [
    { label: 'Accueil', href: '#home' },
    { label: 'À propos', href: '#about' },
    { label: 'Compétences', href: '#skills' },
    { label: 'Projets', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#030611]">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-cyan-500/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8">

        {/* Main footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-block">
              <div className="text-3xl font-black tracking-wider">
                <span className="text-white">OLA</span>
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  VIC21
                </span>
              </div>

              <p className="mt-2 text-xs tracking-[0.35em] text-gray-500">
                DIGITAL UNIVERSE
              </p>
            </a>

            <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
              Beyond Code. Building the Digital World.
              <br />
              Je conçois des solutions numériques à la croisée du
              développement logiciel, du cloud et des réseaux.
            </p>

            <div className="mt-7 flex items-center gap-4">
              <a
                href="https://github.com/Olavic21"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400"
              >
                <Code2 size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/olama-aime-021vic"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400"
              >
                <BriefcaseBusiness size={19} />
              </a>

              <a
                href="mailto:aimeolama27@gmail.com"
                aria-label="Email"
                className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400"
              >
                <Mail size={19} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-white">
              Navigation
            </h3>

            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-cyan-400"
                  >
                    <span className="h-1 w-1 rounded-full bg-cyan-500/50 transition-all group-hover:scale-150 group-hover:bg-cyan-400" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-white">
              Restons connectés
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-400">
              Une idée, un projet ou une opportunité ?
              Échangeons ensemble.
            </p>

            <a
              href="mailto:aimeolama27@gmail.com"
              className="group inline-flex items-center gap-2 text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
            >
              Me contacter
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-gray-500">
            © {currentYear} OLAVIC21. Tous droits réservés.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            Designed & built with
            <Heart size={13} className="fill-cyan-400 text-cyan-400" />
            by
            <span className="font-semibold text-gray-300">OLAVIC21</span>
          </p>

          <motion.a
            href="#home"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Retour en haut"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-400"
          >
            <ArrowUp size={18} />
          </motion.a>
        </div>
      </div>
    </footer>
  )
}

export default Footer