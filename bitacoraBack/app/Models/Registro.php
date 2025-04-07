<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Registro extends Model
{
    protected $table = 'registro';
    public $timestamps = true;
    protected $fillable = [
        'id_bitacora',
        'mot1',
        'mot2',
        'mot3',
        'zarpe',
        'recalada',
        'partidamp',
        'paradamp',
        'navegacion',
        'operacion',
        'obs',
        'modificador'
    ];
    use HasFactory;

    public function barco()
    {
        return $this->belongsTo(Barco::class, 'id_barco', 'id_barco');
    }
    public function horometros()
    {
        return $this->hasMany(Horometro::class, 'id_bitacora', 'id_bitacora');
    }
    public function insumos()
    {
        return $this->hasMany(Insumo::class, 'id_bitacora', 'id_bitacora');
    }
    public function opmps()
    {
        return $this->hasMany(Opmp::class, 'id_bitacora', 'id_bitacora');
    }
    public function opcms()
    {
        return $this->hasMany(Opcm::class, 'id_bitacora', 'id_bitacora');
    }
    public function optfs()
    {
        return $this->hasMany(Optf::class, 'id_bitacora', 'id_bitacora');
    }
}