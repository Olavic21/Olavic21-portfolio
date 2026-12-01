import { useLanguage } from '../context/language'
import type { Accent } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const ACCENT_DOT: Record<Accent, string> = {
  cyan: 'bg-cyan-400',
  blue: 'bg-blue-400',
  purple: 'bg-purple-400',
}

export default function Skills() {
  const { t } = useLanguage()
  const { skills } = t

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-shell"
    >
      <SectionHeading
        headingId="skills-heading"
        eyebrow={skills.eyebrow}
        title={skills.title}
        highlight={skills.highlight}
        description={skills.description}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.groups.map((group, index) => (
          <Reveal key={group.number} delay={index * 0.08}>
            <article className="interactive-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <span
                  className="text-3xl font-black text-white/10"
                  aria-hidden="true"
                >
                  {group.number}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${ACCENT_DOT[group.color]}`}
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-lg font-bold text-white sm:text-xl">
                {group.title}
              </h3>
              <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                {group.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-gray-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
