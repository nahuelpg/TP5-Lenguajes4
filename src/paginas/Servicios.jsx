function Servicios() {
  const Data = [
    {
      id: 1,
      titulo: "Habitación Simple",
      precio: 140000,
      imagen: "https://www.hotel-15-montparnasse.fr/images/15M/single/chambre-single-11.jpg",
    },
    {
      id: 2,
      titulo: "Habitación Doble",
      precio: 200000,
      imagen: "https://hotelflamingoinn.com.mx/wp-content/uploads/2021/05/habitacion-ejecuiva-doble-e1632169810237.jpg",
    },
    {
      id: 3,
      titulo: "Habitación Familiar",
      precio: 300000,
      imagen: "https://www.cataloniahotels.com/es/blog/wp-content/uploads/2015/05/habitaciones-familiares-catalonia.jpg",
    },
  ];

  return (
    <div className="container">
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Servicios</h1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "20px"
      }}>
        {Data.map(({ id, titulo, precio, imagen }) => (
          <div key={id} className="card">
            <h2>{titulo}</h2>
            <p>Precio: ${precio.toLocaleString("es-AR")}</p>
            <img src={imagen} alt={titulo} style={{ width: "100%", borderRadius: "8px" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

// src/paginas/Servicios.jsx
export default  Servicios;


