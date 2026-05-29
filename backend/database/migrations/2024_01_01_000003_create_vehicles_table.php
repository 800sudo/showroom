<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('vehicles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('showroom_id')->constrained()->cascadeOnDelete();
            $table->foreignId('category_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('slug');
            $table->string('brand');
            $table->string('model');
            $table->integer('year');
            $table->string('transmission')->nullable(); // manual/automatic
            $table->string('fuel_type')->nullable(); // bensin/diesel/electric
            $table->string('color')->nullable();
            $table->integer('mileage')->nullable(); // km
            $table->decimal('price', 15, 0);
            $table->text('description')->nullable();
            $table->string('condition')->default('bekas'); // baru/bekas
            $table->boolean('is_sold')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vehicles');
    }
};
