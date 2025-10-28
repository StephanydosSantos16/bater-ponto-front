import React, { useState } from "react";
import { loginFuncionario } from "../api";
import "../App.css"; 

const Login = ({ setPage, setFuncionario }) => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = async () => {
    if (!email || !senha) {
      alert("Preencha email e senha.");
      return;
    }

    try {
      const response = await loginFuncionario({ email, senha });
      setFuncionario(response.data);
      setPage("dashboard");
    } catch (err) {
      alert("Erro ao logar. Verifique seu email e senha.");
      console.error(err);
    }
  };

  return (
    <div className="container">
      <div className="logo">
<img src="img/" alt="" /> -- lembrar de subir a imagem da logo --

        <h2>Bater Ponto</h2>
      </div>

      <h3>Bem-vindo de volta 👋</h3>

      <input
        type="email"
        placeholder="Digite seu email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Digite sua senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />

      <button onClick={handleLogin}>Entrar</button>

      <p className="link" onClick={() => setPage("register")}>
        Não tem conta? Cadastre-se
      </p>
    </div>
  );
};

export default Login;
