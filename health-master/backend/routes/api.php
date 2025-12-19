<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HabitController;
use App\Http\Controllers\HumeurController;
use App\Http\Controllers\JournalController;
use App\Http\Controllers\AuthController;

use App\Http\Controllers\NewsController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\AdminController;

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Admin Auth
Route::post('/admin/login', [AuthController::class, 'adminLogin']); // Need to implement this in AuthController

// Public Content
Route::get('/news', [NewsController::class, 'index']);
Route::get('/settings', [SettingController::class, 'index']);

// Protected User routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    Route::apiResource('habits', HabitController::class);
    Route::apiResource('humeurs', HumeurController::class);
    Route::apiResource('journals', JournalController::class);
});

// Protected Admin routes
Route::prefix('admin')->middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/news', [NewsController::class, 'indexAdmin']);
    Route::post('/news', [NewsController::class, 'store']);
    Route::put('/news/{id}', [NewsController::class, 'update']);
    Route::delete('/news/{id}', [NewsController::class, 'destroy']);

    Route::get('/settings', [SettingController::class, 'indexAdmin']);
    Route::post('/settings', [SettingController::class, 'update']);

    Route::get('/users', [AdminController::class, 'getUsers']);
    Route::delete('/users/{id}', [AdminController::class, 'deleteUser']);
});
