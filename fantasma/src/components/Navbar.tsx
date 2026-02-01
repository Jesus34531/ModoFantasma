import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h2 className="logo" >
          <img src="/imagenes/logo.png"
          alt="Logo Mi App"
          className="logo-img"/>
        </h2>
        {/* Usamos una lista para mejor semántica web */}
        <ul className="nav-links">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/preguntas">Preguntas</Link></li>
          <li><Link to="/notas">Notas</Link></li>
          <li><Link to="/curiosidades">Curiosidades</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;