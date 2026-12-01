import { ArrowUpRight, Code2 } from 'lucide-react'
import { useLanguage } from '../context/language'
import type { Project } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function GroupLabel({ id, label, range }: { id: string; label: string; range?: string }) {
  return (
    <div className="mb-8 flex items-center gap-5">
      <h3 id={id} className="text-xs font-bold tracking-[0.2em] text-gray-200 sm:text-sm sm:tracking-[0.3em]">
        {label}
      </h3>
      <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
      {range && <span className="shrink-0 text-xs text-cyan-300">{range}</span>}
    </div>
  )
}

function FeaturedProject({ project }: { project: Project }) {
  const { t } = useLanguage()

  return (
    <article className="interactive-card group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a1025]/80">
      <div
        className={`tech-grid relative flex items-center justify-center overflow-hidden border-b border-white/10 bg-cyan-500/[0.03] ${
          project.image ? 'h-64 p-3 sm:h-72 lg:h-80' : 'h-40 sm:h-48'
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? ''}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
            className="h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/25 bg-[#050816]/80 transition-transform duration-500 group-hover:scale-105">
            <Code2 size={38} className="text-cyan-400" aria-hidden="true" />
          </div>
        )}
        <span className="absolute left-5 top-5 rounded bg-[#050816]/80 px-2 py-1 text-xs font-bold tracking-widest text-white/60">
          PROJECT_{project.number}
        </span>
        <span className="absolute bottom-4 right-5 rounded bg-[#050816]/80 px-2 py-1 text-xs tracking-widest text-cyan-300/80">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <ul className="mb-5 flex flex-wrap gap-2">
          {project.roles.map((role) => (
            <li
              key={role}
              className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-xs font-semibold text-cyan-300"
            >
              {role}
            </li>
          ))}
        </ul>

        <h4 className="text-2xl font-black text-white transition-colors duration-300 group-hover:text-cyan-300 sm:text-3xl">
          {project.name}
        </h4>
        <p className="mt-4 text-sm leading-7 text-gray-400">
          {project.description}
        </p>

        {project.contribution && (
          <div className="mt-5 rounded-xl border border-purple-400/20 bg-purple-400/[0.04] p-4">
            <p className="mb-2 text-xs font-bold tracking-widest text-purple-300">
              {t.projects.contributionLabel}
            </p>
            <p className="text-sm leading-7 text-gray-400">
              {project.contribution}
            </p>
          </div>
        )}

        {project.team && (
          <p className="mt-4 text-xs text-gray-400">{project.team}</p>
        )}

        <ul className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
          <span className="text-xs tracking-widest text-gray-400">
            OLAVIC21
          </span>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.projects.github} — ${project.name}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <Code2 size={16} aria-hidden="true" />
            {t.projects.github}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}

function CompactProject({ project }: { project: Project }) {
  const { t } = useLanguage()

  return (
    <article className="interactive-card group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-7">
      <div className="mb-7 flex items-center justify-between">
        <span
          className="text-3xl font-black text-white/10"
          aria-hidden="true"
        >
          {project.number}
        </span>
        <Code2
          size={22}
          className="text-cyan-400/60 transition-colors group-hover:text-cyan-300"
          aria-hidden="true"
        />
      </div>

      {project.image && (
        <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-[#050816]/60 p-2">
          <img
            src={project.image}
            alt={project.imageAlt ?? ''}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
            className="h-28 w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <p className="text-xs font-bold tracking-widest text-cyan-300">
        {project.category}
      </p>
      <h4 className="mt-3 text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
        {project.name}
      </h4>
      <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
        {project.description}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-gray-300"
          >
            {technology}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
        <span className="text-xs font-semibold text-cyan-300">
          {project.roles.join(' · ')}
        </span>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.projects.github} — ${project.name}`}
          className="inline-flex items-center gap-1.5 text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          <Code2 size={18} aria-hidden="true" />
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

export default function Projects() {
  const { t } = useLanguage()
  const { projects } = t
  const featured = projects.projects.filter((project) => project.type === 'featured')
  const others = projects.projects.filter((project) => project.type === 'other')

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-shell"
    >
      <SectionHeading
        headingId="projects-heading"
        eyebrow={projects.eyebrow}
        title={projects.title}
        highlight={projects.highlight}
        description={projects.description}
      />

      <div className="mb-20">
        <GroupLabel
          id="featured-projects-heading"
          label={projects.featuredLabel}
          range="01 — 03"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal
              key={project.number}
              delay={index * 0.1}
              className={index === 0 ? 'lg:col-span-2' : undefined}
            >
              <FeaturedProject project={project} />
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel
          id="other-projects-heading"
          label={projects.otherLabel}
          range="04 — 06"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {others.map((project, index) => (
            <Reveal key={project.number} delay={index * 0.08}>
              <CompactProject project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
