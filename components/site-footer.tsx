import Link from 'next/link'
import { Phone, MapPin, Clock } from 'lucide-react'
import { Logo } from '@/components/logo'

const socials = [
  {
    label: 'Facebook',
    path: 'M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.14 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.8 8.44-4.94 8.44-9.94Z',
  },
  {
    label: 'Instagram',
    path: 'M12 2c2.72 0 3.06.01 4.12.06 1.07.05 1.79.22 2.43.47.66.26 1.22.6 1.77 1.15.55.55.89 1.11 1.15 1.77.25.64.42 1.36.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.07-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.77c-.55.55-1.11.89-1.77 1.15-.64.25-1.36.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.07-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.64-.42-1.36-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.07.22-1.79.47-2.43.26-.66.6-1.22 1.15-1.77.55-.55 1.11-.89 1.77-1.15.64-.25 1.36-.42 2.43-.47C8.94 2.01 9.28 2 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.25a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5ZM17.5 5.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z',
  },
  {
    label: 'LinkedIn',
    path: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18.34V10.5H5.67v7.84h2.67ZM7 9.28a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1Zm11.34 9.06v-4.3c0-2.3-1.23-3.37-2.87-3.37-1.32 0-1.91.73-2.24 1.24V10.5h-2.67v7.84h2.67v-4.16c0-.22.02-.44.08-.6.18-.44.58-.9 1.26-.9.89 0 1.24.68 1.24 1.67v3.99h2.67Z',
  },
]

function SocialIcon({ path, label }: { path: string; label: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true" role="img" aria-label={label}>
      <path d={path} />
    </svg>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-5 text-sm leading-relaxed text-navy-foreground/70">
              Trusted U.S. immigration and visa consultancy helping American
              families reunite with their loved ones.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-crimson text-crimson-foreground transition-transform hover:scale-110"
                  aria-label={s.label}
                >
                  <SocialIcon path={s.path} label={s.label} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-crimson">
              Opening Hours
            </h3>
            <div className="mt-5 flex items-start gap-3 text-sm text-navy-foreground/80">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
              <div>
                <p>Monday – Friday</p>
                <p className="text-navy-foreground/60">9:00 AM to 6:00 PM (EST)</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-crimson">
              Address
            </h3>
            <div className="mt-5 flex items-start gap-3 text-sm text-navy-foreground/80">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
              <div>
                <p>1250 Connecticut Ave NW</p>
                <p className="text-navy-foreground/60">Washington, DC 20036, USA</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-crimson">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Services', href: '/services' },
                { label: 'Contact', href: '/contact' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-navy-foreground/80 transition-colors hover:text-crimson"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-navy-foreground/15 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-navy-foreground/60">
            © {new Date().getFullYear()} MyVisaConsultancy.com. All rights reserved.
          </p>
          <a
            href="tel:+18005550188"
            className="flex items-center gap-2 text-sm font-semibold text-navy-foreground"
          >
            <Phone className="h-4 w-4 text-crimson" />
            Have a question? Call (800) 555-0188
          </a>
        </div>
      </div>
    </footer>
  )
}
