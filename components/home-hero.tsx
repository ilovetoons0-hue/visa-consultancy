'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    image: '/images/hero-flag-skyline.png',
    title: 'U.S. Immigration & Visa Experts',
    text: 'Over 20 years of hands-on experience in U.S. immigration and visa processing — dedicated to reuniting American families.',
  },
  {
    image: '/images/services-hero.png',
    title: 'Your Trusted Visa Consultancy',
    text: 'Complete, trusted guidance across immigrant visas, visit visas, U.S. passports and birth certificate services.',
  },
  {
    image: '/images/consultation.png',
    title: 'Guidance You Can Rely On',
    text: 'From petition to interview, we prepare every detail so your case moves forward with confidence.',
  },
]

export function HomeHero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      6000,
    )
    return () => clearInterval(t)
  }, [])

  const go = (dir: number) =>
    setIndex((i) => (i + dir + slides.length) % slides.length)

  const slide = slides[index]

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1 }, scale: { duration: 6, ease: 'linear' } }}
          className="absolute inset-0"
        >
          <img
            src={slide.image || '/placeholder.svg'}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/50 via-navy/25 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="inline-block bg-crimson px-6 py-4 text-4xl font-bold leading-tight text-crimson-foreground text-balance sm:text-5xl md:text-6xl">
                {slide.title}
              </h1>
              <p className="mt-1 inline-block max-w-xl bg-crimson/90 px-6 py-3 text-sm leading-relaxed text-crimson-foreground sm:text-base">
                {slide.text}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-sm font-semibold text-crimson-foreground shadow-lg transition-transform hover:scale-[1.03]"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-background/90 px-7 py-3.5 text-sm font-semibold text-navy shadow-lg backdrop-blur transition-transform hover:scale-[1.03]"
            >
              Our Services
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? 'w-8 bg-crimson' : 'w-2.5 bg-background/70'
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-navy backdrop-blur transition-transform hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-navy backdrop-blur transition-transform hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
