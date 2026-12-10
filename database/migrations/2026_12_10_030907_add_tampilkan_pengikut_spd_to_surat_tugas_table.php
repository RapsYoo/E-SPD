<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('surat_tugas', function (Blueprint $table) {
            if (! Schema::hasColumn('surat_tugas', 'tampilkan_pengikut_spd')) {
                $table->boolean('tampilkan_pengikut_spd')->default(false)->after('is_multi_trip');
            }
        });
    }

    public function down(): void
    {
        Schema::table('surat_tugas', function (Blueprint $table) {
            if (Schema::hasColumn('surat_tugas', 'tampilkan_pengikut_spd')) {
                $table->dropColumn('tampilkan_pengikut_spd');
            }
        });
    }
};
