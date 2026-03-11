<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Rate extends Model
{
    use HasFactory;

    protected $fillable = ['currency_id', 'market_id', 'buy_price', 'sell_price', 'last_updated'];

    // هذا هو السطر المضاف لتحويل النص إلى تاريخ
    protected $casts = [
        'last_updated' => 'datetime',
    ];

    public function currency()
    {
        return $this->belongsTo(Currency::class);
    }

    public function market()
    {
        return $this->belongsTo(Market::class);
    }
}