<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Barco extends Model
{
    protected $table = 'barco';
    protected $primaryKey = 'id_barco';
    public $timestamps = true;
    protected $fillable = [
        'nombre',
        'active'
    ];
    use HasFactory;

    public function registros()
    {
        return $this->hasMany(Registro::class, 'id_barco', 'id_barco');
    }
}
