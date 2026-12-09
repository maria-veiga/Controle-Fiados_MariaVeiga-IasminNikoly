
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState(
    localStorage.getItem("emailSalvo") || ""
  );
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [lembrar, setLembrar] = useState(
    Boolean(localStorage.getItem("emailSalvo"))
  );
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();

    setErro("");

    if (!email.trim() || !senha) {
      setErro("Informe seu e-mail e sua senha.");
      return;
    }

    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL;

      if (!apiUrl) {
        throw new Error("A URL da API não está configurada.");
      }

      const response = await fetch(
        `${apiUrl}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            senha,
          }),
        }
      );

      const texto = await response.text();

      let dados = {};

      if (texto.trim()) {
        try {
          dados = JSON.parse(texto);
        } catch {
          throw new Error(
            "O servidor retornou uma resposta inválida."
          );
        }
      }

      if (!response.ok) {
        throw new Error(
          dados.erro ||
          dados.error ||
          `Erro ao realizar login (${response.status}).`
        );
      }

      if (!dados.token) {
        throw new Error(
          "O servidor não retornou o token de acesso."
        );
      }

      // Salva os dados da sessão
      sessionStorage.setItem("token", dados.token);

      sessionStorage.setItem(
        "usuario",
        JSON.stringify(dados.usuario || {})
      );

      // Salva ou remove o e-mail lembrado
      if (lembrar) {
        localStorage.setItem("emailSalvo", email.trim());
      } else {
        localStorage.removeItem("emailSalvo");
      }

      // Limpa a senha do estado
      setSenha("");

      // Vai para a tela Home
      navigate("/home", { replace: true });

    } catch (error) {
      console.error("Erro ao realizar login:", error);

      if (error instanceof TypeError) {
        setErro(
          "Não foi possível conectar ao servidor. Verifique se o backend está funcionando."
        );
      } else {
        setErro(
          error.message || "Não foi possível realizar o login."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  function recuperarSenha() {
    setErro("A recuperação de senha ainda não está disponível.");
  }

  return (
    <div className="login-container">

      <div className="login-lateral">
        <div className="login-logo">
          <h1>Controle de Fiados</h1>
          <p>Cantina IFAL</p>
        </div>

        <div className="login-mensagem">
          <h2>Bem-vindo de volta!</h2>
          <p>
            Gerencie os fiados, acompanhe pagamentos e mantenha
            o controle da cantina em um só lugar.
          </p>
        </div>

        <div className="login-rodape">
          Sistema de Controle de Fiados
        </div>
      </div>

      <div className="login-conteudo">
        <form className="login-card" onSubmit={handleLogin}>

          <div className="login-titulo">
            <h2>Entrar na sua conta</h2>
            <p>Informe seus dados para acessar o sistema.</p>
          </div>

          <div className="login-campo">
            <label htmlFor="email">E-mail</label>

            <input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="login-campo">
            <label htmlFor="senha">Senha</label>

            <div className="login-senha">
              <input
                id="senha"
                type={mostrarSenha ? "text" : "password"}
                placeholder="Digite sua senha"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="login-mostrar-senha"
                onClick={() => setMostrarSenha(!mostrarSenha)}
              >
                {mostrarSenha ? "Ocultar" : "Mostrar"}
              </button>
            </div>
          </div>

          <div className="login-opcoes">
            <label className="login-lembrar">
              <input
                type="checkbox"
                checked={lembrar}
                onChange={(event) => setLembrar(event.target.checked)}
              />
              Lembrar meu e-mail
            </label>

            <button
              type="button"
              className="login-esqueci"
              onClick={recuperarSenha}
            >
              Esqueci minha senha
            </button>
          </div>

          {erro && (
            <div className="login-erro" role="alert">
              {erro}
            </div>
          )}

          <button
            type="submit"
            className="login-botao"
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

          <p className="login-informacao">
            Acesso exclusivo para o administrador da cantina.
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;
