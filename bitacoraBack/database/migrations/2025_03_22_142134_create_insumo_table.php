<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('insumo', function (Blueprint $table) {
            $table->unsignedBigInteger('id_insumo'); 
            $table->unsignedBigInteger('id_bitacora');
            $table->unsignedBigInteger('id_barco');
            $table->primary(['id_insumo', 'id_bitacora', 'id_barco']);
            $table->foreign('id_bitacora')->references('id_bitacora')->on('registro')->onDelete('cascade');
            $table->foreign('id_barco')->references('id_barco')->on('barco')->onDelete('cascade');
            $table->integer('stockrecAntP')->nullable();
            $table->integer('stockrecAntAM')->nullable();
            $table->integer('stockrecAntAH')->nullable();
            $table->integer('stockrecAntG')->nullable();
            $table->datetime('fechaCarP')->nullable();
            $table->datetime('fechaCarAM')->nullable();
            $table->datetime('fechaCarAH')->nullable();
            $table->datetime('fechaCarG')->nullable();
            $table->integer('litrosP')->nullable();
            $table->integer('litrosAM')->nullable();
            $table->integer('litrosAH')->nullable();
            $table->integer('litrosG')->nullable();
            $table->integer('stockZarP')->nullable();
            $table->integer('stockZarAM')->nullable();
            $table->integer('stockZarAH')->nullable();
            $table->integer('stockZarG')->nullable();
            $table->integer('stockRecP')->nullable();
            $table->integer('stockRecAM')->nullable();
            $table->integer('stockRecAH')->nullable();
            $table->integer('stockRecG')->nullable();
            $table->integer('conP')->nullable();
            $table->integer('conAM')->nullable();
            $table->integer('conAH')->nullable();
            $table->integer('conG')->nullable();
            $table->integer('solP')->nullable();
            $table->integer('solAM')->nullable();
            $table->integer('solAH')->nullable();
            $table->integer('solG')->nullable();
            $table->timestamp('created_at')->default(DB::raw('CURRENT_TIMESTAMP'));
            $table->timestamp('updated_at')->default(DB::raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'));
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('insumo');
    }
};
