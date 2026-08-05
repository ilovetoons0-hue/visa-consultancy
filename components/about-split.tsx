'use client'

import { motion } from 'framer-motion'

const points = [
  'Over 20 years of working experience in U.S. immigration and consular visa processing.',
  '7+ years of dedicated visa consultancy for families across the United States.',
  'Hands-on knowledge of the detailed procedures and laws governing Immigrant Visas.',
  'Extensive experience in Non-Immigrant (Visit) Visa and American Citizen Services.',
]

export function AboutSplit() {
  return (
    <section className="grid overflow-hidden lg:grid-cols-2">
      <div className="relative flex items-center bg-navy">
        <div className="absolute left-0 top-0 h-full w-6 bg-crimson sm:w-10" />
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="px-8 py-16 pl-16 sm:px-14 sm:pl-24 lg:py-24"
        >
          <h2 className="text-3xl font-semibold text-navy-foreground text-balance sm:text-4xl">
            A few words about us
          </h2>
          <ul className="mt-8">
            {points.map((p, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
                className="mb-6 flex gap-3 text-navy-foreground/85 leading-relaxed"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                {p}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="relative min-h-[360px]">
        <img
          src="/images/consultation.png"
          alt="A professional immigration consultant in discussion at a desk"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    </section>
  )
}
