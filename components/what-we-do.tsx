'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { services } from '@/lib/services-data'
import { ServiceIcon } from '@/components/service-icon'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion'

export function WhatWeDo() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-stretch">
          <div>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-crimson">
                Our Expertise
              </p>
              <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
                What we do?
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid gap-8 sm:grid-cols-3">
              {services.map((s) => (
                <StaggerItem key={s.slug}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg border-2 border-crimson/20 bg-crimson/5">
                      <ServiceIcon icon={s.icon} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold leading-snug text-navy">
                      {s.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {s.short}
                    </p>
                    <Link
                      href={`/services#${s.slug}`}
                      className="group mt-5 inline-flex items-center gap-1.5 self-start bg-crimson px-4 py-2 text-sm font-semibold text-crimson-foreground transition-colors hover:bg-crimson/90"
                    >
                      Read More
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <Reveal delay={0.2}>
            <div className="flex h-full min-h-[280px] flex-col justify-center bg-navy p-10 text-navy-foreground">
              <h3 className="text-3xl font-semibold leading-snug text-balance sm:text-4xl">
                Helping many families join their loved ones in the U.S.
              </h3>
              <p className="mt-6 text-navy-foreground/70">
                Compassionate, detail-driven consultancy for every step of your
                immigration journey.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
