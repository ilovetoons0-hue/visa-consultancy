import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { WhatMakesDifferent } from '@/components/what-makes-different'
import { AboutSplit } from '@/components/about-split'
import { Stats } from '@/components/stats'
import { Testimonials } from '@/components/testimonials'
import { CtaBanner } from '@/components/cta-banner'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion'
import { ShieldCheck, Users, Award, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us — MyVisaConsultancy.com',
  description:
    'Learn about MyVisaConsultancy.com — over 20 years of hands-on U.S. immigration and visa processing experience helping American families.',
}

const values = [
  {
    icon: ShieldCheck,
    title: 'Trusted Guidance',
    text: 'Honest, transparent advice grounded in decades of real immigration experience.',
  },
  {
    icon: Users,
    title: 'Family First',
    text: 'Every case is personal. We treat your family reunion as if it were our own.',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    text: 'A history of successful petitions, visas, and satisfied clients nationwide.',
  },
  {
    icon: Globe,
    title: 'Full-Service Expertise',
    text: 'Immigrant visas, visit visas, and American Citizen Services under one roof.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Our Immigration Experts"
        subtitle="Over 20 years of working experience in U.S. immigration and consular visa processing, and 7+ years of dedicated visa consultancy."
        image="/images/about-hero.png"
      />

      <section className="bg-background py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-crimson">
              Who We Are
            </p>
            <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
              Dedicated to reuniting American families
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              MyVisaConsultancy.com was founded on a simple belief: navigating
              U.S. immigration should not have to be overwhelming. Drawing on
              years of experience inside consular immigrant visa operations, our
              team brings insider knowledge of the procedures, laws, and
              documentation that determine whether a case succeeds.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              We&apos;ve guided families across the United States through
              petitions, visit visas, passports, and birth certificate filings —
              always with the same care, precision, and honesty we&apos;d want
              for our own loved ones.
            </p>
          </Reveal>
        </div>
      </section>

      <WhatMakesDifferent />
      <AboutSplit />

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-navy sm:text-4xl">
              Our core values
            </h2>
            <p className="mt-4 text-muted-foreground">
              The principles that guide every case we take on.
            </p>
          </Reveal>
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="h-full rounded-xl border border-border bg-card p-7 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-crimson/10">
                    <v.icon className="h-6 w-6 text-crimson" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <Stats />
      <Testimonials />
      <CtaBanner />
    </>
  )
}
