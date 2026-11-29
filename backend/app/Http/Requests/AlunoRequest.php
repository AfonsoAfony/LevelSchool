<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AlunoRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */public function rules(): array
{
    return [

        'nome_comp' => 'required|string|max:255',

        'tipo_ident' => 'required|in:BI,PASSAPORTE',

        'num_ident' => [
            'required',
            'string',
            'min:6',
            'max:14',
            Rule::unique('alunos', 'num_ident')
                ->ignore($this->route('aluno')),
        ],

        'data_nasc' => 'required|date|before:today',

        'genero' => 'required|in:Masculino,Feminino',

        'classe' => 'required|string|max:100',

        'turma' => 'required|string|max:100',
    ];
}

     public function messages(): array
    {
        return [
            'nome_comp.required' => 'O nome completo é obrigatório.',

            'num_ident.required' => 'O número de identificação é obrigatório.',
            'num_ident.unique' => 'Já existe um aluno com este número de identificação.',
            'num_ident.max' => 'O número de identificação não pode ter mais de 14 caracteres.',

            'data_nasc.before' => 'A data de nascimento deve ser anterior à data actual.',

            'genero.in' => 'O género deve ser Masculino ou Feminino.',
            'genero.required' => 'O género é obrigatório.',

            'classe.required' => 'A classe é obrigatória.',
            'turma.required' => 'A turma é obrigatória.',

            'tipo_ident.in' => 'O número de identificação deve ser BI ou PASSAPORTE.',

        ];
    }
}