import React from "react";

function LluviaImagenes() {
  return (
    <div className="rain-container">
      {Array.from({ length: 20 }).map((_, i) => (
        <img
          key={i}
          // CORRECCIÓN: Barra normal / y aseguramos que empiece desde public
          src="/imagenes/fantasma2.png" 
          className="rain"
          alt="fantasma"
          style={{ 
            left: `${Math.random() * 100}%`, 
            animationDelay: `${Math.random() * 5}s` 
          }}
        />
      ))}
    </div>
  );
}

export default LluviaImagenes;