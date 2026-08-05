'use client'

import { motion } from 'framer-motion'

export function PageHero({
  title,
  subtitle,
  image,
  align = 'left',
}: {
  title: string
  subtitle?: string
  image: string
  align?: 'left' | 'center'
}) {
  return (
    <section className="relative flex min-h-[62vh] items-center overflow-hidden pt-20">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={image || '/placeholder.svg'}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/25" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
          <motion.h1
            initial={{ opacity: 0, x: align === 'center' ? 0 : -40, y: align === 'center' ? 30 : 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block bg-crimson px-6 py-4 text-3xl font-bold leading-tight text-crimson-foreground text-balance sm:text-4xl md:text-5xl"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
              className="mt-1 inline-block bg-crimson/90 px-6 py-3 text-sm leading-relaxed text-crimson-foreground sm:text-base"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  )
}
