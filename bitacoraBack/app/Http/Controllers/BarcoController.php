<?php

namespace App\Http\Controllers;

use App\Models\Barco;
use Illuminate\Http\Request;

class BarcoController extends Controller
{
    public function index()
    {
        try {
            $barcos = Barco::paginate(10);
            return response()->json([
                'success' => true,
                'data' => $barcos,
            ], 200);
        } catch (\Exception $e) {
            \Log::error('Failed to fetch barcos', ['exception' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch barcos.',
            ], 500);
        }
    }

    public function getActiveBarcos()
    {
        try {
            $activeBarcos = Barco::where('active', true)->pluck('nombre');
            return response()->json([
                'success' => true,
                'data' => $activeBarcos,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch barco names.',
            ], 500);
        }
    }

}
