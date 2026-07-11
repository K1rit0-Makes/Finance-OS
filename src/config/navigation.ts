import {
  ChartPie,
  HandCoins,
  LayoutDashboard,
  Lightbulb,
  ReceiptText,
  Settings,
  Target,
  TrendingUp,
  WalletCards,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavigationItem = {
  label: string
  path: string
  icon: LucideIcon
}

export const primaryNavigation: NavigationItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Transactions', path: '/transactions', icon: ReceiptText },
  { label: 'Accounts', path: '/accounts', icon: WalletCards },
  { label: 'Receivables', path: '/receivables', icon: HandCoins },
  { label: 'Investments', path: '/investments', icon: TrendingUp },
  { label: 'Reports', path: '/reports', icon: ChartPie },
  { label: 'Insights', path: '/insights', icon: Lightbulb },
  { label: 'Goals', path: '/goals', icon: Target },
  { label: 'Settings', path: '/settings', icon: Settings },
]

export const mobileNavigation: NavigationItem[] = [
  primaryNavigation[0],
  { label: 'Add', path: '/transactions/quick-add', icon: ReceiptText },
  primaryNavigation[1],
  primaryNavigation[6],
  primaryNavigation[5],
]
