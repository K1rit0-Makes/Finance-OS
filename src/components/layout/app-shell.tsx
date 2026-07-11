import { Menu } from 'lucide-react'
import { Outlet } from 'react-router-dom'

import { MobileNav } from '@/components/layout/mobile-nav'
import { SidebarNav } from '@/components/layout/sidebar-nav'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { Button } from '@/components/ui/button'
import { cn } from '@/components/ui/utils'
import { APP_NAME } from '@/config/constants'
import { useUiStore } from '@/store/ui-store'

export function AppShell() {
  const isSidebarCollapsed = useUiStore((state) => state.isSidebarCollapsed)
  const toggleSidebar = useUiStore((state) => state.toggleSidebar)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-30 hidden border-r border-border bg-sidebar transition-[width] md:block',
          isSidebarCollapsed ? 'w-20' : 'w-64',
        )}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <span
            className={cn(
              'font-semibold tracking-tight',
              isSidebarCollapsed && 'sr-only',
            )}
          >
            {APP_NAME}
          </span>
          <Button
            aria-label="Toggle sidebar"
            onClick={toggleSidebar}
            size="icon"
            type="button"
            variant="ghost"
          >
            <Menu aria-hidden="true" size={18} />
          </Button>
        </div>
        <SidebarNav />
      </aside>

      <div
        className={cn(
          'min-h-screen transition-[padding]',
          isSidebarCollapsed ? 'md:pl-20' : 'md:pl-64',
        )}
      >
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur">
          <div className="font-semibold md:hidden">{APP_NAME}</div>
          <div className="hidden text-sm text-muted-foreground md:block">
            Personal finance operating system
          </div>
          <ThemeToggle />
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 pb-24 sm:px-6 lg:px-8 md:pb-8">
          <Outlet />
        </main>
      </div>

      <MobileNav />
    </div>
  )
}
