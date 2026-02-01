import React from "react";

const Curiosidades: React.FC = () => {
  return (
    <div className="container">
      <h1 className="title">Curiosidades</h1>

      <div className="page-grid">
        <div className="card-box">
          <p>¿Sabías que los pulpos tienen tres corazones?</p>
        </div>
        <div className="card-box">
          <p>El "cuack" de un pato no produce eco.</p>
        </div>
      </div>
    </div>
  );
};

export default Curiosidades;