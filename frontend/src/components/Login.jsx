import { BookOpen, LockKeyhole, Mail } from "lucide-react"
import LoginGoogle from "../LoginGoogle.jsx"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

 const [email, setEmail] = useState('');
 const [senha, setSenha] = useState('');


const navigate = useNavigate();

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
                else{
                    navigate('/alunos')
                }
            }
             
        } 
        catch (error) {
        console.log(`Erro ao verificar sessão iniciada ${error}`)
            
        }
    }

    useEffect(() => {
        verificarSessaoIniciada();
    }, []);

        
      async function iniciarSessao(evento) {
        evento.preventDefault()
        try {
          
        const api = await fetch('http://localhost:8000/api/operadores/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email: email, senha: senha })
        });

        const resposta = await api.json();
        if (resposta.acesso === 'permitido' && resposta.sucesso === true) {

          localStorage.setItem('autenticacao', 'autenticado');
          navigate('/');

        } 
        else
          {

          alert("Email ou senha incorretos. Tente novamente.");
        }

      }catch (error) {
        console.log(`Erro ao iniciar sessão: ${error}`);
        alert("Ocorreu um erro ao tentar iniciar sessão. Por favor, tente novamente mais tarde.");
      }
        
      }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-blue-100/70 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 size-80 rounded-full bg-sky-100/70 blur-3xl" aria-hidden="true" />

      <section className="relative grid w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 md:min-h-[590px] md:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#102b52] p-10 text-white md:flex lg:p-12">
          <div className="pointer-events-none absolute -right-24 top-28 size-72 rounded-full border-[36px] border-white/5" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full border-[36px] border-white/5" aria-hidden="true" />

          <a
            className="relative flex items-center gap-3 text-lg font-bold tracking-tight text-white no-underline"
            href="/"
            aria-label="LevelScholl - página inicial"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-blue-600">
              <BookOpen size={22} aria-hidden="true" />
            </span>
            LevelScholl
          </a>

          <div className="relative">
            <p className="mb-3 text-xs font-extrabold tracking-[2px] text-blue-200">GESTÃO DE ALUNOS</p>
            <h1 className="max-w-sm text-3xl font-bold leading-tight lg:text-4xl">
              A educação organizada começa aqui.
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-blue-100/80">
              Aceda à plataforma para gerir a informação da sua comunidade escolar.
            </p>
          </div>

          <p className="relative m-0 text-xs text-blue-200/75">
            LevelScholl <span className="px-1 text-blue-300/60">·</span> Gestão de alunos
          </p>
        </aside>

        <div className="flex items-center justify-center px-6 py-10 sm:px-12 md:px-10 lg:px-14">
          <div className="w-full max-w-sm">
            <a
              className="mb-9 flex items-center justify-center gap-2 text-base font-bold tracking-tight text-[#102b52] no-underline md:hidden"
              href="/"
              aria-label="LevelScholl - página inicial"
            >
              <span className="grid size-9 place-items-center rounded-lg bg-blue-700 text-white">
                <BookOpen size={19} aria-hidden="true" />
              </span>
              LevelScholl
            </a>

            <p className="mb-2 text-[11px] font-extrabold tracking-[1.5px] text-blue-700">BEM-VINDO(A)</p>
            <h2 className="m-0 text-2xl font-bold tracking-tight text-[#102b52] sm:text-[28px]">
              Iniciar sessão
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Entre com a sua conta para continuar.
            </p>

            <button
              type="button"
              className="mt-7 flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:ring-offset-2"
            >
              <LoginGoogle/>
              
            </button>

            <div className="my-6 flex items-center gap-3" aria-hidden="true">
              <span className="h-px flex-1 bg-slate-200" />
              <span className="text-[11px] font-medium text-slate-400">ou com o seu e-mail</span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            <form className="space-y-4" onSubmit={iniciarSessao}>
              <label className="block text-xs font-semibold text-slate-700" htmlFor="email">
                Endereço de e-mail
                <span className="mt-1.5 flex h-11 items-center gap-2.5 rounded-lg border border-slate-200 px-3 text-slate-400 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
                  <Mail size={17} aria-hidden="true" />
                  <input
                    className="h-full w-full min-w-0 border-0 bg-transparent text-sm font-normal text-slate-800 outline-none placeholder:text-slate-400"
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nome@gmail.com"
                    autoComplete="email"
                    required
                  />
                </span>
              </label>

              <label className="block text-xs font-semibold text-slate-700" htmlFor="password">
                Palavra-passe
                <span className="mt-1.5 flex h-11 items-center gap-2.5 rounded-lg border border-slate-200 px-3 text-slate-400 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
                  <LockKeyhole size={17} aria-hidden="true" />
                  <input
                    className="h-full w-full min-w-0 border-0 bg-transparent text-sm font-normal text-slate-800 outline-none placeholder:text-slate-400"
                    type="password"
                    id="password"
                    name="password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Introduza a sua palavra-passe"
                    autoComplete="current-password"
                    required
                  />
                </span>
              </label>

              <button
                className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-lg bg-blue-700 text-sm font-semibold text-white transition hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 active:translate-y-px"
                type="submit"
              >
                Iniciar sessão
              </button>
            </form>

            <p className="mt-7 text-center text-xs leading-5 text-slate-500">
              Problemas para aceder? Contacte o administrador da sua escola.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
