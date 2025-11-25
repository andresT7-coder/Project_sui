
import React from "react";
import "./App.css";
import logo from "./assets/logo.png";

const tenis = [
  {
    id: 1,
    nombre: "Nike Mercurial",
    precio: 2499,
    imagen: "https://via.placeholder.com/280x180?text=Nike+Mercurial"
  },
  {
    id: 2,
    nombre: "Adidas Predator",
    precio: 2299,
    imagen: "https://via.placeholder.com/280x180?text=Adidas+Predator"
  },
  {
    id: 3,
    nombre: "Puma Future",
    precio: 1999,
    imagen: "https://via.placeholder.com/280x180?text=Puma+Future"
  }
];

function App() {
  return (
    <div id="root">
      {/* HEADER */}
      <header>
        <h1>StrikeX ⚡</h1>
        <img src={logo} alt="Logo StrikeX" className="logo" />
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <div className="container">
        <h2>¡Bienvenido a la tienda de tenis de fútbol!</h2>
        <p>Encuentra los mejores modelos para tu juego.</p>

        {/* TARJETAS DE PRODUCTOS */}
        <div className="productos">
          {tenis.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.imagen} alt={item.nombre} />
              <h3>{item.nombre}</h3>
              <p>Precio: ${item.precio}</p>
              <button>Comprar</button>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <p>© 2025 StrikeX - Todos los derechos reservados</p>
      </footer>
    </div>
  );
}

export default App;


