<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ContentController;
use App\Http\Controllers\SmsController;

Route::post('/login', [AuthController::class, 'login']);

Route::get('/content', [ContentController::class, 'index']);
Route::get('/content/{slug}', [ContentController::class, 'show']);
Route::post('/message', [ContentController::class, 'addMessage']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::put('/content', [ContentController::class, 'store']);
    Route::put('/messages', [ContentController::class, 'updateMessages']);
    Route::delete('/content/{slug}', [ContentController::class, 'destroy']);

    Route::get('/sms/settings', [SmsController::class, 'getSettings']);
    Route::put('/sms/settings', [SmsController::class, 'saveSettings']);
    Route::get('/sms/balance', [SmsController::class, 'balance']);
    Route::post('/sms/test', [SmsController::class, 'sendTest']);
});