import { DollarSign, Banknote } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { PriceChangeIndicator } from './PriceChangeIndicator'
import { cn, formatNumber } from '@/lib/utils'

export function CurrencyCard({ type, data, className }) {
  const isUSD = type === 'USD'
  const Icon = isUSD ? DollarSign : Banknote
  
  const formatPrice = (price) => {
    if (!price || price === 0) return '---'
    return formatNumber(price)
  }

  return (
    <Card className={cn("p-5 relative overflow-hidden group", className)}>
      <div className={cn(
        "absolute -start-16 -top-16 w-32 h-32 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-50",
        isUSD ? "bg-emerald-400" : "bg-blue-400"
      )} />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-11 h-11 rounded-xl flex items-center justify-center",
              isUSD ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-blue-100 dark:bg-blue-900/30"
            )}>
              <Icon className={cn("w-5 h-5", isUSD ? "text-emerald-600" : "text-blue-600")} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">
                {isUSD ? 'الدولار الأمريكي' : 'الريال السعودي'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {type === 'USD' ? 'USD' : 'SAR'}
              </p>
            </div>
          </div>
          <PriceChangeIndicator change={data?.trend || 'stable'} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">شراء</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {formatPrice(data?.buy)}
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">بيع</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {formatPrice(data?.sell)}
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
