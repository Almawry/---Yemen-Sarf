import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart3, 
  ArrowRightLeft, 
  Wallet, 
  Coins, 
  RefreshCw, 
  ExternalLink,
  TrendingUp,
  Clock,
  Gem,
  Info
} from 'lucide-react';
import { motion } from 'framer-motion';
import { usePrices } from '@/hooks/usePrices';
import { useMarketStore } from '@/store/marketStore';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const NewsTicker = ({ prices }) => {
  if (!prices) return null;
  
  const items = [
    { label: 'دولار (صنعاء)', value: prices.sanaa?.usd?.buy },
    { label: 'سعودي (صنعاء)', value: prices.sanaa?.sar?.buy },
    { label: 'دولار (عدن)', value: prices.aden?.usd?.buy },
    { label: 'سعودي (عدن)', value: prices.aden?.sar?.buy },
    { label: 'ذهب 21', value: prices.gold?.k21?.buy },
    { label: 'ذهب 18', value: prices.gold?.k18?.buy },
  ];

  const displayItems = [...items, ...items, ...items];

  return (
    <div className="ticker-container transition-theme">
      <div className="ticker-wrapper">
        {displayItems.map((item, i) => (
          <div key={i} className="ticker-item">
            <span className="text-emerald-500 font-black">•</span>
            <span>{item.label}:</span>
            <span className="text-white font-black">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Mini Sparkline Component (Simulated path for aesthetics)
const Sparkline = ({ seed }) => {
  const points = useMemo(() => {
    const p = [];
    let current = 50;
    for (let i = 0; i <= 10; i++) {
        const volatility = 15;
        current += (Math.sin(i * seed) * volatility);
        p.push(`${i * 10},${current}`);
    }
    return p.join(' ');
  }, [seed]);

  return (
    <div className="absolute inset-0 w-full h-full opacity-20 pointer-events-none overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline
          points={points}
          className="sparkline-path"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};

export function YemenSarf() {
  const { data: prices, isLoading, error, refetch, isRefetching } = usePrices();
  const { selectedMarket, setSelectedMarket } = useMarketStore();
  
  // Calculator State
  const [calcAmount, setCalcAmount] = useState('1');
  const [calcFrom, setCalcFrom] = useState('USD');
  const [calcTo, setCalcTo] = useState('YER');
  
  const currentPrices = useMemo(() => {
    if (!prices) return null;
    return prices[selectedMarket];
  }, [prices, selectedMarket]);

  const goldPrices = useMemo(() => {
    if (!prices) return null;
    return prices.gold;
  }, [prices]);

  const convertedValue = useMemo(() => {
    if (!currentPrices || !calcAmount || isNaN(calcAmount)) return 0;
    
    const amount = parseFloat(calcAmount);
    // Use sell price for calculation as it's more realistic for a "calculator" 
    // or buy if they are converting to Yemen. Let's use buy for simplicity as "how much I get"
    const usdBuy = currentPrices.usd.buy || 0;
    const sarBuy = currentPrices.sar.buy || 0;
    
    if (calcFrom === 'USD' && calcTo === 'YER') return (amount * usdBuy).toLocaleString();
    if (calcFrom === 'SAR' && calcTo === 'YER') return (amount * sarBuy).toLocaleString();
    if (calcFrom === 'YER' && calcTo === 'USD') return (usdBuy > 0 ? (amount / usdBuy).toFixed(2) : 0);
    if (calcFrom === 'YER' && calcTo === 'SAR') return (sarBuy > 0 ? (amount / sarBuy).toFixed(2) : 0);
    
    return amount;
  }, [currentPrices, calcAmount, calcFrom, calcTo]);


  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-slate-950">
        <div className="p-6 text-center premium-glass rounded-3xl max-w-sm w-full">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-900/30 rounded-full flex items-center justify-center">
            <Info className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-bold mb-2">عذراً، حدث خطأ</h2>
          <p className="text-slate-400 mb-6">فشل الاتصال بخادم الأسعار. يرجى التأكد من اتصالك بالإنترنت.</p>
          <Button onClick={() => refetch()} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-6">
            <RefreshCw className="mr-2 h-4 w-4" /> إعادة المحاولة
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-theme duration-500 pb-20 overflow-x-hidden font-sans" dir="rtl">
      <NewsTicker prices={prices} />
      
      {/* Dynamic Grid Overlay */}
      <div className="dynamic-grid"></div>

      {/* Background Ornaments */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] -right-[10%] w-[35%] h-[35%] bg-gold-500/10 blur-[100px] rounded-full"></div>
      </div>

      {/* Navigation / Header */}
      <header className="sticky top-0 z-50 px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="premium-glass rounded-3xl px-5 py-3 flex items-center justify-between border-slate-800/50 transition-theme">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/10 overflow-hidden group hover:rotate-6 transition-all duration-300">
                <img src="/logo.png" alt="Yemen Sarf Logo" className="w-9 h-9 object-contain" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h1 className="text-xl font-black bg-gradient-to-l from-emerald-400 to-emerald-200 bg-clip-text text-transparent leading-relaxed -mb-1">
                  يمن صرف
                </h1>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block">لأسعار العملات والذهب</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => refetch()} 
                disabled={isRefetching}
                className="rounded-2xl"
              >
                <RefreshCw className={cn("w-5 h-5 transition-theme", isRefetching && "animate-spin text-emerald-500")} />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-4 space-y-6">
        {/* Market Selector & Last Update */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between px-2">
          <div className="flex bg-slate-800/50 p-1.5 rounded-2xl w-full md:w-auto transition-theme">
            <button
              onClick={() => setSelectedMarket('sanaa')}
              className={cn(
                "flex-1 md:w-28 py-2.5 rounded-xl text-sm font-bold transition-all duration-300",
                selectedMarket === 'sanaa' 
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                  : "text-slate-500 hover:text-white"
              )}
            >
              صنعاء
            </button>
            <button
              onClick={() => setSelectedMarket('aden')}
              className={cn(
                "flex-1 md:w-28 py-2.5 rounded-xl text-sm font-bold transition-all duration-300",
                selectedMarket === 'aden' 
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                  : "text-slate-500 hover:text-white"
              )}
            >
              عدن
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-slate-400 text-xs font-medium transition-theme">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span>آخر تحديث:</span>
            <span className="text-emerald-500 font-bold">{prices?.last_update || '--:--'}</span>
          </div>
        </div>

        {/* Currency Cards - Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* USD Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="premium-glass rounded-[2.5rem] p-7 relative overflow-hidden group card-hover transition-theme"
          >
            {/* Sparkline Background */}
            <Sparkline seed={123} />
            
            <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:scale-110 transition-transform duration-700">
               <Wallet size={120} />
            </div>
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center transition-theme">
                  <span className="text-xl font-bold text-emerald-400 transition-theme">$</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg transition-theme">الدولار الأمريكي</h3>
                  <span className="text-xs text-slate-500 transition-theme">USD مقابل الريال</span>
                </div>
              </div>
              <div className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-bold flex items-center gap-1 transition-theme">
                <TrendingUp size={12} /> حي الآن
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 transition-theme">
                <span className="text-[10px] text-slate-500 block mb-1 transition-theme">شراء</span>
                <div className="text-3xl font-black text-emerald-400 transition-theme">
                  {isLoading ? '...' : currentPrices?.usd?.buy || '---'}
                </div>
                <span className="text-[10px] opacity-70 transition-theme">ريال يمني</span>
              </div>
              <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 transition-theme">
                <span className="text-[10px] text-slate-500 block mb-1 transition-theme">بيع</span>
                <div className="text-3xl font-black text-slate-200 transition-theme">
                  {isLoading ? '...' : currentPrices?.usd?.sell || '---'}
                </div>
                <span className="text-[10px] opacity-70 transition-theme">ريال يمني</span>
              </div>
            </div>
          </motion.div>

          {/* SAR Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="premium-glass rounded-[2.5rem] p-7 relative overflow-hidden group card-hover transition-theme"
          >
            {/* Sparkline Background */}
            <Sparkline seed={456} />
            
            <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:scale-110 transition-transform duration-700">
               <Coins size={120} />
            </div>
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center transition-theme">
                  <span className="text-xl font-bold text-emerald-400 transition-theme">SR</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg transition-theme">الريال السعودي</h3>
                  <span className="text-xs text-slate-500 transition-theme">SAR مقابل الريال</span>
                </div>
              </div>
              <div className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-bold flex items-center gap-1 transition-theme">
                <TrendingUp size={12} /> حي الآن
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 transition-theme">
                <span className="text-[10px] text-slate-500 block mb-1 transition-theme">شراء</span>
                <div className="text-3xl font-black text-emerald-400 transition-theme">
                  {isLoading ? '...' : currentPrices?.sar?.buy || '---'}
                </div>
                <span className="text-[10px] opacity-70 transition-theme">ريال يمني</span>
              </div>
              <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 transition-theme">
                <span className="text-[10px] text-slate-500 block mb-1 transition-theme">بيع</span>
                <div className="text-3xl font-black text-slate-200 transition-theme">
                  {isLoading ? '...' : currentPrices?.sar?.sell || '---'}
                </div>
                <span className="text-[10px] opacity-70 transition-theme">ريال يمني</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Gold Prices */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-black/20 transition-theme"
        >
          {/* Sparkles Effect */}
          <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
             <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-pulse"></div>
             <div className="absolute top-40 right-20 w-1 h-1 bg-white rounded-full animate-pulse"></div>
             <div className="absolute bottom-20 left-1/2 w-1 h-1 bg-white rounded-full animate-pulse"></div>
          </div>
          
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
              <Gem size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-black">أسعار الذهب</h2>
              <span className="text-xs text-white/80 block font-medium">تحديث فوري لأسعار الذهب في اليمن</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Karat 21 */}
            <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 border border-white/10 group hover:bg-white/15 transition-theme">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold">جرام عيار 21</span>
                <span className="px-2 py-0.5 bg-white/20 rounded-lg text-[10px] font-black uppercase tracking-wider">GOLD 21K</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <span className="text-[10px] opacity-70 block">شراء</span>
                  <div className="text-2xl font-black tracking-tight">{isLoading ? '...' : (goldPrices?.k21?.buy || '---').toLocaleString()}</div>
                </div>
                <div className="w-px h-8 bg-white/20"></div>
                <div className="flex-1">
                  <span className="text-[10px] opacity-70 block">بيع</span>
                  <div className="text-2xl font-black tracking-tight">{isLoading ? '...' : (goldPrices?.k21?.sell || '---').toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Karat 18 */}
            <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 border border-white/10 group hover:bg-white/15 transition-theme">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold">جرام عيار 18</span>
                <span className="px-2 py-0.5 bg-white/20 rounded-lg text-[10px] font-black uppercase tracking-wider">GOLD 18K</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <span className="text-[10px] opacity-70 block">شراء</span>
                  <div className="text-2xl font-black tracking-tight">{isLoading ? '...' : (goldPrices?.k18?.buy || '---').toLocaleString()}</div>
                </div>
                <div className="w-px h-8 bg-white/20"></div>
                <div className="flex-1">
                  <span className="text-[10px] opacity-70 block">بيع</span>
                  <div className="text-2xl font-black tracking-tight">{isLoading ? '...' : (goldPrices?.k18?.sell || '---').toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Currency Calculator */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="premium-glass rounded-[2.5rem] p-8 transition-theme"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-2xl flex items-center justify-center transition-theme">
               <ArrowRightLeft size={20} className="text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold transition-theme">حاسبة العملات</h2>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-500 mb-2 block mr-1 transition-theme">المبلغ</label>
                <input 
                  type="number" 
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(e.target.value)}
                  className="w-full h-14 bg-slate-900 rounded-2xl px-5 font-black text-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-theme border border-transparent border-slate-800"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 mb-2 block mr-1 transition-theme">من عملة</label>
                <div className="relative">
                  <select 
                    value={calcFrom}
                    onChange={(e) => {
                      setCalcFrom(e.target.value);
                      if (e.target.value !== 'YER') setCalcTo('YER');
                    }}
                    className="w-full h-14 bg-slate-900 rounded-2xl px-5 font-bold outline-none appearance-none cursor-pointer transition-theme border border-transparent border-slate-800"
                  >
                    <option value="USD">دولار أمريكي</option>
                    <option value="SAR">ريال سعودي</option>
                    <option value="YER">ريال يمني</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-center -my-3 relative z-10">
              <button 
                onClick={() => {
                  const temp = calcFrom;
                  setCalcFrom(calcTo);
                  setCalcTo(temp);
                }}
                className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-500/40 hover:scale-110 transition-transform active:scale-95"
              >
                <ArrowRightLeft size={18} className="rotate-90" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-500 mb-2 block mr-1 transition-theme">النتيجة تقريباً</label>
                <div className="w-full h-14 bg-emerald-500/10 rounded-2xl px-5 flex items-center font-black text-2xl text-emerald-400 transition-theme border border-transparent border-slate-800">
                  {convertedValue}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 mb-2 block mr-1 transition-theme">إلى عملة</label>
                <div className="relative">
                  <select 
                    value={calcTo}
                    onChange={(e) => {
                      setCalcTo(e.target.value);
                      if (e.target.value !== 'YER') setCalcFrom('YER');
                    }}
                    className="w-full h-14 bg-slate-900 rounded-2xl px-5 font-bold outline-none appearance-none cursor-pointer transition-theme border border-transparent border-slate-800"
                  >
                    <option value="YER">ريال يمني</option>
                    <option value="USD">دولار أمريكي</option>
                    <option value="SAR">ريال سعودي</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Professional Footer */}
      <footer className="mt-20 py-16 px-4 border-t border-slate-800 relative bg-slate-900/10 backdrop-blur-md transition-theme">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="flex items-center justify-center gap-2 opacity-30 mb-2 transition-theme">
            <div className="w-8 h-px bg-slate-400"></div>
            <BarChart3 size={18} />
            <div className="w-8 h-px bg-slate-400"></div>
          </div>
          
          <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed font-medium transition-theme">
            موقع يمن صرف هو منصة متكاملة لمتابعة أسعار صرف العملات والذهب في الأسواق اليمنية لحظة بلحظة وبدقة عالية.
          </p>

          <div className="pt-4">
             <div className="text-[10px] font-black text-slate-400 mb-6 tracking-[0.2em] transition-theme">جميع الحقوق محفوظة © {new Date().getFullYear()}</div>
             <div className="flex items-center justify-center gap-3 flex-wrap">
                <span className="text-slate-500 text-xs font-bold transition-theme">بإشراف المهندس:</span>
                <a 
                  href="https://almawri.netlify.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-5 py-2.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white rounded-2xl transition-all duration-500 shadow-sm hover:shadow-emerald-500/25"
                >
                  <span className="font-black text-sm">محمد عباس الماوري</span>
                  <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
             </div>
          </div>
        </div>
        
        {/* Floating Gradient for footer */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-emerald-500/5 blur-3xl -z-10 rounded-full transition-theme"></div>
      </footer>
    </div>
  );
}
