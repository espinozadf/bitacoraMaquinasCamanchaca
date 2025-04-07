<?php

namespace App\Http\Controllers;

use App\Models\Usuario;
use Illuminate\Http\Request;

class UsuarioController extends Controller
{
    public function index()
    {
        try {
            $usuarios = Usuario::paginate(10);
            return response()->json([
                'success' => true,
                'data' => $usuarios,
            ], 200);
        } catch (\Exception $e) {
            \Log::error('Failed to fetch usuarios', ['exception' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch usuarios.',
            ], 500);
        }
    }
    public function getMotoristas()
    {
        try {
            $motoristas = Usuario::where('rol', 'Motorista')->pluck('email')->map(function ($email) {
                return explode('@', $email)[0];
            });

            return response()->json([
                'success' => true,
                'data' => $motoristas,
            ], 200);
        } catch (\Exception $e) {
            \Log::error('Failed to fetch motoristas', ['exception' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch motoristas.',
            ], 500);
        }
    }
}
