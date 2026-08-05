import { Globe, Plane, FileText } from 'lucide-react'
import type { Service } from '@/lib/services-data'

export function ServiceIcon({ icon }: { icon: Service['icon'] }) {
  const common = 'h-8 w-8 text-crimson'
  if (icon === 'passport') return <Plane className={common} />
  if (icon === 'documents') return <FileText className={common} />
  return <Globe className={common} />
}
