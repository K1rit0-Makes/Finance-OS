import { NavLink } from 'react-router-dom'

import { cn } from '@/components/ui/utils'
import { primaryNavigation } from '@/config/navigation'

export function SidebarNav() {
  return (
    <nav aria-label="Primary navigation" className="space-y-1 px-3">
      {primaryNavigation.map((item) => (
        <NavLink
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
              isActive && 'bg-accent text-accent-foreground',
            )
          }
          end={item.path === '/'}
          key={item.path}
          to={item.path}
        >
          <item.icon aria-hidden="true" size={18} />
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
