import { useState } from "react";
import "./styles.css";

function Botao() {
  return <button className="btn">Entrar</button>;
};

function Formulario() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Email: ${email} | Senha: ${senha}`);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h1>Login</h1>
      <input
        type="email"
        placeholder="Digite seu e-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Digite sua senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        required
      />
      <Botao />
    </form>
  );
};

function App() {

  return (
    <div className="container">
      <Formulario />
    </div>
  );
}

export default App;
