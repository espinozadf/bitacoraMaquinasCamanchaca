<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Insumo extends Model
{
    protected $table = 'insumo';
    public $timestamps = true;
    protected $fillable = [
        'id_insumo',
        'id_bitacora',
        'id_barco',
        'stockrecAntP',
        'stockrecAntAM',
        'stockrecAntAH',
        'stockrecAntG',
        'fechaCarP',
        'fechaCarAM',
        'fechaCarAH',
        'fechaCarG',
        'litrosP',
        'litrosAM',
        'litrosAH',
        'litrosG',
        'stockZarP',
        'stockZarAM',
        'stockZarAH',
        'stockZarG',
        'stockRecP',
        'stockRecAM',
        'stockRecAH',
        'stockRecG',
        'conP',
        'conAM',
        'conAH',
        'conG',
        'solP',
        'solAM',
        'solAH',
        'solG',
    ];
    use HasFactory;
    public function registro()
    {
        return $this->belongsTo(Registro::class, 'id_bitacora', 'id_bitacora');
    }
    public function barco()
    {
        return $this->belongsTo(Barco::class, 'id_barco', 'id_barco');
    }
}
