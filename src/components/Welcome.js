import React from "react";
import "../App.css"; 

const Welcome = ({ setPage }) => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Bem-vindo!</h1>
      <p>Faça login ou cadastre-se para começar</p>
      <button onClick={() => setPage("login")}>Login</button>
      <button onClick={() => setPage("register")}>Cadastrar</button>
    </div>
  );
};

export default Welcome;
