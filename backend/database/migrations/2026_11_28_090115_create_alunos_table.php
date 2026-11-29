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
        Schema::create('alunos', function (Blueprint $table) {
            $table->id();
            $table->string('nome_comp');
            $table->enum('tipo_ident', [
                            'BI',
                            'PASSAPORTE'
                        ]);
            $table->string('num_ident')
                  ->unique();
            $table->date('data_nasc');
            $table->enum('genero', [
            'Masculino',
            'Feminino'
            ]);
            $table->string('classe');
            $table->string('turma');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('alunos');
    }
};
