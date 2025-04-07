<?php

namespace App\Http\Controllers;

use App\Models\Barco;
use App\Models\Registro;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\DB;

class RegistroController extends Controller
{
    public function index()
    {
        try {
            $registro = Registro::paginate(10); // Add pagination for scalability
            return response()->json([
                'success' => true,
                'data' => $registro,
            ], 200);
        } catch (\Exception $e) {
            \Log::error('Failed to fetch registros', ['exception' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch registros.',
            ], 500);
        }
    }
    public function getNextBitacoraId(Request $request)
    {
        try {
            \Log::info('Request received:', $request->all());

            // Step 1: Validate the incoming request
            $request->validate([
                'id_barco' => 'required|integer',
            ]);

            \Log::info('Valid id_barco received:', ['id_barco' => $request->input('id_barco')]);

            // Step 2: Fetch barco and its latest registro
            $idBarco = $request->input('id_barco');
            $barcoNombre = Barco::where('id_barco', $idBarco)->value('nombre');

            if (!$barcoNombre) {
                \Log::warning('Barco not found:', ['id_barco' => $idBarco]);
                return response()->json([
                    'success' => false,
                    'message' => 'Barco not found',
                ], 404);
            }

            \Log::info('Barco found:', ['id_barco' => $idBarco, 'nombre' => $barcoNombre]);

            $latestRegistro = Registro::where('id_barco', $idBarco)
                ->orderBy('id_bitacora', 'desc')
                ->first();

            if (!$latestRegistro) {
                \Log::info('No previous registros found for the barco. Defaulting to id_bitacora = 1', [
                    'id_barco' => $idBarco,
                    'nombre' => $barcoNombre,
                ]);
                return response()->json([
                    'id_bitacora' => 1, // Start the count from 1
                    'id_barco' => $idBarco,
                    'nombre' => $barcoNombre,
                ], 200);
            }

            \Log::info('Latest registro found:', ['latestRegistro' => $latestRegistro]);
            return response()->json([
                'id_bitacora' => $latestRegistro->id_bitacora + 1, // Increment the last ID
                'id_barco' => $latestRegistro->id_barco,
                'nombre' => $barcoNombre,
            ], 200);

        } catch (ValidationException $e) {
            // Step 3: Handle validation errors
            \Log::error('Validation failed:', ['errors' => $e->errors()]);
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            // Step 4: Handle other exceptions
            \Log::error('Error fetching next Bitacora ID:', [
                'exceptionMessage' => $e->getMessage(),
                'exceptionTrace' => $e->getTraceAsString(),
            ]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch next Bitacora ID. Please check the logs for more details.',
            ], 500);
        }
    }

    public function getRegistro($id_barco, $id_bitacora)
    {
        try {
            $registro = DB::table('registro')
                ->where('id_barco', $id_barco)
                ->where('id_bitacora', $id_bitacora)
                ->first();

            if (!$registro) {
                return response()->json([
                    'success' => false,
                    'message' => 'Registro not found.',
                ]);
            }

            $insumos = DB::table('insumo')
                ->where('id_barco', $id_barco)
                ->where('id_bitacora', $id_bitacora)
                ->get();

            $horometros = DB::table('horometro')
                ->where('id_barco', $id_barco)
                ->where('id_bitacora', $id_bitacora)
                ->get();

            $opmpRows = DB::table('opmp')
                ->where('id_barco', $id_barco)
                ->where('id_bitacora', $id_bitacora)
                ->get();

            $opcmRows = DB::table('opcm')
                ->where('id_barco', $id_barco)
                ->where('id_bitacora', $id_bitacora)
                ->get();

            $optfRows = DB::table('optf')
                ->where('id_barco', $id_barco)
                ->where('id_bitacora', $id_bitacora)
                ->get();

            return response()->json([
                'success' => true,
                'data' => [
                    'registro' => $registro,
                    'insumos' => $insumos,
                    'horometros' => $horometros,
                    'opmpRows' => $opmpRows,
                    'opcmRows' => $opcmRows,
                    'optfRows' => $optfRows,
                ],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching registro.',
                'error' => $e->getMessage(),
            ]);
        }
    }

}
