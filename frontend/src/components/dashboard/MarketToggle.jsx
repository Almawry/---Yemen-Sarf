import { useMarketStore } from '@/store/marketStore'
import { cn } from '@/lib/utils'

export function MarketToggle({ className }) {
  const { selectedMarket, setSelectedMarket } = useMarketStore()

  return (
    <div className={cn("bg-slate-100 dark:bg-slate-800 p-1 rounded-full flex", className)}>
      <button
        onClick={() => setSelectedMarket('sanaa')}
        className={cn(
          "flex-1 py-2.5 px-4 text-sm font-semibold rounded-full transition-all duration-200",
          selectedMarket === 'sanaa'
            ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm"
            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
        )}
      >
        صنعاء
      </button>
      <button
        onClick={() => setSelectedMarket('aden')}
        className={cn(
          "flex-1 py-2.5 px-4 text-sm font-semibold rounded-full transition-all duration-200",
          selectedMarket === 'aden'
            ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm"
            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
        )}
      >
       عدن
      </button>
    </div>
  )
}
