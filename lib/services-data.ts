export type Service = {
  slug: string
  icon: 'globe-hand' | 'passport' | 'documents'
  title: string
  short: string
  description: string
  points: string[]
}

export const services: Service[] = [
  {
    slug: 'immigrant-visa',
    icon: 'globe-hand',
    title: 'Immigrant Visa Services',
    short: 'Providing complete, trusted guidance regarding all categories of Immigrant Visas.',
    description:
      'We provide complete, trusted guidance across every category of U.S. Immigrant Visa — from family-based petitions to employment-based green cards. We prepare and review your paperwork end-to-end so nothing is missed.',
    points: [
      'Family-based petitions (I-130) for spouses, parents, children & siblings',
      'Fiancé(e) K-1 visa filing and guidance',
      'Employment-based immigrant visa support',
      'Document review, translation guidance & interview preparation',
    ],
  },
  {
    slug: 'visit-visa',
    icon: 'passport',
    title: 'Visit Visas (Non-Immigrant)',
    short: 'Provide visit visa advice and filing services / appointment scheduling.',
    description:
      'Whether your relatives are visiting for a wedding, graduation, or a family reunion, we advise on the full non-immigrant (visit) visa process and handle filing and appointment scheduling on your behalf.',
    points: [
      'B-1 / B-2 visitor visa advice and application filing',
      'DS-160 preparation and appointment scheduling',
      'Invitation letter and supporting-document guidance',
      'Interview coaching to maximize approval odds',
    ],
  },
  {
    slug: 'passport-crba',
    icon: 'documents',
    title: 'U.S. Passport & Birth Certificate',
    short: 'Complete guidance & paperwork for filing U.S. Passport and CRBA applications & appointments.',
    description:
      'Complete guidance and paperwork support for U.S. Passport applications and Consular Reports of Birth Abroad (CRBA). We make sure your American Citizen Services filings are accurate and appointment-ready.',
    points: [
      'U.S. Passport (new & renewal) application support',
      'Consular Report of Birth Abroad (CRBA) filing',
      'American Citizen Services appointment scheduling',
      'Document checklists and error-free form preparation',
    ],
  },
]
