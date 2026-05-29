<?php

use App\Http\Controllers\Api\ShowroomApiController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1/showroom/{slug}')->group(function () {
    Route::get('/', [ShowroomApiController::class, 'show']);
    Route::get('/banners', [ShowroomApiController::class, 'banners']);
    Route::get('/categories', [ShowroomApiController::class, 'categories']);
    Route::get('/vehicles', [ShowroomApiController::class, 'vehicles']);
    Route::get('/vehicles/{vehicleSlug}', [ShowroomApiController::class, 'vehicleDetail']);
});
