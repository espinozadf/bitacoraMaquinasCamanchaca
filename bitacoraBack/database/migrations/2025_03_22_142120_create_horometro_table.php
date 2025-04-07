<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('horometro', function (Blueprint $table) {
            $table->unsignedBigInteger('id_horometro');
            $table->unsignedBigInteger('id_bitacora');
            $table->unsignedBigInteger('id_barco');
            $table->primary(['id_horometro', 'id_bitacora', 'id_barco']);
            $table->foreign('id_bitacora')->references('id_bitacora')->on('registro')->onDelete('cascade');
            $table->foreign('id_barco')->references('id_barco')->on('barco')->onDelete('cascade');
            $table->integer('iniMP')->nullable();
            $table->integer('iniCM')->nullable();
            $table->integer('iniGen1')->nullable();
            $table->integer('iniGen2')->nullable();
            $table->integer('iniGen3')->nullable();
            $table->integer('iniCom1')->nullable();
            $table->integer('iniCom2')->nullable();
            $table->integer('iniBom1')->nullable();
            $table->integer('iniBom2')->nullable();
            $table->integer('iniRSW')->nullable();
            $table->integer('finMP')->nullable();
            $table->integer('finCM')->nullable();
            $table->integer('finGen1')->nullable();
            $table->integer('finGen2')->nullable();
            $table->integer('finGen3')->nullable();
            $table->integer('finCom1')->nullable();
            $table->integer('finCom2')->nullable();
            $table->integer('finBom1')->nullable();
            $table->integer('finBom2')->nullable();
            $table->integer('finRSW')->nullable();
            $table->integer('diffMP')->nullable();
            $table->integer('diffCM')->nullable();
            $table->integer('diffGen1')->nullable();
            $table->integer('diffGen2')->nullable();
            $table->integer('diffGen3')->nullable();
            $table->integer('diffCom1')->nullable();
            $table->integer('diffCom2')->nullable();
            $table->integer('diffBom1')->nullable();
            $table->integer('diffBom2')->nullable();
            $table->integer('diffRSW')->nullable();
            $table->integer('aceaccMP')->nullable();
            $table->integer('aceaccCM')->nullable();
            $table->integer('aceaccGen1')->nullable();
            $table->integer('aceaccGen2')->nullable();
            $table->integer('aceaccGen3')->nullable();
            $table->integer('aceaccCom1')->nullable();
            $table->integer('aceaccCom2')->nullable();
            $table->integer('aceaccBom1')->nullable();
            $table->integer('aceaccBom2')->nullable();
            $table->integer('aceaccRSW')->nullable();
            $table->integer('filaccMP')->nullable();
            $table->integer('filaccCM')->nullable();
            $table->integer('filaccGen1')->nullable();
            $table->integer('filaccGen2')->nullable();
            $table->integer('filaccGen3')->nullable();
            $table->integer('filaccCom1')->nullable();
            $table->integer('filaccCom2')->nullable();
            $table->integer('filaccBom1')->nullable();
            $table->integer('filaccBom2')->nullable();
            $table->integer('filaccRSW')->nullable();
            $table->timestamp('created_at')->default(DB::raw('CURRENT_TIMESTAMP'));
            $table->timestamp('updated_at')->default(DB::raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'));
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('horometro');
    }
};
