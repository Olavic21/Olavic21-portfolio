import { useLanguage } from '../context/language'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  const { t } = useLanguage()
  const { about } = t

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-shell"
    >
      <SectionHeading
        headingId="about-heading"
        eyebrow={about.eyebrow}
        title={about.title}
        highlight={about.highlight}
      />

      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal x={-24}>
          <div className="flex flex-col gap-7 sm:flex-row sm:items-start">
            <figure className="relative w-36 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.04] shadow-[0_0_30px_rgba(34,211,238,0.08)] sm:w-40 lg:w-44">
              <img
                src="/images/profile/portrait.jpg"
                alt={about.portraitAlt}
                width={603}
                height={964}
                loading="lazy"
                decoding="async"
                className="aspect-[603/964] w-full object-cover object-top"
              />
              <span
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-cyan-300/20"
                aria-hidden="true"
              />
            </figure>

            <div className="min-w-0">
              <p className="text-xl font-medium leading-relaxed text-gray-200">
                {about.intro}
              </p>
              <p className="mt-6 text-base leading-8 text-gray-400">
                {about.paragraph}
              </p>
              <blockquote className="mt-10 border-l-2 border-cyan-400 pl-6 text-sm italic leading-7 text-cyan-200">
                “{about.quote}”
              </blockquote>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5">
          {about.cards.map((card, index) => (
            <Reveal key={card.number} delay={index * 0.1} y={24}>
              <article className="interactive-card group flex items-start gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-7">
                <span className="text-2xl font-black text-cyan-400/70 transition-colors duration-300 group-hover:text-cyan-300">
                  {card.number}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {card.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
