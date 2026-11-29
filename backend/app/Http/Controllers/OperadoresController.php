<?php
namespace App\Http\Controllers;

use App\Models\Operadores;
use App\Http\Requests\OperadoresRequest;
use Illuminate\Http\Request;

class OperadoresController extends Controller
{


    public function verificarEmail(Request $request)
    {
        $email = $request->input('email');

        // Verifica se o email existe na tabela de operadores
        $operador = Operadores::where('email', $email)->first();

        if ($operador) {
            return response()->json([
                'sucesso' => true,
                'message' => 'Email encontrado.',
                'emailExiste' => true
            ], 200);
        } else {
            return response()->json([
                'sucesso' => false,
                'message' => 'Email não encontrado.',
                'emailExiste' => false
            ], 404);
        }
    }
 

    
    public function buscarPorEmailSenha(Request $request)
        {
            $operador = Operadores::where('email', $request->email)
                                ->where('senha', $request->senha)
                                ->first();

            if (!$operador) {
                return response()->json([
                    'sucesso' => false,
                    'acesso' => 'negado',
                    'message' => 'Email ou senha incorretos.'
                ], 401);
            }

                return response()->json([
                    'sucesso' => true,
                    'message' => 'Login feito com sucesso!',
                    'acesso' => 'permitido',
                    'operador' => $operador
                ], 200);
        }

        
    public function index(Request $request)
    {
        $query = Operadores::query();

        if ($request->filled('pesquisa')) {
            $pesquisa = $request->pesquisa;

            $query->where(function ($q) use ($pesquisa) {
                $q->where('nome', 'like', '%' . $pesquisa . '%')
                  ->orWhere('email', 'like', '%' . $pesquisa . '%')
                  ->orWhere('senha', 'like', '%' . $pesquisa . '%');
            });
        }

        return response()->json($query->get(), 200);
    }

    public function store(OperadoresRequest $request)
    {
        $operador = Operadores::create($request->validated());
        return response()->json([
            'sucesso' => true,
            'message' => 'Operador registado com sucesso!',
            'operador' => $operador
        ], 201);
    }

    
    public function show(Operadores $operador)
    {
        return response()->json($operador, 200);
    }

 
    public function update(OperadoresRequest $request, $id)
    {
        $operador = Operadores::findOrFail($id);
        $dados = $request->validated();
       
        $operador->update($dados);
        return response()->json([
            'sucesso' => true,
            'message' => 'Operador atualizado com sucesso!',
            'operador' => $operador->fresh()
        ], 200);
    }
      public function destroy($id)
    {
        $operador = Operadores::findOrFail($id);
        $operador->delete();
        return response()->json([
            'sucesso' => true,
            'message' => 'Operador eliminado com sucesso'
        ], 200);
    }
}