import React, { useState } from "react";
import Welcome from "./components/Welcome";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const [page, setPage] = useState("welcome");
  const [funcionario, setFuncionario] = useState(null);

  return (
    <div>
      {page === "welcome" && <Welcome setPage={setPage} />}
      {page === "login" && <Login setPage={setPage} setFuncionario={setFuncionario} />}
      {page === "register" && <Register setPage={setPage} />}
      {page === "dashboard" && <Dashboard funcionario={funcionario} />}
    </div>
  );
}

export default App;
