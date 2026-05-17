import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/api/productos';

function App() {
  const [productos, setProductos] = useState([]);
  const [sku, setSku] = useState('');
  const [nombre, setNombre] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((json) => setProductos(json.data ?? []))
      .catch((err) => console.error('Error cargando productos', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevoProducto = {
      sku,
      nombre
    };

    const respuesta = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(nuevoProducto)
    });

    if (respuesta.ok) {
      const json = await respuesta.json();
      setProductos((prev) => [...prev, json.data]);
      setSku('');
      setNombre('');
    } else {
      alert('Error al crear producto');
    }
  };

  return (
    <main className="contenedor">
      <h1>Inventario Web (Demo)</h1>

      <p>
        Aplicación frontend para registrar y consultar productos del inventario.
      </p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="sku">SKU:</label>
          <input
            id="sku"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            placeholder="A-001"
          />
        </div>

        <div>
          <label htmlFor="nombre">Nombre:</label>
          <input
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Cable HDMI"
          />
        </div>

        <button type="submit">Crear producto</button>
      </form>

      <hr />

      <h2>Productos actuales</h2>

      <ul>
        {productos.map((producto) => (
          <li key={producto.id}>
            {producto.sku} - {producto.nombre} (stock: {producto.stock})
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;