<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('optf', function (Blueprint $table) {
            $table->unsignedBigInteger('id_optf');
            $table->unsignedBigInteger('id_bitacora');
            $table->unsignedBigInteger('id_barco');
            $table->primary(['id_optf', 'id_bitacora', 'id_barco']);
            $table->foreign('id_bitacora')->references('id_bitacora')->on('registro')->onDelete('cascade');
            $table->foreign('id_barco')->references('id_barco')->on('barco')->onDelete('cascade');
            $table->datetime('fechahora')->nullable();
            $table->integer('pace')->nullable();
            $table->integer('pser')->nullable();
            $table->integer('pemb')->nullable();
            $table->integer('tace')->nullable();
            $table->integer('plub')->nullable();
            $table->integer('pair')->nullable();
            $table->timestamp('created_at')->default(DB::raw('CURRENT_TIMESTAMP'));
            $table->timestamp('updated_at')->default(DB::raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'));
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('optf');
    }
};
