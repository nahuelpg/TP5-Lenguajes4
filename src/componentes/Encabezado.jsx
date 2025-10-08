import { NavLink } from "react-router-dom";
import "./Encabezado.css"; 

export default function Encabezado() {
  const linkStyle = ({ isActive }) => ({
    fontWeight: isActive ? "700" : "500",
    textDecoration: "none",
    color: isActive ? "#ffffff" : "#a7b0c0",
    padding: "8px 14px",
    borderRadius: "6px",
    background: isActive ? "#202534" : "transparent",
    transition: "all 0.2s ease",
  });

  return (
    <header className="header">
      <div className="nav-box">
        <h1 className="logo">TP React</h1>

        <nav className="menu">
          <NavLink to="/" end style={linkStyle}>
            Inicio
          </NavLink>
          <NavLink to="/servicios" style={linkStyle}>
            Servicios
          </NavLink>
          <NavLink to="/contacto" style={linkStyle}>
            Contacto
          </NavLink>
          <NavLink to="/api" style={linkStyle}>
            API
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
