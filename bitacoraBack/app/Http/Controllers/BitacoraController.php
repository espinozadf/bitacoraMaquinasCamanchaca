<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BitacoraController extends Controller
{
    public function savePartial(Request $request)
    {
        try {
            $data = $request->all();
            $data['fechaCarP'] = $data['fechaCarP'] === "1970-01-01T00:00" ? null : $data['fechaCarP'];
            $data['fechaCarAM'] = $data['fechaCarAM'] === "1970-01-01T00:00" ? null : $data['fechaCarAM'];
            $data['fechaCarAH'] = $data['fechaCarAH'] === "1970-01-01T00:00" ? null : $data['fechaCarAH'];
            $data['fechaCarG'] = $data['fechaCarG'] === "1970-01-01T00:00" ? null : $data['fechaCarG'];

            DB::table('registro')->updateOrInsert(
                ['id_bitacora' => $data['id_bitacora'], 'id_barco' => $data['id_barco']],
                [
                    'mot1' => $data['mot1'],
                    'mot2' => $data['mot2'],
                    'mot3' => $data['mot3'],
                    'zarpe' => $data['zarpe'],
                    'recalada' => $data['recalada'],
                    'partidamp' => $data['partidamp'],
                    'paradamp' => $data['paradamp'],
                    'navegacion' => $data['navegacion'],
                    'operacion' => $data['operacion'],
                    'obs' => $data['obs'],
                    'modificador' => $data['modificador'],
                    'active' => $data['active'],
                ]
            );

            DB::table('insumo')->updateOrInsert(
                ['id_barco' => $data['id_barco'], 'id_bitacora' => $data['id_bitacora'], 'id_insumo' => 1],
                [
                    'stockrecAntP' => $data['stockrecAntP'],
                    'stockrecAntAM' => $data['stockrecAntAM'],
                    'stockrecAntAH' => $data['stockrecAntAH'],
                    'stockrecAntG' => $data['stockrecAntG'],
                    'fechaCarP' => $data['fechaCarP'],
                    'fechaCarAM' => $data['fechaCarAM'],
                    'fechaCarAH' => $data['fechaCarAH'],
                    'fechaCarG' => $data['fechaCarG'],
                    'litrosP' => $data['litrosP'],
                    'litrosAM' => $data['litrosAM'],
                    'litrosAH' => $data['litrosAH'],
                    'litrosG' => $data['litrosG'],
                    'stockZarP' => $data['stockZarP'],
                    'stockZarAM' => $data['stockZarAM'],
                    'stockZarAH' => $data['stockZarAH'],
                    'stockZarG' => $data['stockZarG'],
                    'stockRecP' => $data['stockRecP'],
                    'stockRecAM' => $data['stockRecAM'],
                    'stockRecAH' => $data['stockRecAH'],
                    'stockRecG' => $data['stockRecG'],
                    'conP' => $data['conP'],
                    'conAM' => $data['conAM'],
                    'conAH' => $data['conAH'],
                    'conG' => $data['conG'],
                    'solP' => $data['solP'],
                    'solAM' => $data['solAM'],
                    'solAH' => $data['solAH'],
                    'solG' => $data['solG'],
                    'active' => $data['active'],
                ]
            );

            DB::table('horometro')->updateOrInsert(
                [
                    'id_horometro' => 1,
                    'id_bitacora' => $data['id_bitacora'],
                    'id_barco' => $data['id_barco']
                ],
                [
                    'iniMP' => $data['iniMP'],
                    'iniCM' => $data['iniCM'],
                    'iniGen1' => $data['iniGen1'],
                    'iniGen2' => $data['iniGen2'],
                    'iniGen3' => $data['iniGen3'],
                    'iniCom1' => $data['iniCom1'],
                    'iniCom2' => $data['iniCom2'],
                    'iniBom1' => $data['iniBom1'],
                    'iniBom2' => $data['iniBom2'],
                    'iniRSW' => $data['iniRSW'],
                    'finMP' => $data['finMP'],
                    'finCM' => $data['finCM'],
                    'finGen1' => $data['finGen1'],
                    'finGen2' => $data['finGen2'],
                    'finGen3' => $data['finGen3'],
                    'finCom1' => $data['finCom1'],
                    'finCom2' => $data['finCom2'],
                    'finBom1' => $data['finBom1'],
                    'finBom2' => $data['finBom2'],
                    'finRSW' => $data['finRSW'],
                    'diffMP' => $data['diffMP'],
                    'diffCM' => $data['diffCM'],
                    'diffGen1' => $data['diffGen1'],
                    'diffGen2' => $data['diffGen2'],
                    'diffGen3' => $data['diffGen3'],
                    'diffCom1' => $data['diffCom1'],
                    'diffCom2' => $data['diffCom2'],
                    'diffBom1' => $data['diffBom1'],
                    'diffBom2' => $data['diffBom2'],
                    'diffRSW' => $data['diffRSW'],
                    'aceaccMP' => $data['aceaccMP'],
                    'aceaccCM' => $data['aceaccCM'],
                    'aceaccGen1' => $data['aceaccGen1'],
                    'aceaccGen2' => $data['aceaccGen2'],
                    'aceaccGen3' => $data['aceaccGen3'],
                    'aceaccCom1' => $data['aceaccCom1'],
                    'aceaccCom2' => $data['aceaccCom2'],
                    'aceaccBom1' => $data['aceaccBom1'],
                    'aceaccBom2' => $data['aceaccBom2'],
                    'aceaccRSW' => $data['aceaccRSW'],
                    'filaccMP' => $data['filaccMP'],
                    'filaccCM' => $data['filaccCM'],
                    'filaccGen1' => $data['filaccGen1'],
                    'filaccGen2' => $data['filaccGen2'],
                    'filaccGen3' => $data['filaccGen3'],
                    'filaccCom1' => $data['filaccCom1'],
                    'filaccCom2' => $data['filaccCom2'],
                    'filaccBom1' => $data['filaccBom1'],
                    'filaccBom2' => $data['filaccBom2'],
                    'filaccRSW' => $data['filaccRSW'],
                    'active' => $data['active']
                ]
            );

            if (!empty($data['opmpRows'])) {
                foreach ($data['opmpRows'] as $row) {
                    $row['id_barco'] = $data['id_barco'];
                    $row['active'] = $data['active'];
            
                    DB::table('opmp')->updateOrInsert(
                        [
                            'id_opmp' => $row['id_opmp'],
                            'id_bitacora' => $row['id_bitacora'],
                            'id_barco' => $row['id_barco'],
                        ], 
                        [
                            'rpm' => $row['rpm'],
                            'pace' => $row['pace'],
                            'tace' => $row['tace'],
                            'ppac' => $row['ppac'],
                            'tagu' => $row['tagu'],
                            'pcom' => $row['pcom'],
                            'fechahora' => $row['fechahora'],
                            'active' => $row['active'],
                        ]
                    );
                }
            }
            
            if (!empty($data['opcmRows'])) {
                foreach ($data['opcmRows'] as $row) {
                    $row['id_barco'] = $data['id_barco'];
                    $row['active'] = $data['active'];
            
                    DB::table('opcm')->updateOrInsert(
                        [
                            'id_opcm' => $row['id_opcm'],
                            'id_bitacora' => $row['id_bitacora'],
                            'id_barco' => $row['id_barco'],
                        ], 
                        [
                            'pace' => $row['pace'],
                            'pser' => $row['pser'],
                            'pemb' => $row['pemb'],
                            'tace' => $row['tace'],
                            'plub' => $row['plub'],
                            'pair' => $row['pair'],
                            'fechahora' => $row['fechahora'],
                            'active' => $row['active'],
                        ]
                    );
                }
            }

            if (!empty($data['optfRows'])) {
                foreach ($data['optfRows'] as $row) {
                    $row['id_barco'] = $data['id_barco'];
                    $row['active'] = $data['active'];
            
                    DB::table('optf')->updateOrInsert(
                        [
                            'id_optf' => $row['id_optf'],
                            'id_bitacora' => $row['id_bitacora'],
                            'id_barco' => $row['id_barco'],
                        ], 
                        [
                            'pace' => $row['pace'],
                            'pser' => $row['pser'],
                            'pemb' => $row['pemb'],
                            'tace' => $row['tace'],
                            'plub' => $row['plub'],
                            'pair' => $row['pair'],
                            'fechahora' => $row['fechahora'],
                            'active' => $row['active'],
                        ]
                    );
                }
            }

            return response()->json(['success' => true, 'message' => 'Partial data saved successfully']);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => 'Failed to save partial data', 'error' => $e->getMessage()], 500);
        }
    }

    public function getBitacoras($id_barco)
    {
        try {
            $registros = DB::table('registro')
                ->select('registro.mot1', 'registro.zarpe', 'registro.id_bitacora', 'barco.nombre as barco_nombre', 'registro.active')
                ->join('barco', 'registro.id_barco', '=', 'barco.id_barco')
                ->where('registro.id_barco', $id_barco)
                ->get();
            foreach ($registros as $registro) {
                $registro->mot1 = str_replace('@camanchaca.cl', '', $registro->mot1);
            }
            return response()->json($registros);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => 'Failed to fetch registros', 'error' => $e->getMessage()], 500);
        }
    }


    public function checkActiveRegistro($id_bitacora, $id_barco)
    {
        $activeRegistro = DB::table('registro')
            ->where('id_bitacora', $id_bitacora)
            ->where('id_barco', $id_barco)
            ->where('active', true)
            ->exists();

        return response()->json(['activeRegistro' => $activeRegistro]);
    }

    public function liberateBitacora($id_barco, $id_bitacora)
    {
        try {
            $tables = ['registro', 'horometro', 'insumo', 'opmp', 'opcm', 'optf'];

            foreach ($tables as $table) {
                DB::table($table)
                    ->where('id_bitacora', $id_bitacora)
                    ->where('id_barco', $id_barco)
                    ->update(['active' => 1]);
            }

            return response()->json([
                'success' => true,
                'message' => 'Bitácora successfully liberated, and all relevant tables updated.',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'An error occurred while liberating the bitácora.',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

}
