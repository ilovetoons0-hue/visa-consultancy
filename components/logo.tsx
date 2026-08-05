import { Plane } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  variant = 'dark',
}: {
  className?: string
  variant?: 'dark' | 'light'
}) {
  const isLight = variant === 'light'
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-md',
          isLight ? 'bg-crimson-foreground/10' : 'bg-crimson',
        )}
      >
        <Plane
          className={cn('h-5 w-5 -rotate-45', isLight ? 'text-crimson-foreground' : 'text-crimson-foreground')}
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-[15px] font-extrabold tracking-tight',
            isLight ? 'text-navy-foreground' : 'text-navy',
          )}
        >
          MYVISA<span className="text-crimson">CONSULTANCY</span>
        </span>
        <span
          className={cn(
            'text-[9px] font-semibold uppercase tracking-[0.32em]',
            isLight ? 'text-navy-foreground/70' : 'text-muted-foreground',
          )}
        >
          U.S. Immigration Experts
        </span>
      </span>
    </span>
  )
}
