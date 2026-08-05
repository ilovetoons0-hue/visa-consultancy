'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { services } from '@/lib/services-data'
import { ServiceIcon } from '@/components/service-icon'

const heroImages: Record<string, string> = {
  'immigrant-visa': '/images/hero-flag-skyline.png',
  'visit-visa': '/images/services-hero.png',
  'passport-crba': '/images/contact-landmark.png',
}

export function ServicesDetail() {
  return (
    <div className="bg-background">
      {services.map((s, i) => {
        const reversed = i % 2 === 1
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={`scroll-mt-24 py-20 ${i % 2 === 1 ? 'bg-secondary' : 'bg-background'}`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-12 lg:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, x: reversed ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={reversed ? 'lg:order-2' : ''}
                >
                  <div className="overflow-hidden rounded-xl border-4 border-background shadow-xl">
                    <img
                      src={heroImages[s.slug] || '/placeholder.svg'}
                      alt={s.title}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className={reversed ? 'lg:order-1' : ''}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg border-2 border-crimson/20 bg-crimson/5">
                    <ServiceIcon icon={s.icon} />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-navy sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
                        <span className="text-sm leading-relaxed text-foreground/90">
                          {p}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
