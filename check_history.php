<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$kernel->handle(Illuminate\Http\Request::capture());

$latest = \DB::table('rate_history')->latest('created_at')->first();
echo "Latest rate_history created_at: " . ($latest ? $latest->created_at : 'None') . PHP_EOL;

$desc = \DB::select('DESCRIBE rate_history');
foreach($desc as $col) {
    echo $col->Field . " (" . $col->Type . ")" . PHP_EOL;
}
