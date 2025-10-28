import React from "react";
import "../App.css"; 

const PontoItem = ({ ponto }) => {
  const formatHora = (hora) => {
    if (!hora) return "-";
   
    const date = new Date(hora);
    if (isNaN(date)) return hora; 
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatData = (data) => {
    if (!data) return "-";
    const date = new Date(data);
    if (isNaN(date)) return data;
    return date.toLocaleDateString(); 
  };

  return (
    <div style={{ margin: "10px" }}>
      <strong>Data:</strong> {formatData(ponto.data)} | 
      <strong>Entrada:</strong> {formatHora(ponto.horaEntrada)} | 
      <strong>Saída:</strong> {formatHora(ponto.horaSaida)}
    </div>
  );
};

export default PontoItem;
