<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('registro', function (Blueprint $table) {
            $table->unsignedBigInteger('id_bitacora');
            $table->unsignedBigInteger('id_barco');
            $table->primary(['id_bitacora', 'id_barco']);
            $table->timestamp('created_at')->default(DB::raw('CURRENT_TIMESTAMP'));
            $table->timestamp('updated_at')->default(DB::raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'));
            $table->string('mot1',20)->nullable();
            $table->string('mot2',20)->nullable();
            $table->string('mot3',20)->nullable();
            $table->datetime('zarpe')->nullable();
            $table->datetime('recalada')->nullable();
            $table->datetime('partidamp')->nullable();
            $table->datetime('paradamp')->nullable();
            $table->decimal('navegacion',5,1)->nullable();
            $table->decimal('operacion',5,1)->nullable();
            $table->string('obs',300)->nullable();
            $table->string('modificador')->nullable();
            $table->foreign('id_barco')->references('id_barco')->on('barco')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('registro');
    }
};
