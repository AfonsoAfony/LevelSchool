<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Operadores extends Model
{
    //abilitar preenchimento, esse model é praticamente a nossa tabela no php
    //os models sao criados com: php artisan make:model Operadores -mcr
    protected $fillable = [
        'nome',
        'email',
        'senha'
    ];
}
