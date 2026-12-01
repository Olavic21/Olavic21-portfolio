import Reveal from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  highlight: string
  description?: string
  headingId: string
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  headingId,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-3xl sm:mb-16" y={20}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={headingId} className="section-title">
        {title}
        <br />
        <span className="text-gradient">{highlight}</span>
      </h2>
      {description && (
        <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
          {description}
        </p>
      )}
    </Reveal>
  )
}
