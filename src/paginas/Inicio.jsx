// src/paginas/Inicio.jsx
import CargaImagen from "../componentes/CargaImagen";

export default function Inicio() {
  return (
    <div className="page-center">
      <section className="card card-xl">
        <h2 className="title">Subir imagen</h2>
        <CargaImagen />
      </section>
    </div>
  );
}

