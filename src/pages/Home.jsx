import React from "react";
import Navbar from "../components/Navbar";
import "../assets/css/styles.css";

const Home = () => {
  return (
    <>
      <Navbar />

      <header className="hero">
        <div className="hero-content">
          <h1>Bem-vindo ao AgroConecta</h1>
          <p>Conectando tecnologia e inovação ao campo</p>
        </div>
      </header>

      <section className="about">
        <div className="container">
          <h2>Sobre o Projeto</h2>
          <p>
            O AgroConecta é uma plataforma que auxilia produtores rurais com
            informações, previsões climáticas e soluções inovadoras para o
            agronegócio.
          </p>
        </div>
      </section>
    </>
  );
};

export default Home;
