import { Link } from "react-router-dom";
import { BookOpen, GraduationCap} from "lucide-react"
import Operadores from "./Operadores";
import { useEffect } from "react";
export default function AreaOperadores() {


  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <aside
        aria-label="Navegação principal"
        className="fixed inset-y-0 left-0 z-10 flex w-[4.5rem] flex-col bg-[#102b52] px-2 py-5 text-white sm:px-2 md:w-56 md:px-4 md:py-6"
      >
            <a
              className="flex min-h-10 items-center justify-center gap-2 whitespace-nowrap text-[10px] font-bold tracking-tight text-white no-underline md:justify-start md:px-1.5 md:text-base"
              href="/"
              aria-label="LevelScholl - página inicial"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-600">
                <BookOpen size={19} aria-hidden="true" />
              </span>
              <span>LevelScholl</span>
            </a>

            <nav className="mt-10 flex flex-1 flex-col gap-2 md:mt-12">
              <Link
                className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg bg-[#244b7a] text-[9px] font-bold text-white no-underline transition hover:bg-[#315b8e] md:flex-row md:justify-start md:gap-3 md:px-3 md:text-[11px]"
                to="/alunos"
                aria-current="page"
              >
                <GraduationCap size={19} aria-hidden="true" />
                <span>ALUNOS</span>
              </Link>
              <Link
                className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg bg-[#244b7a] text-[9px] font-bold text-white no-underline transition hover:bg-[#315b8e] md:flex-row md:justify-start md:gap-3 md:px-3 md:text-[11px]"
                to="/operadores"
                aria-current="page"
              >
                <GraduationCap size={19} aria-hidden="true" />
                <span>OPERADORES</span>
              </Link>
            </nav>

           
      </aside>

      <main
        className="ml-[4.5rem] min-h-screen overflow-auto px-3.5 py-6 sm:px-6 sm:py-8 md:ml-56 md:h-screen md:overscroll-y-contain md:px-9 md:py-9"
        id="operadores"
      >
        <Operadores/>
      
       </main>
    </div>
  )
}
