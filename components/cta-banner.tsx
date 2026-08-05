'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'

export function CtaBanner() {
  return (
    <section className="bg-crimson">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-14 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl text-2xl font-bold text-crimson-foreground text-balance sm:text-3xl"
        >
          Ready to reunite with your family? Let&apos;s start your case today.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-navy-foreground transition-transform hover:scale-[1.03]"
          >
            Get a Free Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="tel:+18005550188"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-crimson-foreground/40 px-7 py-3.5 text-sm font-semibold text-crimson-foreground transition-colors hover:bg-crimson-foreground/10"
          >
            <Phone className="h-4 w-4" />
            (800) 555-0188
          </a>
        </motion.div>
      </div>
    </section>
  )
}
