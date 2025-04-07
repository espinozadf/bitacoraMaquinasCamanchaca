<?php

namespace App\Http\Controllers;

use App\Models\Insumo;
use App\Models\Registro;
use App\Models\Barco;
use App\Models\Horometro;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InsumoController extends Controller
{
    public function index()
    {
        try {
            $insumo = Insumo::all();
            return response()->json($insumo, 200);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to fetch insumos.',
                'details' => $e->getMessage()
            ], 500);
        }
    }

    public function getPreviousLog($idBarco, $idBitacora)
    {
        try {
            \Log::info("Fetching registro for id_barco: {$idBarco}, id_bitacora: {$idBitacora}");
    
            $insumoData = Insumo::where('id_bitacora', $idBitacora)
                                ->where('id_barco', $idBarco)
                                ->get([
                                    'stockRecP',
                                    'stockRecAM',
                                    'stockRecAH',
                                    'stockRecG',
                                ]);
    
            $horometroData = Horometro::where('id_bitacora', $idBitacora)
                                        ->where('id_barco', $idBarco)
                                        ->get([
                                          'finMP',
                                          'finCM',
                                          'finGen1',
                                          'finGen2',
                                          'finGen3',
                                          'finCom1',
                                          'finCom2',
                                          'finBom1',
                                          'finBom2',
                                          'finRSW',
                                          'filaccMP',
                                          'filaccCM',
                                          'filaccGen1',
                                          'filaccGen2',
                                          'filaccGen3',
                                          'filaccCom1',
                                          'filaccCom2',
                                          'filaccBom1',
                                          'filaccBom2',
                                          'filaccRSW',
                                          'aceaccMP',
                                          'aceaccCM',
                                          'aceaccGen1',
                                          'aceaccGen2',
                                          'aceaccGen3',
                                          'aceaccCom1',
                                          'aceaccCom2',
                                          'aceaccBom1',
                                          'aceaccBom2',
                                          'aceaccRSW',
                                      ]);
    
            return response()->json([
                'success' => true,
                'data' => [
                    'insumos' => $insumoData,
                    'horometros' => $horometroData,
                ],
            ]);
        } catch (\Exception $e) {
            \Log::error('Error fetching previous registro', [
                'exception' => $e->getMessage(),
                'id_barco' => $idBarco,
                'id_bitacora' => $idBitacora,
            ]);
            return response()->json([
                'success' => false,
                'message' => 'An error occurred while fetching the previous registro.',
            ], 500);
        }
    }
}