<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (! Schema::hasColumn('users', 'upt_bidang')) {
                $table->string('upt_bidang')->nullable()->after('pegawai_id')->index();
            }
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'upt_bidang')) {
                $table->dropIndex(['upt_bidang']);
                $table->dropColumn('upt_bidang');
            }
        });
    }
};
