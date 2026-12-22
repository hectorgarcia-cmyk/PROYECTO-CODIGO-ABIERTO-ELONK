import './App.css'
import { useState } from 'react'
import Tarjeta from './Tarjeta'
import productos from './productos'

function App() {
    const [filtro, setFiltro] = useState('todos')
  const visibles = productos.filter((p) => filtro === 'todos' || p.tipo === filtro)
  return (
    <div className="pantalla">
      <header className="cabecera">
        <span className="marca">ClubMarket</span>
      </header>

      <main className="contenido">
        <h1>Todo lo que necesitas está aquí</h1>
        <p className="subtitulo">Compra, vende y encuentra servicios.</p>
                <div className="filtros">
                    <button className={filtro === 'todos' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('todos')}>Todos</button>
          <button className={filtro === 'producto' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('producto')}>Productos</button>
          <button className={filtro === 'servicio' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('servicio')}>Servicios</button>
        </div>
        <div className="anuncios">
                          {visibles.map((p) => (
            <Tarjeta key={p.id} foto={p.foto} nombre={p.nombre} precio={p.precio} vendedor={p.vendedor}  telefono={p.telefono} />
          ))}      
                 </div>     </main>
    </div>
  )
}

export default App