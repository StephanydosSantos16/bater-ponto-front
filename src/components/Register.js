import React, { useState } from "react";
import { cadastrarFuncionario } from "../api";
import "../App.css"; 

const Register = ({ setPage }) => {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cargo, setCargo] = useState("");
  const [senha, setSenha] = useState("");

  const handleRegister = async () => {
    try {
      await cadastrarFuncionario({ nome, email, cargo, senha });
      alert("Cadastro realizado com sucesso!");
      setPage("login");
    } catch (err) {
      alert("Erro ao cadastrar. Tente novamente.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Cadastro</h2>
      <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="text" placeholder="Cargo" value={cargo} onChange={(e) => setCargo(e.target.value)} />
      <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
      <button onClick={handleRegister}>Cadastrar</button>
      <p onClick={() => setPage("login")} style={{ cursor: "pointer", color: "blue" }}>
        Já tem conta? Faça login
      </p>
    </div>
  );
};

export default Register;
