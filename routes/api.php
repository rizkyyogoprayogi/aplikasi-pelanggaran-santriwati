<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SiswaController;
use App\Http\Controllers\Api\PelanggaranController;

Route::get('/ping', function () {
    return ['message' => 'API aktif!'];
});

Route::get('/siswa', [SiswaController::class, 'index']);
Route::post('/siswa', [SiswaController::class, 'store']);

// Pelanggaran routes (more specific, must come before generic {id})
Route::get('/siswa/{siswaId}/pelanggarans', [PelanggaranController::class, 'bySiswa']);
Route::post('/pelanggaran', [PelanggaranController::class, 'store']);
Route::delete('/pelanggaran/{id}', [PelanggaranController::class, 'destroy']);

// Generic siswa routes (least specific, comes last)
Route::get('/siswa/{id}', [SiswaController::class, 'show']);
Route::put('/siswa/{id}', [SiswaController::class, 'update']);
Route::delete('/siswa/{id}', [SiswaController::class, 'destroy']);
