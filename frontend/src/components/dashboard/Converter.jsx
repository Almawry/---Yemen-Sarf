import { useState, useEffect } from 'react'
import { Calculator, ArrowRightLeft } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { useMarketStore } from '@/store/marketStore'
import { cn, formatNumber } from '@/lib/utils'

export function Converter({ prices, className }) {
  const [amount, setAmount] = useState(100)
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('YER')
  const { selectedMarket } = useMarketStore()

  const getRate = (currency) => {
    if (!prices?.[selectedMarket]?.[currency.toLowerCase()]) return 0
    return prices[selectedMarket][currency.toLowerCase()].buy
  }

  const convert = () => {
    const rate = getRate(fromCurrency)
    return amount * rate
  }

  useEffect(() => {
    const handleInput = () => {
      const rate = getRate(fromCurrency)
      setAmount((prev) => prev)
    }
    handleInput()
  }, [selectedMarket, fromCurrency, prices])

  return (
    <Card className={cn("p-5", className)}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
          <Calculator className="w-4 h-4 text-emerald-600" />
        </div>
        <h3 className="font-bold">حاسبة التحويل</h3>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-2 block">
              من
            </label>
            <Select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
              <option value="USD">USD</option>
              <option value="SAR">SAR</option>
            </Select>
          </div>
          
          <div className="flex items-end justify-center pb-1">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <ArrowRightLeft className="w-4 h-4 text-slate-500" />
            </div>
          </div>
          
          <div>
            <label className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-2 block">
              إلى
            </label>
            <Select value={toCurrency} disabled>
              <option value="YER">ر.ي</option>
            </Select>
          </div>
        </div>

        <div>
          <label className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-2 block">
            المبلغ
          </label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="text-left font-bold text-lg"
            dir="ltr"
          />
        </div>

        <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-xl p-4 border border-emerald-100 dark:border-emerald-900">
          <p className="text-xs text-center text-slate-500 dark:text-slate-400 mb-2">
            النتيجة في {selectedMarket === 'sanaa' ? 'صنعاء' : 'عدن'}
          </p>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 text-center">
            {formatNumber(convert())} ر.ي
          </p>
        </div>
      </div>
    </Card>
  )
}
