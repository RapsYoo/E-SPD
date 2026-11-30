<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('template_surats', function (Blueprint $table) {
            $table->id();
            $table->string('jenis', 40)->index();
            $table->string('nama', 150);
            $table->unsignedInteger('versi')->default(1);
            $table->string('orientasi', 16)->default('portrait');
            $table->longText('konten_html');
            $table->text('catatan')->nullable();
            $table->boolean('is_active')->default(false)->index();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->unique(['jenis', 'versi']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('template_surats');
    }
};
