<!DOCTYPE html>
<html lang="ar" dir="rtl" class="">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>بورصة اليمن | أسعار الصرف والذهب</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>

    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: { sans: ['Cairo', 'sans-serif'] },
                    colors: {
                        brand: {
                            primary: '#10b981',
                            secondary: '#0f172a',
                            gold: '#d4af37'
                        }
                    }
                }
            }
        }
    </script>

    <style>
        .glass {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .dark .glass {
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .gold-card {
            background: linear-gradient(135deg, #fdf6d2 0%, #d4af37 100%);
        }
        .dark .gold-card {
            background: linear-gradient(135deg, #1e1b10 0%, #8a6a1c 100%);
        }
    </style>
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="bg-[#f8fafc] text-slate-900 dark:bg-[#020617] dark:text-slate-100 min-h-screen pb-24 font-sans transition-colors duration-300">

    <!-- TOP HEADER -->
    <div class="fixed top-0 inset-x-0 z-50">
        <div class="bg-brand-secondary text-white py-2 px-4 flex justify-between items-center text-[11px] font-bold">
            <div class="flex items-center gap-2">
                <span class="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                <span>تحديث مباشر</span>
            </div>
            <div class="flex items-center gap-2">
                <i data-lucide="clock" class="w-3 h-3 text-emerald-400"></i>
                <span>آخر تحديث:</span>
                <span id="headerUpdateTime" class="text-emerald-400">{{ $data['last_update'] }}</span>
            </div>
        </div>

        <header class="glass px-4 py-4 flex justify-between items-center shadow-sm border-b border-slate-200/50 dark:border-slate-800/50">
            <div class="flex items-center gap-2">
                <div class="bg-emerald-500 p-1.5 rounded-lg">
                    <i data-lucide="bar-chart-3" class="text-white w-5 h-5"></i>
                </div>
                <h1 class="text-xl font-black tracking-tight">بورصة اليمن</h1>
            </div>
            <button id="themeToggle" class="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <i data-lucide="moon" class="w-5 h-5 dark:hidden"></i>
                <i data-lucide="sun" class="w-5 h-5 hidden dark:block"></i>
            </button>
        </header>
    </div>

    <!-- CONTENT -->
    <main class="pt-28 max-w-md mx-auto px-4 space-y-6">

        <!-- MARKET SWITCHER -->
        <div class="bg-white dark:bg-slate-900 p-1 rounded-2xl flex shadow-sm border border-slate-200 dark:border-slate-800">
            <button id="btn-sanaa" onclick="setRegion('sanaa')" class="flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300">صنعاء</button>
            <button id="btn-aden" onclick="setRegion('aden')" class="flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300">عدن</button>
        </div>

        <!-- CURRENCIES -->
        <div class="grid gap-4">
            <!-- USD -->
            <div class="glass p-5 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800 relative overflow-hidden">
                <div class="flex justify-between items-center mb-4">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                            <i data-lucide="dollar-sign" class="w-5 h-5 text-emerald-600"></i>
                        </div>
                        <span class="font-bold text-lg">الدولار الأمريكي</span>
                    </div>
                    <div id="usd-badge" class="px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-[10px] font-black text-emerald-600">USD</div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-white/50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                        <p class="text-[11px] text-slate-500 mb-1">شراء</p>
                        <div class="text-2xl font-black" id="usd-buy">0</div>
                    </div>
                    <div class="bg-white/50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                        <p class="text-[11px] text-slate-500 mb-1">بيع</p>
                        <div class="text-2xl font-black" id="usd-sell">0</div>
                    </div>
                </div>
            </div>

            <!-- Saudi -->
            <div class="glass p-5 rounded-[2rem] shadow-sm border border-slate-200 dark:border-slate-800 relative overflow-hidden">
                <div class="flex justify-between items-center mb-4">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                            <i data-lucide="banknote" class="w-5 h-5 text-blue-600"></i>
                        </div>
                        <span class="font-bold text-lg">الريال السعودي</span>
                    </div>
                    <div class="px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-[10px] font-black text-blue-600">SAR</div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-white/50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                        <p class="text-[11px] text-slate-500 mb-1">شراء</p>
                        <div class="text-2xl font-black" id="sar-buy">0</div>
                    </div>
                    <div class="bg-white/50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                        <p class="text-[11px] text-slate-500 mb-1">بيع</p>
                        <div class="text-2xl font-black" id="sar-sell">0</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- GOLD DASHBOARD -->
        <div class="glass p-6 rounded-[2.5rem] shadow-lg border border-slate-200 dark:border-slate-800 mt-8">
            <div class="flex items-center gap-3 mb-6">
                <div class="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                    <i data-lucide="gem" class="w-5 h-5 text-amber-600"></i>
                </div>
                <h2 class="text-xl font-black tracking-tight">أسعار الذهب (للجرام)</h2>
            </div>

            <div class="space-y-4">
                <!-- 21K -->
                <div class="p-5 rounded-3xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
                    <div class="flex justify-between items-center mb-4">
                        <span class="font-bold text-amber-700 dark:text-amber-400">ذهب عيار 21</span>
                        <span class="text-[10px] bg-amber-100 dark:bg-amber-900/50 px-2 py-0.5 rounded-full text-amber-800 dark:text-amber-200 font-bold">الأكثر طلباً</span>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div class="text-center">
                            <p class="text-[10px] text-slate-500 mb-1">شراء</p>
                            <div class="text-xl font-black text-amber-600" id="gold-21-buy">0</div>
                        </div>
                        <div class="text-center border-r border-amber-200 dark:border-amber-800">
                            <p class="text-[10px] text-slate-500 mb-1">بيع</p>
                            <div class="text-xl font-black text-amber-600" id="gold-21-sell">0</div>
                        </div>
                    </div>
                </div>

                <!-- 18K -->
                <div class="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-700">
                    <div class="flex justify-between items-center mb-4">
                        <span class="font-bold">ذهب عيار 18</span>
                        <span class="text-[10px] opacity-50 font-bold">أسعار محلية</span>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div class="text-center">
                            <p class="text-[10px] text-slate-500 mb-1">شراء</p>
                            <div class="text-xl font-black" id="gold-18-buy">0</div>
                        </div>
                        <div class="text-center border-r border-slate-200 dark:border-slate-700">
                            <p class="text-[10px] text-slate-500 mb-1">بيع</p>
                            <div class="text-xl font-black" id="gold-18-sell">0</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- CALCULATOR -->
        <div class="p-6 bg-slate-100 dark:bg-slate-900 rounded-[2.5rem] mt-8">
            <div class="flex items-center gap-2 mb-4">
                <i data-lucide="calculator" class="w-4 h-4 text-emerald-500"></i>
                <h3 class="font-bold">المقارنة السريعة</h3>
            </div>
            <div class="flex gap-2 mb-4">
                <select id="calcCurrency" class="w-1/3 p-3 bg-white dark:bg-slate-800 rounded-2xl font-bold border-none outline-none">
                    <option value="usd">USD</option>
                    <option value="sar">SAR</option>
                </select>
                <input type="number" id="calcAmount" value="100" class="w-2/3 p-3 bg-white dark:bg-slate-800 rounded-2xl font-black text-left border-none outline-none" dir="ltr">
            </div>
            <div class="grid grid-cols-2 gap-4 bg-white/40 dark:bg-black/20 p-4 rounded-3xl">
                <div class="text-center">
                    <p class="text-[10px] font-bold text-slate-500">صنعاء</p>
                    <div id="calcResultSanaa" class="text-lg font-black text-emerald-600">0</div>
                </div>
                <div class="text-center border-r border-slate-200 dark:border-slate-700">
                    <p class="text-[10px] font-bold text-slate-500">عدن</p>
                    <div id="calcResultAden" class="text-lg font-black text-emerald-600">0</div>
                </div>
            </div>
        </div>
    </main>

    <!-- BOTTOM NAV -->
    <nav class="fixed bottom-0 inset-x-0 glass border-t border-slate-200/50 dark:border-slate-800/50 pb-8 pt-3 px-10 flex justify-between items-center z-50 rounded-t-[2.5rem]">
        <button class="flex flex-col items-center gap-1 text-emerald-600">
            <i data-lucide="home" class="w-6 h-6"></i>
            <span class="text-[10px] font-bold">الرئيسية</span>
        </button>
        <button onclick="fetchNewPrices()" class="flex flex-col items-center gap-1 text-slate-400 group">
            <div id="refreshBtn" class="transition-transform duration-500">
                <i data-lucide="refresh-cw" class="w-6 h-6"></i>
            </div>
            <span class="text-[10px] font-bold">تحديث</span>
        </button>
    </nav>

    <script>
        let appData = @json($data);
        let currentRegion = 'sanaa';

        lucide.createIcons();

        function formatVal(n) { return new Intl.NumberFormat('ar-YE').format(Math.round(n || 0)); }

        function updateUI() {
            const region = appData[currentRegion];
            
            // Currencies
            document.getElementById('usd-buy').innerText = formatVal(region.usd.buy);
            document.getElementById('usd-sell').innerText = formatVal(region.usd.sell);
            document.getElementById('sar-buy').innerText = formatVal(region.sar.buy);
            document.getElementById('sar-sell').innerText = formatVal(region.sar.sell);

            // Gold (Buy/Sell)
            document.getElementById('gold-21-buy').innerText = formatVal(appData.gold.k21.buy);
            document.getElementById('gold-21-sell').innerText = formatVal(appData.gold.k21.sell);
            document.getElementById('gold-18-buy').innerText = formatVal(appData.gold.k18.buy);
            document.getElementById('gold-18-sell').innerText = formatVal(appData.gold.k18.sell);

            // Time
            document.getElementById('headerUpdateTime').innerText = appData.last_update;

            // Buttons
            const activeBtn = "flex-1 py-3 text-sm font-bold rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 transform scale-100";
            const inactiveBtn = "flex-1 py-3 text-sm font-bold text-slate-400 transform scale-95";
            
            document.getElementById('btn-sanaa').className = currentRegion === 'sanaa' ? activeBtn : inactiveBtn;
            document.getElementById('btn-aden').className = currentRegion === 'aden' ? activeBtn : inactiveBtn;
            
            calc();
        }

        function setRegion(r) { currentRegion = r; updateUI(); }

        function calc() {
            const amt = parseFloat(document.getElementById('calcAmount').value) || 0;
            const cur = document.getElementById('calcCurrency').value;
            document.getElementById('calcResultSanaa').innerText = formatVal(amt * appData.sanaa[cur].buy);
            document.getElementById('calcResultAden').innerText = formatVal(amt * appData.aden[cur].buy);
        }

        async function fetchNewPrices() {
            const btn = document.getElementById('refreshBtn');
            btn.classList.add('rotate-180');
            try {
                const res = await fetch('/api/prices');
                appData = await res.json();
                updateUI();
            } catch (e) { console.error(e); }
            setTimeout(() => btn.classList.remove('rotate-180'), 500);
        }

        document.getElementById('calcAmount').addEventListener('input', calc);
        document.getElementById('calcCurrency').addEventListener('change', calc);
        document.getElementById('themeToggle').addEventListener('click', () => document.documentElement.classList.toggle('dark'));

        window.onload = updateUI;
    </script>
</body>
</html>
