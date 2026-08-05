import { HomeHero } from '@/components/home-hero'
import { WhatWeDo } from '@/components/what-we-do'
import { WhatMakesDifferent } from '@/components/what-makes-different'
import { AboutSplit } from '@/components/about-split'
import { Stats } from '@/components/stats'
import { Testimonials } from '@/components/testimonials'
import { CtaBanner } from '@/components/cta-banner'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhatWeDo />
      <WhatMakesDifferent />
      <AboutSplit />
      <Stats />
      <Testimonials />
      <CtaBanner />
    </>
  )
}
