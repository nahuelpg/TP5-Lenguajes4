import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Encabezado from "./componentes/Encabezado";
import Inicio from "./paginas/Inicio";
import Contacto from "./paginas/Contacto";

export default function App() {
  return (
    <BrowserRouter>
      <div className="wrapper">
        <header className="header">
          <div className="container">
            <Encabezado />
          </div>
        </header>

        <main className="main">
          <div className="container center-row">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/contacto" element={<Contacto />} />
            </Routes>
          </div>
        </main>

        <footer className="footer">
          <div className="container footer__inner">
            <small>© 2025 – Nahuel Peñalba</small>
          </div>
        </footer>

      </div>
    </BrowserRouter>
  );
}
