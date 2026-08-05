'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Send } from 'lucide-react'

const services = [
  'Immigrant Visa Services',
  'Visit Visa (Non-Immigrant)',
  'U.S. Passport & Birth Certificate',
  'General Enquiry',
]

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const fieldClass =
    'w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-crimson focus:ring-2 focus:ring-crimson/20'

  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-navy">Send us a message</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Tell us about your case and we&apos;ll get back to you within one
        business day.
      </p>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 flex flex-col items-center rounded-xl bg-crimson/5 px-6 py-12 text-center"
          >
            <CheckCircle className="h-14 w-14 text-crimson" />
            <h3 className="mt-4 text-xl font-bold text-navy">Thank you!</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Your message has been received. One of our immigration
              consultants will reach out to you shortly.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 rounded-full bg-crimson px-6 py-2.5 text-sm font-semibold text-crimson-foreground"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="mt-6 grid gap-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
                  Full Name
                </label>
                <input id="name" name="name" required className={fieldClass} placeholder="Jane Doe" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
                  Email
                </label>
                <input id="email" name="email" type="email" required className={fieldClass} placeholder="jane@email.com" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
                  Phone
                </label>
                <input id="phone" name="phone" type="tel" className={fieldClass} placeholder="(555) 000-0000" />
              </div>
              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-navy">
                  Service of Interest
                </label>
                <select id="service" name="service" className={fieldClass} defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className={fieldClass}
                placeholder="Tell us about your immigration case…"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-sm font-semibold text-crimson-foreground shadow-sm"
            >
              Send Message
              <Send className="h-4 w-4" />
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
