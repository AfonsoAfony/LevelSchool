import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

function Verifier() {
   

      const navigate=useNavigate()

//Verificar sessao iniciada, 
// depois de veridficar se há qualquer operador no sistema 
// para mandar direto na página de operadores, caso não haja 
// nenhum operador, operadores, caso haja operadores, verificar se há sessão
//  iniciada, caso não haja, mandar para login, caso haja sessão iniciada, mandar para alunos
    async function verificarSessaoIniciada() {
        try {

        const api= await fetch("http://localhost:8000/api/operadores")
        const dados= await api.json()

        const operadores = dados
        console.log(operadores)

    
        if (operadores.length === 0){
            navigate('operadores')
        }
        else{
                if(localStorage.getItem("autenticacao")==null || localStorage.getItem("autenticacao")!="autenticado"){
                    navigate('login')
                }
                else{
                    navigate('alunos')
                }
            }
             
        } 
        catch (error) {
        console.log(`Erro ao verificar sessão iniciada ${error}`)
            
        }
    }


useEffect(() => {
        verificarSessaoIniciada();
    }
    ,[])



}
export default Verifier