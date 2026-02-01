import React from "react";
import LluviaImagenes from "../components/LluviaImagenes";
import "../styles/lluvia.css";

const Notas: React.FC = () => {
  return (
    <div className="container">
      <LluviaImagenes />

      <h1 className="title">Mis Notas</h1>

      <div className="page-grid">
        <div className="card-box">
          <p>Aquí puedes escribir tus notas personales.</p>
        </div>

        <div className="card-box">
          <p>Más anotaciones importantes.</p>
        </div>
        
        <div className="card-box">
          <p>Recordar comprar leche.</p>
        </div>
      </div>
    </div>
  );
};

export default Notas;