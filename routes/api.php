<?php

use App\Http\Controllers\AspirationController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Models\Aspiration;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/me', [AuthController::class, 'profile'])->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function(){
    Route::get('/category', [CategoryController::class,'index']);
    Route::get('/category/{category}', [CategoryController::class,'show']);
    Route::middleware('isAdmin')->group(function(){
        Route::post('/category', [CategoryController::class,'store']);
        Route::put('/category/{category}', [CategoryController::class,'update']);
        Route::delete('/category/{category}', [CategoryController::class,'destroy']);
        });
});

Route::middleware('auth:sanctum')->group(function(){
    Route::prefix('/aspiration')->group(function(){
        Route::get('/my', [AspirationController::class, 'my']);
        Route::post('/', [AspirationController::class, 'store']);
        Route::put('/{aspiration}', [AspirationController::class, 'update']);
        Route::get('/{aspiration}', [AspirationController::class, 'show']);
        Route::delete('/{aspiration}', [AspirationController::class, 'destroy']);
        Route::middleware('isAdmin')->group(function(){
            Route::get('/', [AspirationController::class, 'index']);
            Route::put('/status/{aspiration}', [AspirationController::class, 'isAdminUpdate']);
        });
    });
});
