import { NavLink } from 'react-router-dom'

import { cn } from '@/components/ui/utils'
import { mobileNavigation } from '@/config/navigation'

export function MobileNav() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-2 py-2 backdrop-blur md:hidden"
    >
      <div className="grid grid-cols-5 gap-1">
        {mobileNavigation.map((item) => (
          <NavLink
            className={({ isActive }) =>
              cn(
                'flex min-h-12 flex-col items-center justify-center gap-1 rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors',
                isActive && 'bg-accent text-accent-foreground',
              )
            }
            end={item.path === '/'}
            key={item.path}
            to={item.path}
          >
            <item.icon aria-hidden="true" size={18} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
