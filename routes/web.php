<?php

use Illuminate\Support\Facades\Route;
use App\Models\Rate;
use App\Models\GoldPrice;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

use App\Http\Controllers\ExchangeController;

Route::get('/dashboard', [ExchangeController::class, 'index'])->name('exchange.index');
Route::get('/api/prices', [ExchangeController::class, 'getPricesApi']);

Route::get('/', function () {
    // ... rest of code
    $rates = Rate::with(['currency', 'market'])
                ->orderBy('currency_id')
                ->orderBy('market_id')
                ->get();

    // 2. جلب أسعار الذهب (مرتبة حسب العيار)
    $goldPrices = GoldPrice::orderBy('karat', 'desc')->get();

    // 3. جلب وقت آخر تحديث (من أول سجل عملات)
    $lastUpdate = $rates->first()->last_updated ?? now();

    return view('welcome', compact('rates', 'goldPrices', 'lastUpdate'));

    
});