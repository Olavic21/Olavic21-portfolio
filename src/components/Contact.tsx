import { Mail, MapPin, Send } from 'lucide-react'
import { useLanguage } from '../context/language'
import { PROFILE } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SocialLinks from './SocialLinks'

const FIELD_CLASS =
  'w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30'

export default function Contact() {
  const { t } = useLanguage()
  const { contact } = t

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-shell"
    >
      <SectionHeading
        headingId="contact-heading"
        eyebrow={contact.eyebrow}
        title={contact.title}
        highlight={contact.highlight}
        description={contact.description}
      />

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <Reveal x={-20}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm sm:p-10">
            <div>
              <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                <Mail size={26} className="text-cyan-300" aria-hidden="true" />
              </div>

              <h3 className="text-xl font-bold text-white sm:text-2xl">
                {contact.emailLabel}
              </h3>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-4 block break-all text-lg text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                {PROFILE.email}
              </a>

              <div className="mt-10 flex items-center gap-4">
                <MapPin size={22} className="text-cyan-300" aria-hidden="true" />
                <div>
                  <p className="text-xs tracking-widest text-gray-400">
                    {contact.locationLabel}
                  </p>
                  <p className="mt-1 text-sm text-gray-300">
                    {contact.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-white/10 pt-7">
              <p className="mb-5 text-xs tracking-widest text-gray-400">
                {contact.availability}
              </p>
              <SocialLinks showEmail />
            </div>
          </div>
        </Reveal>

        <Reveal x={20} delay={0.08}>
          <div className="rounded-2xl border border-cyan-400/20 bg-[#0a1025]/80 p-7 backdrop-blur-sm sm:p-10">
            <h3 className="mb-8 text-xl font-bold text-white sm:text-2xl">
              {contact.formTitle}
            </h3>

            <form
              action={`https://formsubmit.co/${PROFILE.email}`}
              method="POST"
              className="space-y-5"
            >
              <input
                type="hidden"
                name="_subject"
                value="Nouveau message depuis OLAVIC21 Portfolio"
              />
              <input type="hidden" name="_template" value="table" />
              {/* Champ anti-spam : laissé vide par les visiteurs. */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm text-gray-300">
                  {contact.name}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder={contact.name}
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm text-gray-300">
                  {contact.email}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder={contact.email}
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-sm text-gray-300">
                  {contact.subject}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  required
                  placeholder={contact.subject}
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm text-gray-300">
                  {contact.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder={contact.message}
                  className={`${FIELD_CLASS} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-cyan-400 px-6 py-4 text-sm font-bold text-[#050816] transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                {contact.send}
                <Send size={17} aria-hidden="true" />
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
