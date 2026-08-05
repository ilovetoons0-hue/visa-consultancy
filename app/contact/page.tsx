import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { ContactForm } from '@/components/contact-form'
import { CtaBanner } from '@/components/cta-banner'
import { Reveal } from '@/components/motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact — MyVisaConsultancy.com',
  description:
    'Get in touch with MyVisaConsultancy.com for trusted U.S. immigration and visa guidance. Call, email, or send us a message.',
}

const info = [
  {
    icon: MapPin,
    label: 'Address',
    lines: ['1250 Connecticut Ave NW', 'Washington, DC 20036, USA'],
  },
  { icon: Phone, label: 'Phone', lines: ['(800) 555-0188'] },
  { icon: Mail, label: 'E-mail', lines: ['info@myvisaconsultancy.com'] },
  {
    icon: Clock,
    label: 'Opening Hours',
    lines: ['Monday – Friday', '9:00 AM to 6:00 PM (EST)'],
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Our Visa Experts"
        subtitle="Have a question about your immigration case? Reach out — we're here to help American families every step of the way."
        image="/images/contact-hero.png"
      />

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-crimson">
                Get In Touch
              </p>
              <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
                We&apos;d love to hear from you
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Whether you&apos;re starting a family petition, planning a
                visit, or filing for a passport, our consultants are ready to
                guide you.
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {info.map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-crimson/10">
                      <item.icon className="h-5 w-5 text-crimson" />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-wide text-crimson">
                        {item.label}
                      </p>
                      {item.lines.map((l) => (
                        <p key={l} className="text-sm text-muted-foreground">
                          {l}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 overflow-hidden rounded-2xl border-4 border-background shadow-xl">
                <img
                  src="/images/contact-landmark.png"
                  alt="The Statue of Liberty at golden hour"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
