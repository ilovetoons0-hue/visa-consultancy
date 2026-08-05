'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Globe } from 'lucide-react'
import { Reveal } from '@/components/motion'

export function WhatMakesDifferent() {
  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-navy text-balance sm:text-4xl">
            What makes us different from other U.S. immigration consultants?
          </h2>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="overflow-hidden rounded-xl border-4 border-background shadow-xl">
              <img
                src="/images/consultation.png"
                alt="Immigration consultant advising a client at a desk"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 hidden rounded-lg bg-crimson px-6 py-4 text-crimson-foreground shadow-lg sm:block">
              <p className="text-2xl font-bold">20+ Years</p>
              <p className="text-xs uppercase tracking-wide opacity-80">
                of Expertise
              </p>
            </div>
          </motion.div>

          <Reveal delay={0.15}>
            <div className="flex h-14 w-14 items-center justify-center rounded-lg border-2 border-crimson/20 bg-crimson/5">
              <Globe className="h-8 w-8 text-crimson" />
            </div>
            <h3 className="mt-5 text-xl font-bold uppercase tracking-wide text-navy">
              U.S. Immigration Expert
            </h3>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                With over 20 years of hands-on U.S. immigration and visa
                processing experience — including years working within a
                consular immigrant visa unit — our lead consultant brings a
                depth of legal knowledge that sets us apart.
              </p>
              <p>
                We put that experience to work advising clients on Immigrant,
                Non-Immigrant (Visit) Visa, and American Citizen Services
                matters. We are proud to extend our professional services to
                help every client resolve their immigration matters with
                clarity and confidence.
              </p>
            </div>
            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-sm font-semibold text-crimson-foreground transition-transform hover:scale-[1.03]"
            >
              Find Out More
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
