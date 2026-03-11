<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>أسعار الصرف والذهب في اليمن</title>
    <!-- Bootstrap 5 RTL -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css">
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Tajawal', sans-serif;
            background-color: #f0f2f5;
        }
        .hero-section {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            padding: 40px 0;
            margin-bottom: 30px;
            border-radius: 0 0 30px 30px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        .card {
            border: none;
            border-radius: 15px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            transition: transform 0.2s;
            margin-bottom: 20px;
            overflow: hidden;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 15px rgba(0,0,0,0.1);
        }
        .card-header {
            border-bottom: none;
            padding: 15px 20px;
        }
        .card-body {
            padding: 20px;
        }
        .currency-icon {
            font-size: 2rem;
            margin-left: 10px;
        }
        .price-box {
            background-color: #f8f9fa;
            border-radius: 10px;
            padding: 15px;
            text-align: center;
        }
        .price-label {
            font-size: 0.9rem;
            color: #6c757d;
            margin-bottom: 5px;
        }
        .price-value {
            font-size: 1.5rem;
            font-weight: 700;
            color: #333;
        }
        .text-buy { color: #28a745; }
        .text-sell { color: #dc3545; }
        
        .gold-card .card-header { background-color: #fff3cd; color: #856404; }
        .usd-card .card-header { background-color: #e7f1ff; color: #004085; }
        .sar-card .card-header { background-color: #e2e3e5; color: #383d41; }
        
        .badge-market {
            font-size: 0.9rem;
            padding: 5px 10px;
            border-radius: 20px;
        }
        .update-time {
            font-size: 0.85rem;
            opacity: 0.8;
        }
    </style>
</head>
<body>

    <!-- الهيدر -->
    <div class="hero-section text-center">
        <div class="container">
            <h1 class="display-5 fw-bold">💰 تابع أسعار الصرف في اليمن</h1>
            <p class="lead">أسعار السوق السوداء المحدثة لحظياً</p>
            <p class="update-time mt-2">
                <i class="bi bi-clock"></i> آخر تحديث: {{ $lastUpdate->format('Y-m-d h:i A') }}
            </p>
        </div>
    </div>

    <div class="container">
        
        <!-- قسم العملات -->
        <h4 class="mb-3 text-muted fw-bold"><i class="bi bi-cash-stack"></i> أسعار العملات</h4>
        <div class="row">
            @foreach ($rates as $rate)
                <div class="col-md-6 col-lg-3">
                    <!-- تحديد لون البطاقة حسب العملة -->
                    <div class="card {{ $rate->currency->code == 'USD' ? 'usd-card' : 'sar-card' }}">
                        <div class="card-header d-flex justify-content-between align-items-center">
                            <div>
                                <span class="currency-icon">{{ $rate->currency->code == 'USD' ? '💵' : '🇸🇦' }}</span>
                                <span class="fw-bold">{{ $rate->currency->name_ar }}</span>
                            </div>
                            <!-- شارة السوق -->
                            <span class="badge bg-primary badge-market">
                                {{ $rate->market->name_ar }}
                            </span>
                        </div>
                        <div class="card-body">
                            <div class="row g-3">
                                <div class="col-6">
                                    <div class="price-box">
                                        <div class="price-label">سعر الشراء</div>
                                        <div class="price-value text-buy">
                                            {{ number_format($rate->buy_price, 2) }}
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="price-box">
                                        <div class="price-label">سعر البيع</div>
                                        <div class="price-value text-sell">
                                            {{ number_format($rate->sell_price, 2) }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>

        <hr class="my-5">

        <!-- قسم الذهب -->
        <h4 class="mb-3 text-muted fw-bold"><i class="bi bi-gem"></i> أسعار الذهب</h4>
        <div class="row">
            @foreach ($goldPrices as $gold)
                <div class="col-md-6 col-lg-4">
                    <div class="card gold-card">
                        <div class="card-header text-center fw-bold">
                            <span style="font-size: 1.5rem;">🥇</span> ذهب عيار {{ $gold->karat }}
                        </div>
                        <div class="card-body">
                            <div class="row g-3">
                                <div class="col-6">
                                    <div class="price-box">
                                        <div class="price-label">سعر الشراء</div>
                                        <div class="price-value text-buy">
                                            {{ number_format($gold->buy_price) }}
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="price-box">
                                        <div class="price-label">سعر البيع</div>
                                        <div class="price-value text-sell">
                                            {{ number_format($gold->sell_price) }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>

        <!-- الفوتر -->
        <footer class="text-center mt-5 pb-4 text-muted">
            <small>البيانات مسترجعة من مصادر موثوقة © {{ date('Y') }}</small>
        </footer>

    </div>

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>