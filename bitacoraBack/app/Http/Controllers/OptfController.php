<?php

namespace App\Http\Controllers;

use App\Models\Optf;
use Illuminate\Http\Request;

class OptfController extends Controller
{
    public function index()
    {
        try {
            $optf = Optf::paginate(10);
            return response()->json([
                'success' => true,
                'data' => $optf,
            ], 200);
        } catch (\Exception $e) {
            \Log::error('Failed to fetch optf records', ['exception' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch optf records.',
            ], 500);
        }
    }
}
