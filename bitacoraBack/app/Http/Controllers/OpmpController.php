<?php

namespace App\Http\Controllers;

use App\Models\Opmp;
use Illuminate\Http\Request;

class OpmpController extends Controller
{
    public function index()
    {
        try {
            $opmp = Opmp::paginate(10);
            return response()->json([
                'success' => true,
                'data' => $opmp,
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