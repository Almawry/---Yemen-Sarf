import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PriceChangeIndicator({ change, className }) {
  const getConfig = () => {
    switch (change) {
      case 'up':
        return {
          icon: TrendingUp,
          color: 'text-emerald-500',
          bg: 'bg-emerald-50 dark:bg-emerald-950',
          text: 'صعود',
        }
      case 'down':
        return {
          icon: TrendingDown,
          color: 'text-red-500',
          bg: 'bg-red-50 dark:bg-red-950',
          text: 'هبوط',
        }
      default:
        return {
          icon: Minus,
          color: 'text-slate-400',
          bg: 'bg-slate-50 dark:bg-slate-800',
          text: 'مستقر',
        }
    }
  }

  const config = getConfig()
  const Icon = config.icon

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
        config.bg,
        config.color,
        className
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      <span>{config.text}</span>
    </div>
  )
}
