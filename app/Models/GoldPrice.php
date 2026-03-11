<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GoldPrice extends Model
{
    use HasFactory;

    // تحديد اسم الجدول
    protected $table = 'gold_prices';
    
    // السماح بملء هذه الحقول (هنا كان الخطأ غالباً)
    protected $fillable = [
        'market_id', 
        'karat', 
        'buy_price',  // تأكد من وجود هذا السطر
        'sell_price', // وتأكد من وجود هذا السطر
        'last_updated'
    ];

    // تحويل التاريخ
    protected $casts = [
        'last_updated' => 'datetime',
    ];

    public function market()
    {
        return $this->belongsTo(Market::class);
    }
}