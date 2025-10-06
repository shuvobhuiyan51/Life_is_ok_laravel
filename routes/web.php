<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('dashboard');
});


Route::get('/about', function () {
    return view('about');
});
Route::get('/web', function () {
    return view('website.layouts.index');
});


Route::get('/services', function () {
    return view('website.layouts.serviceSection');
});



Route::get('/tests', function () {
    return view('test');
});
