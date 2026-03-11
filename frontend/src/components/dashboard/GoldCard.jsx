import { Gem } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn, formatNumber } from '@/lib/utils'

export function GoldCard({ goldData, className }) {
  const goldTypes = [
    { key: 'k24', karat: '24K', label: 'عيار 24', sublabel: 'للسبائك' },
    { key: 'k21', karat: '21K', label: 'عيار 21', sublabel: 'الأكثر طلباً', highlight: true },
    { key: 'k18', karat: '18K', label: 'عيار 18', sublabel: 'للمجوهرات' },
  ]

  return (
    <Card className={cn("gold-gradient p-5 rounded-2xl shadow-xl shadow-yellow-500/10 border border-yellow-400/20", className)}>
      <div className="absolute inset-0 bg-white/10 dark:bg-black/10 mix-blend-overlay pointer-events-none" />
      <div className="absolute -top-8 -end-8 w-24 h-24 bg-yellow-300/30 rounded-full blur-2xl" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-white/30 dark:bg-black/20 backdrop-blur flex items-center justify-center">
            <Gem className="w-5 h-5 text-yellow-800 dark:text-yellow-200" />
          </div>
          <div>
            <h3 className="font-black text-yellow-900 dark:text-yellow-100">أسعار الذهب</h3>
            <p className="text-xs text-yellow-800/70 dark:text-yellow-200/70 font-medium">
              ريال يمني للجرام
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {goldTypes.map(({ key, karat, label, sublabel, highlight }) => (
            <div
              key={key}
              className={cn(
                "flex items-center justify-between rounded-xl p-3 border",
                highlight
                  ? "bg-white/30 dark:bg-black/30 border-yellow-400/30"
                  : "bg-white/20 dark:bg-black/20 border-white/10"
              )}
            >
              <div className="flex items-center gap-2">
                <span className="bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 text-[10px] font-black px-2 py-0.5 rounded-full">
                  {karat}
                </span>
                <div>
                  <p className="text-sm font-bold text-yellow-900 dark:text-yellow-100">{label}</p>
                  <p className="text-[10px] text-yellow-800/70 dark:text-yellow-200/70">{sublabel}</p>
                </div>
              </div>
              <p className="text-lg font-black text-yellow-900 dark:text-yellow-100">
                {goldData?.[key]?.buy ? formatNumber(goldData[key].buy) : '---'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
