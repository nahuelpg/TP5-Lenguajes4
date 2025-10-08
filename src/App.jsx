// src/App.jsx
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Encabezado from "./componentes/Encabezado";
import Inicio from "./paginas/Inicio";
import Contacto from "./paginas/Contacto";
import Servicios from "./paginas/Servicios"; 
import Api from "./paginas/Api"; // <— NUEVO


export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="wrapper">
        <Encabezado />

        <main className="main">
          <div className="container center-row">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/api" element={<Api />} /> {/* NUEVO */}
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
