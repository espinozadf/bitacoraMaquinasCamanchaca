<?php

namespace App\Http\Controllers;

use App\Models\Horometro;
use Illuminate\Http\Request;

class HorometroController extends Controller
{
    public function index()
    {
        try {
            $horometro = Horometro::all();
            return response()->json([
                'success' => true,
                'data' => $horometro,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Falla al capturar horometros.',
                'details' => $e->getMessage()
            ], 500);
        }
    }
}