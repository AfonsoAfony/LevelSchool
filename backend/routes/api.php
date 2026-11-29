<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AlunosController;
use App\Http\Controllers\OperadoresController;

Route::post('/operadores/login', [OperadoresController::class, 'buscarPorEmailSenha']);
Route::post('/operadores/verificarEmail', [OperadoresController::class, 'verificarEmail']);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::apiResource('alunos', AlunosController::class);
Route::apiResource('operadores', OperadoresController::class);