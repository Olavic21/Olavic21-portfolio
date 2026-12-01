import { ArrowUpRight, BriefcaseBusiness, Code2 } from 'lucide-react'
import { useLanguage } from '../context/language'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const { t } = useLanguage()
  const { experience } = t

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-shell"
    >
      <SectionHeading
        headingId="experience-heading"
        eyebrow={experience.eyebrow}
        title={experience.title}
        highlight={experience.highlight}
      />

      <Reveal>
        <article className="interactive-card relative overflow-hidden rounded-2xl border border-blue-400/20 bg-blue-500/[0.04] p-7 sm:p-10 lg:p-12">
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <BriefcaseBusiness
                  size={20}
                  className="text-blue-300"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold tracking-[0.2em] text-blue-300 sm:tracking-[0.3em]">
                  {experience.context}
                </span>
              </div>

              <h3 className="text-3xl font-black text-white sm:text-4xl">
                {experience.name}
              </h3>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-400">
                {experience.description}
              </p>

              <ul className="mt-7 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 lg:items-end">
              <span className="w-fit rounded-full border border-blue-400/25 bg-blue-400/[0.08] px-4 py-2 text-xs font-bold text-blue-300">
                {experience.role}
              </span>
              <span className="text-xs tracking-widest text-gray-400">
                {experience.eyebrow}
              </span>
              <a
                href={experience.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.projects.github} — ${experience.name}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition-colors hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Code2 size={18} aria-hidden="true" />
                {t.projects.github}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  )
}
