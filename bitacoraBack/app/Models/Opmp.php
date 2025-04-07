<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Opmp extends Model
{
    protected $table = 'opmp';
    public $timestamps = true;
    protected $fillable = [
        'id_opmp',
        'id_bitacora',
        'id_barco',
        'fechahora',
        'rpm',
        'pace',
        'tace',
        'ppac',
        'tagu',
        'pcom'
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
