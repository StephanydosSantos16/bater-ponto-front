import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5094/api", 
});


export const cadastrarFuncionario = (dados) => api.post("/Funcionario/cadastrar", dados);


export const loginFuncionario = (loginData) => api.post("/Funcionario/login", loginData);


export const registrarEntrada = (funcionarioId) => api.post(`/Ponto/entrada/${funcionarioId}`);
export const registrarSaida = (funcionarioId) => api.post(`/Ponto/saida/${funcionarioId}`);
export const listarPontos = (funcionarioId) => api.get(`/Ponto/listar/${funcionarioId}`);
