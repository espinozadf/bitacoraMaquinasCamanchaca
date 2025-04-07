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
        Schema::table('horometro', function (Blueprint $table) {
            $table->integer('aceaccBom2')->nullable()->after('aceaccBom1');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('horometro', function (Blueprint $table) {
            $table->dropColumn('aceaccBom2');
        });
    }
};
