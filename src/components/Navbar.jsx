import React from "react";
import "../assets/css/styles.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <a href="/" className="logo">AgroConecta</a>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/beneficios">Benefícios</a></li>
          <li><a href="/cadastro">Cadastro</a></li>
          <li><a href="/clima">Clima</a></li>
          <li><a href="/fale-conosco">Fale Conosco</a></li>
          <li><a href="/publico-alvo">Público Alvo</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
