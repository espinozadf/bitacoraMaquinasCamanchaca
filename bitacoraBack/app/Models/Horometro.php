<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Horometro extends Model
{
    use HasFactory;

    protected $table = 'horometro';
    protected $fillable = [
        'id_horometro',
        'id_bitacora',
        'id_barco',
        'iniMP',
        'iniCM',
        'iniGen1',
        'iniGen2',
        'iniGen3',
        'iniCom1',
        'iniCom2',
        'iniBom1',
        'iniBom2',
        'iniRSW',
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
        'diffMP',
        'diffCM',
        'diffGen1',
        'diffGen2',
        'diffGen3',
        'diffCom1',
        'diffCom2',
        'diffBom1',
        'diffBom2',
        'diffRSW',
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
        'filaccMP',
        'filaccCM',
        'filaccGen1',
        'filaccGen2',
        'filaccGen3',
        'filaccCom1',
        'filaccCom2',
        'filaccBom1',
        'filaccBom2',
        'filaccRSW'
    ];

    public $timestamps = true;

    public function registro()
    {
        return $this->belongsTo(Registro::class, 'id_bitacora', 'id_bitacora');
    }

    public function barco()
    {
        return $this->belongsTo(Barco::class, 'id_barco', 'id_barco');
    }
}
