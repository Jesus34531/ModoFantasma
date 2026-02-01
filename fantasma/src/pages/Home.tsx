import React from "react";

const Home: React.FC = () => {
  return (
    <div className="container">
      <h1 className="title">Inicio</h1>
      
      {/* 🔴 AQUI ESTÁ LA CLAVE: El Grid envuelve las tarjetas */}
      <div className="page-grid">
        <div className="card-box">
          <h3>Saludo</h3>
          <p className="texto">Hola aun no se que tanto llegue a funcionar esto, pero espero te gusnte, apenas estoy 
          pensao como sorprenderte, de momento quiero qeu sepas qeu me gusta esto aunque a veces es muy: "_____________".</p>
        </div>

        <div className="card-box">
          <h3>Parte Favorita</h3>
          <p className="texto">Una niña que me gusta, no se puede, es artista
                              Además, no le gusta la calle y ni soy futbolista
                              Cuido menos los detalles que mi verso en una pista
                              Y, por eso, yo solito me he borrado de esa lista

                              Un recuerdo que quería me hizo cambiar de episodio
                              Pues le gustaban mis besos, pero nunca mis demonios
                              Yo ni tocaba instrumentos, yo ni subiría a ese podio
                              Y por eso, de lejitos, olvidamos el ser novios</p>
        </div>
        
        <div className="card-box">
          <h3>Ayuda</h3>
          <p className="texto">
            <a 
              href="https://open.spotify.com/intl-es/track/4ZJ7RLaPYlyKq0LKDZD2Ex?si=c8a63103dfd34235" 
              target="_blank" 
              rel="noopener noreferrer"
              className="card-link"
            >
              Complicado
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;