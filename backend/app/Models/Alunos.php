<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Alunos extends Model
{
    //abilitar preenchimento, esse model é praticamente a nossa tabela no php
    //os models sao criados com: php artisan make:model Alunos -mcr
    protected $fillable = [
        'nome_comp',
        'tipo_ident',
        'num_ident',
        'data_nasc',
        'genero',
        'classe',
        'turma'
    ];
}
