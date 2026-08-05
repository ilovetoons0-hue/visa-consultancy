'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { Reveal } from '@/components/motion'

const testimonials = [
  {
    name: 'Jennifer M.',
    location: 'Houston, TX',
    quote:
      'A wonderful, professional consultant who assisted me and my family on several immigration cases. We had an exceptional experience — professional, thorough, and kind. They handled my two brothers-in-law and my parents cases exceptionally well and went above and beyond every step of the way.',
  },
  {
    name: 'David R.',
    location: 'Los Angeles, CA',
    quote:
      'The team guided us through the entire I-130 petition process for my wife. Every form was reviewed carefully, every question answered quickly, and the interview prep made all the difference. We were approved without a hitch.',
  },
  {
    name: 'Sofia & Marcus T.',
    location: 'Chicago, IL',
    quote:
      'We were overwhelmed by the paperwork for our visit visa and CRBA filing. MyVisaConsultancy made it simple and stress-free. Honest, responsive, and genuinely invested in reuniting our family. Highly recommended.',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const active = testimonials[index]

  const go = (dir: number) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length)

  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-crimson">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            What people say about us
          </h2>
        </Reveal>

        <div className="relative mt-12">
          <div className="min-h-[280px] rounded-2xl bg-secondary p-8 shadow-sm sm:p-12">
            <Quote className="h-10 w-10 text-crimson/30" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <div className="mt-2 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-crimson text-crimson"
                    />
                  ))}
                </div>
                <p className="mt-5 text-lg leading-relaxed text-foreground/90">
                  {active.quote}
                </p>
                <div className="mt-6">
                  <p className="font-bold text-navy">{active.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {active.location}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-navy-foreground transition-transform hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? 'w-8 bg-crimson' : 'w-2.5 bg-crimson/30'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-navy-foreground transition-transform hover:scale-110"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
