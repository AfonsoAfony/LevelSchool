<?php

namespace App\Http\Controllers;

use App\Models\Alunos;
use App\Http\Requests\AlunoRequest;
use Illuminate\Http\Request;

class AlunosController extends Controller
{   public function index(Request $request)
    {
        $query = Alunos::query();

        if ($request->filled('pesquisa')) {
            $pesquisa = $request->pesquisa;

            $query->where(function ($q) use ($pesquisa) {
                $q->where('nome_comp', 'like', '%' . $pesquisa . '%')
                  ->orWhere('num_ident', 'like', '%' . $pesquisa . '%')
                  ->orWhere('tipo_ident', 'like', '%' . $pesquisa . '%')
                  ->orWhere('data_nasc', 'like', '%' . $pesquisa . '%')
                  ->orWhere('genero', 'like', '%' . $pesquisa . '%')
                  ->orWhere('classe', 'like', '%' . $pesquisa . '%')
                  ->orWhere('turma', 'like', '%' . $pesquisa . '%');
            });
        }

        return response()->json($query->get(), 200);
    }

    public function store(AlunoRequest $request)
    {
        $aluno = Alunos::create($request->validated());
        return response()->json([
            'sucesso' => true,
            'message' => 'Aluno registado com sucesso!',
            'aluno' => $aluno
        ], 201);
    }

    // CORRIGIDO: $aluno (singular) para bater com a rota {aluno}
    public function show(Alunos $aluno)
    {
        return response()->json($aluno, 200);
    }

    // CORRIGIDO: $aluno + status 200 + variável certa
    public function update(AlunoRequest $request, Alunos $aluno)
    {
        $aluno->update($request->validated());

        return response()->json([
            'sucesso' => true,
            'message' => 'Aluno atualizado com sucesso!',
            'aluno' => $aluno
        ], 200);
    }

    // CORRIGIDO: $aluno (singular)
    public function destroy(Alunos $aluno)
    {
        $aluno->delete();

        return response()->json([
            'sucesso' => true,
            'message' => 'Aluno eliminado com sucesso'
        ], 200);
    }
}