import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { ServicesDetail } from '@/components/services-detail'
import { Stats } from '@/components/stats'
import { CtaBanner } from '@/components/cta-banner'

export const metadata: Metadata = {
  title: 'Our Services — MyVisaConsultancy.com',
  description:
    'Immigrant visa services, non-immigrant (visit) visas, and U.S. passport & birth certificate (CRBA) guidance for American citizens and their families.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Consultancy Services"
        subtitle="Over 20 years of working experience in U.S. immigration and consular visa processing, and 7+ years of dedicated visa consultancy experience."
        image="/images/services-hero.png"
      />
      <ServicesDetail />
      <Stats />
      <CtaBanner />
    </>
  )
}
