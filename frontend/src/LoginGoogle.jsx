import { useState, useEffect } from 'react';
import { googleLogout, useGoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';

function LoginGoogle() {
    const navigate = useNavigate();

    // CORRIGIDO: era [] e [] é sempre true, por isso o useEffect corria à toa
    const [user, setUser] = useState(null);

    const login = useGoogleLogin({
        onSuccess: (codeResponse) => setUser(codeResponse),
        onError: (error) => console.log('Login Failed:', error),
    });
   

    useEffect(() => {
        // Se não há user, não faz nada
        if (!user) return;

        async function buscarDadosGoogle() {
            try {
                // ANTES ERA AXIOS, AGORA É FETCH
                const api = await fetch(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${user.access_token}`, {
                    headers: {
                        Authorization: `Bearer ${user.access_token}`,
                        Accept: 'application/json'
                    }
                });

                const res = await api.json();

                // No axios era res.data.email, no fetch é res.email direto
                if (res.email != null) {

                    console.log(`Email do usuário: ${res.email}`);

                    const api = await fetch('http://localhost:8000/api/operadores/verificarEmail', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ email: res.email })
                    });
                    const resposta = await api.json();

                    if (resposta.sucesso && resposta.emailExiste) 
                     {
                        localStorage.setItem('autenticacao', 'autenticado');
                        navigate('/alunos');
                    } 
                    else {
                        alert("Nenhum Operador Com Esse Email.");
                    }


                } else {
                    alert("Email Nulo");
                }
            } catch (err) {
                console.log(err);
                console.log("Erro ao buscar dados do Google");
            }
        }

        buscarDadosGoogle();
    }, [user, navigate]);

    return (
        <button type="button" onClick={() => login()} className="btnLoginGoogle cursor-pointer">
            <img src="src/img/icon.svg" alt="" />Ou faça login com o Google
        </button>
    );
}

export default LoginGoogle;