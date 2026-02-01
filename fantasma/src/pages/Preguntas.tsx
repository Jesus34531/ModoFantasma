import React from "react";

const Preguntas: React.FC = () => {
  return (
    <div className="container">
      <h1 className="title">Preguntas Frecuentes</h1>

      <div className="page-grid">
        <div className="card-box">
          <h3>¿Cómo funciona?</h3>
          <p>Espacio para preguntas y respuestas.</p>
        </div>

        <div className="card-box">
          <h3>¿Es gratis?</h3>
          <p>Sí, totalmente gratis.</p>
        </div>
      </div>
    </div>
  );
};

export default Preguntas;