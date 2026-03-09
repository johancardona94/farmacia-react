import "./App.css";

function App() {

  const productos = [
    {
      id:1,
      nombre:"Acetaminofén",
      precio:5000,
      imagen:"https://cdn-icons-png.flaticon.com/512/2966/2966485.png"
    },
    {
      id:2,
      nombre:"Ibuprofeno",
      precio:8000,
      imagen:"https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
    },
    {
      id:3,
      nombre:"Jarabe para la tos",
      precio:12000,
      imagen:"https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
    },
    {
      id:4,
      nombre:"Vitamina C",
      precio:10000,
      imagen:"https://cdn-icons-png.flaticon.com/512/2913/2913465.png"
    },
    {
      id:5,
      nombre:"Alcohol",
      precio:4000,
      imagen:"https://cdn-icons-png.flaticon.com/512/2769/2769339.png"
    },
    {
      id:6,
      nombre:"Termómetro",
      precio:15000,
      imagen:"https://cdn-icons-png.flaticon.com/512/4320/4320337.png"
    }
  ];

  return (
    <div className="container">

      <h1>Farmacia Salud Total</h1>
      <p>Bienvenido a nuestra aplicación web de productos farmacéuticos</p>

      <h2>Lista de productos</h2>

      <div className="productos">

        {productos.map((producto) => (
          <div className="card" key={producto.id}>
            <img src={producto.imagen} alt={producto.nombre} width="100"/>
            <h3>{producto.nombre}</h3>
            <p>${producto.precio}</p>
            <button>Comprar</button>
          </div>
        ))}

      </div>

    </div>
  );
}

export default App;