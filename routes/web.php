<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\ContactController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/tools-dashboard', function () {
    return Inertia::render('tools-dashboard');
})->name('tools-dashboard');

Route::get('/tool-showing', function () {
    return Inertia::render('tool-showing');
})->name('tool-showing');

Route::get('/projects', function () {
    return Inertia::render('projects');
})->name('projects');

Route::get('/contact', [ContactController::class, 'index'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::get('admin/dashboard', function () {
        return Inertia::render('admin/dashboard');
    })->name('admin.dashboard');
});

// Example of using the role middleware
Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::get('admin/users', function () {
        return Inertia::render('admin/users');
    })->name('admin.users');
});

require __DIR__ . '/settings.php';
