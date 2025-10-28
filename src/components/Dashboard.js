import React, { useEffect, useState } from "react";
import { registrarEntrada, registrarSaida, listarPontos } from "../api";
import PontoItem from "./PontoItem";
import "../App.css";

const Dashboard = ({ funcionario }) => {
  const [pontos, setPontos] = useState([]);

  const loadPontos = async () => {
    try {
      const response = await listarPontos(funcionario.id);
      setPontos(response.data);
    } catch (err) {
      console.error("Erro ao carregar pontos:", err);
      alert("Erro ao carregar horários.");
    }
  };

  useEffect(() => {
    loadPontos();
  }, []);

  const handleEntrada = async () => {
    try {
      await registrarEntrada(funcionario.id);
      alert("Entrada registrada com sucesso!");
      loadPontos();
    } catch (err) {
      console.error(err);
      alert("Erro ao registrar entrada.");
    }
  };

  const handleSaida = async () => {
    try {
      await registrarSaida(funcionario.id);
      alert("Saída registrada com sucesso!");
      loadPontos();
    } catch (err) {
      console.error(err);
      alert(
        "Erro ao registrar saída. Certifique-se de ter registrado a entrada antes."
      );
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Bem-vindo, {funcionario.nome}!</h2>
      <button onClick={handleEntrada}>Bater Entrada</button>
      <button onClick={handleSaida}>Bater Saída</button>
      <h3>Horários:</h3>
      {pontos.length > 0 ? (
        pontos.map((ponto) => <PontoItem key={ponto.id} ponto={ponto} />)
      ) : (
        <p>Nenhum ponto registrado ainda.</p>
      )}
    </div>
  );
};

export default Dashboard;
