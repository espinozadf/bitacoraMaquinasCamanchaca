<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RegistroController;
use App\Http\Controllers\HorometroController;
use App\Http\Controllers\InsumoController;
use App\Http\Controllers\OpmpController;
use App\Http\Controllers\OpcmController;
use App\Http\Controllers\OptfController;
use App\Http\Controllers\UsuarioController;
use App\Http\Controllers\BarcoController;
use App\Http\Controllers\AuthController;
use Laravel\Sanctum\Http\Controllers\CsrfCookieController;
use App\Models\Barco;
use App\Http\Controllers\BitacoraController;

Route::get('/registro', [RegistroController::class, 'index']);
Route::get('/horometro', [HorometroController::class, 'index']);
Route::get('/insumo', [InsumoController::class, 'index']);
Route::get('/opmp', [OpmpController::class, 'index']);
Route::get('/opcm', [OpcmController::class, 'index']);
Route::get('/optf', [OptfController::class, 'index']);
Route::get('/usuarios', [UsuarioController::class, 'index']);
Route::get('/motoristas', [UsuarioController::class, 'getMotoristas']);
Route::get('/barcos', [BarcoController::class, 'getActiveBarcos']);
Route::get('/barcos/{nombre}', function ($nombre) {
    $barco = Barco::where('nombre', $nombre)->first();
    if ($barco) {
        return response()->json(['id_barco' => $barco->id_barco], 200);
    } else {
        return response()->json(['message' => 'Barco not found'], 404);
    }
});
Route::get('/sanctum/csrf-cookie', [CsrfCookieController::class, 'show']);
Route::get('/bitacoras/{id_barco}', [BitacoraController::class, 'getBitacoras']);
Route::get('/check-active-registro/{id_bitacora}/{id_barco}', [BitacoraController::class, 'checkActiveRegistro']);
Route::get('/get-registro/{id_barco}/{id_bitacora}', [RegistroController::class, 'getRegistro']);

Route::match(['get', 'post'], '/get-next-bitacora-id', [RegistroController::class, 'getNextBitacoraId']);
Route::post('/get-previous-log/{idBarco}/{idBitacora}', [InsumoController::class, 'getPreviousLog']);
Route::post('/savePartial', [BitacoraController::class, 'savePartial']);
Route::post('/liberate-bitacora/{id_barco}/{id_bitacora}', [BitacoraController::class, 'liberateBitacora']);
Route::group(['middleware' => ['web']], function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
Route::middleware('auth:sanctum')->get('/user', function(Request $request){
    return $request->user();
});