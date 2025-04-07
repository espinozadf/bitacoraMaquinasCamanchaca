<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Optf extends Model
{
    protected $table = 'optf';
    public $timestamps = true;
    protected $fillable = [
        'id_optf',
        'id_bitacora',
        'id_barco',
        'fechahora',
        'pace',
        'pser',
        'pemb',
        'tace',
        'plub',
        'pair'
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
