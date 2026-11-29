
import { useState,useEffect } from "react"
import {GraduationCap, Pencil, Plus, Search, Trash2, X } from "lucide-react"
import BtnTerminarSessao from "./BtnTerminarSessao";
import { useNavigate } from "react-router-dom"

const alunoVazio = {
  nome_comp: "",
  tipo_ident: "",
  num_ident: "",
  data_nasc: "",
  genero: "",
  classe: "",
  turma: "",
}


export default function Alunos(){

  const navigate = useNavigate()

 
  const [alunos, setAlunos] = useState([])
  const [formulario, setFormulario] = useState(alunoVazio)
  const [pesquisa, setPesquisa] = useState("")
  const [mensagem, setMensagem] = useState(null)
  const [idEmEdicao, setIdEmEdicao] = useState(null)
 


  async function pesquisarAlunos() {
    try {
      const api = await fetch(`http://localhost:8000/api/alunos?pesquisa=${pesquisa}`)
        const dados = await api.json()  
        setAlunos(dados)
        
    } 
    catch (erro) {
        setMensagem("Ocorreu um erro ao pesquisar os alunos. Por favor, tente novamente mais tarde.")
        console.log(erro)
    }
  }


    const [jacorreu, setJaCorreu] = useState(false);

  useEffect(() => {
    if (!jacorreu) {
      setJaCorreu(true);
      return
    }

    pesquisarAlunos()
  }, [pesquisa])

  async function buscarAlunos() {
    try {
        const api= await fetch("http://localhost:8000/api/alunos")
        const dados= await api.json()
        setAlunos(dados)
        console.log(dados)
    }
    catch (erro) {
        alert("Ocorreu um erro ao buscar os alunos. Por favor, tente novamente mais tarde.")
        console.log(erro)
    }
  }




    async function verificarSessaoIniciada() {
        try {

        const api= await fetch("http://localhost:8000/api/operadores")
        const dados= await api.json()

        const operadores = dados
        console.log(operadores)

    
        if (operadores.length === 0){
            navigate('/operadores')
        }
        else{
                if(localStorage.getItem("autenticacao")==null || localStorage.getItem("autenticacao")!="autenticado"){
                    navigate('/login')
                }
            }
             
        } 
        catch (error) {
        console.log(`Erro ao verificar sessão iniciada ${error}`)
            
        }
    }

    useEffect(() => {
        verificarSessaoIniciada();
         buscarAlunos()
    }, []);



 async function eliminarAluno(alunoId) {
    try {
        const confirmacao = window.confirm("Tem certeza de que deseja eliminar este aluno?")
        if (!confirmacao) return;

        const api = await fetch(`http://localhost:8000/api/alunos/${alunoId}`, {
            method: "DELETE"
        })
        const resposta = await api.json()
        if (resposta.sucesso) {
            setMensagem({ tipo: "sucesso", texto: "Aluno eliminado com sucesso!" })
            buscarAlunos()
        }
        else if (api.status === 404) {
            setMensagem({ tipo: "erro", texto: `Ocorreu um erro: ${resposta.message}` })
            console.log(resposta)
        } else if (api.status === 422) {
            setMensagem({ tipo: "erro", texto: `Ocorreu um erro: ${resposta.message}` })
            console.log(resposta)
        }  
        else {
            setMensagem({ tipo: "erro", texto: "Ocorreu um erro ao eliminar o aluno. Por favor, tente novamente mais tarde." })
            console.log(resposta)
        }
    } catch (erro) {
        setMensagem({ tipo: "erro", texto: "Ocorreu um erro ao eliminar o aluno. Por favor, tente novamente mais tarde." })
        console.log(erro)
    }
 }
 function editarAluno(aluno) {
    setFormulario(aluno)
    setIdEmEdicao(aluno.id)

 }
  

  function limparFormulario() {
    setFormulario(alunoVazio)
    setIdEmEdicao(null);
  
  }
  
   
async function guardarOrAlterarAluno(evento) {
    evento.preventDefault()
    const acao = idEmEdicao === null ? "Adicionar aluno" : "Guardar alterações"
    if (acao === "Adicionar aluno") {
       
        //Novo aluno, aplicar STORE/SAVE dados

                        
                try {
                    console.log("Formulario:", formulario); // Adicione esta linha para depuração
                    const api= await fetch("http://localhost:8000/api/alunos", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(formulario)
                    })
                    const resposta= await api.json()
                    if(resposta.sucesso){
                        setMensagem({ tipo: "sucesso", texto: "Aluno registado com sucesso!" })  
                    buscarAlunos()
                    limparFormulario()
                    }
                      else if(api.status === 422){
                        setMensagem({ tipo: "erro", texto: `Ocorreu um erro: ${resposta.message}` })
                        console.log(resposta)
                        }
                    else if(api.status === 404){
                        setMensagem({ tipo: "erro", texto: `Ocorreu um erro: ${resposta.message}` })
                        console.log(resposta)
                        }
                   
                    else{
                       
                        setMensagem({ tipo: "erro", texto: "Ocorreu um erro ao atualizar o aluno. Por favor, tente novamente mais tarde." })
                        console.log(resposta)
                        
                    }

                }
                catch(erro) {
                    setMensagem({ tipo: "erro", texto: "Ocorreu um erro ao registar o aluno. Por favor, tente novamente mais tarde." })
                    console.log(erro)
                }
    }

    /******************************************************************* */

    else if(acao === "Guardar alterações") {

          //Novo aluno, aplicar UPDATE dados
                try {
                    console.log("Formulario:", formulario); // Adicione esta linha para depuração
                    const api= await fetch(`http://localhost:8000/api/alunos/${idEmEdicao}`, {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(formulario)
                    })
                    const resposta= await api.json()

                    if(resposta.sucesso){
                        setMensagem({ tipo: "sucesso", texto: "Aluno atualizado com sucesso!" })  
                        limparFormulario()
                        buscarAlunos()

                    }
                    else if(api.status === 422){
                        setMensagem({ tipo: "erro", texto: `Ocorreu um erro: ${resposta.message}` })
                        console.log(resposta)
                        }
                    else if(api.status === 404){
                        setMensagem({ tipo: "erro", texto: `Ocorreu um erro: ${resposta.message}` })
                        console.log(resposta)
                        }
                   
                    else{
                       
                        setMensagem({ tipo: "erro", texto: "Ocorreu um erro ao atualizar o aluno. Por favor, tente novamente mais tarde." })
                        console.log(resposta)
                        
                    }

                }
                catch(erro) {
                    setMensagem({ tipo: "erro", texto: "Ocorreu um erro ao atualizar o aluno. Por favor, tente novamente mais tarde." })
                    console.log(erro)
                }

            }

            
     else{
         setMensagem({ tipo: "erro", texto: "Ação inválida. Por favor, tente novamente." })
    
        }


}

 function atualizarCampo(evento) {
    const { 
        name: nomeCampo, 
        value: valorCampo 
    } = evento.target
    setFormulario((atual) => ({ ...atual, [nomeCampo]: valorCampo }))
  }

    return(
        
        <div className="mx-auto w-full max-w-[1320px]">
          <header className="mb-6 flex items-center justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-extrabold tracking-[1.3px] text-blue-700">GESTÃO DOS ALUNOS</p>
              <h1 className="m-0 text-2xl font-bold leading-tight text-[#102b52] sm:text-3xl">Alunos</h1>
              <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                Registe e acompanhe os dados dos alunos.
              </p>
            </div>
            <BtnTerminarSessao />
          </header>

          <section className="mb-4 min-h-[47px]" aria-live="polite" aria-atomic="true">
            {mensagem ? (
              <div
                className={`flex min-h-[43px] items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs ${
                  mensagem.tipo === "sucesso"
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
                role="status"
              >
                <span>{mensagem.texto}</span>
                <button
                  type="button"
                  className="grid size-7 shrink-0 place-items-center rounded-md bg-transparent text-inherit hover:bg-black/5"
                  onClick={() => setMensagem(null)}
                  aria-label="Fechar mensagem"
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="flex min-h-[43px] items-center gap-2.5 rounded-lg border border-dashed border-slate-300 bg-white/70 px-3 py-2.5 text-xs text-slate-500">
                <span className="size-2 shrink-0 rounded-full bg-blue-300" aria-hidden="true" />
                Nenhuma mensagem para exibir.
              </div>
            )}
          </section>

          <section
            className="mb-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
            id="formulario-aluno"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="m-0 text-base font-bold text-[#102b52]">
                  {idEmEdicao === null ? "Adicionar aluno" : "Editar aluno"}
                </h2>
                <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                  Preencha os dados para registar um aluno.
                </p>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700">
                <GraduationCap size={20} aria-hidden="true" />
              </span>
            </div>













            <form onSubmit={guardarOrAlterarAluno}>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-x-4">
                <label className="flex min-w-0 flex-col gap-1.5 text-[11px] font-semibold text-slate-700 sm:col-span-2">
                  <span>Nome completo</span>
                  <input
                    className="h-10 w-full min-w-0 rounded-md border border-slate-200 bg-white px-3 text-xs font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    name="nome_comp"
                    value={formulario.nome_comp}
                    onChange={atualizarCampo}
                    placeholder="Ex.: Nome do aluno"
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="flex min-w-0 flex-col gap-1.5 text-[11px] font-semibold text-slate-700">
                  <span>Tipo de identificação</span>
                  <select
                    className="h-10 w-full min-w-0 rounded-md border border-slate-200 bg-white px-3 text-xs font-normal text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    name="tipo_ident"
                    value={formulario.tipo_ident}
                    onChange={atualizarCampo}
                    required
                  >
                    <option value="" disabled>Selecione o tipo</option>
                    <option value="BI">Bilhete de Identidade</option>
                    <option value="PASSAPORTE">Passaporte</option>
                  </select>
                </label>

                <label className="flex min-w-0 flex-col gap-1.5 text-[11px] font-semibold text-slate-700">
                  <span>Número de identificação</span>
                  <input
                    className="h-10 w-full min-w-0 rounded-md border border-slate-200 bg-white px-3 text-xs font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    name="num_ident"
                    value={formulario.num_ident}
                    onChange={atualizarCampo}
                    placeholder="Número do documento"
                    required
                  />
                </label>

                <label className="flex min-w-0 flex-col gap-1.5 text-[11px] font-semibold text-slate-700">
                  <span>Data de nascimento</span>
                  <input
                    className="h-10 w-full min-w-0 rounded-md border border-slate-200 bg-white px-3 text-xs font-normal text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    name="data_nasc"
                    type="date"
                    value={formulario.data_nasc}
                    onChange={atualizarCampo}
                    required
                  />
                </label>

                <label className="flex min-w-0 flex-col gap-1.5 text-[11px] font-semibold text-slate-700">
                  <span>Género</span>
                  <select
                    className="h-10 w-full min-w-0 rounded-md border border-slate-200 bg-white px-3 text-xs font-normal text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    name="genero"
                    value={formulario.genero}
                    onChange={atualizarCampo}
                    required
                  >
                    <option value="" disabled>Selecione o género</option>
                    <option value="Feminino">Feminino</option>
                    <option value="Masculino">Masculino</option>
                  </select>
                </label>

                <label className="flex min-w-0 flex-col gap-1.5 text-[11px] font-semibold text-slate-700">
                  <span>Classe</span>
                  <input
                    className="h-10 w-full min-w-0 rounded-md border border-slate-200 bg-white px-3 text-xs font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    name="classe"
                    value={formulario.classe}
                    onChange={atualizarCampo}
                    placeholder="Ex.: 7.ª classe"
                    required
                  />
                </label>

                <label className="flex min-w-0 flex-col gap-1.5 text-[11px] font-semibold text-slate-700">
                  <span>Turma</span>
                  <input
                    className="h-10 w-full min-w-0 rounded-md border border-slate-200 bg-white px-3 text-xs font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    name="turma"
                    value={formulario.turma}
                    onChange={atualizarCampo}
                    placeholder="Ex.: A"
                    required
                  />
                </label>
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-2">
                {idEmEdicao !== null && (
                  <button
                    type="button"
                    className="inline-flex min-h-[38px] items-center justify-center rounded-md border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-600 transition hover:border-blue-300 hover:bg-blue-50"
                    onClick={limparFormulario}
                  >
                    Cancelar edição
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-md bg-blue-700 px-3.5 text-xs font-semibold text-white transition hover:bg-blue-900 active:translate-y-px"
                >
                  <Plus size={17} aria-hidden="true" />
                  {idEmEdicao === null ? "Adicionar aluno" : "Guardar alterações"}
                </button>
              </div>
            </form>
          </section>

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col items-start justify-between gap-3.5 p-4 sm:flex-row sm:items-center sm:px-5 sm:py-4">
             
              <label className="flex h-[38px] w-full items-center gap-2 rounded-md border border-slate-200 px-2.5 text-slate-400 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 sm:w-[220px]">
                <Search size={17} aria-hidden="true" />
                <input
                  className="w-full min-w-0 border-0 bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                  type="search"
                  value={pesquisa}
                  onChange={(evento) => {
                    setPesquisa(evento.target.value)
                    
                  }}
                  placeholder="Buscar alunos"
                  aria-label="Buscar alunos"
                />
              </label>
            </div>












            <div className="w-full overflow-x-auto overscroll-x-contain">
              <table className="w-full min-w-[1050px] border-collapse text-left text-[11px] sm:text-xs">
                <thead>
                  <tr className="border-y border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-600 sm:text-[11px]">
                    <th className="whitespace-nowrap px-3 py-3">ID</th>
                    <th className="whitespace-nowrap px-3 py-3">Nome completo</th>
                    <th className="whitespace-nowrap px-3 py-3">Tipo de identificação</th>
                    <th className="whitespace-nowrap px-3 py-3">Número de identificação</th>
                    <th className="whitespace-nowrap px-3 py-3">Data de nascimento</th>
                    <th className="whitespace-nowrap px-3 py-3">Género</th>
                    <th className="whitespace-nowrap px-3 py-3">Classe</th>
                    <th className="whitespace-nowrap px-3 py-3">Turma</th>
                    <th className="w-[65px] whitespace-nowrap px-2 py-3 text-center">Editar</th>
                    <th className="w-[65px] whitespace-nowrap px-2 py-3 text-center">Eliminar</th>
                  </tr>
                </thead>
                <tbody>
                  {alunos.length === 0 ? (
                    <tr>
                      <td className="h-[105px] whitespace-normal px-6 py-6 text-center text-slate-500" colSpan="9">
                     
                         "Não foi encontrado nenhum aluno"
                        </td>
                    </tr>
                  ) : (
                    alunos.map((aluno) => (
                      <tr className="border-b border-slate-100 transition hover:bg-blue-50/50" key={aluno.id}>
                        <td className="whitespace-nowrap px-3 py-3 font-semibold text-[#243b59]">{aluno.id}</td>
                        <td className="whitespace-nowrap px-3 py-3 font-semibold text-[#243b59]">{aluno.nome_comp}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-slate-600">{aluno.tipo_ident}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-slate-600">{aluno.num_ident}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-slate-600">{aluno.data_nasc}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-slate-600">{aluno.genero}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-slate-600">{aluno.classe}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-slate-600">{aluno.turma}</td>
                        <td className="px-2 py-2 text-center">
                          <button
                            type="button"
                            className="inline-grid size-8 place-items-center rounded-md text-blue-700 transition hover:bg-blue-100"
                            onClick={() => editarAluno(aluno)}
                            aria-label={`Editar ${aluno.nome_comp}`}
                            title="Editar aluno"
                          >
                            <Pencil size={17} aria-hidden="true" />
                          </button>
                        </td>
                        <td className="px-2 py-2 text-center">
                          <button
                            type="button"
                            className="inline-grid size-8 place-items-center rounded-md text-red-600 transition hover:bg-red-50"
                            onClick={() => eliminarAluno(aluno.id)}
                            aria-label={`Eliminar ${aluno.nome_comp}`}
                            title="Eliminar aluno"
                          >
                            <Trash2 size={17} aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            
          </section>

          <footer className="px-0.5 pb-1 pt-4 text-[10px] text-slate-400">
            LevelScholl <span className="px-1 text-slate-300">·</span> Gestão de alunos
          </footer>
        </div>

    )
}