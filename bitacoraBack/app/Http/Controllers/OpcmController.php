<?php

namespace App\Http\Controllers;

use App\Models\Opcm;
use Illuminate\Http\Request;

class OpcmController extends Controller
{
    public function index()
    {
        try {
            $opcm = Opcm::paginate(10);
            return response()->json([
                'success' => true,
                'data' => $opcm,
            ], 200);
        } catch (\Exception $e) {
            \Log::error('Failed to fetch opcm records', ['exception' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch opcm records.',
            ], 500);
        }
    }
}