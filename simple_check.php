<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$kernel->handle(Illuminate\Http\Request::capture());

$columns = \Schema::getColumnListing('rate_history');
echo "Columns of rate_history: " . implode(', ', $columns) . PHP_EOL;

$latest = \DB::table('rate_history')->orderBy('id', 'desc')->first();
if ($latest) {
    echo "Latest Entry ID: " . $latest->id . PHP_EOL;
    foreach($latest as $key => $val) {
        echo "$key: $val" . PHP_EOL;
    }
} else {
    echo "No entries found in rate_history." . PHP_EOL;
}
