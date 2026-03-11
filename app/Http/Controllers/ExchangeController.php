<?php

namespace App\Http\Controllers;

use App\Models\Rate;
use App\Models\GoldPrice;
use Illuminate\Http\Request;

class ExchangeController extends Controller
{
    /**
     * Display the exchange dashboard with real database data.
     */
    public function index()
    {
        return view('exchange', ['data' => $this->getMappedPrices()]);
    }

    /**
     * API for real-time updates.
     */
    public function getPricesApi()
    {
        return response()->json($this->getMappedPrices());
    }

    /**
     * Helper to fetch and format data from models.
     */
    private function getMappedPrices()
    {
        // 1. Fetch Currency Rates
        $rates = Rate::with(['currency', 'market'])->get();
        
        // 2. Fetch Gold Prices (Assuming they might vary by market or just overall)
        $goldPrices = GoldPrice::orderBy('karat', 'desc')->get();

        // Standard structure with fallbacks to avoid UI breaks if DB is empty
        $data = [
            'sanaa' => [
                'usd' => ['buy' => 0, 'sell' => 0, 'trend' => 'stable'],
                'sar' => ['buy' => 0, 'sell' => 0, 'trend' => 'stable']
            ],
            'aden' => [
                'usd' => ['buy' => 0, 'sell' => 0, 'trend' => 'stable'],
                'sar' => ['buy' => 0, 'sell' => 0, 'trend' => 'stable']
            ],
            'gold' => [
                'k21' => ['buy' => 0, 'sell' => 0],
                'k18' => ['buy' => 0, 'sell' => 0]
            ],
            'last_update' => '00:00'
        ];

        $latestTimestamp = null;

        // Map Currency Rates
        foreach ($rates as $rate) {
            $marketKey = ($rate->market->name_ar == 'صنعاء' || $rate->market->id == 1) ? 'sanaa' : 'aden';
            $currencyKey = strtolower($rate->currency->code); // usd or sar
            
            if (isset($data[$marketKey][$currencyKey])) {
                $data[$marketKey][$currencyKey]['buy'] = $rate->buy_price;
                $data[$marketKey][$currencyKey]['sell'] = $rate->sell_price;
                // Trend is usually calculated based on previous data, defaulting to stable for now
                $data[$marketKey][$currencyKey]['trend'] = 'stable'; 
            }
            
            // Track the latest update across all rates
            if ($rate->last_updated) {
                if ($latestTimestamp === null || $rate->last_updated > $latestTimestamp) {
                    $latestTimestamp = $rate->last_updated;
                }
            }
        }

        if ($latestTimestamp) {
            // إضافة 3 ساعات لتوقيت غرينتش (توقيت اليمن) في حال كان الخادم يعمل بتوقيت UTC
            // ولكن بما أننا نستخدم التوقيت المسجل، سنعرضه كما هو ونضيف A للتوضيح
            $data['last_update'] = $latestTimestamp->format('h:i A');
        }

        // Map Gold Prices
        foreach ($goldPrices as $gold) {
            $key = 'k' . $gold->karat;
            if (isset($data['gold'][$key])) {
                $data['gold'][$key]['buy'] = $gold->buy_price;
                $data['gold'][$key]['sell'] = $gold->sell_price;
            }
            
            // تحقق أيضاً من تحديثات الذهب في الوقت الإجمالي
            if ($gold->last_updated) {
                if ($latestTimestamp === null || $gold->last_updated > $latestTimestamp) {
                    $latestTimestamp = $gold->last_updated;
                }
            }
        }

        // تحديث الوقت النهائي بعد فحص العملات والذهب معاً
        if ($latestTimestamp) {
            $data['last_update'] = $latestTimestamp->format('h:i A');
        }

        return $data;
    }
}
