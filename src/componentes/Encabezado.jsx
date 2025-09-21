import { NavLink } from "react-router-dom";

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
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo / Título */}
        <h1 style={{ margin: 0, fontSize: "20px", color: "#6ea8fe" }}>
          TP3 React
        </h1>

        {/* Menú de navegación, si quiero agregar mas paginas en el futuro solo sumo otro <NavLink> */}
        <nav
          style={{
            display: "flex",
            gap: 20,
          }}
        >
          
          <NavLink to="/" end style={linkStyle}>
            Inicio
          </NavLink>
          <NavLink to="/contacto" style={linkStyle}>
            Contacto
          </NavLink>
        </nav>
      </div>
    </header>
  );
  
}
